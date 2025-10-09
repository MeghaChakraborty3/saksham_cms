import axiosInterceptorInstance from ".";

export const fetchHomeData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchBannerData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/banner/fetch-single-banner/${uid}`);
    return response.data
}

export const fetchLogoImage = async (slug: string) => {
    const response = await axiosInterceptorInstance.get(`/settings/${slug}`);
    return response.data
}

export const fetchLeftMenuData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/menus/${uid}`);
    return response.data;
}

export const fetchRightMenuData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/menus/${uid}`);
    return response.data;
}

export const fetchFooterData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchTestimonialData = async () => {
    const response = await axiosInterceptorInstance.get(`/testimonial/fetch-testimonial`);
    return response.data
}