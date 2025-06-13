import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { GetJobsById } from "../../api/getJobs";
import { useState } from "react";
import { FcBriefcase } from "react-icons/fc";
import { FcConferenceCall } from "react-icons/fc";
import { FcExpired } from "react-icons/fc";
import { FcLeft } from "react-icons/fc";
import {
  GetSubmissionsById,
  getSubmissionsByUser,
} from "../../api/getSubmissions";
import TableComponent from "../../Components/TableComponent/TableComponent";
import { useUserRole } from "../../api/getUser";
import { Button } from "antd";
import supabase from "../../../supabaseClient";

const JobDetails = () => {
  //get the id from the url
  const { id } = useParams<{ id: string }>();
  // see which tab is active(clicked)
  const [clickedButton, setClickedButton] = useState<
    "Job Brief" | "Submissions"
  >("Job Brief");

  //getting job details by id
  const { data: job } = useQuery({
    queryKey: ["job", id],
    queryFn: () => GetJobsById(id),
  });
  console.log(job);
  //getting submissions by job id
  const { data: submissions } = useQuery({
    queryKey: ["submissions", id],
    queryFn: () => GetSubmissionsById(id),
    enabled: !!id && clickedButton === "Submissions",
  });
  // getting user's submissions
  const { data: Usersubmissions, isLoading: isSubmissionsLoading } = useQuery({
    queryKey: ["user_submissions"],
    queryFn: getSubmissionsByUser,
  });
  const navigate = useNavigate();
  const { role } = useUserRole();
  const hasApplied = Usersubmissions?.some((sub) => sub.jobId === job?.id);

  return (
    <div className="w-full h-full flex flex-col gap-8  pb-12  ">
      <button
        type="button"
        onClick={() => window.history.back()}
        className="w-[112px] h-auto flex rounded-lg border py-2 px-[14px] gap-2 shadow-sm items-center"
      >
        <FcLeft />

        <p className="text-sm font-medium text-[#344054]">Go Back</p>
      </button>
      <div className="w-full h-auto flex gap-[20px]">
        <div className="w-full h-auto flex gap-4">
          <div className="w-full h-auto flex gap-[20px]">
            <img
              src={job?.job_image}
              className="w-[42px] h-[42px] rounded-full"
            />
            <p className="text-3xl font-medium text-[#101828]">{job?.title}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6 w-full h-auto">
        <header className="w-full h-auto pb-[1px] gap-[20px] flex flex-col ">
          <div className="w-full h-auto flex gap-4">
            <p className="text-lg font-medium text-[#101828]"> Job Overview</p>
          </div>
          <div className="w-full h-auto gap-6 flex">
            <button
              onClick={() => {
                setClickedButton("Job Brief");
              }}
              className={`w-auto rounded-[6px] h-auto py-2 px-3 text-sm font-medium text-[#667085] ${
                clickedButton === "Job Brief"
                  ? "text-color-primary bg-[#F9F5FF]"
                  : "text-[#667085]"
              }`}
            >
              <p>Job Brief</p>
            </button>
            {role === "admin" && (
              <button
                onClick={() => {
                  setClickedButton("Submissions");
                }}
                className={`w-auto rounded-[6px] h-auto py-2 px-3 text-sm font-medium text-[#667085] ${
                  clickedButton === "Submissions"
                    ? "text-color-primary bg-[#F9F5FF]"
                    : "text-[#667085]"
                }`}
              >
                <p>Submissions</p>
              </button>
            )}
          </div>
          <hr className="w-full h-[1px] bg-[#EAECF0]" />
        </header>
        {clickedButton === "Job Brief" && (
          <div className="w-full h-auto flex flex-col gap-8">
            <div className="w-full h-auto rounded-lg p-4 bg-[#F9F5FF] shadow-sm">
              <p className="text-base font-normal text-[#6941C6]">
                {job?.description}
              </p>
            </div>
            <div className="w-full h-auto rounded-lg p-4 flex flex-col gap-4 shadow-sm">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <FcBriefcase />{" "}
                  <p className="text-sm font-medium text-[#101828]">
                    Skills :{" "}
                    <span className="text-sm font-normal text-[#667085]">
                      {job?.skills}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <FcConferenceCall />
                  <p className="text-sm font-medium text-[#101828]">
                    Open Seats :{" "}
                    <span className="text-sm font-normal text-[#667085]">
                      {job?.open_seats}
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <FcExpired />
                  <p className="text-sm font-medium text-[#101828]">
                    Deadline :{" "}
                    <span className="text-sm font-normal text-[#667085]">
                      {job?.deadline}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            {role !== "admin" && (
              <div className="flex justify-end items-center">
                <Button
                  color="purple"
                  variant="filled"
                  className="w-[112px]"
                  onClick={async () => {
                    const {
                      data: { user },
                    } = await supabase.auth.getUser();

                    if (!user) {
                      navigate("/login");
                    } else {
                      navigate(`/create_submission/${job?.id}`);
                    }
                  }}
                  disabled={hasApplied}
                >
                  {hasApplied ? "Already Applied" : "Apply"}
                </Button>
              </div>
            )}
          </div>
        )}
        {role === "admin" && (
          <>{clickedButton === "Submissions" && <TableComponent />}</>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
