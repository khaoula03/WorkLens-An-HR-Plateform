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
import AdminGuard from "../Guards/AdminGuard";
import ProfileSettings from "../views/ProfileSettings/ProfileSettings";
import CreateSubmission from "../views/CreateSubmission/CreateSubmission";

import AuthGuard from "../Guards/AuthGuard";
import EmployeeDetails from "../views/EmployeeDetails/EmployeeDetails";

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
    Guards: AuthGuard,
  },
  {
    path: "/jobs",
    element: <JobView />,
    layout: MainLayout,
    Guards: AuthGuard, //temporarily because the guard should be employees guard and not admin guard
  },
  {
    path: "/employees",
    element: <Employees />,
    layout: MainLayout,
    Guards: AdminGuard,
  },
  {
    path: "/employee/:id",
    element: <EmployeeDetails />,
    layout: MainLayout,
    Guards: AdminGuard,
  },
  {
    path: "/recordings",
    element: <Recordings />,
    layout: MainLayout,
    Guards: AuthGuard,
  },
  {
    path: "/registrations",
    element: <Registrations />,
    layout: MainLayout,
    Guards: AdminGuard, //later it will be employee guard ...
  },
  {
    path: "/leaves",
    element: <Leaves />,

    layout: MainLayout,
  },
  {
    path: "/job_details/:id",
    element: <JobDetails />,
    layout: MainLayout,
    Guards: AuthGuard,
  },
  {
    path: "/create_job",
    element: <CreateJob />,
    layout: MainLayout,
    Guards: AdminGuard,
  },
  {
    path: "/jobs/:id",
    element: <EditJob />,
    layout: MainLayout,
    Guards: AuthGuard,
  },
  {
    path: "/settings",
    element: <ProfileSettings />,
    layout: MainLayout,
    Guards: AuthGuard,
  },
  {
    path: "/create_submission/:id",
    element: <CreateSubmission />,
    layout: MainLayout,
    Guards: AuthGuard,
  },
  {
    path: "/submissions/:id",
    element: <EmployeeDetails />,
    layout: MainLayout,
    Guards: AdminGuard,
  },
];

export const renderRoutes = (routes: IRouteItem[]) => {
  return (
    <Routes>
      {routes.map((route, i) => {
        const Layout = route.layout || Fragment;
        const Guards = route.Guards || Fragment;
        return (
          <Route
            key={i}
            path={route.path}
            element={
              <Guards>
                {" "}
                <Layout>{route.element}</Layout>
              </Guards>
            }
          />
        );
      })}
    </Routes>
  );
};
