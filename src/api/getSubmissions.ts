import { message } from "antd";
import supabase from "../../supabaseClient";

export const GetSubmissionsById = async (jobId: string) => {
  const { data, error } = await supabase
    .from("job_submissions")
    .select(
      `
        *,
        Jobs (
          job_image
        )
      `
    )
    .eq("jobId", jobId);
  if (error) message.error(error.message);
  return data;
};
