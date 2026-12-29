import { Outlet } from 'react-router-dom';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import NavbarFloating from "@/components/ui/NavbarFloating";
import FooterSimpleMedia from "@/components/sections/footer/FooterSimpleMedia";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarFloating
                navItems={[
                  { name: "Film", href: "#services" },
                  { name: "Foto", href: "#foto" },
                  { name: "Das sind wir", href: "#das-sind-wir" },
                  { name: "Referenzen", href: "#referenzen" },
                ]}
                ctaButton={{ text: "Kontaktiere uns ", href: "#contact" }}
              />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterSimpleMedia
                id="contact"
                imageSrc="https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798553721749-hmrsr0k7.jpg"
                brand="FILMEUNDSO MULTIMEDIA"
                brandLogoSrc="https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798553857571-bbb8l077.png"
                menuItems={[
                  {
                    label: "Kontaktiere uns",
                    sublabel: "filmeundso@gmx.ch",
                    href: "mailto:filmeundso@gmx.ch",
                  },
                  {
                    label: "Instagram",
                    sublabel: "@filmeundso.ch",
                    href: "https://www.instagram.com/filmeundso.ch?fqnt=dWIzYTdjNmZiMGVv&utm_source=qr",
                  },
                  {
                    label: "YouTube",
                    sublabel: "@filmeundso-ch",
                    href: "https://www.youtube.com/channel/UCl44acoNxvw0TsI-ZQKlZGg",
                  },
                ]}
                copyright="© 2026 FILMEUNDSO. All rights reserved."
                links={[
                  { label: "Privacy Policy", href: "#" },
                  { label: "Terms of Service", href: "#" },
                ]}
              />
    </StyleProvider>
  );
}
