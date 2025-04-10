import { message } from "antd";
import supabase from "../../supabaseClient";

export const updateJob = async (updatedJob) => {
  const { id, ...updatedData } = updatedJob;

  const { data, error } = await supabase
    .from("Jobs")
    .update(updatedData)
    .eq("id", id)
    .select();

  if (error) {
    message.error(error.message);
    return { data: null, error }; // Return error if there is one
  }
  message.success("Job updated successfully!");
  return data;
};
