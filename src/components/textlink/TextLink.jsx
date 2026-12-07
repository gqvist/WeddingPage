import { Link } from "react-router";

const linkClasses =
  "underline decoration-1 underline-offset-4 transition-opacity duration-200 hover:opacity-75";

/**
 * Underlined link inside running text.
 * - to: a page in this app, for example "/svara"
 * - href: another website, a mailto: or a tel: link. Websites open in a new tab.
 * - neither: looks like a link but can't be clicked. Used while the address is missing.
 */
function TextLink({ to, href, children }) {
  if (to) {
    return (
      <Link className={linkClasses} to={to}>
        {children}
      </Link>
    );
  }

  const isWebsite = href?.startsWith("http");

  return (
    <a
      className={linkClasses}
      href={href}
      target={isWebsite ? "_blank" : undefined}
      rel={isWebsite ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

export default TextLink;
