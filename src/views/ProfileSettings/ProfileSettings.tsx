import React from "react";
import TemplateForm from "../../Components/TemplateForm/TemplateForm";
import { useUserRole } from "../../api/getUser";

const ProfileSettings = () => {
  const { role } = useUserRole();
  return (
    <div>
      <TemplateForm role={role} />
    </div>
  );
};

export default ProfileSettings;
