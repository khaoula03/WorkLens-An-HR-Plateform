import React from "react";
import { IRedirect } from "../../types";
import { Link } from "react-router-dom";

const Redirect = ({ content, to, title }: IRedirect) => {
  return (
    <div className="flex gap-1 items-center justify-center mt-2">
      <p className="text-[#667085] text-sm font-normal">{content}</p>
      <Link to={`${to}`} className="text-purple-700 hover:underline text-sm">
        {title}
      </Link>
    </div>
  );
};

export default Redirect;
