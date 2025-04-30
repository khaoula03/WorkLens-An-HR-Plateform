import React from "react";
import JobTemplate from "../../Components/JobTemplate/JobTemplate";
import { useParams } from "react-router-dom";

const EditJob = () => {
  const { id } = useParams();
  console.log("🧠 jobId =", id);

  return (
    <div>
      <JobTemplate title="Update" subtitle="Update Job" jobId={Number(id)} />
    </div>
  );
};

export default EditJob;
