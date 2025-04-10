import React from "react";

const TableTitle = ({ totalSubmissions }: { totalSubmissions: number }) => {
  return (
    <div className="flex gap-10 items-center">
      <p className="text-3xl font-semibold">Latest Submissions</p>
      <p className="text-xl  shadow-lg py-2 px-6 text-violet-700 font-semibold border border-violet-700 rounded-full bg-violet-100">
        {totalSubmissions} Submissions
      </p>
    </div>
  );
};

export default TableTitle;
