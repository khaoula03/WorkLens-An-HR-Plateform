import React from "react";

const CreateJob = () => {
  return (
    <div className="w-full h-auto flex pb-12 gap-8 flex-col">
      <header className="w-full h-auto flex gap-6 ">
        <section className="w-full h-auto gap[10px] flex ">
          <div className="w-full h-auto gap-4 flex justify-between">
            <p className="text-3xl font-medium text-[#101828]">Create</p>
            <div className="w-auto h-auto gap-3 flex">
              <button
                type="button"
                className="items-center justify-center w-auto h-auto bg-transparent"
              >
                <img
                  src="src\assets\icons\search.png"
                  className="w-[15px] h-[15px]"
                />
              </button>
              <button className="items-center justify-center w-auto h-auto bg-transparent rounded-lg flex gap-2 border py-[10px] px-4">
                <img
                  src="src\assets\icons\export.png"
                  className="w-[18.34px] h-[15px]"
                />
                <p className="text-sm font-medium text-[#344054]">Export</p>
              </button>
            </div>
          </div>
        </section>
      </header>
    </div>
  );
};

export default CreateJob;
