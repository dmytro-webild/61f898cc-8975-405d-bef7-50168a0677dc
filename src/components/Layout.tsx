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
                imageSrc="https://storage.googleapis.com/webild/users/user_3O8Nu58RErk07TwgvK5OwOYQQWP/uploaded-1798553721749-hmrsr0k7.jpg"
                brand="FILMEUNDSO"
                columns={[
                  {
                    title: "Company",
                    items: [
                      { label: "About", href: "#" },
                      { label: "Careers", href: "#" },
                      { label: "Press", href: "#" },
                    ],
                  },
                  {
                    title: "Services",
                    items: [
                      { label: "Diagnostics", href: "#services" },
                      { label: "Foto", href: "#foto" },
                      { label: "Das sind wir", href: "#das-sind-wir" },
                      { label: "Referenzen", href: "#referenzen" },
                    ],
                  },
                  {
                    title: "Resources",
                    items: [
                      { label: "Contact", href: "#contact" },
                    ],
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
