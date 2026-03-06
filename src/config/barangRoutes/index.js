import React, { lazy, Suspense } from "react";
import { pathnameCONFIG } from "../../../constant/pathnameConfig";
import FallbackComponent from "../../../components/FallbackComponent";

const Add = lazy(() => import("container/pages/Add"));
const Edit = lazy(() => import("container/pages/Edit"));

const dashboardRoutes = [
  {
    id: 301,
    path: pathnameCONFIG.ADD,
    component: (
      <Suspense fallback={<FallbackComponent minHeight="100vh" />}>
        <Add />
      </Suspense>
    ),
    exact: true,
  },

  {
    id: 302,
    path: pathnameCONFIG.EDIT,
    component: (
      <Suspense fallback={<FallbackComponent minHeight="100vh" />}>
        <Edit />
      </Suspense>
    ),
    exact: true,
  },
];

export default dashboardRoutes;
