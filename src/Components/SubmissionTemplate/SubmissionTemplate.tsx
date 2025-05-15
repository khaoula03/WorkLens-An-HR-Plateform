import { Controller, useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { Upload } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import { Input, message, Select } from "antd";
import TimezoneSelect from "react-timezone-select";
import { COUNTRIES } from "../../Constants/Countries/Countries";
import { useEffect, useState } from "react";
import TextArea from "antd/es/input/TextArea";
import { addSubmission } from "../../api/addSubmission";
import supabase from "../../../supabaseClient";
import { submissionSchema } from "../../schemas/submissionSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import SubmissionImageUploader from "../SubmissionImageUploader/SubmissionImageUploader";
import { ISubmission } from "../../types";
import ResumeUploader from "../ResumeUploader/ResumeUploader";
import LetterUploader from "../LetterUploader/LetterUploader";
const SubmissionTemplate = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [userId, setUserId] = useState<string | null>(null);
  const [uploadedImageUrl] = useState<string>("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedResume, setUploadedResume] = useState<File | null>(null);
  const [uploadedLetter, setUploadedLetter] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [resumePreview, setresumePreview] = useState<string | null>(null);
  const [letterPreview, setletterPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [userData, setUserData] = useState<ISubmission | null>(null);
  const [selectedTimezone, setSelectedTimezone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  const resolver = yupResolver(submissionSchema);
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    resolver,
    defaultValues: {
      full_name: "",
      email: "",
      profile_image: "",
      resume: "",
      letter: "",
      phone_number: "",
      job: "",
      country: "",
      time_zone: selectedTimezone,
      bio: "",
    },
  });
  // Fetch logged-in user's data
  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();
      if (sessionError || !session?.user) return;
      const id = session.user.id;
      setUserId(id);
      const { data: userData, error: userErr } = await supabase
        .from("users")
        .select("*")
        .eq("id", id)
        .single();
      if (userErr) {
        console.error("Failed to fetch user:", userErr.message);
        return;
      }
      setUserData(userData);
      reset({
        full_name: userData.name || "",
        email: userData.email || "",
        job: userData.specialty || "",
      });
      if (userData.avatar) {
        setImagePreview(userData.avatar);
      }
    };

    fetchUser();
  }, [reset]);

  const { mutate } = useMutation({
    mutationFn: addSubmission,
    onSuccess: () => {
      message.success("You have successfully applied to the job!");
      reset();
    },
    onError: (error) => {
      message.error(error.message);
    },
  });

  const onSubmit = async (data) => {
    setError(null);
    setLoading(true);

    try {
      const formattedData = {
        ...data,
        jobId: Number(id),
        profile_image: data.profile_image,
      };

      if (id) {
        mutate(formattedData);
      }
      reset();
      navigate("/jobs");
    } catch (err) {
      console.error(err);
      setError("Unexpected error while saving job.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="w-full h-auto flex pb-12 gap-6 flex-col">
        <header className="w-full h-auto flex gap-6">
          <section className="w-full px-6 h-auto gap[10px] flex">
            <div className="w-full h-auto gap-4 flex flex-col justify-between">
              <p className="text-3xl font-medium text-[#101828]">Apply</p>
              <p className="text-base font-normal text-[#667085]">
                Create a new submission
              </p>
            </div>
          </section>
        </header>
        <hr className="w-full h-[1px] bg-[#EAECF0]" />
        <div className="flex flex-col gap-4 w-full h-auto">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-3 w-full h-auto justify-between items-center"
          >
            {/* Name */}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Name
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  Enter your full name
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
            {errors.full_name && (
              <p className="text-sm text-red-500 mt-1">
                {errors.full_name.message}
              </p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />

            {/* Email */}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Email
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  Enter your email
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
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />

            {/* Phone Number */}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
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
            {errors.phone_number && (
              <p className="text-sm text-red-500 mt-1">
                {errors.phone_number.message}
              </p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*upload job pic*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Choose a Picture
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  This will be displayed on Job profile.
                </span>
              </label>
              <SubmissionImageUploader
                setUploadedImageUrl={(url) => setValue("profile_image", url)}
                initialImageUrl={userData?.profile_image}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />

            {/* Job */}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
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
            {errors.job && (
              <p className="text-sm text-red-500 mt-1">{errors.job.message}</p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />

            {/* Country */}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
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
                        <span className={`fi ${country.flagClass}`}></span>{" "}
                        {country.name}
                      </Select.Option>
                    ))}
                  </Select>
                )}
              />
            </div>
            {errors.country && (
              <p className="text-sm text-red-500 mt-1">
                {errors.country.message}
              </p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/* Timezone */}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base">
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
            {/* Bio */}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Bio
                </span>
                <span className="text-sm font-normal text-[#667085]">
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
            {errors.bio && (
              <p className="text-sm text-red-500 mt-1">{errors.bio.message}</p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/* Resume */}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Attach your resume
                </span>
              </label>
              <ResumeUploader
                setUploadedResumeUrl={(url) => setValue("resume", url)}
              />
            </div>
            {errors.resume && (
              <p className="text-sm text-red-500 mt-1">
                {errors.resume.message}
              </p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/* Motivation Letter */}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Attach motivation letter
                </span>
              </label>
              <LetterUploader
                setUploadedLetterUrl={(url) => setValue("letter", url)}
              />
            </div>
            {errors.letter && (
              <p className="text-sm text-red-500 mt-1">
                {errors.letter.message}
              </p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/* Buttons */}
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
