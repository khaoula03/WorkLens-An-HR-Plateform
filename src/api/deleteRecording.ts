import supabase from "../../supabaseClient";

export const deleteRecording = async (id: string) => {
  const { error } = await supabase.from("recordings").delete().eq("id", id);
  if (error) throw error;
};