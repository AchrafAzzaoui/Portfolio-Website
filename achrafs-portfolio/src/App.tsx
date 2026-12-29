import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import SiteShell from "./components/layout/SiteShell";
import Home from "./routes/Home";
import { About, NotFound } from "./routes/Pages";
import Library from "./routes/Library";
import Resources from "./routes/Resources";
import Work from "./routes/Work";
import Writing from "./routes/Writing";

const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteShell />,
    HydrateFallback: () => <p role="status" className="p-gutter">Loading page…</p>,
    children: [
      { index: true, element: <Home /> },
      { path: "work", caseSensitive: true, element: <Work /> },
      {
        path: "work/:slug",
        caseSensitive: true,
        lazy: async () => ({ Component: (await import("./routes/Detail")).WorkDetail }),
      },
      { path: "writing", caseSensitive: true, element: <Writing /> },
      { path: "writing/articles", caseSensitive: true, element: <Writing section="articles" /> },
      { path: "writing/essays", caseSensitive: true, element: <Writing section="essays" /> },
      { path: "writing/notes", caseSensitive: true, element: <Writing section="notes" /> },
      { path: "library", caseSensitive: true, element: <Library /> },
      { path: "library/future-reading", caseSensitive: true, element: <Library shelf="future" /> },
      { path: "resources", caseSensitive: true, element: <Resources /> },
      {
        path: "resources/:slug",
        caseSensitive: true,
        lazy: async () => ({ Component: (await import("./routes/Detail")).ResourceDetail }),
      },
      {
        path: "writing/:slug",
        caseSensitive: true,
        lazy: async () => ({ Component: (await import("./routes/Detail")).WritingDetail }),
      },
      { path: "about", caseSensitive: true, element: <About /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
