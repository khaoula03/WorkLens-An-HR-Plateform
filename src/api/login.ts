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
  console.log("Signing up with:", email, password, name);

  const { data: session, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: name, // Store name in user_metadata
      },
    },
  });

  //debugging
  console.log("User metadata in response:", session?.user?.user_metadata);
  console.log("Signing up with:", email, password, name);
  //debugging

  if (error) message.error(error.message);
  else {
    message.success("✅ Sign up done successfully !");

    const token = session;
    console.log(token);
  }

  // Step 2: After the user is created, insert additional details into `public.users` table
  //const { error: dbError } = await supabase.from("users").upsert([
  //{
  //  email: user?.email,
  //  name: name, // Save the name the user entered
  // },
  //]);
  //if (dbError) message.error(dbError.message);
  //else {
  //  console.log(session);
  //}

  const { data: userData } = await supabase.auth.getUser();
  const user = userData.user;
  console.log(user?.user_metadata?.display_name);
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
