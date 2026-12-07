import { useState } from "react";
import Header from "../components/header/Header.jsx";
import MainButton from "../components/mainbutton/MainButton.jsx";
import {
  RadioQuestion,
  TextAreaField,
  TextField,
} from "../components/rsvpform/FormFields.jsx";
import ScriptHeading from "../components/scriptheading/ScriptHeading.jsx";

// The RSVP form, one question per step, followed by a thank-you screen.
// Design only for now: nothing is saved or sent, and answers are not kept
// when going back to an earlier step.

const NOT_ATTENDING = "Nej, jag kan tyvärr inte vara med";

const steps = [
  () => (
    <div className="space-y-5">
      {/* The browser stops "Nästa" and shows a message if a rule isn't met.
          pattern: at least one character that isn't a space.
          title: the text shown when the pattern doesn't match. */}
      <TextField
        label="Förnamn och efternamn"
        autoComplete="name"
        helpText="Om ni är flera i sällskapet svarar du för en person åt gången."
        required
        pattern=".*\S.*"
        title="Fyll i ditt namn."
      />
      {/* type="email" checks for text@text. The pattern also asks for a dot
          after the @, so "anna@gmail" isn't accepted. */}
      <TextField
        label="Mejl"
        type="email"
        autoComplete="email"
        required
        pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
        title="Fyll i en mejladress, till exempel namn@exempel.se."
      />
    </div>
  ),
  () => (
    <RadioQuestion
      question="Kommer du på bröllopet?"
      name="attending"
      options={["Ja, jag kommer gärna!", NOT_ATTENDING]}
    />
  ),
  () => (
    <RadioQuestion
      question="Vilka delar av dagen kommer du delta i?"
      name="parts"
      options={["Hela bröllopet", "Bara vigseln"]}
    />
  ),
  () => (
    <TextAreaField
      label="Har du några allergier eller kostpreferenser?"
      helpText="Fyll i specialkost som till exempel glutenfritt, vegetariskt, eller andra kostpreferenser vi behöver ta hänsyn till."
    />
  ),
  () => <TextAreaField label="Är det något annat vi behöver veta?" />,
];

function RsvpPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const isDone = stepIndex === steps.length;
  const isLastStep = stepIndex === steps.length - 1;

  function handleSubmit(event) {
    event.preventDefault();
    // TODO: Validate and save the answers here.

    // A guest who can't come skips the rest of the questions.
    const answers = new FormData(event.currentTarget);
    if (answers.get("attending") === NOT_ATTENDING) {
      setStepIndex(steps.length);
    } else {
      setStepIndex(stepIndex + 1);
    }
    window.scrollTo(0, 0);
  }

  if (isDone) {
    return (
      <ThankYou
        onAnswerForAnotherPerson={() => {
          setStepIndex(0);
          window.scrollTo(0, 0);
        }}
      />
    );
  }

  const CurrentStep = steps[stepIndex];

  return (
    <>
      <Header isSolid />

      {/* pt-16 / md:pt-25 leaves room for the fixed header. */}
      <div className="flex-auto bg-cream px-11 pt-16 pb-16 text-[0.9375rem] text-olive md:pt-25">
        {/* A narrow column for the form, centered on wider screens. */}
        <div className="mx-auto max-w-sm">
          {/* The row keeps its height on the first step, so the heading doesn't move between steps. */}
          <div className="mt-6 h-4">
            {stepIndex > 0 && (
              <BackButton onClick={() => setStepIndex(stepIndex - 1)} />
            )}
          </div>

          <ScriptHeading as="h1" className="mt-5.5">
            Svara på inbjudan
          </ScriptHeading>

          <form className="mt-12" onSubmit={handleSubmit}>
            <CurrentStep />

            <div className="mt-10 flex justify-end">
              <MainButton type="submit" variant="olive">
                {isLastStep ? "Skicka svar" : "Nästa"}
              </MainButton>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

function BackButton({ onClick }) {
  return (
    <button
      className="flex cursor-pointer items-center gap-1.5 pl-1 text-xs font-medium text-khaki hover:opacity-75"
      type="button"
      onClick={onClick}
    >
      <span aria-hidden="true">←</span>
      Gå tillbaka
    </button>
  );
}

function ThankYou({ onAnswerForAnotherPerson }) {
  return (
    <>
      <Header />

      <div className="flex flex-auto flex-col items-center bg-olive px-6 pt-64 pb-16 text-center text-cream">
        <ScriptHeading as="h1">Tack</ScriptHeading>
        <p className="mt-2.5 max-w-48 text-[0.9375rem]">
          Vi ser fram emot att fira tillsammans!
        </p>

        <MainButton
          className="mt-9 gap-2 px-5"
          variant="cream"
          onClick={onAnswerForAnotherPerson}
        >
          <span
            className="grid size-[18px] place-items-center rounded-full border border-olive leading-none"
            aria-hidden="true"
          >
            +
          </span>
          Svara för en person till
        </MainButton>
      </div>
    </>
  );
}

export default RsvpPage;
