import React from 'react';
import { pathnameCONFIG } from '../constant/pathnameCONFIG';
import Login from '../container/pages/Login';
import Dashboard from '../container/pages/Dashboard';
import Add from '../container/pages/Add';
import Edit from '../container/pages/Edit/Index';


export const AppRoutes = [
    {
      id: 1,
      path: pathnameCONFIG.LOGIN,
      component: <Login />,
      exact: true,
    },

    {
      id: 2,
      path: pathnameCONFIG.DASHBOARD,
      component: <Dashboard />,
      exact: true,
    },

    {
      id: 3,
      path: pathnameCONFIG.ADD,
      component: <Add />,
      exact: true,
    },

    {
      id: 4,
      path: pathnameCONFIG.EDIT,
      component: <Edit />,
      exact: true,
    },
  ];