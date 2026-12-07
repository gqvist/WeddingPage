import { useId } from "react";
import { cn } from "../../utils/cn.js";

// Small form parts used by the RSVP steps.
// useId gives every field a unique id, so each <label> is connected to its field.

const labelClasses = "block pl-1 font-medium";
const fieldClasses =
  "mt-2.5 block w-full rounded-[0.3rem] border border-sand bg-white px-3 text-olive focus:outline-2 focus:outline-olive";

function HelpText({ id, children }) {
  return (
    <p id={id} className="mt-1 pl-2 text-[0.625rem] text-taupe">
      {children}
    </p>
  );
}

// Other props (required, pattern, title, ...) are passed on to the <input>,
// so the browser's own form validation can be used.
export function TextField({
  label,
  type = "text",
  helpText,
  autoComplete,
  ...inputProps
}) {
  const id = useId();
  const helpId = `${id}-help`;

  return (
    <div>
      <label className={labelClasses} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className={cn(fieldClasses, "h-9")}
        type={type}
        autoComplete={autoComplete}
        aria-describedby={helpText ? helpId : undefined}
        {...inputProps}
      />
      {helpText && <HelpText id={helpId}>{helpText}</HelpText>}
    </div>
  );
}

export function TextAreaField({ label, helpText }) {
  const id = useId();
  const helpId = `${id}-help`;

  return (
    <div>
      {/* The design uses normal weight for these longer questions. */}
      <label className="block pl-1" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        className={cn(fieldClasses, "h-22 resize-none py-2")}
        aria-describedby={helpText ? helpId : undefined}
      />
      {helpText && <HelpText id={helpId}>{helpText}</HelpText>}
    </div>
  );
}

// A question with one answer to pick. The first option is selected from the start, like in the design.
export function RadioQuestion({ question, name, options }) {
  return (
    <fieldset>
      <legend className={labelClasses}>{question}</legend>
      <div className="mt-4 space-y-4">
        {options.map((option, index) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-5 text-[0.8125rem]"
          >
            <input
              className={cn(
                "size-[18px] shrink-0 cursor-pointer appearance-none rounded-full border border-sand bg-white",
                // Selected: olive ring, a white gap and an olive dot.
                "checked:border-olive checked:bg-olive checked:shadow-[inset_0_0_0_4px_white]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive",
              )}
              type="radio"
              name={name}
              value={option}
              defaultChecked={index === 0}
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
