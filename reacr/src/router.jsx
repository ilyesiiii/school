import { createBrowserRouter } from "react-router-dom";
import Home from "./components/Home";
import Classe from "./components/Classe";
import App from "./App";
import StudentForm from "./components/StudentForm";
import ClasseForm from "./components/ClasseForm";
import NotFound from "./components/NotFound";
import Prof from "./components/Prof";
import ClasseDetaille from "./components/ClasseDetaille";
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path:'/students/create',
    element:<StudentForm/>
  },
  {
    path: "/classes",
    element: <Classe />,
  },
  {
    path:'/student/:id/edit',
    element:<StudentForm/>
  },
  {
    path:'/classe/create',
    element:<ClasseForm/>
  },
  {
    path:'classe/:id/edit',
    element:<ClasseForm/>
  },
  {
   path:'/professeurs',
  element:<Prof/>
  },
  {
     path:'/classes/detaille/:id',
     element:<ClasseDetaille/>
  },
  {
    path:'*',
    element:<NotFound/>
  }
]);

export default router;
