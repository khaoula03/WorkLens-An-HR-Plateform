import { useState } from "react";
import JobCard from "../../Components/JobCard/JobCard";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getAllJobs } from "../../api/getJobs";
import { Spin } from "antd";

const JobView = () => {
  const { data: jobs, isLoading } = useQuery({
    queryKey: ["jobs"],
    queryFn: getAllJobs,
  });

  const navigate = useNavigate();
  //state to track which button is being clicked
  const [clickedButton, setClickedButton] = useState<string | null>(null);

  //handle the clicked button (by label)
  const handleClick = (buttonLabel: string) => {
    setClickedButton(buttonLabel);
  };

  return (
    <div className="flex flex-col  gap-4">
      <header className="w-full h-auto flex flex-col gap-[20px] pb-[1px]">
        <div className="w-full h-auto gap-4 flex justify-between">
          <div className="w-full h-auto gap-4 ">
            <p className="text-lg font-medium text-[#101828]">Jobs Title </p>
            <p className="text-sm font-normal text-[#667085]">
              Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/createJob")}
            className="bg-color-primary text-white border py-[10px] px-4 rounded-lg flex items-center justify-center gap-2 text-sm font-medium hover:scale-105 duration-300 whitespace-nowrap"
          >
            <img
              src="src/assets/icons/plus.png"
              className="w-[14px] h-[14px] object-contain"
              alt="plus icon"
            />
            <span>Add Job</span>
          </button>
        </div>
        <div className="w-full h-auto">
          <div className="w-auto h-auto gap-4 flex ">
            <button
              onClick={() => handleClick("View All")}
              className={`w-auto h-auto bg-transparent text-sm font-medium text-[#667085] ${
                clickedButton === "View All"
                  ? "text-color-primary"
                  : "text-[#667085]"
              }`}
            >
              <p>View All</p>
            </button>
            <button
              onClick={() => handleClick("Informatics")}
              className={`w-auto h-auto bg-transparent text-sm font-medium text-[#667085] ${
                clickedButton === "Informatics"
                  ? "text-color-primary"
                  : "text-[#667085]"
              }`}
            >
              <p>Informatics</p>
            </button>
            <button
              onClick={() => handleClick("Business")}
              className={`w-auto h-auto bg-transparent text-sm font-medium text-[#667085] ${
                clickedButton === "Business"
                  ? "text-color-primary"
                  : "text-[#667085]"
              }`}
            >
              <p>Business</p>
            </button>
            <button
              onClick={() => handleClick("Design")}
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
      <div className="flex gap-6 justify-between flex-wrap w-full h-auto">
        {isLoading ? (
          <Spin />
        ) : (
          jobs?.map((job) => <JobCard key={job.id} job={job} />)
        )}
      </div>
    </div>
  );
};

export default JobView;
