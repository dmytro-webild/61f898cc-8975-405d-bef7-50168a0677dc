import { StyleProvider } from "@/components/ui/StyleProvider";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import HeroOverlayStatistics from "@/components/sections/hero/HeroOverlayStatistics";
import FeaturesSpatialCarousel from "@/components/sections/features/FeaturesSpatialCarousel";
import FeaturesExpandingPanels from "@/components/sections/features/FeaturesExpandingPanels";
import TeamFlipSection, { type TeamFlipMember } from "@/components/sections/about/TeamFlipSection";
import ParticleBento, { type ParticleBentoItem } from "@/components/showcase/ParticleBento";

const TEAM_MEMBERS: TeamFlipMember[] = [
  {
    id: "blerton",
    name: "Blerton ",
    role: "Kamera, schnitt, Admin",
    frontImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798553208533-vy8ppgj5.jpg",
    frontImageAlt: "Blerton im hellen T-Shirt und dunkler Cargohose sitzend im warmen Gegenlicht auf einem Betonvorsprung",
    backImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798553208535-85oa4uni.jpg",
    backImageAlt: "Blerton in grauer Jacke beim Drehen im Freien mit einem Stift und einer transparenten Scheibe vor einer Filmkamera auf Stativ",
    bio: [
      "Ich bin seit 2024 dabei und offen für jedes Gespräch. Mit meinen albanischen Wurtseln habe ich oft eine anderen Blickwinkel auf den shot.",
      "Lieblingslied - Obsession Tayna",
    ],
  },
  {
    id: "noah",
    name: "Noah ",
    role: "Kamera, schnitt, design",
    frontImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798553478396-a7np0o1d.jpg",
    frontImageAlt: "Noah in schwarzer Daunenjacke mit weißem Umhängegurt auf einer Dachterrasse vor Altstadtdächern unter hellem Himmel mit zwei Vögeln",
    backImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798552891414-4349z6uh.jpg",
    backImageAlt: "Noah in blauer Trainingsjacke umarmt und küsst nachts seine Filmkamera mit 25mm-Objektiv",
    bio: [
      "Ich bin 25 Jahre alt und beschäftige mich seit 2017 mit allem was mit Kameras zu tun hat. ",
      "Lieblingslied - Wanted, Pt. 2 Nevelle Viracocha",
    ],
  },
];

const CLIENT_REFERENCES: ParticleBentoItem[] = [
  {
    title: "Mühle Hunziken",
    href: "https://www.muehlehunziken.ch",
    shape: "muehle-hunziken",
  },
  {
    title: "garage burri ag",
    href: "https://garage-burri.ch",
    shape: "garage-burri",
  },
  {
    title: "Trachsel Zeltner Architekten",
    href: "https://www.tzarch.ch",
    shape: "tz-architekten",
  },
  {
    title: "Stiftung Solina",
    href: "https://www.solina.ch/de/index.html",
    shape: "solina",
  },
  {
    title: "FC Hünibach",
    href: "https://www.fc-huenibach.ch",
    shape: "fc-huenibach",
  },
  {
    title: "LAB37 · Kan37",
    href: "https://www.kan37.ch/lab37",
    shape: "lab37",
  },
  {
    title: "Spital Thun",
    href: "https://www.spitalthun.ch/startseite-spital-sts-ag/ueber-uns",
    shape: "spital-thun",
  },
];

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
            primaryButton={{ text: "Was wir machen ", href: "#contact", variant: "liquid" }}
            secondaryButton={{ text: "Kontakt ", href: "#services", variant: "liquid" }}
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
          <FeaturesExpandingPanels
            textAnimation="slide-up"
            tag="Projekte"
            title="Fotos"
            items={[
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908463-nhc0cxop.jpg",
                imageAlt: "Frau mit Kamera auf einer Dachterrasse mit Blick über die Dächer von Paris und die Opéra Garnier",
                imagePosition: "35% 50%",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908464-rrz7ouag.jpg",
                imageAlt: "Drei Fussballspieler beim Vorbereiten vor dem Gebäude des C.F. L'Alfàs del Pi, einer bindet orangefarbene Fussballschuhe",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908465-fz29lmfp.jpg",
                imageAlt: "Schwarz-Weiss-Aufnahme des Eiffelturms und der Seine durch ein Zugfenster in Paris",
                imagePosition: "50% 35%",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908466-cwze9ler.jpg",
                imageAlt: "Junger Mann mit Mütze und dunklem Strickpullover am Strand bei Sonnenuntergang vor Dünen",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908467-06r8wrvb.jpg",
                imageAlt: "Fotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798555278391-9yembniu.jpg",
                imageAlt: "Schwarz-Weiss-Porträt eines lächelnden jungen Mannes mit Kopfhörer, der sich aus einem Zugfenster lehnt, mit Spiegelung in der Scheibe",
                imagePosition: "50% 45%",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798555278392-2d622gdm.jpg",
                imageAlt: "Sonnige Küstenstrasse mit Palmen, Meer, steilen Felsen im Hintergrund und violetten Bougainvillea-Blüten an einer weissen Mauer",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798555278393-wl2cub48.jpg",
                imageAlt: "Ein Paar in dunklen Jacken küsst sich in einer gepflasterten Gasse der Berner Altstadt mit Blick auf den Zytglogge-Turm",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798555278394-ajtsjvbj.jpg",
                imageAlt: "Ein SWISS-Passagierflugzeug beim Start von der Rollbahn in den nebligen Himmel",
                imagePosition: "50% 55%",
              },
              {
                imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798555278396-6i73mv1z.jpg",
                imageAlt: "Fotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
              },
            ]}
          />
        </div>

        <div id="das-sind-wir" data-section="das-sind-wir">
          <TeamFlipSection
            tag="Team"
            title="Das sind wir"
            textAnimation="slide-up"
            members={TEAM_MEMBERS}
          />
        </div>

        <div id="referenzen" data-section="referenzen">
          <ParticleBento
            tag="Kunden"
            title="Referenzen"
            textAnimation="slide-up"
            items={CLIENT_REFERENCES}
          />
        </div>

        
      </StyleProvider>
  );
}
