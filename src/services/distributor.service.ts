import axiosInterceptorInstance from ".";

export const fetchDistributorData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchSingleTestimonial = async (uid: string) => {
    const response = await axiosInterceptorInstance.get
        (`/testimonial/fetch-single-testimonial/${uid}`);
    return response.data
}

