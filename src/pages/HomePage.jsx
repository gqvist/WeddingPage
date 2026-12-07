import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import FaqSection from "../components/faqsection/FaqSection.jsx";
import Header from "../components/header/Header.jsx";
import MainPage from "../components/mainpage/MainPage.jsx";
import RsvpSection from "../components/rsvpsection/RsvpSection.jsx";
import WelcomePage from "../components/welcomepage/WelcomePage.jsx";

function HomePage() {
  const location = useLocation();
  const headerRef = useRef(null);
  const mainPageRef = useRef(null);
  const headerTriggerRef = useRef(null);
  const [isHeaderSolid, setIsHeaderSolid] = useState(false);

  // The header is transparent over the welcome page and the photo.
  // It turns solid when the cream part below the photo reaches the bottom of the header.
  useEffect(() => {
    function updateHeader() {
      const headerBottom = headerRef.current?.offsetHeight ?? 0;
      const triggerTop =
        headerTriggerRef.current?.getBoundingClientRect().top ?? Infinity;

      setIsHeaderSolid(triggerTop <= headerBottom);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);

    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, []);

  // Other pages can link to a section here, for example:
  // <Link to="/" state={{ scrollTo: "fragor" }}>
  const scrollToId = location.state?.scrollTo;
  useEffect(() => {
    if (scrollToId) {
      document.getElementById(scrollToId)?.scrollIntoView();
    }
  }, [scrollToId]);

  function scrollToMainPage() {
    mainPageRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <Header ref={headerRef} isSolid={isHeaderSolid} />
      <WelcomePage onScrollDown={scrollToMainPage} />
      <MainPage ref={mainPageRef} headerTriggerRef={headerTriggerRef} />
      <RsvpSection />
      <FaqSection />
    </>
  );
}

export default HomePage;
