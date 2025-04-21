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
import Submission from "../Components/Submission/Submission";
import AuthGuard from "../Guards/AuthGuard";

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
    Guards: [AuthGuard],
  },
  {
    path: "/jobs",
    element: <JobView />,
    layout: MainLayout,
    Guards: [AuthGuard, AdminGuard], //temporarily because the guard should be employees guard and not admin guard
  },
  {
    path: "/employees",
    element: <Employees />,
    Guards: [AuthGuard, AdminGuard],
    layout: MainLayout,
  },
  {
    path: "/recordings",
    element: <Recordings />,
    Guards: [AuthGuard, AdminGuard],
  },
  {
    path: "/registrations",
    element: <Registrations />,
    layout: MainLayout,
    Guards: [AuthGuard, AdminGuard],
  },
  {
    path: "/leaves",
    element: <Leaves />,
    Guards: [AuthGuard, AdminGuard],
    layout: MainLayout,
  },
  {
    path: "/job_details/:id",
    element: <JobDetails />,
    layout: MainLayout,
    Guards: [AuthGuard],
  },
  {
    path: "/create_job",
    element: <CreateJob />,
    layout: MainLayout,
    Guards: [AuthGuard, AdminGuard],
  },
  {
    path: "/jobs/:id",
    element: <EditJob />,
    layout: MainLayout,
    Guards: [AuthGuard, AdminGuard],
  },
  {
    path: "/settings",
    element: <ProfileSettings />,
    layout: MainLayout,
    Guards: [AuthGuard],
  },
  {
    path: "/create_submission/:id",
    element: <CreateSubmission />,
    layout: MainLayout,
    Guards: [AuthGuard, AdminGuard],
  },
  {
    path: "/view_submission/:id",
    element: <Submission />,
    layout: MainLayout,
    Guards: [AuthGuard, AdminGuard],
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
