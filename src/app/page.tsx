import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { MobileInitiativeStories } from "@/components/mobile-initiative-stories"
import { PhilosophySection } from "@/components/philosophy-section"
import { CreativeSection } from "@/components/creative-section"
import { RealEstateDemo } from "@/components/real-estate-demo"
import { BusinessSection } from "@/components/business-section"
import { NewsSection } from "@/components/news-section"
import { BlogSection } from "@/components/blog-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { HashScroll } from "@/components/hash-scroll"
import { newsList } from "@/lib/news-data"
import { pageMetadata, siteDescription, siteTitle } from "@/lib/seo"

export const metadata = pageMetadata({
  title: siteTitle,
  absolute: true,
  description: siteDescription,
  path: "/",
})

export default function Home() {
  return (
    <>
      <Navigation />
      <HashScroll />
      <main id="main" className="overflow-x-clip">
        <HeroSection />
        <MobileInitiativeStories />
        <BusinessSection />
        <RealEstateDemo />
        <CreativeSection />
        <PhilosophySection />
        <NewsSection items={newsList} />
        <BlogSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer seamless />
    </>
  )
}
