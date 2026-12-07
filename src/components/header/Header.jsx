import { Link } from "react-router";
import logo from "../../assets/images/AF-Logo.svg";
import { cn } from "../../utils/cn.js";

const navLinkClasses = cn(
  "transition-opacity duration-200 hover:opacity-75",
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-current",
);

// The logo is drawn with the text color (bg-current), so it changes color together with the links.
// The SVG file is used as a mask: only its shape is used, not its own color.
const logoMaskStyle = {
  maskImage: `url(${logo})`,
  maskSize: "contain",
  maskRepeat: "no-repeat",
};

/**
 * isSolid = false: transparent background with cream text, for pages or parts that are olive.
 * isSolid = true: cream background with olive text.
 */
function Header({ ref, isSolid = false }) {
  return (
    <header
      ref={ref}
      className={cn(
        "fixed inset-x-0 top-0 z-10 flex items-center justify-between",
        "px-5 py-3 md:px-9 md:py-7",
        "transition-colors duration-500",
        isSolid ? "bg-cream text-olive" : "bg-transparent text-cream",
      )}
    >
      <Link
        className="block"
        to="/"
        aria-label="Anton och Felicia, till startsidan"
      >
        <span
          className="block aspect-[764/668] h-10 bg-current md:h-11"
          style={logoMaskStyle}
        />
      </Link>

      <nav
        className="flex items-center gap-6 text-[0.9375rem] md:gap-9 md:text-[1.0625rem]"
        aria-label="Huvudmeny"
      >
        <Link className={navLinkClasses} to="/om-brollopet">
          Om bröllopet
        </Link>
        <Link className={navLinkClasses} to="/svara">
          Svara
        </Link>
      </nav>
    </header>
  );
}

export default Header;
