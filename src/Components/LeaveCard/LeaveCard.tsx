import React from "react";
import vacation from "../../assets/icons/vacation.png";
import sick from "../../assets/icons/sick.png";
import personal from "../../assets/icons/personal.png";
import casual from "../../assets/icons/casual.png";

const icons: Record<string, string> = {
  Vacation: vacation,
  Sick: sick,
  Personal: personal,
  Casual: casual,
};
const LeaveCard = ({ type, count }: { type: string; count: number }) => {
  const icon = icons[type];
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
        <img src={icon} alt={type} className="w-[30px] h-[30px]" />
      </div>
    </div>
  );
};

export default LeaveCard;
