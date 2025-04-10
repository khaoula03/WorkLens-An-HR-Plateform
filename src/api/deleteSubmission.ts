import supabase from "../../supabaseClient";

export const deleteSubmission = async (submissionId: string) => {
  const { data, error } = await supabase
    .from("job_submissions")
    .delete()
    .eq("id", submissionId);

  if (error) {
    console.error("Error deleting submission:", error);
  }
  return data;
};
