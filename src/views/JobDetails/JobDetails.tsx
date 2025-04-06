const JobDetails = () => {
  // const { job_image, title, description, deadline } = job;
  return (
    <div className="w-full h-full flex flex-col gap-12  pb-12  ">
      <button
        type="button"
        className="w-[112px] h-auto flex rounded-lg border py-2 px-[14px] gap-2 shadow-sm items-center"
      >
        <img
          src="src\assets\icons\backArrow.png"
          className="w-[14px] h-[14px]"
        />
        <p className="text-sm font-medium text-[#344054]">Go Back</p>
      </button>
      <div className="w-full h-auto flex gap-[20px]">
        <div className="w-full h-auto flex gap-4">
          <div className="w-full h-auto flex gap-[20px]">
            <p className="text-3xl font-medium text-[#101828]">kkkkkkkkk</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
