import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
/* import DeparmentsPage from "./pages";
import NewDepartmentPage from "./pages/new";
import EditDepartmentPage from "./pages/edit"; */
import GeneralError from "../shared/errors/pages/general-error";

const DeparmentsPage = lazy(() => import("@/modules/departments/pages"));
const NewDepartmentPage = lazy(() => import("@/modules/departments/pages/new"));
const EditDepartmentPage = lazy(
  () => import("@/modules/departments/pages/edit"),
);

const router: RouteObject = {
  path: "departments",
  errorElement: <GeneralError />,
  children: [
    {
      path: "",
      element: <DeparmentsPage />,
    },
    {
      path: "new",
      element: <NewDepartmentPage />,
    },
    {
      path: "edit/:id",
      element: <EditDepartmentPage />,
    },
  ],
};

export default router;
