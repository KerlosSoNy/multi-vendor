import axiosInstance from "../../../utils/axios/axsionInstance";

export const trackStoryView = async (storyId: string, marketId: string) => {
  console.log(marketId)
  try {
    const response = await axiosInstance.post(
      `/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/media/stories/show`,
      {
        owner_type: marketId,
        owner_id: storyId,
      }
    );
    return response?.data;
  } catch (error) {
    console.error("Error tracking story view:", error);
  }
};