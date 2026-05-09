import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import axiosInstance from '../../../utils/axios/axsionInstance';

export interface UseImagePickerProps {
    onImagesChange?: (files: File[], oldImages: any[]) => void;
    maxFileSize?: number;
    oldImages?: string | string[] | any;
    multiple?: boolean;
    maxImages?: number;
}

export const useImagePicker = ({
    onImagesChange,
    maxFileSize = 2 * 1024 * 1024,
    oldImages,
    multiple = true,
    maxImages,
}: UseImagePickerProps) => {
    const { t } = useTranslation();
    const [newFiles, setNewFiles] = useState<File[]>([]);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const [currentOldImages, setCurrentOldImages] = useState<any[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    
    // Helper function to extract URL from image object
    const getImageUrl = (img: any): string => {
        if (typeof img === 'string') return img;
        if (img && typeof img === 'object') {
            if (img.url) return img.url;
            if (img.path) return img.path;
            if (img.src) return img.src;
        }
        return '';
    };

    // Helper function to get filename from URL or object
    const getImageName = (img: any): string => {
        if (typeof img === 'string') {
            try {
                return img.split('/').pop() || 'image';
            } catch {
                return 'image';
            }
        }
        if (img && typeof img === 'object') {
            if (img.name) return img.name;
            if (img.filename) return img.filename;
            const url = getImageUrl(img);
            if (url) {
                try {
                    return url.split('/').pop() || 'image';
                } catch {
                    return 'image';
                }
            }
        }
        return 'image';
    };

    // Filter out File objects from oldImages and keep only actual old images
    const normalizedOldImages = oldImages
        ? (Array.isArray(oldImages) ? oldImages : [oldImages])
            .filter((img) => {
                // Filter out null, empty, undefined, and File objects
                return img !== null && img !== '' && img !== undefined && !(img instanceof File);
            })
        : [];

    // Initialize old images for multi mode
    useEffect(() => {
        if (multiple) {
            setCurrentOldImages(normalizedOldImages);
        }
    }, [oldImages, multiple]);

    // Cleanup preview URLs on unmount
    useEffect(() => {
        return () => {
            imagePreviews.forEach(url => {
                if (url && url.startsWith('blob:')) {
                    URL.revokeObjectURL(url);
                }
            });
        };
    }, []);

    const validateImageFile = useCallback((file: File): boolean => {
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        return validTypes.includes(file.type) && file.size <= maxFileSize;
    }, [maxFileSize]);

    const createImagePreviews = useCallback((files: File[]) => {
        // Clean up old preview URLs
        imagePreviews.forEach(url => {
            if (url && url.startsWith('blob:')) {
                URL.revokeObjectURL(url);
            }
        });

        const newPreviews = files.map(file => URL.createObjectURL(file));
        setImagePreviews(newPreviews);
    }, []);

    // Update previews when newFiles change
    useEffect(() => {
        if (newFiles.length > 0) {
            createImagePreviews(newFiles);
        } else {
            // Clean up all previews if no new files
            imagePreviews.forEach(url => {
                if (url && url.startsWith('blob:')) {
                    URL.revokeObjectURL(url);
                }
            });
            setImagePreviews([]);
        }
    }, [newFiles]);

    const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);

        const droppedFiles = Array.from(e.dataTransfer.files);
        const validImages = droppedFiles.filter(validateImageFile);

        if (validImages.length === 0) return;

        if (!multiple) {
            setNewFiles([validImages[0]]);
            onImagesChange?.([validImages[0]], []);
        } else {
            const currentCount = newFiles.length + currentOldImages.length;
            const availableSlots = maxImages ? maxImages - currentCount : validImages.length;
            const imagesToAdd = validImages.slice(0, availableSlots);

            if (imagesToAdd.length > 0) {
                const updatedFiles = [...newFiles, ...imagesToAdd];
                setNewFiles(updatedFiles);
                onImagesChange?.(updatedFiles, currentOldImages);
            }
        }
    }, [newFiles, currentOldImages, multiple, maxImages, validateImageFile, onImagesChange]);

    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const selectedFiles = Array.from(e.target.files)
                .filter(validateImageFile);

            if (selectedFiles.length === 0) return;

            if (!multiple) {
                setNewFiles([selectedFiles[0]]);
                onImagesChange?.([selectedFiles[0]], []);
            } else {
                const currentCount = newFiles.length + currentOldImages.length;
                const availableSlots = maxImages ? maxImages - currentCount : selectedFiles.length;
                const imagesToAdd = selectedFiles.slice(0, availableSlots);

                if (imagesToAdd.length > 0) {
                    const updatedFiles = [...newFiles, ...imagesToAdd];
                    setNewFiles(updatedFiles);
                    onImagesChange?.(updatedFiles, currentOldImages);
                }
            }
        }
        e.target.value = '';
    }, [newFiles, currentOldImages, multiple, maxImages, validateImageFile, onImagesChange]);

    const removeImage = useCallback((index: number) => {
        // Clean up the preview URL
        if (imagePreviews[index] && imagePreviews[index].startsWith('blob:')) {
            URL.revokeObjectURL(imagePreviews[index]);
        }

        const updatedFiles = newFiles.filter((_, i) => i !== index);
        setNewFiles(updatedFiles);
        onImagesChange?.(updatedFiles, multiple ? currentOldImages : []);
    }, [newFiles, imagePreviews, currentOldImages, multiple, onImagesChange]);

const removeOldImage = useCallback(async (index: number) => {
    const image: any = multiple ? currentOldImages[index] : normalizedOldImages[index];
    
    if (image?.id) {
        try {
            await axiosInstance.delete(`/upload/${image.id}`);
            if (multiple) {
                const newOldImages = currentOldImages.filter((_, i) => i !== index);
                setCurrentOldImages(newOldImages);
                onImagesChange?.(newFiles, newOldImages);
            } else {
                // For single mode, clear the old image
                onImagesChange?.([], []);
            }
        } catch {
            console.log('high Error deleting image');
        }
    } else {
        if (multiple) {
            const newOldImages = currentOldImages.filter((_, i) => i !== index);
            setCurrentOldImages(newOldImages);
            onImagesChange?.(newFiles, newOldImages);
        } else {
            // For single mode, clear the old image
            onImagesChange?.([], []);
        }
    }
}, [currentOldImages, normalizedOldImages, newFiles, multiple, onImagesChange, t]);

    const totalImageCount = multiple
        ? newFiles.length + currentOldImages.length
        : newFiles.length;

    const canAddMore = multiple && (!maxImages || totalImageCount < maxImages);
    const showUploadZone = !multiple ? newFiles.length === 0 : canAddMore;

    return {
        images: newFiles,
        imagePreviews,
        currentOldImages,
        normalizedOldImages,
        isDragging,
        totalImageCount,
        canAddMore,
        showUploadZone,
        handleDragOver,
        handleDragLeave,
        handleDrop,
        handleFileInput,
        removeImage,
        removeOldImage,
        getImageUrl,
        getImageName,
    };
};