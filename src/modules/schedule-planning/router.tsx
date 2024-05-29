import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
/* import DeparmentsPage from "./pages";
import NewDepartmentPage from "./pages/new";
import EditDepartmentPage from "./pages/edit"; */

const SchedulePlanningPage = lazy(
  () => import("@/modules/schedule-planning/pages"),
);
const NewSchedulePlanningPage = lazy(
  () => import("@/modules/schedule-planning/pages/new"),
);
const EditSchedulePlanningPage = lazy(
  () => import("@/modules/schedule-planning/pages/edit"),
);

const router: RouteObject = {
  path: "schedule-planning",
  children: [
    {
      path: "",
      element: <SchedulePlanningPage />,
    },
    {
      path: "new",
      element: <NewSchedulePlanningPage />,
    },
    {
      path: "edit/:id",
      element: <EditSchedulePlanningPage />,
    },
  ],
};

export default router;
