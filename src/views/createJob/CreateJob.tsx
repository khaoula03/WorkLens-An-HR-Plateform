import React from "react";

const CreateJob = () => {
  return (
    <div className="w-full h-auto flex pb-12 gap-8 flex-col">
      <header className="w-full h-auto flex gap-6 ">
        <section className="w-full px-6 h-auto gap[10px] flex ">
          <div className="w-full h-auto gap-4 flex justify-between">
            <p className="text-3xl font-medium text-[#101828]">Create</p>
          </div>
        </section>
      </header>
      <section className="w-full h-auto flex flex-col gap-6">
        <div className="flex flex-col px-8 w-full h-auto gap-6">
          <header className="w-full h-auto flex pb-[1px] gap-[20px]">
            <div className="w-full h-auto flex flex-col gap-1">
              <p className="text-lg font-medium text-[#101828]">
                Personal Info
              </p>
              <p className="text-sm font-normal text-[#667085]">
                Update your photo and personal details here.
              </p>
            </div>
            <div className="flex w-auto h-auto gap-3">
              <button className="w-[79px] h-[40px] rounded-lg border py-[10px] px-4 gap-2 shadow-sm bg-transparent items-center">
                <p className="text-sm font-medium text-[#344054]">Cancel</p>
              </button>
              <button className="w-[65px] h-[40px] rounded-lg border px-4 py-[10px] gap-2 bg-color-primary shadow-sm">
                <p className="text-sm font-medium text-white">Save</p>
              </button>
            </div>
          </header>
          <hr className="w-full h-[1px] bg-[#EAECF0]" />
        </div>
      </section>
    </div>
  );
};

export default CreateJob;
