import { cn } from "../../utils/cn.js";

// Handwritten heading, for example "Vi gifter oss!".
// Use as="h1" for the main heading of a page. Pass the text color in className.
function ScriptHeading({ as: Tag = "h2", className, children }) {
  return (
    <Tag
      className={cn(
        "font-script text-[2.1rem] leading-[1.3] md:text-[2.375rem]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export default ScriptHeading;
