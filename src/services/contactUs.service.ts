
import axiosInterceptorInstance from ".";

export const fetchBannerData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/banner/fetch-single-banner/${uid}`);
    return response.data
}

export const fetchContactDetails = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/form/fields/${uid}`);
    return response.data
}

export const submitContactForm = async (uid: string, data: Record<string, any>) => {
    const response = await axiosInterceptorInstance.post(`/form/submit/${uid}`, data);
    return response.data;
};



