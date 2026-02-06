
import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

interface SubSection {
  title: string;
  cta?: string;
}

interface Section {
  id: number;
  title: string;
  slug: string;
  image?: string;
  shortDescription?: string;
  subsections?: SubSection[];
}

interface FooterProps {
  data: Section[];
}

const Footer = ({ data }: FooterProps) => {
  if (!data || !Array.isArray(data)) return null;


  const logoSection = data.find((s) => s.slug === 'footer-logo-2');

  const quickLinks = data.find((s) => s.slug === 'quick-links-2');

  const contacts = data.find((s) => s.slug === 'contacts-2');

  const legal = data.find((s) => s.slug === 'legal-2');

  return (
    <section
      className="pb-10"
      style={{
        background: 'rgba(139, 84, 48, 1)',
      }}
    >
      <div className="container">
        {/* Footer Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 py-10 text-white">

          {/* Footer Logo */}
          <div>
            {logoSection?.image && (
              <Image
                src={logoSection.image}
                alt={logoSection.title || 'Footer Logo'}
                width={240}
                height={60}
                className="h-auto w-32 sm:w-40 md:w-60"
              />
            )}

            <div className="flex space-x-2 mt-4">
              {[Facebook, Linkedin, Instagram].map((Icon, idx) => (
                <Link
                  key={idx}
                  href="#"
                  className="bg-white rounded-full p-1 sm:p-2 transition-colors duration-300 hover:bg-secondary"
                >
                  <Icon className="text-secondary hover:text-white transition-colors duration-300 w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl 4xl:text-3xl! font-semibold mb-3 md:mb-6">
              {quickLinks?.title}
            </h2>
            <ul className="space-y-1 text-base md:text-lg 4xl:text-xl!">
              {quickLinks?.subsections?.map((link, idx) => (
                <li key={idx} className="mb-2">
                  <Link href={link.cta || '#'}>{link.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl 4xl:text-3xl! font-semibold mb-3 md:mb-6">
              {contacts?.title}
            </h2>
            {contacts?.shortDescription ? (
              <div
                className="text-base md:text-lg 4xl:text-xl! space-y-2"
                dangerouslySetInnerHTML={{ __html: contacts.shortDescription }}
              />
            ) : (
              <p>No contact info available.</p>
            )}
          </div>

          {/* Legal */}
          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl 4xl:text-3xl! font-semibold mb-3 md:mb-6">
              {legal?.title}
            </h2>
            <ul className="space-y-1 text-base md:text-lg 4xl:text-x!l">
              {legal?.subsections?.map((link, idx) => (
                <li key={idx} className="mb-2">
                  <Link href={link.cta || '#'}>{link.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white pt-4 text-center text-base md:text-lg 4xl:text-xl!">
          <p className="text-white">© 2025 SAKSHAM - All Rights Reserved.</p>
          <Link className="text-white" href="#">
            Powered by BlueHorse
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Footer;
