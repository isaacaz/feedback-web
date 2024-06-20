import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
/* import DeparmentsPage from "./pages";
import NewDepartmentPage from "./pages/new";
import EditDepartmentPage from "./pages/edit"; */
import GeneralError from "../shared/errors/pages/general-error";

const LevelsPage = lazy(() => import("@/modules/levels/pages"));
/* const NewDepartmentPage = lazy(() => import("@/modules/levels/pages/new")); */
/* const EditDepartmentPage = lazy(
  () => import("@/modules/levels/pages/edit"),
);
 */
const router: RouteObject = {
  path: "levels",
  errorElement: <GeneralError />,
  children: [
    {
      path: "",
      element: <LevelsPage />,
    },
    /*  {
      path: "new",
      element: <NewDepartmentPage />,
    },
    {
      path: "edit/:id",
      element: <EditDepartmentPage />,
    }, */
  ],
};

export default router;
