import { message } from "antd";
import supabase from "../../supabaseClient";
import { IJob } from "../types";

export const addJob = async (newJob: IJob) => {
  const { data, error } = await supabase.from("Jobs").insert([newJob]);
  if (error) message.error(error.message);
  console.log(data);
  return data;
};
