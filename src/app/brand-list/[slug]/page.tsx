// app/brands/[slug]/page.tsx
import {
  fetchBrandWiseDetails, fetchProductList,
  fetchAllCategory, fetchCategoryTree,
  brandWiseProductList
} from "@/services/brands.service";
import BestSeller from "@/components/brands/bestSeller";
import BrandBanner from "@/components/brands/brandBanner";
import BrandVideo from "@/components/brands/brandVideo";
import FilterBar from "@/components/brands/categoryFilter";
import ProductImages from "@/components/brands/productImage";
import BannerImages from "@/components/brands/bannerImages";
import RecipeLifeStyle from "@/components/brands/recipe";
import OtherImages from "@/components/brands/otherImages";
import CategoryGrid from "@/components/brands/categoryGrid";
import CategoryBanner from "@/components/brands/categoryBanner";

export default async function BrandPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const [brandRes, productRes, categoryRes, brandWiseProductRes] = await Promise.all([
    fetchBrandWiseDetails(slug),
    fetchProductList(),
    fetchAllCategory(),
    brandWiseProductList(slug)
  ]);

  const brand = brandRes?.brand || null;
  const products = productRes?.productData || [];
  // const categories = categoryRes?.categoryData || [];
  const categories = brandRes?.brand || [];
  const productSections = brandRes?.pageItemdataWithSubsection || [];
  const otherSections = brandRes?.pageItemdataWithSubsection || [];
  const recipeLifeStyle = brandRes?.pageItemdataWithSubsection || [];
  const brandWiseProduct = brandWiseProductRes?.productData.sort((a: any, b: any) => a.sequence - b.sequence);
  const otherImageSection =
    brandRes?.pageItemdataWithSubsection?.find(
      (section: any) => section.slug === "other-image-2"
    );

  const brandLogo = brandRes?.brand?.logo || null;
  const categoriesWithLogo = (categories.category_json || []).map((cat: any) => ({
    ...cat,
    brandLogo,
  }));

  const categoryBanner =
    brandRes?.pageItemdataWithSubsection?.find(
      (section: any) => section.slug === "category-banner-2"
    );

  console.log(brandRes, "brandRes");

  const hasBrandVideo =
    typeof brand?.video === "string" &&
    brand.video.trim() !== "" &&
    !brand.video.endsWith("/null") &&
    !brand.video.includes("/null");


  const rawCategories = categories?.category_json || [];

  const safeCategories =
    rawCategories.length > 0
      ? rawCategories.map((cat: any) => ({
        ...cat,
        brandLogo,
      }))
      : [
        {
          id: 0,
          name: "",
          slug: "",
          brandLogo,
        },
      ];

  return (
    <>
      <BrandBanner banners={brand?.banners || []} />

      {/* <FilterBar categories={categoriesWithLogo || []} /> */}

      <FilterBar categories={safeCategories} />

      <ProductImages sections={productSections[0]?.subsections || []} />
      {/* <BrandVideo bjnjrand={brand} /> */}
      {hasBrandVideo && <BrandVideo brand={brand} />}
      {/* <BestSeller products={brandWiseProduct} /> */}
      <BestSeller
        products={brandWiseProduct.map((product: any) => ({
          id: product.id,
          name: product.name,
          link: `/product/${product.slug}`,
          baseImage:
            product.productimages?.find((img: any) => img.is_base_image)?.url ||
            product.productimages?.[0]?.url ||
            "/assets/images/default-gallery.jpg",
        }))}
      />

      <BannerImages sections={otherSections[1]?.subsections || []} />
      <CategoryBanner
        sections={categoryBanner ? [categoryBanner] : []}
      />
      <CategoryGrid
        categories={categoriesWithLogo}
        brandColor={brand?.color}
      />
      <OtherImages
        sections={otherImageSection ? [otherImageSection] : []}
      />
      <RecipeLifeStyle sections={recipeLifeStyle[2]?.subsections || []} />
    </>
  );
}