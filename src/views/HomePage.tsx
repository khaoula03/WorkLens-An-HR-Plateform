import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api/getMe";
import { Skeleton } from "antd";

export const RedirectByRole = () => {
  const navigate = useNavigate();

  const {
    data: user,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    retry: false, // prevent retry loop on unauthenticated access
  });

  useEffect(() => {
    if (isLoading) return;

    if (!user || isError) {
      navigate("/worklens", { replace: true });
      return;
    }

    // Only redirect after user is fetched and valid
    switch (user.role) {
      case "admin":
        navigate("/dashboard", { replace: true });
        break;
      case "employee":
        navigate("/home", { replace: true });
        break;
      default:
        navigate("/worklens", { replace: true });
    }
  }, [isLoading, user, isError, navigate]);

  return <Skeleton active />;
};

export default RedirectByRole;
