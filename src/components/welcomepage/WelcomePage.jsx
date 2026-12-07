import welcomeImage from "../../assets/images/welcomeImage.svg";
import welcomeImageMobile from "../../assets/images/welcomeImageMobile.svg";
import { MOBILE_QUERY } from "../../breakpoints.js";

function WelcomePage({ onScrollDown }) {
  function handleWheel(event) {
    const isScrollingDown = event.deltaY > 0;
    if (isScrollingDown) {
      onScrollDown();
    }
  }

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-olive"
      onWheel={handleWheel}
    >
      <picture>
        <source media={MOBILE_QUERY} srcSet={welcomeImageMobile} />
        <img
          className="block h-[105vh] w-full"
          src={welcomeImage}
          alt="Välkommen till Anton och Felicias bröllop"
        />
      </picture>
    </section>
  );
}

export default WelcomePage;
