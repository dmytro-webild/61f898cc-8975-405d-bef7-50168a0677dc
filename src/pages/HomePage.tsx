import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroOverlayStatistics from "@/components/sections/hero/HeroOverlayStatistics";
import FeaturesSpatialCarousel from "@/components/sections/features/FeaturesSpatialCarousel";
import FeaturesAlternatingSplit from "@/components/sections/features/FeaturesAlternatingSplit";
import PricingHighlightedCards from "@/components/sections/pricing/PricingHighlightedCards";
import BlogMediaCards from "@/components/sections/blog/BlogMediaCards";
import FaqSimple from "@/components/sections/faq/FaqSimple";

export default function HomePage() {
  return (
<StyleProvider siteBackground="none" heroBackground="none" buttonVariant="magnetic">
        <SiteBackgroundSlot />

        

        <div id="hero" data-section="hero">
          <HeroOverlayStatistics
            textAnimation="slide-up"
            title="FILMEUNDSO MULTIMEDIA"
            titleLogoSrc="https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798522610631-wyx3pkbb.png"
            description=""
            primaryButton={{ text: "Was wir machen ", href: "#contact" }}
            secondaryButton={{ text: "Kontakt ", href: "#services" }}
          />
        </div>

        <div id="services" data-section="services">
          <FeaturesSpatialCarousel
            textAnimation="slide-up"
            tag="Projekte"
            title="Filme "
            description=""
            items={[
              {
                title: "Baschi - Mühle Hunziken",
                description: "",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798537981132-778rco0n.png",
                imageAlt: "Baschi live auf der Bühne in der Mühle Hunziken mit Cowboyhut und Mikrofon im warmen Bühnenlicht",
                embedUrl: "https://www.instagram.com/reel/DhK_mFpR7-9/embed/",
                externalUrl: "https://www.instagram.com/reel/DhK_mFpR7-9/?knvt=MXVtenNsYmw2cWNjZg==",
              },
              {
                title: "Marte - Lanzarote",
                description: "",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798539175547-ogl0t92g.png",
                imageAlt: "Marte lehnt sich aus dem Autofenster auf einer Straße durch die Vulkanlandschaft von Lanzarote im warmen Gegenlicht",
                embedUrl: "https://www.youtube.com/embed/KEIm31OUY5w?autoplay=1&rel=0",
                externalUrl: "https://youtu.be/KEIm31OUY5w",
                externalLabel: "YouTube",
                embedAspect: "video",
              },
              {
                title: "Lena-Lisa & Nick Mellow - FARBE",
                description: "",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798540193164-jv87utun.png",
                imageAlt: "Eine Person läuft mit bunten Ballons über eine grüne Wiese unter weitem blauem Himmel mit feinen Wolken",
                embedUrl: "https://www.youtube.com/embed/WmZsxvUpywg?autoplay=1&rel=0",
                externalUrl: "https://youtu.be/WmZsxvUpywg",
                externalLabel: "YouTube",
                embedAspect: "video",
              },
              {
                title: "Symphony of Life",
                description: "",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798543442722-lh5k5436.png",
                imageAlt: "Ein lächelnder Mann mit runder Brille im Studio vor einem Kondensatormikrofon im warmen orangefarbenen und blauen Licht",
                embedUrl: "https://www.youtube.com/embed/UceGI6JWMfc?autoplay=1&rel=0",
                externalUrl: "https://youtu.be/UceGI6JWMfc",
                externalLabel: "YouTube",
                embedAspect: "video",
              },
              {
                title: "Lena-Lisa - HORIZONT",
                description: "",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798548218156-1sh2zk5d.jpg",
                imageAlt: "Rosa Seerosenblüten zwischen grünen Seerosenblättern auf ruhigem, dunklem Wasser",
                embedUrl: "https://www.youtube.com/embed/YxKDQwhIZF0?autoplay=1&rel=0",
                externalUrl: "https://youtu.be/YxKDQwhIZF0",
                externalLabel: "YouTube",
                embedAspect: "video",
              },
              {
                title: "Lo & Leduc - Mühle Hunziken",
                description: "",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798548430130-k6xmt413.png",
                imageAlt: "Ein lächelnder Musiker von Lo & Leduc live auf der Bühne in der Mühle Hunziken in weißem Shirt mit Blumenmotiv im blauen Bühnenlicht vor dem Publikum",
                embedUrl: "https://www.instagram.com/reel/DfxdU8yvpBj/embed/",
                externalUrl: "https://www.instagram.com/reel/DfxdU8yvpBj/?gwpx=eG1xd3RkZ2pzaDBp",
              },
              {
                title: "Torino",
                description: "",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798548694832-6wl74815.jpg",
                imageAlt: "Eine Person in College-Jacke und Jeans läuft über einen belebten Flohmarkt in Turin vor einem weißen Lieferwagen und historischen Backsteingebäuden",
                embedUrl: "https://www.youtube.com/embed/3YKM2t9wKRY?autoplay=1&rel=0",
                externalUrl: "https://youtu.be/3YKM2t9wKRY",
                externalLabel: "YouTube",
                embedAspect: "video",
              },
              {
                title: "Garage Burri - Leapmotor B05",
                description: "",
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798547825085-un4c6phb.jpg",
                imageAlt: "Eine Hand hält eine schwarze Schlüsselkarte an den glänzend schwarzen Außenspiegel eines gelben Leapmotor B05 mit leuchtendem Blinker",
                embedUrl: "https://www.instagram.com/reel/DbSUhMGuGut/embed/",
                externalUrl: "https://www.instagram.com/reel/DbSUhMGuGut/?evlk=M3FiemdmMXlrZDE1",
              },
            ]}
          />
        </div>

        <div id="how-it-works" data-section="how-it-works">
          <FeaturesAlternatingSplit
            textAnimation="slide-up"
            tag="How It Works"
            title="From Data to Dominance in 3 Steps"
            description="Most clinics treat symptoms. We reverse-engineer your biology — then build the protocol that rewrites it."
            items={[
              {
                title: "We Map Your Biology",
                description: "It starts with the most comprehensive diagnostic panel in the industry. Over 80 biomarkers, genetic predispositions, and lifestyle factors — analyzed by our clinical team to find what's actually holding you back.",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/health-optimization/split/split-1.webp",
              },
              {
                title: "We Build Your Protocol",
                description: "No templates. No generic advice. Your data feeds a personalized optimization plan — covering hormones, nutrition, supplementation, sleep, and recovery — all calibrated to your unique biology.",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/health-optimization/split/split-2.webp",
              },
              {
                title: "We Track & Adapt",
                description: "Your body changes. Your protocol should too. We monitor your biomarkers in real time, adjusting interventions as you progress — so you never plateau and results keep compounding.",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/health-optimization/split/split-3.webp",
              },
            ]}
          />
        </div>

        <div id="pricing" data-section="pricing">
          <PricingHighlightedCards
            textAnimation="slide-up"
            tag="Pricing"
            title="Invest in the Only Body You've Got"
            description="No hidden fees. No insurance games. Just transparent pricing for people serious about their health."
            plans={[
              {
                tag: "Baseline",
                price: "$497",
                description: "One-time diagnostic deep dive",
                features: [
                  "80+ biomarker blood panel",
                  "Body composition analysis",
                  "1-on-1 physician review",
                  "Personalized report & action plan",
                  "Follow-up Q&A session",
                ],
                primaryButton: { text: "Get Started", href: "#contact" },
              },
              {
                tag: "Performance",
                price: "$297/mo",
                description: "Ongoing optimization protocol",
                highlight: "Most Popular",
                features: [
                  "Everything in Baseline",
                  "Quarterly biomarker re-testing",
                  "Custom supplement protocol",
                  "Hormone optimization program",
                  "Priority physician access",
                  "Real-time progress dashboard",
                ],
                primaryButton: { text: "Start Optimizing", href: "#contact" },
              },
              {
                tag: "Elite",
                price: "$597/mo",
                description: "Full-spectrum longevity program",
                features: [
                  "Everything in Performance",
                  "Monthly IV therapy sessions",
                  "Peptide & NAD+ protocols",
                  "Genetic analysis & epigenetic tracking",
                  "Dedicated health concierge",
                  "Same-day physician access",
                ],
                primaryButton: { text: "Contact Us", href: "#contact" },
              },
            ]}
          />
        </div>

        <div id="blog" data-section="blog">
          <BlogMediaCards
            textAnimation="slide-up"
            tag="Journal"
            title="The Science Behind the Protocol"
            description="Deep dives into the research, methods, and breakthroughs driving modern health optimization."
            items={[
              {
                category: "Longevity",
                title: "Why Your Biological Age Matters More Than Your Birthday",
                excerpt: "Chronological age is a number. Biological age is a verdict. Here's how we measure — and reverse — the difference.",
                authorName: "Dr. Sarah Chen",
                authorImageSrc: "https://randomuser.me/api/portraits/women/44.jpg",
                date: "May 12, 2026",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/health-optimization/features/feature-1.webp?_wi=2",
                href: "#",
              },
              {
                category: "Hormones",
                title: "The Cortisol Trap: Why High Performers Burn Out",
                excerpt: "Your stress response was designed for survival, not quarterly targets. We break down the hormone loop that's stealing your edge.",
                authorName: "Dr. James Okafor",
                authorImageSrc: "https://randomuser.me/api/portraits/men/32.jpg",
                date: "May 5, 2026",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/health-optimization/features/feature-2.webp?_wi=2",
                href: "#",
              },
              {
                category: "Nutrition",
                title: "Metabolic Flexibility: The Biomarker Nobody Talks About",
                excerpt: "The ability to switch between fuel sources is the single best predictor of metabolic health. Most people have lost it. Here's how to get it back.",
                authorName: "Dr. Mia Torres",
                authorImageSrc: "https://randomuser.me/api/portraits/women/68.jpg",
                date: "Apr 28, 2026",
                imageSrc: "https://storage.googleapis.com/webild/default/templates/health-optimization/features/feature-3.webp?_wi=2",
                href: "#",
              },
            ]}
          />
        </div>

        <div id="faq" data-section="faq">
          <FaqSimple
            textAnimation="slide-up"
            tag="FAQ"
            title="Questions We Get Asked a Lot"
            description="Straight answers. No medical jargon. No runaround."
            items={[
              {
                question: "How is this different from my regular doctor?",
                answer: "Your doctor treats disease. We optimize health. We test 5x more biomarkers, spend 10x more time with you, and build protocols designed to push you toward peak performance — not just keep you out of the hospital.",
              },
              {
                question: "Do I need to be sick to benefit from this?",
                answer: "Not at all. Most of our clients feel 'fine' when they walk in. The bloodwork tells a different story. We catch what standard checkups miss — declining hormones, nutrient gaps, inflammatory markers — before they become problems.",
              },
              {
                question: "How quickly will I see results?",
                answer: "Most clients report noticeable improvements in energy, sleep, and mental clarity within 4–6 weeks. Biomarker-level changes typically show up at your first quarterly retest. The longer you stay on protocol, the more the results compound.",
              },
              {
                question: "Is this covered by insurance?",
                answer: "We operate outside the insurance model intentionally. Insurance incentivizes sick care, not optimization. Our pricing is transparent and all-inclusive — no surprise bills, no prior authorizations, no waiting for approvals.",
              },
              {
                question: "What happens during my first visit?",
                answer: "We draw a comprehensive blood panel (80+ biomarkers), perform a body composition analysis, and sit down for a 1-on-1 deep dive into your health history, goals, and lifestyle. You leave with a full report and an actionable protocol within 7 days.",
              },
              {
                question: "Can I do this remotely?",
                answer: "Yes. We partner with labs nationwide for blood draws, and all physician consultations can be done via video. Your dashboard and protocols are fully digital. Geography shouldn't be a barrier to optimization.",
              },
            ]}
          />
        </div>

        
      </StyleProvider>
  );
}
