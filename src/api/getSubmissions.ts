import { message } from "antd";
import supabase from "../../supabaseClient";

export const GetSubmissionsById = async (jobId: string) => {
  const { data, error } = await supabase
    .from("job_submissions")
    .select("*")
    .eq("jobId", jobId);
  if (error) message.error(error.message);
  return data;
};

//get all submissions
export const getAllSubmissions = async () => {
  const { data, error } = await supabase.from("job_submissions").select("*");
  if (error) message.error(error.message);
  return data;
};
