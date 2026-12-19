
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Home,
  Info,
  Briefcase,
  Users,
  MessageCircle,
  Image as ImageIcon,
} from "lucide-react";

const Header = () => {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/", icon: Home },
    { label: "About", path: "/about", icon: Info },
    { label: "Services", path: "/services", icon: Briefcase },
    { label: "Guards", path: "/guards", icon: Users },
    { label: "Contact", path: "/contact", icon: MessageCircle },
    { label: "Gallery", path: "/gallery", icon: ImageIcon },
  ];

  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  return (
    <header className="bg-[rgb(28,28,28)] text-white sticky top-0 z-50">

      {/* ===== TOP YELLOW BAR ===== */}
      <div className="bg-yellow-400 py-1 sm:py-2">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-around sm:justify-between items-center text-black font-medium text-sm">

            {/* LOCATION */}
            <a
              href="https://www.google.com/maps/place/Rakshak+Command+Security+Services/data=!4m2!3m1!1s0x396db3ecd1bf5973:0xbe1ac6a13a809fdc"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Rakshak Command location"
              title="View Location"
              className="flex items-center justify-center gap-2 cursor-pointer no-underline
                         transition-transform duration-300 hover:scale-110 hover:opacity-90
                         py-1 sm:py-0"
            >
              <MapPin className="w-5 h-5 sm:w-4 sm:h-4" />

              <span className="hidden sm:inline">
                Jaipur
              </span>
            </a>

            {/* PHONE */}
            <a
              href="tel:+918003001702"
              aria-label="Call Rakshak Command"
              title="Call Us"
              className="flex items-center justify-center gap-2 cursor-pointer no-underline
                         transition-transform duration-300 hover:scale-110 hover:opacity-90
                         py-1 sm:py-0"
            >
              <Phone className="w-5 h-5 sm:w-4 sm:h-4" />

              <span className="hidden sm:inline">
                +91 8003001702
              </span>
            </a>

            {/* EMAIL */}
            <a
              href="mailto:rakshakcommand@gmail.com"
              aria-label="Email Rakshak Command"
              title="Email Us"
              className="flex items-center justify-center gap-2 cursor-pointer no-underline
                         transition-transform duration-300 hover:scale-110 hover:opacity-90
                         py-1 sm:py-0"
            >
              <Mail
                className="w-5 h-5 sm:w-4 sm:h-4 pointer-events-none"
                aria-hidden="true"
              />

              <span className="hidden sm:inline pointer-events-none">
                rakshakcommand@gmail.com
              </span>
            </a>

          </div>
        </div>
      </div>

      {/* ===== MAIN NAV ===== */}
      <div className="shadow-md">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center gap-2 relative z-[60] cursor-pointer"
            >
              <Image
                src="/images/logo.png"
                alt="Rakshak Command Security Services"
                width={60}
                height={60}
                priority
              />

              <span className="font-bold text-lg md:text-xl">
                RAKSHAK COMMAND
              </span>
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden md:block">
              <ul className="flex items-center gap-6">

                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className={`font-medium transition
                        ${
                          isActive(item.path)
                            ? "text-yellow-400 font-semibold"
                            : "text-gray-300 hover:text-yellow-400"
                        }
                      `}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}

              </ul>
            </nav>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={isSidebarOpen}
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden text-yellow-400 relative z-[40]"
            >
              <Menu />
            </button>

          </div>
        </div>
      </div>

      {/* ===== MOBILE SIDEBAR ===== */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50"
          onClick={() => setIsSidebarOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-64 bg-[rgb(28,28,28)] p-6"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setIsSidebarOpen(false)}
              className="text-yellow-400 mb-6"
            >
              <X />
            </button>

            <ul className="space-y-3">

              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-md transition
                      ${
                        isActive(item.path)
                          ? "bg-yellow-400 text-black font-semibold"
                          : "text-white hover:bg-slate-800"
                      }
                    `}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                </li>
              ))}

            </ul>
          </div>
        </div>
      )}

    </header>
  );
};

export default Header;
