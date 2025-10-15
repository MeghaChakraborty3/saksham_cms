import axiosInterceptorInstance from ".";

export const fetchAboutData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}