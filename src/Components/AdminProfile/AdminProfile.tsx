import { useQuery } from "@tanstack/react-query";
import { message, Spin } from "antd";
import avatarIcon from "../../assets/icons/avatar.png";
import supabase from "../../../supabaseClient";
import { getUserDetailsById } from "../../api/getUser";

const AdminProfile = () => {
  const {
    data: userProfile,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      if (authError || !user) {
        throw new Error(authError?.message || "User not authenticated");
      }
      const userDetails = await getUserDetailsById(user.id);
      if (!userDetails) {
        throw new Error("User details not found");
      }
      return userDetails;
    },
  });

  if (isLoading) return <Spin />;
  if (isError || !userProfile) {
    message.error((error as Error)?.message || "Error loading profile");
    return <p>Failed to load profile.</p>;
  }

  return (
    <div className="w-[250px] flex flex-col items-center p-4 gap-4">
      <img
        src={userProfile.avatar || avatarIcon}
        alt="User Avatar"
        className="w-28 h-28 rounded-full "
      />
      <h2 className="text-lg font-semibold mt-2">{userProfile.name}</h2>
      <p className="text-gray-500">{userProfile.specialty}</p>
    </div>
  );
};

export default AdminProfile;
