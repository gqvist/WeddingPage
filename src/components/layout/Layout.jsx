import { Outlet, ScrollRestoration } from "react-router";
import Footer from "../footer/Footer.jsx";

// Shared frame for every page. Each page renders its own Header,
// because the header looks different depending on the page.
function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <main className="flex flex-auto flex-col">
        <Outlet />
      </main>
      <Footer />
      {/* Starts each new page at the top, and remembers the position when going back. */}
      <ScrollRestoration />
    </div>
  );
}

export default Layout;
