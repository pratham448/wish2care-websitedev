import { SiteShell } from "@/components/layout/site-shell";
import { Hero } from "@/components/home/hero";
import { TrustedBy } from "@/components/home/trusted-by";
import { Challenges } from "@/components/home/challenges";
import { WhyWish2Care } from "@/components/home/why-wish2care";
import { Ecosystem } from "@/components/home/ecosystem";
import { Kavach } from "@/components/home/kavach";
import { HowItWorks } from "@/components/home/how-it-works";
import { Industries } from "@/components/home/industries";
import { Impact } from "@/components/home/impact";
import { Leadership } from "@/components/home/leadership";
import { News } from "@/components/home/news";
import { Faq } from "@/components/home/faq";
import { FinalCta } from "@/components/home/final-cta";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <TrustedBy />
      <Challenges />
      <WhyWish2Care />
      <Ecosystem />
      <Kavach />
      <HowItWorks />
      <Industries />
      <Impact />
      <Leadership />
      <News />
      <Faq />
      <FinalCta />
    </SiteShell>
  );
}
