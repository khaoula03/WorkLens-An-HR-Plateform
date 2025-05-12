import { Controller, useForm } from "react-hook-form";
import { FC, useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { InboxOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { DatePicker, message, Upload } from "antd";
import { updateJob } from "../../api/updateJob";
import { addJob } from "../../api/addJob";
import { useNavigate } from "react-router-dom";
import supabase from "../../../supabaseClient";
import { GetJobsById } from "../../api/getJobs";
import { yupResolver } from "@hookform/resolvers/yup";
import { jobSchema } from "../../schemas/jobSchema";
interface ITemplate {
  title: "Create" | "Update";
  subtitle: "Create A New Job" | "Update Job";
  jobId?: string | number;
}
type FormValues = {
  title: string;
  description: string;
  department: string;
  open_seats: number;
  skills: string;
  job_image: string;
  deadline: dayjs.Dayjs | null;
};
const DEFAULT_IMAGE =
  "https://qygsjzgabismjogcyysl.supabase.co/storage/v1/object/public/images//job.jpg";
const JobTemplate: FC<ITemplate> = ({ title, subtitle, jobId }) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const uploadImage = async () => {
    if (!uploadedFile) return "";

    const fileExt = uploadedFile.name.split(".").pop();
    const fileName = `assets/job-${Date.now()}.${fileExt}`;
    const { data, error } = await supabase.storage
      .from("images")
      .upload(fileName, uploadedFile);
    if (error) {
      setUploadError(error.message);
      return "";
    }

    const { data: publicData } = supabase.storage
      .from("images")
      .getPublicUrl(data.path);

    return publicData.publicUrl;
  };

  const createMutation = useMutation({
    mutationFn: addJob,
    onSuccess: () => queryClient.invalidateQueries(["jobs"]),
  });

  const updateMutation = useMutation({
    mutationFn: updateJob,
    onSuccess: () => queryClient.invalidateQueries(["jobs", id]),
  });
  const resolver = yupResolver(jobSchema);
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver,
    defaultValues: {
      title: "",
      description: "",
      department: "",
      open_seats: 0,
      skills: "",
      deadline: null,
    },
  });
  // Fetch job data if editing
  const { data: jobData } = useQuery({
    queryKey: ["job", jobId],
    queryFn: () => GetJobsById(jobId!),
    enabled: !!jobId && title === "Update", // Only fetch if jobId exists and we're updating
  });
  // Prefill the form when jobData is fetched
  useEffect(() => {
    if (jobData) {
      reset({
        title: jobData.title || "",
        description: jobData.description || "",
        department: jobData.department || "",
        open_seats: jobData.open_seats || 0,
        skills: jobData.skills || "",
        deadline: jobData.deadline ? dayjs(jobData.deadline) : null,
      });

      if (jobData.job_image) {
        setImagePreview(jobData.job_image);
      }
    }
  }, [jobData, reset]);

  const onSubmit = async (data: FormValues) => {
    setError(null);
    setLoading(true);

    try {
      const imageUrl = await uploadImage();
      const image = imageUrl || DEFAULT_IMAGE;
      const formattedData = {
        ...data,
        ...(jobId && { id: Number(jobId) }),
        job_image: image,
        deadline: data.deadline
          ? dayjs(data.deadline).format("YYYY-MM-DD")
          : null,
      };

      if (title === "Update" && !jobId) {
        message.error("Missing job ID for update.");
        return;
      }

      if (jobId) {
        updateMutation.mutate(formattedData);
      } else {
        createMutation.mutate(formattedData);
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
      <div className="w-full h-auto flex  pb-12 gap-6 flex-col">
        <header className="w-full h-auto flex gap-6 ">
          <section className="w-full px-6 h-auto gap[10px] flex ">
            <div className="w-full h-auto gap-4 flex flex-col justify-between">
              <p className="text-3xl font-medium text-[#101828]">{title}</p>
              <p className="text-base font-normal text-[#667085]">{subtitle}</p>
            </div>
          </section>
        </header>
        <hr className="w-full h-[1px] bg-[#EAECF0]" />
        <div className="flex flex-col gap-4 w-full h-auto ">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className=" flex flex-col gap-3 w-full h-auto justify-between items-center "
          >
            {/*title*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base ">
                Job Title
              </label>
              <input
                {...register("title")}
                name="title"
                type="text"
                placeholder="Job Title"
                className="w-[512px] h-auto rounded-lg border px-[14px] py-[10px] "
              ></input>
            </div>
            {errors.title && (
              <p className="text-sm text-red-500 mt-1">
                {errors.title.message}
              </p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*description*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Description
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  Write a short description of the job
                </span>
              </label>
              <textarea
                {...register("description")}
                name="description"
                placeholder="write a short description"
                className="w-[512px] h-auto rounded-lg border px-[14px] py-[10px] "
              ></textarea>
            </div>
            {errors.description && (
              <p className="text-sm text-red-500 mt-1">
                {errors.description.message}
              </p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*department*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Department
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  Department of the job
                </span>
              </label>
              <input
                {...register("department")}
                type="text"
                name="department"
                placeholder="department"
                className="w-[512px] h-auto rounded-lg border px-[14px] py-[10px] "
              ></input>
            </div>
            {errors.department && (
              <p className="text-sm text-red-500 mt-1">
                {errors.department.message}
              </p>
            )}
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
                <Upload.Dragger
                  name="job_image"
                  accept="image/*"
                  maxCount={1}
                  beforeUpload={(file) => {
                    setUploadedFile(file);
                    setImagePreview(URL.createObjectURL(file));
                    return false;
                  }}
                  showUploadList={false}
                >
                  <p className="ant-upload-drag-icon">
                    <InboxOutlined />
                  </p>
                  <p className="ant-upload-text">
                    Click or drag file to this area to upload
                  </p>
                  <p className="ant-upload-hint">
                    Supports only single image uploads.
                  </p>
                </Upload.Dragger>
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="mt-2 w-[50px] h-[50px] object-cover rounded"
                  />
                )}
              </div>
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*open seats*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base ">
                Number of open seats
              </label>
              <input
                {...register("open_seats")}
                name="open_seats"
                type="number"
                min={1}
                placeholder="open seats"
                className="w-[512px] h-auto rounded-lg border px-[14px] py-[10px] "
              ></input>
            </div>
            {errors.open_seats && (
              <p className="text-sm text-red-500 mt-1">
                {errors.open_seats.message}
              </p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*skills*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base ">
                Skills required
              </label>
              <input
                {...register("skills")}
                name="skills"
                type="text"
                placeholder="skills"
                className="w-[512px] h-auto rounded-lg border px-[14px] py-[10px] "
              ></input>
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*deadline*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base ">
                Application Deadline
              </label>
              <Controller
                name="deadline"
                control={control}
                defaultValue={null}
                render={({ field }) => (
                  <DatePicker
                    {...field}
                    className="w-[512px] h-auto rounded-lg border px-[14px] py-[10px] "
                    onChange={(date) => field.onChange(date)}
                    format="YYYY-MM-DD"
                  />
                )}
              />
            </div>
            {errors.deadline && (
              <p className="text-sm text-red-500 mt-1">
                {errors.deadline.message}
              </p>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            <footer className="w-full h-auto flex gap-[20px] justify-end items-center">
              <div className="flex w-auto h-auto gap-3">
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    navigate("/jobs");
                  }}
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

export default JobTemplate;
