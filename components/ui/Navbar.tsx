"use client";
import Link from "next/link";
import { Logo } from "./Logo";
import { useState, useEffect, useRef } from "react";
import { HiOutlineMenu } from "react-icons/hi";
import { IoIosArrowForward } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";

export const Navbar = () => {
  const navItems = [
    { name: "about", viewName: "ABOUT US", href: "/about" },
    {
      name: "services",
      viewName: "SERVICES",
      href: "#",
      subMenu: [
        { name: "kitchens", href: "/services/kitchen" },
        { name: "bathrooms", href: "/services/bathroom" },
        { name: "wholehouse", href: "/services/wholeHouse" },
        { name: "basements", href: "/services/basement" },
        { name: "cleaning", href: "/services/cleaning" },
      ],
    },
    { name: "projects", viewName: "PROJECTS", href: "/projects" },
    { name: "blog", viewName: "BLOG", href: "/blog" },
    { name: "contact", viewName: "CONTACT US", href: "/contact" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [navBg, setNavBg] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const subMenu = useRef<HTMLUListElement>(null);

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setNavBg(true);
      } else {
        setNavBg(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (subMenu.current && !subMenu.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = (menuName: string) => {
    setOpenMenu(openMenu === menuName ? null : menuName);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg
        ? "bg-gray-900/95 py-2" // Dark background when scrolled, no shadow
        : "bg-transparent py-4" // Transparent at top
        }`}
    >
      <div className="px-2 md:px-6 font-sans">
        <div className="flex justify-between items-center h-16 px-4 md:px-8 lg:px-20">
          <Link href="/">
            <Logo className="h-12 md:h-14 lg:h-16 w-auto transition-all duration-300" isScrolled={navBg} />
          </Link>

          <div className="hidden lg:block">
            <div className="flex items-center space-x-8">
              {navItems.map((item) => {
                return (
                  <div key={item.name}>
                    {item.subMenu ? (
                      <div className="relative">
                        <Link
                          className="text-white hover:text-primary px-3 py-2 text-sm font-medium transition-colors duration-300 whitespace-nowrap"
                          href={item.href}
                          onClick={() => toggleMenu(item.name)}
                        >
                          {item.viewName}
                        </Link>
                        {openMenu === item.name && (
                          <ul ref={subMenu} className="absolute left-0 mt-2 w-40 text-sm border-t-2 border-primary bg-white shadow-lg z-10 p-4 font-sans">
                            {item.subMenu?.map((submenu) => {
                              return (
                                <li key={submenu.name}>
                                  <Link
                                    href={submenu.href}
                                    className="block px-4 py-2 text-gray-800 hover:text-primary uppercase whitespace-nowrap"
                                  >
                                    {submenu.name}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    ) : (
                      <Link
                        className="text-white hover:text-primary px-3 py-2 text-sm font-medium transition-colors duration-300 whitespace-nowrap"
                        key={item.name}
                        href={item.href}
                      >
                        {item.viewName}
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* WhatsApp Number - Desktop */}
          <div className="hidden lg:flex items-center gap-2 ml-4">
            <a
              href="https://wa.me/13689991222"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white hover:text-green-600 font-semibold transition-colors duration-300 whitespace-nowrap"
            >
              {isMounted && <FaWhatsapp className="text-xl text-green-600" />}
              <span>+1 368-999-1222</span>
            </a>
          </div>

          {/* Request Quote Button */}
          <div className="hidden lg:block ml-6">
            <Link
              href="/contact"
              className="bg-primary text-white px-5 py-2 rounded-full font-semibold text-sm hover:bg-primary/90 transition-colors duration-300 shadow-md whitespace-nowrap"
            >
              REQUEST QUOTE
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-3xl text-white cursor-pointer"
          >
            {isMounted && <HiOutlineMenu />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-background border-t border-gray-200 shadow-md mt-5">
          <nav className="flex flex-col px-6 py-4 space-y-4 text-foreground font-medium">
            {navItems.map((item) => {
              return (
                <div key={item.name}>
                  {item.subMenu ? (
                    <div>
                      <Link
                        className="hover:text-primary transition border-b border-gray-100 dark:border-gray-700 text-sm"
                        key={item.name}
                        href={item.href}
                        onClick={() => toggleMenu(item.name)}
                      >
                        {item.viewName}
                      </Link>
                      {openMenu === item.name && (
                        <div className="flex flex-col px-6 py-4 space-y-4 text-foreground font-medium">
                          {item.subMenu?.map((submenu) => {
                            return (
                              <div key={submenu.name} className="flex">
                                {isMounted && <IoIosArrowForward className="mt-0.5 pr-1 font-bold" />}
                                <Link
                                  className="hover:text-primary transition border-b border-gray-100 dark:border-gray-700 text-sm uppercase"
                                  href={submenu.href}
                                >
                                  {submenu.name}
                                </Link>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      className="hover:text-primary transition border-b border-gray-100 dark:border-gray-700 text-sm"
                      key={item.name}
                      href={item.href}
                    >
                      {item.viewName}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="px-6 pb-6">
            <Link
              href="/contact"
              className="block w-full text-center bg-primary text-white px-5 py-3 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors duration-300 shadow-md"
              onClick={() => setIsOpen(false)}
            >
              REQUEST QUOTE
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
