import { Link } from "react-router-dom";
import { deleteJob } from "../../api/deleteJob";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useUserRole } from "../../api/getUserRole";

const JobCard = ({ job }) => {
  const { id, job_image, title, description, deadline } = job;
  const queryClient = useQueryClient();
  //function to truncate text if too long
  const truncateText = (text: string, maxLength: number) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };
  const { mutate } = useMutation({
    mutationFn: deleteJob,
    onSuccess: () => {
      queryClient.invalidateQueries(["Jobs"]);
    },
  });

  const handleDelete = (e) => {
    e.preventDefault();
    mutate(id);
  };

  const { role } = useUserRole();

  return (
    <div className="w-auto h-auto max-w-[361.6px] gap-6 flex ">
      <div className="w-full h-auto rounded-lg bg-white shadow-md">
        <div className="w-full h-auto flex-col flex px-6 pt-6 gap-3">
          <header className="flex gap-2 w-full h-auto items-center">
            <div className="w-full h-auto gap-3 flex">
              <img src={job_image} className="w-[42px] h-[42px]" />
              <p className="text-base font-medium text-[#101828]">{title}</p>
            </div>
            <div className="w-auto h-auto flex items-start justify-end gap-2 lg:flex hidden">
              {/*delete and edit actions are only visible to admins*/}
              {role === "admin" && (
                <>
                  <Link
                    to={`/jobs/${job.id}`}
                    className="w-[23.6px] h-[23.3px]"
                  >
                    <img
                      src="src\assets\icons\jobCard\edit.png"
                      className="w-[23.6px] h-[23.3px]"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="w-[23.6px] h-[23.3px]"
                  >
                    <img
                      src="src\assets\icons\jobCard\delete.png"
                      className="w-[23.6px] h-[23.3px]"
                    />
                  </button>
                </>
              )}
            </div>
          </header>
          <div className="text-sm font-normal text-[#667085] w-full h-auto">
            {truncateText(description, 150)}
          </div>
          <div className="text-sm font-medium text-[#667085] w-full h-auto">
            {deadline}
          </div>
          <div className="w-[47px] h-[22px] rounded-2xl py-0.5 px-2 bg-[#ECFDF3]">
            <p className="text-xs font-medium text-[#027A48]"> Open</p>
          </div>
        </div>
        <hr className="w-auto h-[1px] bg-[#EAECF0]" />
        <div className="w-full h-[53px] py-4 px-6 flex justify-end">
          <Link
            to={`/job_details/${job.id}`}
            className="text-sm font-medium text-color-primary"
          >
            {" "}
            See more
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
