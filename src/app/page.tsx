import HeroBanner from "@/components/home/HeroBanner";
import CategoryMenu from "@/components/home/CategoryMenu";
import FlashSale from "@/components/home/FlashSale";
import ProductRail from "@/components/home/ProductRail";
import { PopularBrands, CustomerReviewsStrip } from "@/components/home/BrandsAndReviews";
import { products, getProductsByTag } from "@/lib/mock-data";

export default function HomePage() {
  const flashSale = getProductsByTag("flash-sale");
  const trending = getProductsByTag("trending");
  const newArrivals = getProductsByTag("new-arrival");
  const bestSellers = getProductsByTag("best-seller");
  const recommended = getProductsByTag("recommended");

  return (
    <>
      <HeroBanner />
      <CategoryMenu />
      <FlashSale products={flashSale} />
      <ProductRail title="Today's Deals" products={flashSale} viewAllHref="/search?tag=flash-sale" />
      <ProductRail title="Featured Products" products={products.slice(0, 5)} viewAllHref="/search" />
      <ProductRail title="Trending Products" products={trending} viewAllHref="/search?tag=trending" />
      <ProductRail title="New Arrivals" products={newArrivals} viewAllHref="/search?tag=new-arrival" />
      <ProductRail title="Best Sellers" products={bestSellers} viewAllHref="/search?tag=best-seller" />
      <ProductRail title="Recommended For You" products={recommended} viewAllHref="/search?tag=recommended" />
      <PopularBrands />
      <CustomerReviewsStrip />
    </>
  );
}
