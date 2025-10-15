
import axiosInterceptorInstance from ".";

export const fetchBannerData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/banner/fetch-single-banner/${uid}`);
    return response.data
}

export const fetchNewsEventData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}
