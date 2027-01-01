import { ArrowUpRight } from "lucide-react";
import { useButtonClick } from "@/hooks/useButtonClick";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

type FooterLink = {
  label: string;
  sublabel?: string;
  href?: string;
  onClick?: () => void;
  newTab?: boolean;
};

type FooterColumn = {
  title: string;
  items: FooterLink[];
};

const FooterLinkItem = ({ label, href, onClick }: FooterLink) => {
  const handleClick = useButtonClick(href, onClick);

  return (
    <button
      onClick={handleClick}
      className="text-base text-primary-cta-text hover:opacity-75 transition-opacity cursor-pointer"
    >
      {label}
    </button>
  );
};

const FooterMenuLinkItem = ({ label, sublabel, href, onClick }: FooterLink) => {
  const handleClick = useButtonClick(href, onClick);
  const className =
    "group flex items-center justify-between py-2.5 w-full text-left text-primary-cta-text cursor-pointer";
  const content = (
    <>
      <span className="flex flex-col gap-0.5 group-hover:ml-2 transition-[margin] duration-300">
        <span className="text-lg md:text-xl font-medium">{label}</span>
        {sublabel && (
          <span className="text-sm md:text-base opacity-80 group-hover:opacity-100 transition-opacity duration-300">
            {sublabel}
          </span>
        )}
      </span>
      <ArrowUpRight
        className="h-(--text-lg) md:h-(--text-xl) w-auto text-primary-cta-text opacity-80 group-hover:opacity-100 group-hover:rotate-45 group-hover:mr-2 transition-all duration-300 shrink-0"
        strokeWidth={2}
      />
    </>
  );

  if (href) {
    const isDirectProtocol = /^(mailto:|tel:)/.test(href);
    const isExternalLink = /^(https?:\/\/|www\.)/.test(href);
    return (
      <a
        href={href}
        target={isExternalLink ? "_blank" : undefined}
        rel={isExternalLink ? "noopener noreferrer" : undefined}
        onClick={isDirectProtocol || isExternalLink ? onClick : handleClick}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={handleClick} className={className}>
      {content}
    </button>
  );
};

const FooterBottomLink = ({ label, href, onClick, newTab }: FooterLink) => {
  const handleClick = useButtonClick(href, onClick);
  const className =
    "text-sm opacity-50 hover:opacity-75 transition-opacity cursor-pointer";

  if (href && newTab) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {label}
      </a>
    );
  }

  return (
    <button onClick={handleClick} className={className}>
      {label}
    </button>
  );
};

const FooterSimpleMedia = ({
  id,
  imageSrc,
  videoSrc,
  brand,
  brandLogoSrc,
  columns = [],
  menuItems,
  copyright,
  links,
}: ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never }) & {
  id?: string;
  brand: string;
  brandLogoSrc?: string;
  columns?: FooterColumn[];
  menuItems?: FooterLink[];
  copyright: string;
  links: FooterLink[];
}) => {
  return (
    <footer data-section="footer" aria-label="Site footer" className="relative w-full pt-20 bg-background overflow-hidden">
      <div className="w-full aspect-square md:aspect-16/6 mask-fade-top-long">
        <ImageOrVideo
          imageSrc={imageSrc}
          videoSrc={videoSrc}
          className="w-full h-full object-cover rounded-none!"
        />
      </div>

      <div id={id} className="w-full py-15 primary-button text-primary-cta-text">
        <div className="w-content-width mx-auto">
          <div className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between items-start md:items-center mb-10">
            {brandLogoSrc ? (
              <h2 aria-label={brand} className="w-48 sm:w-56 md:w-64 shrink-0 md:self-center">
                <span className="relative block w-full overflow-hidden aspect-[814/173]">
                  <img
                    src={brandLogoSrc}
                    alt={brand}
                    className="absolute left-1/2 top-1/2 w-[192.015%] h-auto max-w-none -translate-x-[50.064%] -translate-y-[51.056%] mix-blend-screen pointer-events-none select-none"
                  />
                </span>
              </h2>
            ) : (
              <h2 className="text-4xl font-semibold">{brand}</h2>
            )}

            {menuItems && menuItems.length > 0 ? (
              <div className="w-full md:w-72 lg:w-80">
                {menuItems.map((item, index) => (
                  <div key={item.label}>
                    <FooterMenuLinkItem
                      label={item.label}
                      sublabel={item.sublabel}
                      href={item.href}
                      onClick={item.onClick}
                    />
                    {index < menuItems.length - 1 && (
                      <div className="h-px bg-primary-cta-text/25" />
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full md:w-fit flex flex-wrap gap-y-10 md:gap-12">
                {columns.map((column) => (
                  <div key={column.title} className="w-1/2 md:w-auto flex flex-col items-start gap-3">
                    <h3 className="text-sm opacity-50 truncate">{column.title}</h3>
                    {column.items.map((item) => (
                      <FooterLinkItem key={item.label} label={item.label} href={item.href} onClick={item.onClick} />
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-8 border-t border-primary-cta-text/20">
            <span className="text-sm opacity-50">{copyright}</span>
            <div className="flex items-center gap-3">
              {links.map((link) => (
                <FooterBottomLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  onClick={link.onClick}
                  newTab={link.newTab}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSimpleMedia;
