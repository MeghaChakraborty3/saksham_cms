import axiosInterceptorInstance from "./index";

type DistributorFormData = Record<string, string | number>;


export const fetchDistributorData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/page/fetch-single-page/${uid}`);
    return response.data
}

export const fetchSingleTestimonial = async (uid: string) => {
    const response = await axiosInterceptorInstance.get
        (`/testimonial/fetch-single-testimonial/${uid}`);
    return response.data
}

export const fetchDistributorNetworkDetails = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/form/fields/${uid}`);
    return response.data
}

// export const submitDistributorNetwork = async (uid: string, data: Record<string, any>) => {
export const submitDistributorNetwork = async (uid: string, data: DistributorFormData) => {
    const response = await axiosInterceptorInstance.post(`/form/submit/${uid}`, data);
    return response.data;
};

export const fetchCatalogueDetails = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/form/fields/${uid}`);
    return response.data
}

export const submitCatalogue = async (uid: string, data: Record<string, any>) => {
    const response = await axiosInterceptorInstance.post(`/form/submit/${uid}`, data);
    return response.data;
};

