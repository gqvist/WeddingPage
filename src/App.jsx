import { createHashRouter, RouterProvider } from "react-router";
import Layout from "./components/layout/Layout.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import RsvpPage from "./pages/RsvpPage.jsx";

// Hash URLs (for example /#/svara) work on GitHub Pages without any server setup.
// Normal URLs (/svara) would give a 404 there when the page is reloaded.
const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/om-brollopet", element: <AboutPage /> },
      { path: "/svara", element: <RsvpPage /> },
      // Not linked from anywhere, only reached by typing /#/admin.
      { path: "/admin", element: <AdminPage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
