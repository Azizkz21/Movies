import Layout from "./Layout/Layout";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./Pages/Home/Home";
import NotFound from "./Pages/NotFound";
import Movies from "./Pages/Movies";
import Series from "./Pages/Series";
import Animation from "./Pages/Animation";
import RecentlySeries from "./Pages/RecentlySeries";
import DetailsPage from "./Pages/Movie/DetailsPage";
import Search from "./Pages/Search";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "movies",
        element: <Movies />,
      },
      {
        path: "series",
        element: <Series />,
      },
      {
        path: "animation",
        element: <Animation />,
      },
      {
        path: "recentlySeries",
        element: <RecentlySeries />,
      },
      {
        path: "detailsPage/:contentType/:id",
        element: <DetailsPage />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
      {
        path: "search",
        element: <Search />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
