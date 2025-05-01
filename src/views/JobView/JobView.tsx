import { useState } from "react";
import JobCard from "../../Components/JobCard/JobCard";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getAllJobs, GetJobByDepartment } from "../../api/getJobs";
import { Spin } from "antd";
import { useUserRole } from "../../api/getUser";
import { getSubmissionsByUser } from "../../api/getSubmissions";

const JobView = () => {
  const navigate = useNavigate();
  //state to track which button is being clicked
  const [clickedButton, setClickedButton] = useState<string | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<string>("");

  //handle the clicked button (by label and by department)
  const handleClick = (buttonLabel: string, department: string) => {
    setClickedButton(buttonLabel);
    setSelectedDepartment(department);
  };

  //useQuery for getting all the jobs
  const { data: AllJobs, isLoading } = useQuery({
    queryKey: ["jobs", "all"],
    queryFn: getAllJobs,
  });

  //useQuery for getting filtered jobs
  const { data: FilteredJobs, isLoading: isFilteredJobsLoading } = useQuery({
    queryKey: ["jobs", selectedDepartment],
    queryFn: () => GetJobByDepartment(selectedDepartment),
  });
  // getting user's submissions
  const { data: submissions, isLoading: isSubmissionsLoading } = useQuery({
    queryKey: ["user_submissions"],
    queryFn: getSubmissionsByUser,
  });
  const { role } = useUserRole();

  return (
    <div className="flex flex-col mt-[38px] gap-4">
      <header className="w-full h-auto flex flex-col gap-[20px] pb-[1px] pt-2 ]">
        <div className="w-full h-auto gap-4 flex justify-between">
          <div className="w-full h-auto gap-4">
            <p className="text-lg font-medium text-[#101828]">
              {selectedDepartment
                ? `${selectedDepartment} Department`
                : "All Jobs"}{" "}
            </p>
            <p className="text-sm font-normal text-[#667085]">
              {selectedDepartment
                ? `These are the jobs available in the ${selectedDepartment} department`
                : "These are all the jobs available."}{" "}
            </p>
          </div>
          {role === "admin" && (
            <button
              type="button"
              onClick={() => navigate("/create_job")}
              className="bg-color-primary text-white border py-[10px] px-4 rounded-lg flex items-center justify-center gap-2 text-sm font-medium hover:scale-105 duration-300 whitespace-nowrap"
            >
              <img
                src="src/assets/icons/plus.png"
                className="w-[14px] h-[14px] object-contain"
                alt="plus icon"
              />
              <span>Add Job</span>
            </button>
          )}
        </div>
        <div className="w-full h-auto ">
          <div className="w-auto h-auto gap-4 flex ">
            <button
              onClick={() => {
                handleClick("View All", "");
              }}
              className={`w-auto h-auto bg-transparent text-sm font-medium text-[#667085] ${
                clickedButton === "View All"
                  ? "text-color-primary"
                  : "text-[#667085]"
              }`}
            >
              <p>View All</p>
            </button>
            <button
              onClick={() => handleClick("Informatics", "Informatics")}
              className={`w-auto h-auto bg-transparent text-sm font-medium text-[#667085] ${
                clickedButton === "Informatics"
                  ? "text-color-primary"
                  : "text-[#667085]"
              }`}
            >
              <p>Informatics</p>
            </button>
            <button
              onClick={() => handleClick("Business", "Business")}
              className={`w-auto h-auto bg-transparent text-sm font-medium text-[#667085] ${
                clickedButton === "Business"
                  ? "text-color-primary"
                  : "text-[#667085]"
              }`}
            >
              <p>Business</p>
            </button>
            <button
              onClick={() => handleClick("Design", "Design")}
              className={`w-auto h-auto bg-transparent text-sm font-medium text-[#667085] ${
                clickedButton === "Design"
                  ? "text-color-primary"
                  : "text-[#667085]"
              }`}
            >
              <p>Design</p>
            </button>
          </div>
        </div>
      </header>
      <hr className="w-full h-[1px] bg-[#EAECF0]" />

      {/*job display*/}
      <div className=" grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-between  w-full h-auto">
        {isLoading || isFilteredJobsLoading ? (
          <Spin />
        ) : (
          <>
            {selectedDepartment
              ? FilteredJobs?.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    role={role}
                    submissions={submissions}
                  />
                )) //if selectedDepartment exists
              : //else
                AllJobs?.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    role={role}
                    submissions={submissions}
                  />
                ))}
          </>
        )}
      </div>
    </div>
  );
};

export default JobView;
