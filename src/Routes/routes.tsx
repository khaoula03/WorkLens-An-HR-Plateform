import { Route, Routes } from "react-router-dom";
import Login from "../views/Login/Login";
import Signup from "../views/Signup/Signup";
import { IRouteItem } from "../types";
import Home from "../views/Home/Home";
import MainLayout from "../Layouts/MainLayout";
import { Fragment } from "react/jsx-runtime";
import JobView from "../views/JobView/JobView";
import Employees from "../views/Employees/Employees";
import Recordings from "../views/Recordings/Recordings";
import Registrations from "../views/Registrations/Registrations";
import Leaves from "../views/Leaves/Leaves";
import JobDetails from "../views/JobDetails/JobDetails";
import CreateJob from "../views/createJob/CreateJob";
import EditJob from "../views/EditJob/EditJob";

export const routes: IRouteItem[] = [
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/jobs",
    element: <JobView />,
    layout: MainLayout,
  },
  {
    path: "/employees",
    element: <Employees />,
  },
  {
    path: "/recordings",
    element: <Recordings />,
  },
  {
    path: "/registrations",
    element: <Registrations />,
  },
  {
    path: "/leaves",
    element: <Leaves />,
  },
  {
    path: "/seeMore/:id",
    element: <JobDetails />,
    layout: MainLayout,
  },
  {
    path: "/createJob",
    element: <CreateJob />,
    layout: MainLayout,
  },
  {
    path: "/jobs/:id",
    element: <EditJob />,
    layout: MainLayout,
  },
];

export const renderRoutes = (routes: IRouteItem[]) => {
  return (
    <Routes>
      {routes.map((route, i) => {
        const Layout = route.layout || Fragment;

        return (
          <Route
            key={i}
            path={route.path}
            element={<Layout>{route.element}</Layout>}
          />
        );
      })}
    </Routes>
  );
};
