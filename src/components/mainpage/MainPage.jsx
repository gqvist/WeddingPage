import photo from "../../assets/images/MainPageImg.jpg";
import { cn } from "../../utils/cn.js";
import MainButton from "../mainbutton/MainButton.jsx";
import ScriptHeading from "../scriptheading/ScriptHeading.jsx";

// Mobile: the photo fills the width, the header lies on top of it.
// Desktop: the photo sits in the middle, mostly on olive, with its bottom part on cream.
// headerTriggerRef marks where the cream starts. The header turns solid when it gets there.
function MainPage({ ref, headerTriggerRef }) {
  return (
    <section ref={ref} className="bg-cream">
      {/* Olive space for the header above the photo on desktop. */}
      <div className="hidden h-25 bg-olive md:block" />

      {/* On desktop the background is olive down to 79% of the photo height, then cream. */}
      <div className="relative flex justify-center md:bg-linear-to-b md:from-olive md:from-79% md:to-cream md:to-79%">
        <img
          className={cn(
            "block aspect-[8/5] w-full object-cover object-[50%_40%]",
            "-scale-x-100", // the design shows the photo mirrored
            "md:w-1/2 md:rounded-[0.3rem]",
          )}
          src={photo}
          alt="Anton och Felicia"
        />
        <div
          ref={headerTriggerRef}
          className="absolute inset-x-0 top-full md:top-[79%]"
        />
      </div>

      <div className="mx-auto px-7 pt-9 pb-15 text-olive md:w-1/2 md:px-0 md:pb-14 md:text-lg">
        <ScriptHeading>Vi gifter oss!</ScriptHeading>

        <div className="mt-5 space-y-[1lh]">
          <p>
            Den 14 augusti 2027 säger vi ja till varandra på Wenngarns slott. Vi
            ser fram emot att fira dagen med er, våra nära och kära.
          </p>
          <p>Här finns all information ni behöver inför bröllopet.</p>
        </div>

        <MainButton className="mt-8 md:mt-6" variant="olive" to="/om-brollopet">
          Om bröllopet
        </MainButton>
      </div>
    </section>
  );
}

export default MainPage;
