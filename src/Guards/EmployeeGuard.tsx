import { ReactNode } from "react";
import { Spin } from "antd";
import { Navigate } from "react-router-dom";
import { useUserRole } from "../api/getUser";

const EmployeeGuard = ({ children }: { children: ReactNode }) => {
  const { role, loading } = useUserRole();

  if (loading) return <Spin />;
  if (role !== "employee") return <Navigate to="/" />;

  return <>{children}</>;
};

export default EmployeeGuard;
