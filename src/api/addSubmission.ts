import { message } from "antd";
import supabase from "../../supabaseClient";
import { ISubmission } from "../types";

export const addSubmission = async (newSubmission: ISubmission) => {
  for (const [key, value] of Object.entries(newSubmission)) {
    if (value === null || value === undefined || value === "") {
      throw new Error(`Field "${key}" is required and cannot be empty.`);
    }
  }
  const { data, error } = await supabase
    .from("job_submissions")
    .insert([newSubmission]);

  if (error) throw new Error(error.message);
  console.log(data);
  return data;
};
