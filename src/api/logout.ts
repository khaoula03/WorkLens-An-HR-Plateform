import { message } from "antd";
import supabase from "../../supabaseClient";

export const handleLogout = async () => {
  const { error } = await supabase.auth.signOut();
  localStorage.removeItem("userInfo");
  message.error(error?.message);
  window.location.href = "/login";
};
