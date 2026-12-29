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
                logo="FILMEUNDSO"
                logoClassName="text-[length:calc(var(--text-xl)/2)]"
                navItems={[
                  { name: "Services", href: "#services" },
                  { name: "How It Works", href: "#how-it-works" },
                  { name: "Pricing", href: "#pricing" },
                  { name: "Journal", href: "#blog" },
                  { name: "FAQ", href: "#faq" },
                ]}
                ctaButton={{ text: "Apply Now", href: "#contact" }}
              />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterSimpleMedia
                imageSrc="https://storage.googleapis.com/webild/default/templates/health-optimization/hero.webp"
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
                      { label: "Protocols", href: "#how-it-works" },
                      { label: "Pricing", href: "#pricing" },
                    ],
                  },
                  {
                    title: "Resources",
                    items: [
                      { label: "Journal", href: "#blog" },
                      { label: "FAQ", href: "#faq" },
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
