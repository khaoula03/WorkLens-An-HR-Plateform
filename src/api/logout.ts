import { message } from "antd";
import supabase from "../../supabaseClient";

export const handleLogout = async () => {
  const { error } = await supabase.auth.signOut();
  message.error(error?.message);
  window.location.href = "/login";
};
