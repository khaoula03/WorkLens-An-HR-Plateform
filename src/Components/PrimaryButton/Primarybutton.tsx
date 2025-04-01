import { IButton } from "../../types";

const PrimaryButton = ({ text, onClick }: IButton) => {
  return (
    <button
      onClick={onClick}
      type="submit"
      className=" bg-color-primary text-white border py-2  rounded-xl flex justify-center items-center text-sm font-medium hover:scale-105 duration-300  "
    >
      {text}
    </button>
  );
};

export default PrimaryButton;
