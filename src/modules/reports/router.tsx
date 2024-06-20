import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
/* import DeparmentsPage from "./pages";
import NewDepartmentPage from "./pages/new";
import EditDepartmentPage from "./pages/edit"; */
import GeneralError from "../shared/errors/pages/general-error";

const ReportsPage = lazy(() => import("@/modules/reports/pages"));
/* const NewDepartmentPage = lazy(() => import("@/modules/ratings/pages/new")); */
/* const EditDepartmentPage = lazy(
  () => import("@/modules/ratings/pages/edit"),
);
 */
const router: RouteObject = {
  path: "reports",
  errorElement: <GeneralError />,
  children: [
    {
      path: "",
      element: <ReportsPage />,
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
