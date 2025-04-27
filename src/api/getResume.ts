import supabase from "../../supabaseClient";

export const getResumeData = async (id: string) => {
  const { data, error } = await supabase
    .from("job_submissions")
    .select("resume")
    .eq("id", id)
    .single();

  if (error) {
    throw new Error(error.message);
  }
  if (!data?.resume) throw new Error("No resume found.");

  return {
    fileUrl: data.resume, //detching the resume url and placing it into file_url
  };
};
