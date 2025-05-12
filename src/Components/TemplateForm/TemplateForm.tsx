import { FC, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { InboxOutlined } from "@ant-design/icons";
import { DatePicker, Input, Select, Upload, message } from "antd";
import supabase from "../../../supabaseClient";
import { useNavigate } from "react-router-dom";
import { updateUser } from "../../api/updateUser";
import { DEPARTMENTS } from "../../Constants/Departments/Departments";
import { useUserRole } from "../../api/getUser";
import dayjs from "dayjs";
import TextArea from "antd/es/input/TextArea";
interface ProfileFormValues {
  name: string;
  email: string;
  avatar: string;
  hiring_date: string;
  rate_per_month: string;
  department: string;
  specialty: string;
  phone_number: string;
  experience: string;
}

const TemplateForm: FC = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedResume, setUploadedResume] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [resumePreview, setresumePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const { role, loading: roleLoading } = useUserRole();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileFormValues>({
    defaultValues: {
      name: "",
      email: "",
      avatar: "",
      hiring_date: "",
      rate_per_month: "",
      department: "",
      specialty: "",
      phone_number: "",
      experience: "",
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

      reset({
        name: userData.name || "",
        email: userData.email || "",
        avatar: userData.avatar || "",
        hiring_date: userData.hiring_date || "",
        rate_per_month: userData.rate_per_month || "",
        department: userData.department || "",
        specialty: userData.specialty || "",
        phone_number: userData.phone_number || "",
        experience: userData.experience || "",
      });

      if (userData.avatar) {
        setImagePreview(userData.profile_image);
      }
    };

    fetchUser();
  }, [reset]);

  // Image upload logic
  const uploadImage = async () => {
    if (!uploadedFile) return "";

    const fileExt = uploadedFile.name.split(".").pop();
    const fileName = `avatars/profile-${Date.now()}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from("users")
      .upload(fileName, uploadedFile);

    if (error) {
      setError(error.message);
      return "";
    }

    const { data: publicUrlData } = supabase.storage
      .from("users")
      .getPublicUrl(data.path);

    return publicUrlData?.publicUrl || "";
  };
  const uploadResume = async () => {
    if (!uploadedResume) return null;

    const resumeExt = uploadedResume.name.split(".").pop();
    const resumeName = `resumes/UserResume-${Date.now()}.${resumeExt}`;

    const { data, error } = await supabase.storage
      .from("resumes")
      .upload(resumeName, uploadedResume);

    if (error) {
      setUploadError(error.message);
      return "";
    }

    const { data: publicData } = supabase.storage
      .from("resumes")
      .getPublicUrl(data.path);

    return publicData.publicUrl;
  };

  const updateMutation = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries(["me"]);
      message.success("Profile updated successfully.");
      if (role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/home"); //routing config is needed since the home page for employees is on the "/" not "/home"
      }
    },
    onError: (err) => {
      console.error(err);
      message.error("Failed to update profile.");
    },
  });

  const onSubmit = async (formData: ProfileFormValues) => {
    setLoading(true);
    setError(null);

    try {
      const imageUrl = await uploadImage();
      const resumeUrl = await uploadResume();
      const updatedData = {
        ...formData,
        id: userId,
        avatar: imageUrl || imagePreview || "",
        resume: resumeUrl || "",
      };

      updateMutation.mutate(updatedData);
    } catch (err) {
      console.error(err);
      setError("Unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="w-[100%] h-auto flex pb-12 gap-6 flex-col">
        <header className="w-full h-auto flex gap-6 ">
          <section className="w-full  h-auto gap[10px] flex ">
            <div className="w-full h-auto gap-4 flex flex-col justify-between">
              <p className="text-3xl font-medium text-[#101828]">
                Profile Settings
              </p>
              <div className="w-full h-auto gap-2 flex flex-col justify-between">
                <p className="text-base font-medium text-[#101828]">
                  Company profile
                </p>
                <p className="text-base font-normal text-[#667085]">
                  Update your profile details here.
                </p>
              </div>
            </div>
          </section>
        </header>
        <div className="flex flex-col gap-4 w-full h-auto rounded-lg shadow-md p-4">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className=" flex flex-col gap-2 w-full h-auto justify-between items-center "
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
                name="name"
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
            {/*department*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Department
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  Your Department
                </span>
              </label>
              <Controller
                name="department"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    showSearch
                    placeholder="Select a department"
                    className="w-[512px]"
                    onChange={(value) => field.onChange(value)}
                    value={field.value}
                  >
                    {DEPARTMENTS.map((department, index) => (
                      <Select.Option key={index} value={department}>
                        {department}
                      </Select.Option>
                    ))}
                  </Select>
                )}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*specialty*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Specialty
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  Enter Your specialty
                </span>
              </label>
              <Controller
                name="specialty"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Enter your specialty"
                    className="w-[512px]"
                  />
                )}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*experience*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Experience
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  Enter Your experience
                </span>
              </label>
              <Controller
                name="experience"
                control={control}
                render={({ field }) => (
                  <TextArea
                    {...field}
                    placeholder="Enter your experience"
                    className="w-[512px]"
                  />
                )}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*phone number*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col ">
                <span className="text-base font-medium text-[#344054]">
                  Phone Number
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  Enter Your phone number
                </span>
              </label>
              <Controller
                name="phone_number"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Enter your phone number"
                    className="w-[512px]"
                  />
                )}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />

            {/* Upload Profile Picture */}
            <div className="flex items-center justify-between w-full gap-3">
              <label className="flex flex-col text-base font-medium text-[#344054]">
                <span>Upload Profile Picture</span>
                <span className="text-sm font-normal text-[#667085]">
                  Displayed on your profile
                </span>
              </label>
              <div className="w-[428px]">
                <Upload.Dragger
                  name="avatar"
                  accept="image/*"
                  maxCount={1}
                  showUploadList={false}
                  beforeUpload={(file) => {
                    setUploadedFile(file);
                    setImagePreview(URL.createObjectURL(file));
                    return false;
                  }}
                >
                  <p className="ant-upload-drag-icon">
                    <InboxOutlined />
                  </p>
                  <p className="ant-upload-text">
                    Click or drag file to this area to upload
                  </p>
                  <p className="ant-upload-hint">
                    Supports only image uploads.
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
            {/* Resume */}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Attach your resume
                </span>
              </label>
              <div className="w-[428px] h-auto rounded-lg ">
                <Upload.Dragger
                  name="resume"
                  accept=".pdf,.doc,.docx"
                  maxCount={1}
                  beforeUpload={(resume) => {
                    setUploadedResume(resume);
                    setresumePreview(URL.createObjectURL(resume));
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
                    Supports only single file uploads.
                  </p>
                </Upload.Dragger>
                {resumePreview && (
                  <img
                    src={resumePreview}
                    alt="resumePreview"
                    className="mt-2 w-[50px] h-[50px] object-cover rounded"
                  />
                )}
              </div>
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*hiring date*/}
            {role === "admin" && (
              <div className="gap-3 w-full h-auto justify-between items-center flex">
                <label className="text-[#344054] font-medium text-base ">
                  <span className="text-base font-medium text-[#344054] flex flex-col">
                    Hiring Date
                  </span>
                  <span className="text-sm font-normal text-[#667085]">
                    {" "}
                    Enter hiring date
                  </span>
                </label>
                <Controller
                  name="hiring_date"
                  control={control}
                  render={({ field }) => (
                    <DatePicker
                      {...field}
                      onChange={(date) =>
                        field.onChange(date ? date.format("YYYY-MM-DD") : "")
                      }
                      value={field.value ? dayjs(field.value) : null}
                      format="YYYY-MM-DD"
                    />
                  )}
                />
              </div>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*rate per month*/}
            {role === "admin" && (
              <div className="gap-3 w-full h-auto justify-between items-center flex">
                <label className="text-[#344054] font-medium text-base flex flex-col ">
                  <span className="text-base font-medium text-[#344054]">
                    Rate per month
                  </span>
                  <span className="text-sm font-normal text-[#667085]">
                    {" "}
                    This will be displayed on your profile.
                  </span>
                </label>
                <Controller
                  name="rate_per_month"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      placeholder="Enter rate per month"
                      className="w-[512px]"
                    />
                  )}
                />
              </div>
            )}
            <footer className="w-full h-auto flex gap-[20px] justify-end items-center">
              <div className="flex w-auto h-auto gap-3">
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    if (role === "admin") {
                      navigate("/dashboard");
                    } else {
                      navigate("/home");
                    }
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

export default TemplateForm;
