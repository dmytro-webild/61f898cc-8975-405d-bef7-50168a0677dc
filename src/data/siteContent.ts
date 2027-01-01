import type { SpatialCardItem } from "@/components/showcase/SpatialCardSlider";
import type { ExpandingPanelItem } from "@/components/animation/ExpandingPanelSlider";
import type { TeamFlipMember } from "@/components/sections/about/TeamFlipSection";
import type { ParticleBentoItem } from "@/components/showcase/ParticleBento";

export const FILM_ITEMS: SpatialCardItem[] = [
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
];

export type PhotoGalleryImage = {
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  caption?: string;
};

export type PhotoChapter = {
  slug: string;
  title: string;
  coverImageSrc: string;
  coverImageAlt: string;
  coverImagePosition?: string;
  images: PhotoGalleryImage[];
};

export const PHOTO_CHAPTERS: PhotoChapter[] = [
  {
    slug: "travel",
    title: "Travel",
    coverImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908463-nhc0cxop.jpg",
    coverImageAlt: "Frau mit Kamera auf einer Dachterrasse mit Blick über die Dächer von Paris und die Opéra Garnier",
    coverImagePosition: "35% 50%",
    images: [
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908463-nhc0cxop.jpg",
        imageAlt: "Frau mit Kamera auf einer Dachterrasse mit Blick über die Dächer von Paris und die Opéra Garnier",
        imagePosition: "35% 50%",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581791090-uwmx3e94.jpg",
        imageAlt: "Badegäste am dunklen Stein- und Sandstrand vor mächtigen, steilen Küstenklippen und blauem Meer unter klarem Himmel",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581791091-spyd2xk5.jpg",
        imageAlt: "Sonniger Küstenort mit Palmen, pink blühender Bougainvillea an einer weissen Mauer und schroffen Felsklippen am Meer unter blauem Himmel",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581791093-hczvgk2x.jpg",
        imageAlt: "Mitzieher-Aufnahme eines Radfahrers mit Umhängetasche auf einer städtischen Strasse mit Tramgleisen vor weissen Fassaden und einem Café",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581791094-wrn36sug.jpg",
        imageAlt: "Zwei junge Männer auf einer Dachterrasse im Vordergrund mit Blick über die Dächer von Paris auf den Eiffelturm",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581791096-lpain5po.jpg",
        imageAlt: "Reisefotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581934297-o6q5hzuk.jpg",
        imageAlt: "Junger Mann in schwarzer Lederjacke und hellblauen Jeans lehnt mit verschränkten Armen an einer niedrigen Mauer vor weissen Rosen und dichtem Grün im Abendlicht",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581934299-31ki5g0i.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme eines jungen Mannes in weissem Tanktop und Jogginghose auf einer sonnigen, gefliesten Dachterrasse vor hellen Gebäuden und Antennen",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581934300-e1b7ln2d.jpg",
        imageAlt: "Blick über die grauen Zinkdächer und Schornsteine von Paris mit einem Backsteinkamin im Vordergrund unter klarem blauem Himmel",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581934300-3u1lo2um.jpg",
        imageAlt: "Blick vom Eiffelturm über die Pont d'Iéna und die Seine auf die Gärten und das Palais de Chaillot am Trocadéro mit der Skyline von La Défense im Hintergrund",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581934302-gndry2gw.jpg",
        imageAlt: "Reisefotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798582040095-sroezm0t.jpg",
        imageAlt: "Dunkler klassischer Porsche 911 SC in einer ruhigen Pariser Strasse vor hellen Altbaufassaden und einem grossen dunkelgrünen Holztor",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798582040096-ambx71zk.jpg",
        imageAlt: "Paar auf einer hellen Terrasse am Geländer mit Blick im Abendlicht über eine auf einem Hügel gelegene Altstadt mit Kuppelkirche",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798582040098-3t7naesk.jpg",
        imageAlt: "Rotes Motorrad an einer italienischen Tankstelle neben einem Mann, der auf einer niedrigen Mauer sitzt",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798582040099-3h8apj9t.jpg",
        imageAlt: "Junger Mann in schwarzer Lederjacke, weissem T-Shirt und Jeans-Shorts bei Sonnenuntergang auf einer felsigen Küste über dem Meer",
      },
    ],
  },
  {
    slug: "sport",
    title: "Sport",
    coverImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908464-rrz7ouag.jpg",
    coverImageAlt: "Drei Fussballspieler beim Vorbereiten vor dem Gebäude des C.F. L'Alfàs del Pi, einer bindet orangefarbene Fussballschuhe",
    images: [
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908464-rrz7ouag.jpg",
        imageAlt: "Drei Fussballspieler beim Vorbereiten vor dem Gebäude des C.F. L'Alfàs del Pi, einer bindet orangefarbene Fussballschuhe",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581017460-5dl7f3e1.jpg",
        imageAlt: "Fussballspieler in orangefarbenem Trikot und schwarzer Hose im Training mit Bällen auf einem sonnigen Kunstrasenplatz vor Tor, Palmen und Bergen",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581017463-ozetjd8y.jpg",
        imageAlt: "Tätowierter Mann mit Cap und blauem T-Shirt hockt konzentriert auf der weissen Seitenlinie eines Fussballplatzes unter bewölktem Himmel",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581017463-q858x51j.jpg",
        imageAlt: "Fussballspieler in schwarzen und weissen Trikots während eines Spiels auf einem Kunstrasenplatz vor Gebäuden und Palmen",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581017464-cyydmoht.jpg",
        imageAlt: "Volleyballspieler in roten Trikots beim Spiel in einer Sporthalle mit Holzdecke, ein Spieler springt im Angriff am Netz hoch",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798581017466-sujswu0z.jpg",
        imageAlt: "Sportfotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
      },
    ],
  },
  {
    slug: "bw",
    title: "B&W",
    coverImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908465-fz29lmfp.jpg",
    coverImageAlt: "Schwarz-Weiss-Aufnahme des Eiffelturms und der Seine durch ein Zugfenster in Paris",
    coverImagePosition: "50% 35%",
    images: [
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908465-fz29lmfp.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme des Eiffelturms und der Seine durch ein Zugfenster in Paris",
        imagePosition: "50% 35%",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579506550-9slmcvnl.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme eines Mannes in dunklem Pullover, der über eine Wiese vor einem Waldrand an schwebenden Luftballons vorbeigeht",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579506552-kttqqo4a.jpg",
        imageAlt: "Schwarz-Weiss-Luftaufnahme durch ein Flugzeugfenster mit Tragfläche im Vordergrund über einer von Lichtstrahlen beschienenen Küsten- und Seenlandschaft",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579506552-64boum52.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme einer Frau mit Hochsteckfrisur und Creolen im Profil in einem Strassencafé vor historischen Fassaden am Abend",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579506553-yfg774ps.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme eines Paares auf einem Balkon, das sich küsst, mit Blick über eine schmale Strasse zwischen alten Häusern",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579506554-gs8iczk8.jpg",
        imageAlt: "Schwarz-Weiss-Fotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579706794-gjj3yk45.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme einer Frau auf einem Balkon mit Blick über eine belebte, regennasse Stadtstrasse mit Autos und Häusern",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579706796-p1lir52q.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme eines Fussballspielers mit der Rückennummer 26 am Ball auf dem Rasen vor einer überdachten Stadiontribüne",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579706797-vciveyt0.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme von Musikern beim Spielen von Schwyzerörgeli in einem rustikalen Holzraum",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579706798-d2smt8ze.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme eines lächelnden Fussballspielers inmitten einer feiernden Menschenmenge vor einem historischen Rathaus mit Uhr",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579706799-cxrqeink.jpg",
        imageAlt: "Schwarz-Weiss-Fotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579993853-mbk09jr7.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme vom Eiffelturm hinunter auf den Platz mit langen Schatten der Besucher, eingerahmt von der Eisenkonstruktion",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579993855-g675oa6o.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme des Eiffelturms mit bewegungsunscharfen Passanten im Vordergrund auf der Terrasse am Trocadéro",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579993856-v01hsdty.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme eines Mannes in weissem T-Shirt und Sonnenbrille mit verschränkten Armen auf einem Stein in einem dunklen Waldbach",
      },
    ],
  },
  {
    slug: "portraits",
    title: "Portraits",
    coverImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908466-cwze9ler.jpg",
    coverImageAlt: "Junger Mann mit Mütze und dunklem Strickpullover am Strand bei Sonnenuntergang vor Dünen",
    images: [
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798554908466-cwze9ler.jpg",
        imageAlt: "Junger Mann mit Mütze und dunklem Strickpullover am Strand bei Sonnenuntergang vor Dünen",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798580683534-ro9hidb0.jpg",
        imageAlt: "Junger Mann in dunkelblau-weiss gestreiftem Strickpullover sitzt im warmen Gegenlicht des Sonnenuntergangs auf einer Mauer mit Blick über Häuser und Bäume",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798580683535-9c86mmsc.jpg",
        imageAlt: "Frau in silberner Steppweste und gelbgrünem Langarmshirt steht vor einem rosafarbenen Papierhintergrund auf einer Wiese vor einem dunklen Waldrand",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798580683536-gcc66hbq.jpg",
        imageAlt: "Gruppe junger Männer in Tarnanzügen, Schutzwesten und Paintball-Masken draussen auf einem Feld vor einem Zaun unter bewölktem Himmel",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798580683537-2665ic2u.jpg",
        imageAlt: "Junger Mann mit Mütze und dunklem Strickpullover mit PARIS-Aufschrift steht mit ausgebreiteten Armen und geschlossenen Augen am Kieselstrand im warmen Abendlicht",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798580683537-q0sghgn8.jpg",
        imageAlt: "Portraitfotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
      },
    ],
  },
  {
    slug: "technik",
    title: "Technik",
    coverImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798555278394-ajtsjvbj.jpg",
    coverImageAlt: "Ein SWISS-Passagierflugzeug beim Start von der Rollbahn in den nebligen Himmel",
    coverImagePosition: "50% 55%",
    images: [
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798555278394-ajtsjvbj.jpg",
        imageAlt: "Ein SWISS-Passagierflugzeug beim Start von der Rollbahn in den nebligen Himmel",
        imagePosition: "50% 55%",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798580098197-2m9p8xrh.jpg",
        imageAlt: "Rot-weisses Kleinflugzeug mit Schweizer Kreuz am Leitwerk und geöffnetem Cockpit auf dem Flugplatz vor Bergen, fotografiert aus einem Hangar",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798580098199-dc8uregx.jpg",
        imageAlt: "Detailaufnahme der braunen Ledersitze im offenen Cockpit eines Kleinflugzeugs mit Blick auf die Rollbahn und grüne Berge",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798580098200-xrq9tavn.jpg",
        imageAlt: "Aufnahme aus dem Cockpit während des Fluges über den Wolken und Alpen mit zwei Personen mit Headsets vor dem Instrumentenbrett",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798580335518-2gebodr4.jpg",
        imageAlt: "Reihe geparkter SUVs mit einem dunkelgrünen Land Rover Defender im Vordergrund vor dem beleuchteten Glas-Showroom der garage burri ag in der Dämmerung",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798580889870-aukpuayy.jpg",
        imageAlt: "Blick aus dem Flugzeugfenster über die Tragfläche mit orangefarbenem easyJet-Winglet auf ein Flughafengelände, eine Ortschaft und bewaldete Hügel unter blauem Himmel",
      },
    ],
  },
  {
    slug: "hochzeiten",
    title: "Hochzeiten",
    coverImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798555278396-6i73mv1z.jpg",
    coverImageAlt: "Hochzeitsfotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
    images: [
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798555278396-6i73mv1z.jpg",
        imageAlt: "Hochzeitsfotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579065589-rhtpckv4.jpg",
        imageAlt: "Detailaufnahme einer Braut im weissen Spitzenkleid mit weissem Brautstrauss und Schleierkraut, eingehakt beim Bräutigam im dunklen Anzug",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579065592-lxxzb8pg.jpg",
        imageAlt: "Nahaufnahme einer Braut im weissen Spitzenkleid, die ihren weissen Brautstrauss mit Schleifenband in den Händen hält",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579065594-42jpgqzc.jpg",
        imageAlt: "Brautpaar blickt sich auf einem Balkon im warmen Gegenlicht der untergehenden Sonne vor Bäumen und Hügeln lächelnd an",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579065595-8o4psr4n.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme eines jubelnden Brautpaars mit erhobenen Händen, das zwischen applaudierenden Gästen und Seifenblasen hindurchgeht",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579065596-9fz5twdn.jpg",
        imageAlt: "Hochzeitsfotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579194120-zwglvcjo.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme des Brautpaars beim gemeinsamen Anschneiden der Hochzeitstorte unter Lichterketten am Abend",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579194121-mor3jsjg.jpg",
        imageAlt: "Brautpaar küsst sich unter einem dichten grünen Blätterdach neben einer niedrigen Natursteinmauer",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579194122-i3mx38bs.jpg",
        imageAlt: "Schwarz-Weiss-Aufnahme des Brautpaars während der kirchlichen Trauung vor Buntglasfenstern, aufgenommen durch eine Harfe im Vordergrund",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579194123-v8gtv6eq.jpg",
        imageAlt: "Braut im rückenfreien weissen Kleid mit langer Schleppe und Bräutigam im grauen Anzug gehen eingehakt über einen sonnigen Kieshof vor historischen Mauern",
      },
      {
        imageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798579194124-n56xp35v.jpg",
        imageAlt: "Hochzeitsfotografie aus dem Portfolio von FILMEUNDSO MULTIMEDIA",
      },
    ],
  },
];

