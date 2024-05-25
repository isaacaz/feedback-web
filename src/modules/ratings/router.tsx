import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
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
  path: "ratings",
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
