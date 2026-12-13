import { Features } from "@/components/site/features"
import { LandingHero } from "@/components/site/landing-hero"
import {
  CompareSection,
  DarkModeBand,
  FaqSection,
  FinalCta,
  TrustSection,
} from "@/components/site/landing-sections"
import { Platforms } from "@/components/site/platforms"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import { siteMainClass } from "@/components/site/styles"
import { JsonLd, siteJsonLd } from "@/components/site/structured-data"
import { getPublicStats } from "@/lib/public-stats"

export default async function HomePage() {
  // Same source as /stats and /presse, so the numbers always match.
  const stats = await getPublicStats()
  const studentCount = stats.totalStudents
  const schoolCount = stats.totalSchools

  return (
    <div className="site">
      <JsonLd data={siteJsonLd()} />
      <SiteNav />

      <main className={siteMainClass}>
        <LandingHero studentCount={studentCount} schoolCount={schoolCount} />
        <CompareSection />
        <Features />
        <DarkModeBand />
        <Platforms />
        <TrustSection studentCount={studentCount} schoolCount={schoolCount} />
        <FaqSection />
        <FinalCta />
      </main>

      <SiteFooter />
    </div>
  )
}
