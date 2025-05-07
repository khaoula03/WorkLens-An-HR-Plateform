import React from "react";
import TemplateForm from "../../Components/TemplateForm/TemplateForm";
import { useUserRole } from "../../api/getUser";

const ProfileSettings = () => {
  const { role } = useUserRole();
  return (
    <div className="mt-[38px]">
      <TemplateForm role={role} />
    </div>
  );
};

export default ProfileSettings;
