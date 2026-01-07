import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Root from "./Root";
import NotFound from "./components/NotFound";
import Dashboard from "./Dashboard";
import WriteArticle from "./Article";
import Home from "./Home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "user/:id",
        element: <Dashboard />,
      },
      {
        path: "write",
        element: <WriteArticle />,
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
