import { message } from "antd";
import supabase from "../../supabaseClient";
import { ISubmission } from "../types";

export const addSubmission = async (newSubmission: ISubmission) => {
  const { data, error } = await supabase
    .from("job_submissions")
    .insert([newSubmission]);

  if (error) message.error(error.message);
  console.log(data);
  return data;
};
