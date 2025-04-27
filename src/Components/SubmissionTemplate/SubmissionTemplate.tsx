import { Controller, useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import ProfileImage from "../ProfileImage/ProfileImage";
import { addSubmission } from "../../api/addSubmission";
import UploadResume from "../UploadResume/UploadResume";
import UploadLetter from "../UploadLetter/UploadLetter";
import { data, useParams } from "react-router-dom";
import { Input, message, Select } from "antd";
import TimezoneSelect, { type ITimezone } from "react-timezone-select";
import { COUNTRIES } from "../../Constants/Countries/Countries";
import { useEffect, useState } from "react";
import TextArea from "antd/es/input/TextArea";
import supabase from "../../../supabaseClient";

const SubmissionTemplate = () => {
  //get the id from the url
  const { id } = useParams<{ id: string }>();
  const { mutate } = useMutation({
    mutationFn: addSubmission,
    onSuccess: () => {
      message.success("You have successfully applied to the job!");
    },
    onError: (error) => {
      message.error(error.message);
    },
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const onSubmit = (data) => {
    if (!id) return;
    const submissionData = {
      ...data,
      jobId: id,
    };
    mutate(submissionData);
    reset();
  };
  const [selectedTimezone, setSelectedTimezone] = useState<ITimezone>(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  return (
    <div>
      <div className="w-full h-auto flex  pb-12 gap-6 flex-col">
        <header className="w-full h-auto flex gap-6 ">
          <section className="w-full px-6 h-auto gap[10px] flex ">
            <div className="w-full h-auto gap-4 flex flex-col justify-between">
              <p className="text-3xl font-medium text-[#101828]">Apply</p>
              <p className="text-base font-normal text-[#667085]">
                Create a new submission
              </p>
            </div>
          </section>
        </header>
        <hr className="w-full h-[1px] bg-[#EAECF0]" />
        <div className="flex flex-col gap-4 w-full h-auto ">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className=" flex flex-col gap-3 w-full h-auto justify-between items-center "
          >
            {/*name*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Name
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  Enter Your full name
                </span>
              </label>
              <Controller
                name="full_name"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Enter your full name"
                    className="w-[512px]"
                  />
                )}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*email*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Email
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  Enter Your email
                </span>
              </label>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Type your email"
                    className="w-[512px]"
                  />
                )}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*phone*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Phone Number
                </span>
              </label>
              <Controller
                name="phone_number"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Type your number"
                    className="w-[512px]"
                  />
                )}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*upload job pic*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Choose Job Picture
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  This will be displayed on Job profile.
                </span>
              </label>
              <div className="w-[428px] h-auto rounded-lg ">
                <ProfileImage />
              </div>
              {/*<Uploadfile setFileUrl={setFileUrl} />*/}
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*job*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Job
                </span>
              </label>
              <Controller
                name="job"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Your job"
                    className="w-[512px]"
                  />
                )}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*Country*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Country
                </span>
              </label>
              <Controller
                name="country"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    showSearch
                    placeholder="Choose a country"
                    className="w-[512px]"
                    onChange={(value) => field.onChange(value)}
                    value={field.value}
                  >
                    {COUNTRIES.map((country) => (
                      <Select.Option key={country.name} value={country.name}>
                        {" "}
                        {/* Use country.name */}
                        <span className={`fi ${country.flagClass}`}></span>{" "}
                        {country.name} {/* Optional flag display */}
                      </Select.Option>
                    ))}
                  </Select>
                )}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*timezone*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base ">
                Timezone
              </label>
              <div className="select-wrapper">
                <Controller
                  name="time_zone"
                  control={control}
                  render={({ field }) => (
                    <TimezoneSelect
                      {...field}
                      value={field.value}
                      onChange={field.onChange}
                      className="w-[512px]"
                    />
                  )}
                />
              </div>
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*bio*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Bio
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  Write a short bio about yourself
                </span>
              </label>
              <Controller
                name="bio"
                control={control}
                render={({ field }) => (
                  <TextArea
                    {...field}
                    placeholder="Bio"
                    className="w-[512px]"
                  />
                )}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*upload resume*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Resume
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  Share with us your resume
                </span>
              </label>
              <div className="w-[428px] h-auto rounded-lg ">
                <UploadResume />
              </div>
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*upload letter*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Motivation Letter
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  Upload motivation letter
                </span>
              </label>
              <div className="w-[428px] h-auto rounded-lg ">
                <UploadLetter />
              </div>
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            <footer className="w-full h-auto flex gap-[20px] justify-end items-center">
              <div className="flex w-auto h-auto gap-3">
                <button
                  type="button"
                  onClick={() => reset()}
                  className="w-[79px] h-[40px] rounded-lg border py-[10px] px-4 gap-2 shadow-sm bg-transparent items-center"
                >
                  <p className="text-sm font-medium text-[#344054]">Cancel</p>
                </button>
                <button
                  type="submit"
                  className="w-[65px] h-[40px] rounded-lg border px-4 py-[10px] gap-2 bg-color-primary shadow-sm"
                >
                  <p className="text-sm font-medium text-white">Save</p>
                </button>
              </div>
            </footer>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmissionTemplate;
