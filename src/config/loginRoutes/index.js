import React, { lazy, Suspense } from "react";
import { pathnameCONFIG } from "../../../constant/pathnameConfig";
import FallbackComponent from "../../../components/FallbackComponent";

const Login = lazy(() => import("container/pages/Login"));

const loginRoutes = [
  {
    id: 101,
    path: pathnameCONFIG.LLOGIN,
    component: (
      <Suspense fallback={<FallbackComponent minHeight="100vh" />}>
        <Login />
      </Suspense>
    ),
    exact: true,
  },
];

export default loginRoutes;
