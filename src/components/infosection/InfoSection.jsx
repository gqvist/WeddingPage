import { cn } from "../../utils/cn.js";

const variantClasses = {
  olive: "bg-olive text-cream",
  cream: "bg-cream text-olive",
};

// One block on the "Om bröllopet" page, for example "Vigseln".
// The blocks switch between olive and cream backgrounds.
function InfoSection({ title, variant, children }) {
  return (
    <section
      className={cn(
        "px-11 pt-12 pb-16 md:px-0 md:text-lg",
        variantClasses[variant],
      )}
    >
      <div className="mx-auto md:w-1/2">
        <h2 className="text-[1.1875rem] font-medium md:text-[1.3125rem]">
          {title}
        </h2>
        <div className="mt-12 space-y-[1lh]">{children}</div>
      </div>
    </section>
  );
}

export default InfoSection;
