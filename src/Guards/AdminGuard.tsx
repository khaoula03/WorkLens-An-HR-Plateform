// components/AdminGuard.tsx
import { ReactNode } from "react";
import { Spin } from "antd";
import { Navigate } from "react-router-dom";
import { useUserRole } from "../api/getUserRole";

const AdminGuard = ({ children }: { children: ReactNode }) => {
  const { role, loading } = useUserRole();

  if (loading) return <Spin />;
  if (role !== "admin") return <Navigate to="/" />;

  return <>{children}</>;
};

export default AdminGuard;
