import React from "react";

const TableTitle = ({ totalSubmissions }: { totalSubmissions: number }) => {
  return (
    <div className="flex gap-10 items-center">
      <p className="text-3xl font-semibold">Latest Submissions</p>
      <p className="text-xl  shadow-sm py-2 px-6 text-color-primary font-semibold rounded-full bg-[#F9F5FF]">
        {totalSubmissions} Submissions
      </p>
    </div>
  );
};

export default TableTitle;
