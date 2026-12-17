import HeroSlider from '@/components/HeroSlider';
import QuickAccess from '@/components/home/QuickAccess';
import FeaturedDoctors from '@/components/home/FeaturedDoctors';
import McuSection from '@/components/home/McuSection';
import ArticlesSection from '@/components/home/ArticlesSection';
import InsuranceBanner from '@/components/home/InsuranceBanner';

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <QuickAccess />
      <FeaturedDoctors />
      <McuSection />
      <ArticlesSection />
      <InsuranceBanner />
    </>
  );
}