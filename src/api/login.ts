import { message } from "antd";
import supabase from "../../supabaseClient";

export const handleLogin = async (
  email: string,
  password: string,
  name: string
) => {
  const { data: session, error } = await supabase.auth.signInWithPassword({
    email,
    password,
    name,
  });
  if (error) message.error(error.message);
  else {
    message.success("✅ Sign up done successfully !");

    const token = session;
    console.log(token);
  }
};

export const handleSignup = async (
  email: string,
  password: string,
  name: string
) => {
  const { data: session, error } = await supabase.auth.signUp({
    email,
    password,
    name,
  });
  if (error) message.error(error.message);
  else {
    message.success("✅ Sign up done successfully !");
    const token = session;
    console.log(token);
  }
};

export const handleGoogleAuth = async () => {
  const { data: session, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
  });
  if (error) message.error(error.message);
  else {
    message.success("✅ Sign up done successfully !");
    const token = session;
    console.log(token);
  }
};
