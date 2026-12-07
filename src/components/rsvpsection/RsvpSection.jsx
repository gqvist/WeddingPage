import envelope from "../../assets/images/Envelope.png";
import MainButton from "../mainbutton/MainButton.jsx";
import ScriptHeading from "../scriptheading/ScriptHeading.jsx";

// "Svara på inbjudan" on the start page. The button opens the RSVP page.
function RsvpSection() {
  return (
    <section
      className="flex flex-col items-center bg-olive px-6 pt-16 pb-16 text-center text-cream md:pb-20"
    >
      <img
        className="h-auto w-[77px] md:w-[87px]"
        src={envelope}
        alt=""
      />
      <ScriptHeading className="mt-1.5 md:mt-3">Svara på inbjudan</ScriptHeading>
      <p className="mt-4 md:mt-2.5 md:text-lg">
        Vi hoppas att ni vill fira med oss!
      </p>

      <MainButton
        className="mt-6 min-w-[8.3rem] md:mt-7 md:min-w-[9.4rem]"
        variant="cream"
        to="/svara"
      >
        Svara
      </MainButton>
    </section>
  );
}

export default RsvpSection;
