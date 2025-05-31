import { FC, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DatePicker, Input, Select, message } from "antd";
import supabase from "../../../supabaseClient";
import { useNavigate, useParams } from "react-router-dom";
import { updateUser } from "../../api/updateUser";
import { DEPARTMENTS } from "../../Constants/Departments/Departments";
import { useUserRole } from "../../api/getUser";
import dayjs from "dayjs";
import TextArea from "antd/es/input/TextArea";
import ImageUploader from "../ImageUploader/ImageUploader";
import ResumeUploader from "../ResumeUploader/ResumeUploader";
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
  resume: string;
}
const TemplateForm: FC = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { id: employeeIdToEdit } = useParams();
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const { role } = useUserRole();
  const [userData, setUserData] = useState<ProfileFormValues | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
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
      resume: "",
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
      const currentId = session.user.id;
      setUserId(currentId);
      const effectiveUserId =
        role === "admin" && employeeIdToEdit ? employeeIdToEdit : currentId;
      setSelectedUserId(effectiveUserId); //so we know whether its the admin or another user/employee is committing the action(editing profile)
      const { data: userData, error: userErr } = await supabase
        .from("users")
        .select("*")
        .eq("id", effectiveUserId)
        .single();

      if (userErr) {
        console.error("Failed to fetch user:", userErr.message);
        return;
      }
      setUserData(userData); //so that i can use the userData outside useEffect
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
        resume: userData.resume || "",
      });

      if (userData.avatar) {
        setImagePreview(userData.avatar);
      }
    };
    fetchUser();
  }, [reset, role, employeeIdToEdit]);
  const updateMutation = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries(["me"]);
      if (role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/home");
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
      const updatedData = {
        ...formData,
        id: selectedUserId,
        avatar: uploadedImageUrl || imagePreview || "",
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
            {/* Profile Picture */}
            <div className="flex items-center justify-between w-full gap-3">
              <label className="flex flex-col text-base font-medium text-[#344054]">
                <span>Upload Profile Picture</span>
                <span className="text-sm font-normal text-[#667085]">
                  Displayed on your profile
                </span>
              </label>
              <ImageUploader
                setUploadedImageUrl={(url) => {
                  setUploadedImageUrl(url);
                  setValue("avatar", url);
                }}
                initialImageUrl={userData?.avatar}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/* Resume */}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Upload Resume
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  Attach a PDF, DOC or DOCX file
                </span>
              </label>
              <div className="w-[428px]">
                <ResumeUploader
                  setUploadedResumeUrl={(url) => setValue("resume", url)}
                  initialResumeUrl={userData?.resume}
                />
              </div>
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*hiring date*/}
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
                    disabled={role !== "admin"} //disabled if not admin
                  />
                )}
              />
            </div>
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*rate per month*/}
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
                    disabled={role !== "admin"} //disabled if not admin
                  />
                )}
              />
            </div>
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
