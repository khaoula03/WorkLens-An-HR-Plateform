import React from "react";

const Cards = ({ type, count }: { type: string; count: number }) => {
  return (
    <div className="w-[200px] h-auto p-4 rounded-lg shadow-md border gap-4 flex flex-col">
      <div className="flex gap-4 items-center justify-between">
        <p>{type}</p>
      </div>
      <div className="flex gap-4 items-center justify-between">
        <p className="text-3xl font-bold text-gray-800">
          {/*displays numbers in a two digits format*/}
          {count.toString().padStart(2, "0")}
        </p>
      </div>
    </div>
  );
};

export default Cards;
