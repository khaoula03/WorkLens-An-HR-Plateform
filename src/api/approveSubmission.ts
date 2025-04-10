import supabase from "../../supabaseClient";

export const approveSubmission = async (submissionId: string) => {
  //update status in job_submissions (using submissionId)
  const { error } = await supabase
    .from("job_submissions")
    .update({ status: "Approved" })
    .eq("id", submissionId);

  if (error) {
    throw new Error(error.message);
  }
  // Fetch the applicant's email from the job_submissions table
  const { data: submission, error: fetchError } = await supabase
    .from("job_submissions")
    .select("email")
    .eq("id", submissionId)
    .single();
  console.log(submission);

  if (fetchError) {
    throw new Error(fetchError.message);
  }

  const applicantEmail = submission.email;

  //update hiring_date in users table (using the applicant's email)
  const { error: updateUserError } = await supabase
    .from("users")
    .update({ hiring_date: new Date().toISOString() })
    .eq("email", applicantEmail);

  if (updateUserError) {
    throw new Error(updateUserError.message);
  }
};
