// app/brands/[slug]/page.tsx
import {
  fetchBrandWiseDetails, fetchProductList,
  fetchAllCategory, fetchCategoryTree
} from "@/services/brands.service";
import BestSeller from "@/components/brands/bestSeller";
import BrandBanner from "@/components/brands/brandBanner";
import BrandVideo from "@/components/brands/brandVideo";
import FilterBar from "@/components/brands/categoryFilter";
import ProductImages from "@/components/brands/productImage";

export default async function BrandPage({ params }: { params: { slug: string } }) {
  const { slug } = params;

  const [brandRes, productRes, categoryRes] = await Promise.all([
    fetchBrandWiseDetails(slug),
    fetchProductList(),
    fetchAllCategory(),
  ]);

  const brand = brandRes?.brand || null;
  const products = productRes?.productData || [];
  const categories = categoryRes?.categoryData || [];
  const productSections = brandRes?.pageItemdataWithSubsection || [];

  console.log(brandRes, "======Brand Details");


  // const filteredCategories = categories.filter((c: any) => c.parent_id !== null);
  // console.log(filteredCategories, "======filter categories");


  return (
    <>
      <BrandBanner banners={brand?.banners || []} />
      <FilterBar categories={categories} />
      <ProductImages sections={productSections} />
      <BrandVideo brand={brand} />
      <BestSeller products={products} />
    </>
  );
}