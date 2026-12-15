import { forwardRef, memo, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import FuzzyCritterFooter from "@/components/ui/fuzzy-critter-footer";
import { selectFooterQuote } from "@/lib/footerQuotes";
import NewsletterSubscription from "./NewsletterSubscription";
import SocialLinks from "./SocialLinks";
import { useLayoutContext } from "@/contexts/LayoutContext";

interface FooterProps {
  persisted?: boolean;
}

const Footer = forwardRef<HTMLElement, FooterProps>(({ persisted }, ref) => {
  const { globalLayoutEnabled } = useLayoutContext();
  const [quote] = useState(selectFooterQuote);
  if (globalLayoutEnabled && !persisted) return null;

  return (
    <FuzzyCritterFooter
      rootRef={ref}
      name="SS. Tharan"
      featureTitle="Explore more unique features in my folio"
      quote={quote}
      signature="S.S.THARANEE"
      tagline="Creating innovative mechatronics solutions and advanced engineering designs — from robotics to automation systems."
      columns={[
        {
          title: "Explore",
          links: [
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
            { label: "Projects", href: "/projects" },
            { label: "Blog", href: "/blog" },
          ],
        },
        {
          title: "Discover",
          links: [
            { label: "New", href: "/new" },
            { label: "Gallery", href: "/gallery" },
            { label: "Skills", href: "/skills" },
            { label: "Services", href: "/services" },
          ],
        },
        {
          title: "Connect",
          links: [
            { label: "Contact", href: "/contact" },
            { label: "Testimonials", href: "/testimonials" },
            { label: "Industrial Projects", href: "/industrial-projects" },
          ],
        },
      ]}
      legal={[{ label: "Privacy & Terms", href: "/privacy" }]}
      copyright={`© ${new Date().getFullYear()} SS. Tharan`}
      brandContent={
        <div className="space-y-7">
          <a
            href="mailto:tharaneetharanss@gmail.com"
            className="fcf-link inline-flex items-center gap-2"
          >
            <Mail size={16} aria-hidden="true" />
            <span>tharaneetharanss@gmail.com</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <div>
            <p className="fcf-ct">Newsletter</p>
            <p className="fcf-tag mb-4">
              Get updates on new projects, blog posts, and engineering work.
            </p>
            <NewsletterSubscription />
          </div>
          <div>
            <p className="fcf-ct">Find me elsewhere</p>
            <SocialLinks iconSize={18} />
          </div>
        </div>
      }
    />
  );
});

Footer.displayName = "Footer";

export default memo(Footer);