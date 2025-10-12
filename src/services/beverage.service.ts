import axiosInterceptorInstance from ".";

export const fetchBeverageData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const submitSession = async (uid: string) => {
    const response = await axiosInterceptorInstance.post(`/page/fetch-single-page/${uid}`);
    return response.data
}