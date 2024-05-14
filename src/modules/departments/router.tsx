import { lazy } from "react";
import type { RouteObject } from "react-router-dom";

const DepartmentPage = lazy(() => import("@/modules/departments/pages"));
const NewDepartmentPage = lazy(() => import("@/modules/departments/pages/new"));
const EditDepartmentPage = lazy(
  () => import("@/modules/departments/pages/edit"),
);

const router: RouteObject = {
  path: "departments",
  children: [
    {
      path: "",
      element: <DepartmentPage />,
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
