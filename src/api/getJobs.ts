import { message } from "antd";
import supabase from "../../supabaseClient";

//get all jobs
export const getAllJobs = async () => {
  const { data, error } = await supabase
    .from("Jobs")
    .select("id,title,description,deadline,job_image");
  if (error) message.error(error.message);
  return data;
};

//get jobs by department
export const GetJobByDepartment = async (department: string) => {
  const { data, error } = await supabase
    .from("Jobs")
    .select("*")
    .eq("department", department);
  if (error) message.error(error.message);
  return data;
};
