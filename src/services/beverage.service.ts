import axiosInterceptorInstance from ".";

export const fetchBeverageData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const submitSession = async (uid: string) => {
    const response = await axiosInterceptorInstance.post(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchTestingSessionDetails = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/form/fields/${uid}`);
    return response.data
}

export const submitTestingSessionDetails = async (uid: string, data: Record<string, any>) => {
    const response = await axiosInterceptorInstance.post(`/form/submit/${uid}`, data);
    return response.data;
};