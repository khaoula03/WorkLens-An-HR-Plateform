import { message } from "antd";
import supabase from "../../supabaseClient";

export const handleGoogleAuth = async () => {
  const { data: session, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
  });
  if (error) message.error(error.message);
  else {
    const token = session;
    console.log(token);
  }
};
