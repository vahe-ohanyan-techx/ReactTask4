import React from "react";
import router from "./router";
import { RouterProvider } from "react-router-dom";
import Header from "./Header"
const App = () => {
   const user = JSON.parse(localStorage.getItem("user"));

  return (
    <React.Fragment>
      {/* {user && <Header/>} */}
      <RouterProvider router={router}></RouterProvider>
    </React.Fragment>
  );
};

export default App;
