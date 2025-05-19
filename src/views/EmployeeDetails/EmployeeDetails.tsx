import { useQuery } from "@tanstack/react-query";
import AvatarIcon from "../../assets/icons/avatar.png";
import { FcLeft } from "react-icons/fc";
import { FcSettings } from "react-icons/fc";
import { useNavigate, useParams } from "react-router-dom";
import { FcBinoculars } from "react-icons/fc";
import { Typography } from "antd";
import { FcAddressBook } from "react-icons/fc";
import { getUserDetailsById } from "../../api/getUser";

const EmployeeDetails = () => {
  //get the id from the url
  const { id } = useParams<{ id: string }>();
  //getting user details by id
  const { data: user } = useQuery({
    queryKey: ["user", id],
    enabled: !!id,
    queryFn: () => getUserDetailsById(id),
  });
  const navigate = useNavigate();
  return (
    <div className="w-full h-full flex flex-col gap-8  pb-4  ">
      <div className=" flex gap-8 justify-between items-center">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="w-[112px] h-auto flex rounded-lg border py-2 px-[14px] gap-2 shadow-sm items-center"
        >
          <FcLeft />

          <p className="text-sm font-medium text-[#344054]">Go Back</p>
        </button>
        <button
          type="button"
          onClick={() => navigate(`/settings/${id}`)}
          className="w-[80px] h-auto flex rounded-lg border p-2 gap-5 shadow-sm items-center"
        >
          <FcSettings />

          <p className="text-sm font-medium text-[#344054]">Edit</p>
        </button>
      </div>

      <div className="w-full h-auto flex gap-[20px]">
        <div className="w-full h-auto flex flex-col gap-4">
          <div className="w-full h-auto flex  gap-[20px] items-center">
            <img
              src={user?.avatar || AvatarIcon}
              className="w-[42px] h-[42px] rounded-full"
            />
            <div className="flex flex-col gap-1 w-full h-auto">
              <p className="text-3xl font-medium text-[#101828]">
                {user?.name}
              </p>
              <p className="text-base font-normal text-[#667085]">
                {user?.email}
              </p>
            </div>
          </div>
        </div>
      </div>
      <hr className="w-full h-[1px] bg-[#EAECF0]" />
      <div className="flex w-full h-auto justify-between gap-4 ">
        <div className="flex flex-col w-2/3 rounded-lg shadow-md p-4 ">
          <div className="flex flex-col gap-2 ">
            <p className="text-lg font-medium text-[#101828]">Experience</p>
            <p className="text-base font-normal text-[#667085]">
              {user?.experience}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-8 w-1/3 rounded-lg shadow-md p-4 ">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-4 justify-between">
              <p className="text-sm font-medium  text-[#667085]">Resume</p>
              <a
                href={user?.resume}
                className="flex gap-2 items-center "
                target="_blank"
                rel="noopener noreferrer"
              >
                <FcBinoculars />
                <p className="text-sm font-medium text-color-primary">
                  View Resume
                </p>
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col  gap-8 w-1/3 rounded-lg shadow-md p-4 ">
          <div className="flex flex-col gap-2 justify-between">
            <p className="text-sm font-medium text-[#667085]">Email</p>
            <Typography.Link
              href={`mailto:${user?.email}`}
              target="_blank"
              className="text-color-primary flex gap-2 items-center"
            >
              <FcAddressBook />
              {user?.email}
            </Typography.Link>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-8 w-1/3 rounded-lg shadow-md p-4 ">
        <div className="flex flex-col">
          <div className="flex flex-col gap-6  justify-between">
            <p className="text-lg font-medium text-[#101828]">
              🧾 Other Informations :
            </p>
            <div className=" gap-4 flex flex-col">
              <p className=" text-color-primary text-md font-medium">
                🛠️ Specialty :
                <p className="text-sm font-medium  text-[#667085]">
                  {" "}
                  {user?.specialty}
                </p>
              </p>
              <p className=" text-color-primary text-md font-medium">
                🏢 Department :
                <p className="text-sm font-medium  text-[#667085]">
                  {" "}
                  {user?.department}
                </p>
              </p>
              <p className=" text-color-primary text-md font-medium">
                ☎️ Phone Number :
                <p className="text-sm font-medium  text-[#667085]">
                  {user?.phone_number}
                </p>
              </p>
              <p className=" text-color-primary text-md font-medium">
                🗓️ Joined company on :
                <p className="text-sm font-medium  text-[#667085]">
                  {user?.hiring_date}
                </p>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;
