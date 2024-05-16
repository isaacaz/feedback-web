import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
/* import DeparmentsPage from "./pages";
import NewDepartmentPage from "./pages/new";
import EditDepartmentPage from "./pages/edit"; */

const SatisfactionSurveyPage = lazy(
  () => import("@/modules/satisfaction-survey/pages"),
);
/* const NewDepartmentPage = lazy(() => import("@/modules/satisfaction-survey/pages/new")); */
/* const EditDepartmentPage = lazy(
  () => import("@/modules/satisfaction-survey/pages/edit"),
);
 */
const router: RouteObject = {
  path: "satisfaction-survey",
  children: [
    {
      path: "",
      element: <SatisfactionSurveyPage />,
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
