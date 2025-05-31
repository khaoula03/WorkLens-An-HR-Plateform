import { message } from "antd";
import supabase from "../../supabaseClient";
import { ISubmission } from "../types";

export const addSubmission = async (newSubmission: ISubmission) => {
//getting the logged in user
 const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("Unable to retrieve logged-in user.");
  }

  //make sure all fields are filled
  for (const [key, value] of Object.entries(newSubmission)) {
    if (value === null || value === undefined || value === "") {
      throw new Error(`Field "${key}" is required and cannot be empty.`);
    }
  }
  const submissionWithUser = {
    ...newSubmission,
    user_id: user.id, 
  };
  const { data, error } = await supabase
    .from("job_submissions")
    .insert([submissionWithUser]);

  if (error) throw new Error(error.message);
  console.log(data);
  return data;
};
