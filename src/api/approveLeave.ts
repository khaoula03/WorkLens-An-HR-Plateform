import supabase from "../../supabaseClient";

export const approveLeave = async (leaveId: string) => {
  const { error, data: leavesData } = await supabase
    .from("leaves")
    .update({ status: "Approved" })
    .eq("id", leaveId)
    .select("*");

  if (error) {
    throw new Error(error.message);
  }

  return leavesData;
};
