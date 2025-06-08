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
import SubmissionDetails from "../views/SubmissionDetails/SubmissionDetails";
import Dashboard from "../views/Dashboard/Dashboard";
import RedirectByRole from "../views/HomePage";
import LandingPage from "../views/LandingPage/LandingPage";
import EmployeeGuard from "../Guards/EmployeeGuard";
import ResetPassword from "../views/ResetPassword/ResetPassword";
import ForgotPassword from "../views/ResetPassword/ForgotPassword";
import ResetSuccess from "../views/ResetPassword/ResetSuccess";

export const routes: IRouteItem[] = [
  {
    path: "/",
    element: <RedirectByRole />,
  },
  {
    path: "/worklens",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/home",
    element: <Home />,
    Guards: EmployeeGuard, //and then we will figure out the display based on the roles user or employee
    layout: MainLayout,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
    Guards: AdminGuard,
    layout: MainLayout,
  },
  {
    path: "/jobs",
    element: <JobView />,
    layout: MainLayout,
    Guards: AuthGuard,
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
    Guards: AdminGuard,
  },
  {
    path: "/registrations",
    element: <Registrations />,
    layout: MainLayout,
    Guards: AuthGuard,
  },
  {
    path: "/leaves",
    element: <Leaves />,
    layout: MainLayout,
    Guards: AdminGuard,
  },
  {
    path: "/job_details/:id",
    element: <JobDetails />,
    layout: MainLayout,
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
  },
  {
    path: "/settings",
    element: <ProfileSettings />,
    layout: MainLayout,
    Guards: AuthGuard,
  },
  {
    path: "/settings/:id",
    element: <ProfileSettings />,
    layout: MainLayout,
    Guards: AdminGuard,
  },
  {
    path: "/create_submission/:id",
    element: <CreateSubmission />,
    layout: MainLayout,
    Guards: AuthGuard,
  },
  {
    path: "/submissions/:id",
    element: <SubmissionDetails />,
    layout: MainLayout,
    Guards: AdminGuard,
  },
  {
    path: "/reset-password",
    element: <ResetPassword />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/password-success",
    element: <ResetSuccess />,
  },
  {
    path: "*",
    element: <LandingPage />,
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
