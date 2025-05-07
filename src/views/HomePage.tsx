import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api/getMe";
import { Skeleton } from "antd";

export const RedirectByRole = () => {
  const navigate = useNavigate();
  const { data: user, isLoading } = useQuery({
    queryKey: ["me"],
    queryFn: getMe,
  });
  console.log(user);

  useEffect(() => {
    if (!isLoading && user) {
      if (user.role === "admin") {
        navigate("/dashboard", { replace: true });
      } else {
        navigate("/home", { replace: true });
      }
    }
  }, [isLoading, user, navigate]);

  return <Skeleton active />;
};

export default RedirectByRole;
