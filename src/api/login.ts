import { message } from "antd";
import supabase from "../../supabaseClient";

export const handleLogin = async (email: string, password: string) => {
  const { data: session, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) message.error(error.message);
  else {
    const token = session;
    console.log(token);
  }
};

export const handleSignup = async (email: string, password: string) => {
  const { data: session, error } = await supabase.auth.signUp({
    email,
    password,
  });
  if (error) message.error(error.message);
  else {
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
    const token = session;
    console.log(token);
  }
};
