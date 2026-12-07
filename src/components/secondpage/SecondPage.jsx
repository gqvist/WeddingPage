import { cn } from "../../utils/cn.js";
import MainButton from "../mainbutton/MainButton.jsx";
import invitationText from "../../assets/images/InbjudanText.svg";
import letterImage from "../../assets/images/BrevImage.svg";
import faqImage from "../../assets/images/FAQ-Image.svg";

// One screen high: the RSVP part on top and the FAQ part below.
function SecondPage() {
  return (
    <section
      className={cn(
        "grid h-svh min-h-svh grid-rows-[56fr_44fr] overflow-hidden",
        "md:min-h-screen md:grid-rows-[1fr_1fr]",
      )}
    >
      <div className="grid min-h-0 place-items-center bg-olive px-5 pt-10 pb-8 md:px-6 md:py-12">
        <div className="flex w-[min(100%,18rem)] flex-col items-center text-center md:w-[min(100%,30rem)]">
          <img
            className="mb-4 h-auto w-[clamp(3rem,12vw,4.25rem)] md:mb-6 md:w-[clamp(3.75rem,9vw,5.5rem)]"
            src={letterImage}
            alt=""
          />
          <img
            className="h-auto w-[min(100%,15rem)] md:w-[min(100%,26rem)]"
            src={invitationText}
            alt="Svara på inbjudan"
          />
          <p className="mt-2 text-[1rem] leading-[1.35] text-cream md:mt-3 md:text-[clamp(1.1rem,1.8vw,1.5rem)]">
            Vi hoppas att ni vill fira med oss!
          </p>
          <MainButton className="mt-5 min-w-[8.75rem] md:mt-8" variant="cream">
            Svara
          </MainButton>
        </div>
      </div>

      <div className="min-h-0 bg-cream px-5 pt-8 pb-10 md:px-6 md:pt-16 md:pb-12">
        <div className="mx-auto w-[min(100%,70rem)]">
          <img
            className="h-auto w-[min(100%,13rem)] md:w-[min(100%,20rem)]"
            src={faqImage}
            alt="Frågor och svar"
          />
        </div>
      </div>
    </section>
  );
}

export default SecondPage;
