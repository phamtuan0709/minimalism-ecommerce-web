import HeroBanner from '@/components/home/HeroBanner'
import FeaturedCollections from '@/components/home/FeaturedCollections'
import FlashSale from '@/components/home/FlashSale'
import BestSellers from '@/components/home/BestSellers'
import Newsletter from '@/components/home/Newsletter'

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturedCollections />
      <BestSellers />
      <FlashSale />
      <Newsletter />
    </>
  )
}
