import { Link, useNavigate } from "react-router-dom";
import back from "../../assets/icons/back.png";
import done from "../../assets/icons/done.png";
import { Button } from "antd";
const ResetSuccess: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-[400px] mx-auto p-4 items-center justify-center mt-[195px]">
      <img
        src={done}
        alt="successreset"
        className="w-[56px] h-[56px] text-center mx-auto mb-4"
      />
      <p className="text-4xl font-semibold flex justify-center items-center mb-4">
        Password reset
      </p>
      <p className="text-[#667085] text-base font-normal text-center mb-4">
        Your password has been successfully reset. Click below to log in
        magically.
      </p>
      <Button
        type="primary"
        className="w-full bg-color-primary text-white font-normal p-4"
        onClick={() => navigate("/login")}
      >
        Continue
      </Button>
      <Link to="/login">
        <div className="flex justify-center items-center gap-4 mt-4">
          <img
            src={back}
            className="w-[15px] h-[15px] text-center"
            alt="back"
          />
          <p className="text-sm font-medium text-center text-[#667085]">
            Back to log in
          </p>
        </div>
      </Link>
    </div>
  );
};

export default ResetSuccess;
