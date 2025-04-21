import { message } from "antd";
import supabase from "../../supabaseClient";
import { RcFile } from "antd/es/upload";

export const updateUser = async (updatedUser) => {
  console.log("updatedUser:", updatedUser);
  const { id, ...updatedData } = updatedUser;

  const { data, error } = await supabase
    .from("users")
    .update(updatedData)
    .eq("id", id)
    .select();

  if (error) {
    message.error(error.message);
    return { data: null, error }; // Return error if there is one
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

export const updatePhoto = async (file: File) => {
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
