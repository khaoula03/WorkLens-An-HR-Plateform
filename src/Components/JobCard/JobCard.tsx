import { Link } from "react-router-dom";
import { deleteJob } from "../../api/deleteJob";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import editIcon from "../../assets/icons/jobCard/edit.png";
import deleteIcon from "../../assets/icons/jobCard/delete.png";
import { message } from "antd";
import { useState } from "react";

import PopUp from "../PopUp/PopUp";

const JobCard = ({ job, role = null, submissions = [] }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [actionType, setActionType] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const { id, job_image, title, description, deadline } = job;
  const queryClient = useQueryClient();

  const truncateText = (text: string, maxLength: number) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };
  const hasApplied = submissions?.some(
    (submission) => submission.jobId === job.id
  );
  const handleConfirm = () => {
    if (!selectedJob?.id) {
      message.error("No Job selected");
      return;
    }
    if (actionType === "delete") {
      DeleteJob.mutate(selectedJob.id);
    }
    setIsModalVisible(false); // Close the modal after action
  };
  const showModal = (job, action) => {
    setSelectedJob(job);
    setActionType(action);
    setIsModalVisible(true);
  };
  const DeleteJob = useMutation({
    mutationFn: deleteJob,
    onSuccess: () => {
      message.success("Job deleted");
      queryClient.invalidateQueries(["jobs"]);
    },
    onError: (error) => {
      message.error(error.message);
    },
  });
  const handleCancel = () => {
    setIsModalVisible(false); // Close the modal
  };
  const isDeadlinePast = new Date(deadline) < new Date();

  return (
    <div className="w-auto h-auto max-w-[361.6px] gap-6 flex ">
      <div className="w-full h-[280px] flex flex-col rounded-lg bg-white shadow-md">
        <div className="w-full h-auto flex-col flex px-6 pt-6 gap-3">
          <header className="flex gap-2 w-full h-auto items-center">
            <div className="w-full h-auto gap-3 flex items-center">
              <img src={job_image} className="w-[42px] h-[42px] rounded-lg" />
              <p className="text-base font-medium text-[#101828]">
                {title}{" "}
                {hasApplied && <span className="text-green-500">✅</span>}
              </p>
            </div>
            <div className="w-auto h-auto flex items-start justify-end gap-2 lg:flex ">
              {role === "admin" && (
                <>
                  <Link
                    to={`/jobs/${job.id}`}
                    className="w-[23.6px] h-[23.3px]"
                  >
                    <img src={editIcon} className="w-[23.6px] h-[23.3px]" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => showModal(job, "delete")}
                    className="w-[23.6px] h-[23.3px]"
                  >
                    <img src={deleteIcon} className="w-[23.6px] h-[23.3px]" />
                  </button>
                </>
              )}
            </div>
          </header>

          <div className="text-sm font-normal text-[#667085] w-full h-[60px] overflow-hidden">
            {truncateText(description, 150)}
          </div>
          <div className="text-sm font-medium text-[#667085] w-full h-auto">
            {deadline}
          </div>
          <div className="w-[47px] h-[22px] rounded-2xl py-0.5 px-2 mb-3">
            {isDeadlinePast ? (
              <div className="w-[60px] h-[22px] rounded-2xl py-0.5 px-2 bg-[#FEF3F2]">
                <p className="text-xs font-medium text-[#B42318]">Closed</p>
              </div>
            ) : (
              <div className="w-[47px] h-[22px] rounded-2xl py-0.5 px-2 bg-[#ECFDF3]">
                <p className="text-xs font-medium text-[#027A48]">Open</p>
              </div>
            )}
          </div>
        </div>

        <hr className="w-auto h-[1px] bg-[#EAECF0]" />

        <div className="w-full h-[20px] py-4 px-6 flex justify-end">
          <Link
            to={`/job_details/${job.id}`}
            className="text-sm font-medium text-color-primary"
          >
            See more
          </Link>
        </div>
      </div>
      <PopUp
        open={isModalVisible}
        onOk={handleConfirm}
        onCancel={handleCancel}
        actionType={actionType}
      />
    </div>
  );
};

export default JobCard;
