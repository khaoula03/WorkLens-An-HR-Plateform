import { message } from "antd";
import supabase from "../../supabaseClient";

export const getAllJobs = async () => {
  const { data, error } = await supabase
    .from("Jobs")
    .select("id,title,description,deadline,job_image");
  if (error) message.error(error.message);
  return data;
};
