import appleBranch from "../../assets/images/AppleBranch.svg";

function Footer() {
  return (
    <footer className="flex flex-col items-center bg-olive pb-4 text-cream">
      {/* A whole-pixel height (96px) avoids a thin line between the page and the footer. */}
      <img className="h-24 w-auto" src={appleBranch} alt="" />
      {/* The bottom of the branch image is empty, so the text moves up into it. */}
      <p className="-mt-2 font-hedvig text-xs">antonfelicia.se</p>
    </footer>
  );
}

export default Footer;
