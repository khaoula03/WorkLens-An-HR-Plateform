import { useQuery } from "@tanstack/react-query";
import AvatarIcon from "../../assets/icons/avatar.png";
import { FcLeft } from "react-icons/fc";
import { Link, useParams } from "react-router-dom";
import { FcBinoculars } from "react-icons/fc";
import { Spin, Typography } from "antd";
import { FcAddressBook } from "react-icons/fc";
import FileCard from "../../Components/FileCard/FileCard";
import { getResumeData } from "../../api/getResume";
import { getLetterData } from "../../api/getLetter";
import { getSubmissionDetailsById } from "../../api/getSubmissions";

const SubmissionDetails = () => {
  //get the id from the url
  const { id } = useParams<{ id: string }>();
  //getting user details by id
  const { data: user } = useQuery({
    queryKey: ["job", id],
    queryFn: () => getSubmissionDetailsById(id),
  });
  console.log(user);
  // Fetch the resume data
  const {
    data: resumeData,
    isLoading: isLoadingResume,
    error: errorResume,
  } = useQuery({
    queryKey: ["resume", id],
    queryFn: () => getResumeData(id),
  });
  // Fetch the motivation letter data
  const {
    data: letterData,
    isLoading: isLoadingLetter,
    error: errorLetter,
  } = useQuery({
    queryKey: ["letter", id],
    queryFn: () => getLetterData(id),
  });
  if (isLoadingResume || isLoadingLetter) return <Spin />;
  if (errorResume || errorLetter)
    return (
      <p className="text-lg font-medium text-red-400">Error loading files</p>
    );
  return (
    <div className="w-full h-full flex flex-col gap-8  pb-4  ">
      <button
        type="button"
        onClick={() => window.history.back()}
        className="w-[112px] h-auto flex rounded-lg border py-2 px-[14px] gap-2 shadow-sm items-center"
      >
        <FcLeft />

        <p className="text-sm font-medium text-[#344054]">Go Back</p>
      </button>
      <div className="w-full h-auto flex gap-[20px]">
        <div className="w-full h-auto flex flex-col gap-4">
          <div className="w-full h-auto flex  gap-[20px] items-center">
            <img
              src={user?.profile_image || AvatarIcon}
              className="w-[42px] h-[42px] rounded-full"
            />
            <div className="flex flex-col gap-1 w-full h-auto">
              <p className="text-3xl font-medium text-[#101828]">
                {user?.full_name}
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
            <p className="text-lg font-medium text-[#101828]">About me</p>
            <p className="text-base font-normal text-[#667085]">{user?.bio}</p>
          </div>
        </div>
        <div className="flex flex-col items-start gap-8 w-1/3 rounded-lg shadow-md p-4 ">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-[#667085]">Country</p>
            <p>{user?.country}</p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-[#667085]">Portfolio</p>
            <Link to={user?.portfolio} className="flex gap-2 items-center ">
              <FcBinoculars />
              <p className="text-sm font-medium text-color-primary">
                View Portfolio
              </p>
            </Link>
          </div>
        </div>
        <div className="flex flex-col items-start gap-8 w-1/3 rounded-lg shadow-md p-4 ">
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
      <div className="flex gap-4 items-center justify-between">
        {resumeData && (
          <FileCard fileName="Resume" fileUrl={resumeData.fileUrl} />
        )}
        {letterData && (
          <FileCard fileName="Motivation Letter" fileUrl={letterData.fileUrl} />
        )}
      </div>
    </div>
  );
};

export default SubmissionDetails;
