import { message } from "antd";
import supabase from "../../supabaseClient";
import dayjs from "dayjs";
import { IUser } from "../types";

export const updateUser = async (updatedUser: IUser) => {
  const { id, ...formValues } = updatedUser;

  //fetch original data for comparison
  const { data: user, error: fetchError } = await supabase
    .from("users")
    .select("*")
    .eq("id", id)
    .single();

  if (fetchError || !user) {
    message.error("Failed to fetch current user data.");
    return { data: null, error: fetchError };
  }

  // only take non empty fields and changed data
  const updatedData = {};

  for (const key in formValues) {
    const value = formValues[key];

    const isEmpty = value === "" || value === null || value === undefined;

    const isChanged = value !== user[key];

    if (isChanged && !isEmpty) {
      updatedData[key] =
        key === "hiring_date" ? dayjs(value).format("YYYY-MM-DD") : value; //to make sure if the field is hiring_date its value to be formatted first
    }
  }

  // cancel if no changes to be submitted
  if (Object.keys(updatedData).length === 0) {
    message.error("No changes to update.");
    return { data: null, error: null };
  }

  //send the updated data
  const { data, error } = await supabase
    .from("users")
    .update(updatedData)
    .eq("id", id)
    .select();

  if (error) {
    message.error(error.message);
    return { data: null, error };
  }

  message.success("User updated successfully!");
  return data;
};

// export const updatePhoto = async (file?: RcFile) => {
//   if (!file) return;

//   const { data, error } = await supabase.storage
//     .from("users")
//     .upload(`avatars/${file.name}`, file, {
//       cacheControl: "3600",
//       upsert: true,
//     });

//   if (error) {
//     return null;
//   }
//   return data?.path;
// };

export const updatePhoto = async (file?: File) => {
  if (!file) return null;

  const sanitizedName = file.name.replace(/\s+/g, "_").replace(/[^\w.-]/g, "");

  const filePath = `avatars/${Date.now()}_${sanitizedName}`;

  const { error } = await supabase.storage
    .from("users")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: true,
    });

  if (error) {
    console.error("Upload error:", error.message);
    return null;
  }

  return filePath;
};
export const getPublicUrl = (filePath: string) => {
  const { data } = supabase.storage.from("users").getPublicUrl(filePath);
  console.log("data:", data);

  if (!data?.publicUrl) throw new Error("something went wrong");

  return data?.publicUrl;
};
