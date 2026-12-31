
import CookieSettings from "@/components/CookieSettings";
import Link from "next/link";
import { LuMapPin } from "react-icons/lu";
import {
  FaWhatsapp,
  FaInstagram,
  FaPhoneAlt,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";
import { FaThreads, FaFacebookF } from "react-icons/fa6";
import { MdMail } from "react-icons/md";

const Footer = () => {
  return (
    <>
      <footer className="bg-[rgb(16,16,16)] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Logo + Tagline */}
            <div>
              <Link href="/" className="block text-2xl font-bold mb-4">
                Rakshak Command
              </Link>

              <p className="text-gray-300 text-sm">
                “Led by Ex-Servicemen and trusted across Jaipur, we deliver disciplined,
                24/7 protection for your home, business, and peace of mind.”
              </p>
            </div>

            {/* Useful Links */}
            <div>
              <h2 className="text-xl font-semibold mb-4">
                Useful Links
              </h2>

              <ul className="space-y-2">
                <li>
                  <Link href="/" className="hover:text-yellow-400">
                    Home
                  </Link>
                </li>

                <li>
                  <Link href="/about" className="hover:text-yellow-400">
                    About Us
                  </Link>
                </li>

                <li>
                  <Link href="/services" className="hover:text-yellow-400">
                    Services
                  </Link>
                </li>

                <li>
                  <Link href="/contact" className="hover:text-yellow-400">
                    Contact Us
                  </Link>
                </li>

                <li>
                  <Link href="/guards" className="hover:text-yellow-400">
                    Guards
                  </Link>
                </li>
                <li><Link href="/careers/security-guard-jobs-jaipur" className="hover:text-yellow-400">Careers</Link></li>
                <li><Link href="/knowledge" className="hover:text-yellow-400">Knowledge Centre</Link></li>
                <li><Link href="/privacy" className="hover:text-yellow-400">Privacy Notice</Link></li>
                <li><CookieSettings /></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-xl font-semibold mb-4">
                Contact Us
              </h2>

              <div className="flex flex-col space-y-3">

                {/* Google Maps Location */}
                <a
                  href="https://www.google.com/maps/place/Rakshak+Command+Security+Services/data=!4m2!3m1!1s0x396db3ecd1bf5973:0xbe1ac6a13a809fdc"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Rakshak Command location on Google Maps"
                  className="flex items-start hover:text-yellow-400"
                >
                  <LuMapPin className="w-9 h-9 mr-2 text-yellow-400 shrink-0" />

                  <span className="text-sm">
                    P.N.- 1, 2 Narayan Dham 3rd, Rani Colony, Niwaru Road,
                    Jhotwara, Jaipur
                  </span>
                </a>

                {/* Phone */}
                <a
                  href="tel:+918003001702"
                  aria-label="Call Rakshak Command"
                  className="flex items-center hover:text-yellow-400"
                >
                  <FaPhoneAlt className="w-4 h-4 mr-2 text-yellow-400 shrink-0" />
                  +91 8003001702
                </a>

                {/* Email */}
                <a
                  href="mailto:rakshakcommand@gmail.com"
                  aria-label="Email Rakshak Command"
                  className="flex items-center hover:text-yellow-400"
                >
                  <MdMail className="w-5 h-5 mr-2 text-yellow-400 shrink-0" />
                  rakshakcommand@gmail.com
                </a>

              </div>
            </div>

            {/* Social Media */}
            <div>
              <h2 className="text-xl font-semibold mb-4">
                Social Media
              </h2>

              <div className="flex flex-wrap items-center gap-4">

                {/* Facebook */}
                <a
                  href="https://www.facebook.com/profile.php?id=61576295347312"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rakshak Command on Facebook"
                  className="hover:text-blue-400 transition"
                >
                  <FaFacebookF className="w-6 h-6" />
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/918003001702?text=Hello%20Rakshak%20Command%20Security%20Team!"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Rakshak Command on WhatsApp"
                  className="hover:text-green-400 transition"
                >
                  <FaWhatsapp className="w-6 h-6" />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/rakshakcommand/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rakshak Command on Instagram"
                  className="hover:text-red-400 transition"
                >
                  <FaInstagram className="w-6 h-6" />
                </a>

                {/* Threads */}
                <a
                  href="https://www.threads.com/@rakshakcommand"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rakshak Command on Threads"
                  className="hover:opacity-80 transition"
                >
                  <FaThreads className="w-6 h-6" />
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@RakshakCommandSecurityServices"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rakshak Command on YouTube"
                  className="hover:text-red-600 transition"
                >
                  <FaYoutube className="w-6 h-6" />
                </a>

               {/* LinkedIn */}
<a
  href="https://www.linkedin.com/company/rakshak-command-security-services/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Rakshak Command on LinkedIn"
  className="text-white hover:text-blue-400 transition-colors duration-300"
>
  <FaLinkedin className="w-6 h-6" />
</a>

              </div>
            </div>

          </div>
        </div>
      {/* Bottom Bar */}
      <div className="w-full bg-[rgb(28,28,28)] text-center py-4">
        <p className="text-gray-300 text-sm">
          &copy; {new Date().getFullYear()}{" "}
          <Link href="/" className="text-yellow-400 hover:underline">
            Rakshak Command
          </Link>
          . All Rights Reserved.
        </p>
      </div>
      </footer>
    </>
  );
};

export default Footer;
