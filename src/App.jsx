import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import "./App.css";
import { About } from "./pages/About.jsx";
import { Services } from "./pages/Services";
import { Portfolio } from "./pages/Portfolio";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { AppLayout } from "./component/Layout/AppLayout";
import { ErrorPage } from "./pages/ErrorPage";
import { Faq } from "./pages/Faq";
import { Profile } from "./pages/Proflie.jsx";
const router = createBrowserRouter([
  {
    path:"/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      
  {
    path:"/",
    element: <Home />,
  },

  {
    path:"about",
    element: <About />,
  },
    
  {
    path:"services",
    element: <Services />,
  },

    {
    path:"portfolio",
    element: <Portfolio />,
  },
   {
    path:"faq",
    element: <Faq />,
  },
    {
    path:"contact",
    element: <Contact />,
  },
  {
    path:"profile",
    element: <Profile />,
  }
    
   ],
  },
]);

const App = () =>{
  return <RouterProvider router = {router}> </RouterProvider>;
};

export default App;