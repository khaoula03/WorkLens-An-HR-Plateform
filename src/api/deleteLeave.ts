import { message } from "antd";
import supabase from "../../supabaseClient";

export const deleteLeave = async (id: string) => {
  const { error } = await supabase.from("leaves").delete().eq("id", id);

  if (error) message.error(error.message);
};
