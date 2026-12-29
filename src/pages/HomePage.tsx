import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroOverlayStatistics from "@/components/sections/hero/HeroOverlayStatistics";
import FeaturesSpatialCarousel from "@/components/sections/features/FeaturesSpatialCarousel";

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

        <div id="foto" data-section="foto">
          <FeaturesSpatialCarousel
            textAnimation="slide-up"
            tag="Projekte"
            title="Foto"
            description=""
            items={[
              {
                title: "Fotoprojekt 1",
                description: "",
                imageSrc: "photo://concert stage live music photography moody lighting",
                imageAlt: "Platzhalterbild für Fotoprojekt 1 – Konzertfotografie",
              },
              {
                title: "Fotoprojekt 2",
                description: "",
                imageSrc: "photo://editorial portrait photography dramatic natural light",
                imageAlt: "Platzhalterbild für Fotoprojekt 2 – Porträtfotografie",
              },
              {
                title: "Fotoprojekt 3",
                description: "",
                imageSrc: "photo://cinematic alpine mountain landscape sunset photography",
                imageAlt: "Platzhalterbild für Fotoprojekt 3 – Landschaftsfotografie",
              },
              {
                title: "Fotoprojekt 4",
                description: "",
                imageSrc: "photo://street photography urban night neon reflections",
                imageAlt: "Platzhalterbild für Fotoprojekt 4 – Street-Fotografie",
              },
              {
                title: "Fotoprojekt 5",
                description: "",
                imageSrc: "photo://automotive car detail photography moody studio",
                imageAlt: "Platzhalterbild für Fotoprojekt 5 – Autofotografie",
              },
              {
                title: "Fotoprojekt 6",
                description: "",
                imageSrc: "photo://behind the scenes film camera crew production set",
                imageAlt: "Platzhalterbild für Fotoprojekt 6 – Behind-the-Scenes-Fotografie",
              },
              {
                title: "Fotoprojekt 7",
                description: "",
                imageSrc: "photo://architectural minimalist concrete building photography",
                imageAlt: "Platzhalterbild für Fotoprojekt 7 – Architekturfotografie",
              },
            ]}
          />
        </div>

        
      </StyleProvider>
  );
}
