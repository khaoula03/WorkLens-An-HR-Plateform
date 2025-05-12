import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { message, Spin } from "antd";
import avatarIcon from "../../assets/icons/avatar.png";
import supabase from "../../../supabaseClient";
import { getUserDetailsById } from "../../api/getUser";
import balanceIcon from "../../assets/icons/balance.png";
import LeaveSubmission from "../LeaveSubmission/LeaveSubmission";

const Profile = ({ balance }: { balance?: number }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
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
        className="w-24 h-24 rounded-full "
      />
      <h2 className="text-lg font-semibold mt-2">{userProfile.name}</h2>
      <p className="text-gray-500">{userProfile.specialty}</p>
      {balance && (
        <div className=" w-[200px] border rounded-lg p-4 ">
          <div className="flex gap-4 items-center justify-between">
            <p>Balance</p>
          </div>
          <div className="flex gap-4 items-center justify-between">
            <p
              className={`text-3xl items-center font-bold ${
                balance < 0 ? "text-red-500" : "text-gray-800"
              }`}
            >
              {balance < 10 && balance >= 0 ? `0${balance}` : balance}
              {balance < 0 && " ⚠️"}
            </p>

            <img
              src={balanceIcon}
              alt={balanceIcon}
              className="w-[40px] h-[40px]"
            />
          </div>
        </div>
      )}
      <>
        <button
          className="mt-4 w-full bg-color-primary text-white py-2 rounded-lg hover:bg-color-primary-hover"
          onClick={() => setIsModalOpen(true)}
        >
          Apply for Leave
        </button>
        <LeaveSubmission
          open={isModalOpen}
          onCancel={() => setIsModalOpen(false)}
        />
      </>
    </div>
  );
};

export default Profile;
