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
  const { data, error } = await supabase.from("leaves").select("type");

  if (error) throw new Error(error.message);

  const result: Record<string, number> = {};

  data.forEach((leave) => {
    const type = leave.type;
    if (!type) return;
    result[type] = (result[type] || 0) + 1;
  });

  return result;
};
//get leaves of current user
export const fetchUserLeaves = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not logged in");

  const { data, error } = await supabase
    .from("leaves")
    .select("start_date, end_date")
    .eq("employee_id", user.id);

  if (error) throw error;
  return data;
};
