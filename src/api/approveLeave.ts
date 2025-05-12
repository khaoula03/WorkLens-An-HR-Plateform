import supabase from "../../supabaseClient";

export const approveLeave = async (id: string) => {
  console.log("leave id:", id);
  const { error, data: leavesData } = await supabase
    .from("leaves")
    .update({ status: "Approved" })
    .eq("id", id)
    .select("*");

  if (error) {
    throw new Error(error.message);
  }

  return leavesData;
};
