import { HeroIntro, MobileInitiativeWindows } from "@/components/hero-content"
import Image from "next/image"
import { HeroVideoGL } from "@/components/hero-video-gl"
import { initiativeArticles } from "@/lib/initiative-articles"
import styles from "./hero-section.module.css"
import mobile from "./mobile-hero.module.css"

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inflow} aria-hidden="true" />
      <div className={mobile.introFilm} aria-hidden="true" />
      <HeroIntro />
      <a href="#mobile-initiatives" className={`${mobile.introLink} ${styles.mobileCta}`}>取り組みを見る <span aria-hidden="true">↓</span></a>
      <div className={styles.stage}>
        <div className={styles.windows}>
          <MobileInitiativeWindows />
          {initiativeArticles.map((article) => (
            <a key={article.id} href={article.path}
              className={`${styles.lens} ${article.id === "real-estate-ai" ? `${styles.realEstate} ${styles.estatePrint}` : styles.industry}`}>
              {article.id === "real-estate-ai" ? (
                <Image
                  className={styles.thumbnail}
                  src="/images/initiatives/real-estate-neon.webp"
                  width={1200}
                  height={680}
                  alt={`${article.title}。 ${article.subtitle.join("")}。 ${article.action} →`}
                  loading="eager"
                  unoptimized
                />
              ) : (
                <Image
                  className={styles.trainingThumbnail}
                  src="/images/initiatives/training-fde-cobalt-window.webp"
                  width={1350}
                  height={960}
                  alt="AI研修・FDE（AI仕組み化）の依頼・取り組みを見る"
                  loading="eager"
                  unoptimized
                />
              )}
            </a>
          ))}
        </div>
        <div className={styles.film} aria-hidden="true">
          <HeroVideoGL
            src="/videos/glass-transmission.mp4?v=4"
            poster="/videos/glass-transmission-still.webp?v=4"
            mobileSrc="/videos/glass-transmission-portrait.mp4?v=4"
            mobilePoster="/videos/glass-transmission-portrait-still.webp?v=4"
            alphaWebm={{ landscape: "/videos/glass-transmission.webm?v=4", portrait: "/videos/glass-transmission-portrait.webm?v=4" }}
            interactive={false}
          />
        </div>
      </div>
      <span className={styles.scrollMark} aria-hidden="true" />
    </section>
  )
}
