import { useEffect, useState } from "react";
import supabase from "../../supabaseClient";
import { message } from "antd";
import { ISubmission } from "../types";

export const useUserRole = () => {
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getRole = async () => {
      // Get user
      const {
        data: { user },
      } = await supabase.auth.getUser();
      //stops loading if there is no user and returns.
      if (!user) {
        setLoading(false);
        return;
      }
      //gets role from my public 'users' table where id matches the one in auth users
      const { data, error } = await supabase
        .from("users")
        .select("role")
        .eq("id", user.id)
        .single();

      if (data && !error) {
        setRole(data.role); // role might be 'admin', 'user' (or employee later ...)
      }

      setLoading(false); // stops the loading regardless of outcome (regardless of what is the role)
    };

    getRole(); // Call the function once when the component appears
  }, []);

  return { role, loading }; // Return role and loading status
};
//get all users
export const getAllUsers = async () => {
  const { data, error } = await supabase.from("users").select("*");
  if (error) message.error(error.message);
  return data;
};
//get user by id
export const getUserDetailsById = async (id: string) => {
  const { data, error } = await supabase
    .from("job_submissions")
    .select("*")
    .eq("id", id)
    .single(); //so that it returns one object and not an array

  if (error) message.error(error.message);
  return data as ISubmission;
};
