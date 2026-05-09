import {  useCallback, useEffect, useMemo, useRef, useState } from "react";
import { trackStoryView } from "./stories";
import axiosInstance from "../../../utils/axios/axsionInstance";
import { useDispatch, useSelector } from "react-redux";
import  type{ AppDispatch,  RootState } from "../../../utils/redux/store";
import { showToast } from "../../../utils/redux/slices/toast";
import { useTranslation } from "react-i18next";

export type Story = {
  image: string;
  owner_name: string;
  date: string;
  shares: number;
  likes: number;
  title: string;
  description: string;
  // Optional fields seen in runtime usage
  owner_id?: string;
  owner_image?: string;
  url?: string;
  video?: string;
};

export function useOldRellPopup(allStories: Story[], isSeperated?: boolean) {
  const users = useMemo(
    () => Array.from(new Set(allStories.map((story) => story.owner_name))),
    [allStories]
  );
  const { t }=useTranslation()
  const close = () => setIsOpen(false);
  const dispatch = useDispatch<AppDispatch>();
  const Token = useSelector((state: RootState) => state?.tokenSlice.token);
  const [currentOpenUserIndex, setCurrentOpenUserIndex] = useState(0);
  const [currentUserIndex, setCurrentUserIndex] = useState<number | null>(null);
  const [currentReelIndex, setCurrentReelIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const popupRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);


    // Comments 
    const [showComments, setShowComments] = useState(false);
    const [comments, setComments] = useState<any[]>([]);
    const [newComment, setNewComment] = useState("");

  const [currentUserStories, setCurrentUserStories] = useState<Story[] | any[]>(
    allStories.filter((story) => story.owner_name === users[0])
  );
  const videoRef = useRef<HTMLVideoElement | null>(null);

const handleClickOutside = useCallback((event: MouseEvent) => {
  const popup = popupRef.current;
  const commentsPopup = document.getElementById("main-comments-div");

  if (
    popup &&
    !popup.contains(event.target as Node) && // clicked outside story popup
    commentsPopup &&
    !commentsPopup.contains(event.target as Node) // clicked outside comments popup
  ) {
    setIsOpen(false);
  }
}, []);

  useEffect(() => {
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, handleClickOutside]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [isOpen]);

  const handleChangeRell = (type: "prev" | "next") => {
    if (type === "prev") {
      if (isSeperated) {
        if (currentReelIndex > 0) {
          setProgress(0);
          setCurrentReelIndex((i) => i - 1);
        }
      } else {
        if (currentReelIndex > 0) {
          setProgress(0);
          setCurrentReelIndex((i) => i - 1);
        } else if (currentUserIndex !== null && currentUserIndex > 0) {
          setProgress(0);
          setCurrentUserIndex(currentUserIndex - 1);
          setCurrentOpenUserIndex(currentUserIndex - 1);
          setCurrentReelIndex(currentUserStories.length - 1);
        }
      }
    } else {
      if (isSeperated) {
        if (currentReelIndex < currentUserStories.length - 1) {
          setProgress(0);
          setCurrentReelIndex((i) => i + 1);
        } else {
          setIsOpen(false);
        }
      } else {
        if (currentReelIndex < currentUserStories.length - 1) {
          setProgress(0);
          setCurrentReelIndex((i) => i + 1);
        } else {
          if (currentUserIndex !== null && currentUserIndex < users.length - 1) {
            setProgress(0);
            setCurrentUserIndex(currentUserIndex + 1);
            setCurrentOpenUserIndex(currentUserIndex + 1);
            setCurrentReelIndex(0);
          } else {
            setIsOpen(false);
          }
        }
      }
    }
  };

  useEffect(() => {
    let interval: number | null = null;

    if (!isOpen) {
      setProgress(0);
    }

    if (isOpen && !isHovered &&!showComments) {
      interval = window.setInterval(() => {
        setProgress((prev) => {
          if (prev < 100) {
            return prev + 1;
          } else {
            if (interval) clearInterval(interval);
            if (currentReelIndex < currentUserStories.length - 1) {
              setCurrentReelIndex(currentReelIndex + 1);
              return 0;
            } else if (
              currentUserIndex !== null &&
              currentUserIndex < users.length - 1
            ) {
              if (isSeperated) {
                setIsOpen(false);
              } else {
                setCurrentUserIndex(currentOpenUserIndex + 1);
                setCurrentOpenUserIndex(currentOpenUserIndex + 1);
                setCurrentReelIndex(0);
              }
              return 0;
            } else {
              setIsOpen(false);
              return 0;
            }
          }
        });
      }, 50);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [
    isOpen,
    isHovered,
    currentReelIndex,
    currentUserStories.length,
    currentUserIndex,
    users.length,
    showComments, 
    currentOpenUserIndex,
    isSeperated,
  ]);

  // Reset to the first reel whenever popup open state changes
  useEffect(() => {
    if (isOpen) setCurrentReelIndex(0);
  }, [isOpen]);

  // Update stories when the opened user changes
  useEffect(() => {
    setCurrentUserStories(
      allStories.filter((story) => story.owner_name === users[currentOpenUserIndex])
    );
  }, [currentOpenUserIndex, allStories, users]);

  const handlePauseToggle = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) el.play();
    else el.pause();
  };

  useEffect(() => {
    // Toggle play/pause depending on hover state
    handlePauseToggle();
  }, [isHovered]);

  const handleFetchStories = async () => {
    try {
      if (
        currentUserIndex !== null &&
        allStories[currentUserIndex] &&
        allStories[currentUserIndex].owner_id
      ) {
        // @ts-expect-error type missing
        const response = await trackStoryView(allStories[currentUserIndex].owner_id!, allStories[currentUserIndex]?.owner_type || "Market");
        // Assuming response?.data contains the list of stories for that user
        setCurrentUserStories(response?.data ?? currentUserStories);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (isOpen && currentUserIndex !== null) {
      handleFetchStories();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUserIndex, isOpen]);

  const openUserAt = (index: number) => {
    setCurrentUserIndex(index);
    setCurrentOpenUserIndex(index);
    setProgress(0);
    setIsOpen(true);
  };



  const handleFavorite = async (id: number) => {
      if (Token) {
        await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/favorites`, {
        object_id: id,
        object_type: 'Story'
        }).then(() => {
        const newArray = currentUserStories.map((item: any) => {
          return{
            ...item,
            is_favorite: item.id === id ? !item.is_favorite : item.is_favorite,
            likes_count: item.id === id ? !item.is_favorite ? item.likes_count + 1 : item.likes_count - 1 : item.likes_count
          }
        })
        setCurrentUserStories(newArray)
        }).catch((err) => console.log(err))
      } else {
          dispatch(showToast(t(`product_details.login_first`), 'error'));
      }
  }



    // Function to fetch comments for current story
    const fetchComments = () => {
        axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/comments/type`, {
            object_id: currentUserStories[currentReelIndex]?.id,
            object_type: 'Story'
        }).then((res) => {
            setComments(res?.data?.data)
        }).catch((err) => console.log(err))
    };
    // Function to handle opening comments
    const handleOpenComments = () => {
        const currentStoryId = currentUserStories[currentReelIndex]?.id;
        if (currentStoryId) {
              fetchComments();
            setShowComments(true);
        }
    };

    // Function to post a new comment
    const handlePostComment = async () => {
      if(Token){
          if (!newComment.trim()) return;

          const currentStoryId = currentUserStories[currentReelIndex]?.id;
          if (!currentStoryId) return;

          axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/comments`, {
              object_id: currentUserStories[currentReelIndex]?.id,
              object_type: 'Story',
              comment: newComment
          }).then(() => {
              const newStories = currentUserStories.map((story) => {
                  if (story.id === currentStoryId) {
                      return {
                          ...story,
                          comments_count: story.comments_count + 1
                      };
                  }
                  return story;
              })
              setCurrentUserStories(newStories);
              fetchComments();
              setNewComment('');
          }).catch((err) => console.log(err))
        } else {
            dispatch(showToast(t(`product_details.login_first`), 'error'));
        }
    };

    const handleLikeComment = async (commentId: number) => {
         if (Token) {
            await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/favorites`, {
            object_id: commentId,
            object_type: 'Comment'
            }).then((res) => {
          const newArray = comments.map((item: any) => {
            return{
              ...item,
              favourite: item.id === commentId ? res?.data?.data?.is_favorite : item.favourite,
              likes_count: item.id === commentId ?  res?.data?.data?.total : item.likes_count
            }
          })
        setComments(newArray)
        }).catch((err) => console.log(err))
      } else {
          dispatch(showToast(t(`product_details.login_first`), 'error'));
      }
    };


    useEffect(() => {
       setComments([])
    }, [currentReelIndex])
  return {
    // data
    users,
    isOpen,
    isHovered,
    progress,
    currentUserStories,
    currentReelIndex,
    currentUserIndex,
    currentOpenUserIndex,
    // refs
    popupRef,
    videoRef,
    handleFavorite,
    // setters and handlers
    setIsOpen,
    setIsHovered,
    setCurrentUserIndex,
    setCurrentOpenUserIndex,
    setCurrentReelIndex,
    handleChangeRell,
    openUserAt,
    close,

    // Comment
    showComments,
    setShowComments,
    comments,
    newComment,
    setNewComment,
    handleOpenComments,
    handlePostComment,
    handleLikeComment
  };
}