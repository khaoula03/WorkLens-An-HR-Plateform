import { message } from "antd";
import supabase from "../../supabaseClient";
//get all leaves
export const getAllLeaves = async () => {
  const { data, error } = await supabase.from("leaves").select("*");
  if (error) message.error(error.message);
  return data;
};
//getting the total of leaves in each type
export const fetchLeaveCounts = async (): Promise<Record<string, number>> => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data, error } = await supabase
    .from("leaves")
    .select("type")
    .eq("employee_id", user?.id); // getting leaves of the current user

  if (error) throw new Error(error.message);

  const defaultCounts: Record<string, number> = {
    Vacation: 0,
    Sick: 0,
    Personal: 0,
    Casual: 0,
  };

  data.forEach((leave) => {
    const type = leave.type;
    if (type && Object.keys(defaultCounts).includes(type)) {
      defaultCounts[type] += 1;
    }
  });

  return defaultCounts;
};

//get leaves of current user
export const fetchUserLeaves = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not logged in");

  const { data, error } = await supabase
    .from("leaves")
    .select("*")
    .eq("employee_id", user.id);

  if (error) throw error;
  return data;
};
