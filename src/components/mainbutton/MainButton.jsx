import { Link } from "react-router";
import { cn } from "../../utils/cn.js";

// Full class strings per variant, so Tailwind can find them when it scans the code.
const variantClasses = {
  olive: "bg-olive text-cream hover:bg-olive-dark focus-visible:outline-olive",
  cream: "bg-cream text-olive hover:bg-cream-dark focus-visible:outline-cream",
};

const baseClasses = cn(
  "inline-flex w-fit cursor-pointer items-center justify-center",
  "h-9 rounded-[0.3rem] px-8 text-[0.9375rem] leading-none no-underline",
  "md:h-10 md:px-9 md:text-[1.0625rem]",
  "transition duration-200 active:translate-y-px",
  "focus-visible:outline-2 focus-visible:outline-offset-3",
);

/**
 * Renders a link to a page in the app when `to` is given, otherwise a button.
 * variant: 'olive' (olive background, cream text) or 'cream' (cream background, olive text).
 */
function MainButton({
  to,
  state,
  variant = "olive",
  className,
  type = "button",
  children,
  ...props
}) {
  const classes = cn(baseClasses, variantClasses[variant], className);

  if (to) {
    return (
      <Link className={classes} to={to} state={state} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}

export default MainButton;
