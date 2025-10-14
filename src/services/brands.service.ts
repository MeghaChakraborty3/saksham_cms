import axiosInterceptorInstance from ".";

export const fetchBannerData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/banner/fetch-single-banner/${uid}`);
    return response.data
}

export const fetchBrandList = async () => {
    const response = await axiosInterceptorInstance.get(`/brands`);
    return response.data
}

