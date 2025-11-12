import axiosInterceptorInstance from ".";

export const fetchBannerData = async (uid: string) => {
    const response = await axiosInterceptorInstance.get(`/banner/fetch-single-banner/${uid}`);
    return response.data
}

export const fetchBrandList = async () => {
    const response = await axiosInterceptorInstance.get(`/brands`);
    return response.data
}
export const fetchBrandWiseDetails = async (slug: string) => {
    const response = await axiosInterceptorInstance.get(`/brands/${slug}`);
    return response.data
}

export const fetchProductList = async () => {
    const response = await axiosInterceptorInstance.get(`/product/fetch-all-product`);
    return response.data
}

export const fetchAllCategory = async () => {
    const response = await axiosInterceptorInstance.get(`/category/fetch-all-category`);
    return response.data
}


export const fetchCategoryTree = async () => {
    const response = await axiosInterceptorInstance.get(`/category/fetch-category-tree
`);
    return response.data
}


export const brandWiseProductList = async (slug: string) => {
    const response = await axiosInterceptorInstance.get(`/product/fetch-search-product/brandwise/${slug}`);
    return response.data
}
