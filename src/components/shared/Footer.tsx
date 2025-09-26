'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <section
      className="pb-10"
      style={{
        background: "rgba(139, 84, 48, 1)",
      }}
    >
      <div className="container">
        {/* Footer Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 py-10 text-white">
          <div>
            <Image
              src="/assets/images/white-logo.png"
              alt="Logo"
              width={240}
              height={60}
              className="h-auto w-32 sm:w-40 md:w-60"
            />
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

          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 md:mb-6">
              Quick Links
            </h2>
            <ul className="space-y-1 text-base md:text-lg 4xl:text-xl">
              <li className="mb-2">
                <Link href="#">About</Link>
              </li>
              <li className="mb-2">
                <Link href="#">Brands</Link>
              </li>
              <li className="mb-2">
                <Link href="#">Contacts</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 md:mb-6">
              Contacts
            </h2>
            <p className="text-base md:text-lg 4xl:text-xl mb-2">Mumbai, 711482</p>
            <p className="text-base md:text-lg 4xl:text-xl mb-2">Ph- 98765 43210</p>
            <p className="text-base md:text-lg 4xl:text-xl mb-2">Email- info@sakshamfoods.com</p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 md:mb-6">
              Legal
            </h2>
            <ul className="space-y-1 text-base md:text-lg 4xl:text-xl">
              <li className="mb-2">
                <Link href="#">Privacy Policy</Link>
              </li>
              <li className="mb-2">
                <Link href="#">Terms</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white pt-4 text-center text-base md:text-lg 4xl:text-xl">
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