export const PHOTO_ITEMS: ExpandingPanelItem[] = PHOTO_CHAPTERS.map((chapter) => ({
  title: chapter.title,
  href: `/fotos/${chapter.slug}`,
  linkLabel: "Galerie ansehen",
  imageSrc: chapter.coverImageSrc,
  imageAlt: chapter.coverImageAlt,
  imagePosition: chapter.coverImagePosition,
}));

export const TEAM_MEMBERS: TeamFlipMember[] = [
  {
    id: "blerton",
    name: "Blerton ",
    role: "Kamera - EDIT - Admin",
    frontImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798572991871-1nsxs89m.jpg",
    frontImageAlt: "Blerton lächelnd im rosa-weiss gestreiften Hemd mit einem schwarzen Stativ vor einer Steinmauer und einer dunklen Holztür",
    backImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798572991873-teukjj97.jpg",
    backImageAlt: "Blerton im weissen Hemd mit Kamera und Blitz am Abendevent beim Essen eines Stücks Wassermelone vor Lichterketten",
    bio: [
      "Ich bin Blerton Tafili, 25 Jahre alt und habe seit 2023 eine Kamera in der Hand. Mich begeistert die Verbindung von Kreativität und Technik. Sowohl hinter der Kamera als auch im Schnitt probiere ich gerne Neues aus.",
      "Lieblinglied – Sdi Sa Here, Erno und Lluni",
    ],
  },
  {
    id: "noah",
    name: "Noah ",
    role: "Kamera - schnitt - design",
    frontImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798814720404-m7bzz8yl.jpg",
    frontImageAlt: "Noah mit schwarzer Cap, weissem Kurzarmhemd und Halskette vor einer bunten Graffiti-Wand und einem weissen Fensterladen mit Stoffbändern",
    backImageSrc: "https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798814720401-xpzg9knw.jpg",
    backImageAlt: "Noah in gestreiftem Hemd und schwarzer Hose mit Sonnenbrille auf dem Kopf, auf dem Holzboden vor einem geöffneten Fenster mit Blick ins Grüne, neben Kamera und Glas",
    backImagePosition: "50% 60%",
    bio: [
      "Ich bin Noah Urfer, 25 Jahre alt und beschäftige mich seit 2017 mit Kameras. In dieser Zeit habe ich mir viel Wissen angeeignet, welches ich gerne teile.",
      "Lieblingslied - Wanted, Pt. 2 Nevelle Viracocha",
    ],
  },
];

export const CLIENT_REFERENCES: ParticleBentoItem[] = [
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
  {
    title: "Hovelit AG",
    href: "https://www.hovelit.ch",
    shape: "hovelit",
  },
  {
    title: "Team Graf",
    href: "https://www.teamgraf.ch",
    shape: "teamgraf",
  },
];
