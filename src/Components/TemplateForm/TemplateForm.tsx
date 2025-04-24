import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser } from "../../api/updateUser";
import { Controller, useForm } from "react-hook-form";
import dayjs from "dayjs";
import { DatePicker, Input, Select } from "antd";
import { useUserRole } from "../../api/getUser";
import ProfileImage from "../../Components/ProfileImage/ProfileImage";
import { useEffect, useState } from "react";
import supabase from "../../../supabaseClient";
import { DEPARTMENTS } from "../../Constants/Departments/Departments";

const TemplateForm = () => {
  const [userId, setUserId] = useState<string | null>(null);
  useEffect(() => {
    const getUserId = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (data?.user?.id) {
        setUserId(data.user.id);
      } else {
        console.error("Could not fetch user ID", error);
      }
    };
    getUserId();
  }, []);
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
    },
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const onSubmit = (data) => {
    const formattedData = {
      ...data,
      id: userId,
      hiring_date: data.hiring_date
        ? dayjs(data.hiring_date).format("YYYY-MM-DD")
        : null,
    };
    console.log(formattedData);
    mutate(formattedData);
    reset();
  };
  const { role } = useUserRole();
  return (
    <div>
      <div className="w-full h-auto flex pb-12 gap-6 flex-col">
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
            {/*upload  pic*/}
            <div className="gap-3 w-full h-auto justify-between items-center flex">
              <label className="text-[#344054] font-medium text-base flex flex-col">
                <span className="text-base font-medium text-[#344054]">
                  Upload Picture
                </span>
                <span className="text-sm font-normal text-[#667085]">
                  {" "}
                  This will be displayed on your profile.
                </span>
              </label>
              <div className="w-[428px] h-auto rounded-lg ">
                <ProfileImage />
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
                  defaultValue={null}
                  render={({ field }) => (
                    <DatePicker
                      {...field}
                      onChange={(date) => field.onChange(date)}
                      value={field.value}
                      format="YYYY-MM-DD"
                    />
                  )}
                />
              </div>
            )}
            <hr className="w-full h-[1px] bg-[#EAECF0]" />
            {/*hiring date*/}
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

export default TemplateForm;
