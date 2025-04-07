import { message } from "antd";
import supabase from "../../supabaseClient";
import { IJob } from "../types";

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

//get jobs by id
export const GetJobsById = async (id: string) => {
  const { data, error } = await supabase
    .from("Jobs")
    .select(
      "id,title,description,deadline,job_image,open_seats,department,skills"
    )
    .eq("id", id)
    .single(); //so that it returns one object and not an array

  if (error) message.error(error.message);
  return data as IJob;
};

export const GetSubmissionsById = async (jobId: string) => {
  const { data, error } = await supabase
    .from("job_submissions")
    .select("*")
    .eq("jobId", jobId);
  if (error) message.error(error.message);
  return data;
};
