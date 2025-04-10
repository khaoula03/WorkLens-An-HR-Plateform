import { useMutation, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { updateJob } from "../../api/updateJob";
import { useForm } from "react-hook-form";
import DragBox from "../../Components/UploadFile/DragBox";
import { useParams } from "react-router-dom";

const EditJob = () => {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: updateJob,
    onSuccess: () => {
      queryClient.invalidateQueries(["Jobs", id]);
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    mutate({ ...data, id });
    reset();
  };

  return (
    <div className="w-full h-auto flex  pb-12 gap-6 flex-col">
      <header className="w-full h-auto flex gap-6 ">
        <section className="w-full px-6 h-auto gap[10px] flex ">
          <div className="w-full h-auto gap-4 flex flex-col justify-between">
            <p className="text-3xl font-medium text-[#101828]">Update</p>
            <p className="text-base font-normal text-[#667085]">
              Update Job Informations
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
              <DragBox />
            </div>
            {/*<Uploadfile setFileUrl={setFileUrl} />*/}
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
              placeholder="open seats"
              className="w-[512px] h-auto rounded-lg border px-[14px] py-[10px] "
            ></input>
          </div>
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
            <input
              {...register("deadline")}
              name="dedline"
              type="date"
              placeholder="Deadline"
              className="w-[512px] h-auto rounded-lg border px-[14px] py-[10px] "
            ></input>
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
                className="w-[79px] h-[40px] rounded-lg border px-4 py-[10px] gap-2 bg-color-primary shadow-sm"
              >
                <p className="text-sm font-medium text-white">Update</p>
              </button>
            </div>
          </footer>
        </form>
      </div>
    </div>
  );
};

export default EditJob;
