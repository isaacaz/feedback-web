import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
/* import DeparmentsPage from "./pages";
import NewDepartmentPage from "./pages/new";
import EditDepartmentPage from "./pages/edit"; */

const SchedulePlanningPage = lazy(
  () => import("@/modules/schedule-planning/pages"),
);
/* const NewDepartmentPage = lazy(() => import("@/modules/rchedule-plannings/pages/new")); */
/* const EditDepartmentPage = lazy(
  () => import("@/modules/rchedule-plannings/pages/edit"),
);
 */
const router: RouteObject = {
  path: "schedule-planning",
  children: [
    {
      path: "",
      element: <SchedulePlanningPage />,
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
