import { useState, useRef, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Logo from "../assets/logo-gold.png";

// Importing SVG icons as React Components
import { ReactComponent as MenuIcon } from "../assets/icons/menu.svg";
import { ReactComponent as CloseIcon } from "../assets/icons/close.svg";
import { ReactComponent as SchoolIcon } from "../assets/icons/school.svg";
import { ReactComponent as InstagramIcon } from "../assets/icons/instagram.svg";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

function NavBar() {
  // Hook: gets the current URL path
  const location = useLocation([]);

  // State: determines if mobile menu should be visible or hidden
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [showAnnouncement, setShowAnnouncement] = useState(true);

  // Sate: stores the position and size of the yellow underline slider
  const [sliderStyle, setSliderStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  // Reference: stores array of DOM elements (NavLinks) to measure their position
  const tabsRef = useRef([]);

  // Effect: Automatically close the mobile menu whenever the URL changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Effect: calculate and update the yellow slider's position when the path changes
  useEffect(() => {
    // Find the index of the link that matches the current URL
    const activeIndex = links.findIndex(
      (link) => link.path === location.pathname,
    );

    // Get the specific HTML ekenebt fir the link using the refference
    const currentTab = tabsRef.current[activeIndex];

    // Update the slider state based on the element's width and position
    if (currentTab) {
      setSliderStyle({
        left: currentTab.offsetLeft, // starting point
        width: currentTab.offsetWidth, // width
        opacity: 1, // visibility
      });
    }
  }, [location.pathname]);

  return (
    <header className="w-full">
      <nav className="relative z-50 bg-gray-800 text-white">
        {/* MAIN CONTAINER: Flexbox layout for Logo, Desktop Links, and Icons */}
        <div className="relative mx-auto flex max-w-[1200px] items-center justify-between">
          {/* LOGO & BRAND: Centered on mobile, left-aligned on desktop (md:mx-0) */}
          <NavLink
            to="/"
            className="z-20 mx-auto flex items-center space-x-1 md:mx-0"
          >
            <img
              src={Logo}
              className="h-12 w-auto origin-left scale-125"
              alt="Logo"
            />
            <span className="text-xl font-medium">ELAC-Outreach</span>
          </NavLink>

          {/* DESKTOP NAVIGATION: Hidden on mobile, visible on medium screens+ */}
          <div className="absolute left-1/2 hidden -translate-x-1/2 gap-1 md:flex">
            {links.map((link, index) => (
              <NavLink
                key={link.name}
                to={link.path}
                // Store this specific link element in our tabsRef array
                ref={(element) => (tabsRef.current[index] = element)}
                className={({ isActive }) =>
                  `mx-1 rounded-md px-1 ${isActive ? "" : "hover:bg-black/30"}`
                }
                end
              >
                {link.name}
              </NavLink>
            ))}

            {/* THE SLIDER: The yellow underline that moves between desktop links */}
            <span
              className="absolute bottom-0 h-0.5 rounded-full bg-yellow-500 transition-all duration-500 ease-in-out"
              style={{
                left: sliderStyle.left,
                width: sliderStyle.width,
                opacity: sliderStyle.opacity,
              }}
            />
          </div>

          {/* DESKTOP EXTERNAL ICONS: Hidden on mobile */}
          <div className="ml-auto hidden items-center space-x-1 pr-1 md:flex">
            <a
              href="https://www.elac.edu"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg p-1.5 transition hover:bg-black/30"
            >
              <SchoolIcon className="h-6 w-6" />
            </a>

            <a
              href="https://www.instagram.com/elac_outreach/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg p-1.5 transition hover:bg-black/30"
            >
              <InstagramIcon className="h-6 w-6" />
            </a>
          </div>

          {/* MOBILE HAMBURGER BUTTON: Only visible on small screens */}
          <button
            className="absolute right-4 z-20 rounded-md p-1 focus:outline-none md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="relative h-6 w-6 rounded-md p-1.5 hover:bg-black/30 hover:text-yellow-500">
              <div
                className={`absolute inset-0 transform transition-all duration-300 ease-in-out ${isMenuOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"}`}
              >
                <CloseIcon className="h-6 w-6" />
              </div>

              <div
                className={`absolute inset-0 transform transition-all duration-300 ease-in-out${isMenuOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"}`}
              >
                <MenuIcon className="h-6 w-6" />
              </div>
            </div>
          </button>
        </div>

        {/* MOBILE MENU DROPDOWN: Uses max-height and opacity for a smooth transition */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="flex flex-col space-y-2 border-t border-gray-700 bg-gray-800 px-4 pb-4 pt-2">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2 text-base font-medium ${isActive ? "bg-yellow-500 text-black" : "hover:bg-black/30"}`
                }
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}

            {/* MOBILE SOCIAL LINKS: Centered with a top border */}
            <div className="mt-2 flex justify-center space-x-4 border-t border-gray-700 pt-2">
              <a
                href="https://www.elac.edu"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 rounded-md p-1.5 hover:bg-black/30"
              >
                <SchoolIcon className="h-6 w-6" />
                <span>ELAC Website</span>
              </a>

              <a
                href="https://www.instagram.com/elac_outreach/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 rounded-md p-1.5 hover:bg-black/30"
              >
                <InstagramIcon className="h-6 w-6" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {showAnnouncement && (
        <div className="flex items-center justify-between border-b border-yellow-600 bg-yellow-500 px-4 text-black">
          <div className="w-8"></div>
          <div className="text-center text-xs">
            <span className="font-medium">
              Spring 2026 Open Sections Registration Deadline
            </span>
            <span className="font-semibold text-red-800"> March 6, 2026</span>
          </div>

          <button
            onClick={() => setShowAnnouncement(false)}
            className="rounded-sm border-yellow-600 bg-red-800 text-white transition hover:bg-red-700"
          >
            <CloseIcon className="h-3 w-3" />
          </button>
        </div>
      )}
    </header>
  );
}

export default NavBar;
