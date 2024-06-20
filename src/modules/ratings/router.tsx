import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import GeneralError from "../shared/errors/pages/general-error";
/* import DeparmentsPage from "./pages";
import NewDepartmentPage from "./pages/new";
import EditDepartmentPage from "./pages/edit"; */

const RatingsPage = lazy(() => import("@/modules/ratings/pages"));
/* const NewDepartmentPage = lazy(() => import("@/modules/ratings/pages/new")); */
/* const EditDepartmentPage = lazy(
  () => import("@/modules/ratings/pages/edit"),
);
 */
const router: RouteObject = {
  path: "",
  errorElement: <GeneralError />,
  children: [
    {
      path: "",
      element: <RatingsPage />,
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
