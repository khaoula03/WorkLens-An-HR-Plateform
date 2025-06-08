import { Button, Form, Input, message } from "antd";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import supabase from "../../../supabaseClient";
import pwd from "../../assets/icons/pwd.png";
import back from "../../assets/icons/back.png";

const schema = yup.object().shape({
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("New password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
});

type FormData = {
  password: string;
  confirmPassword: string;
};

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        message.error("Invalid or expired session. Please try again.");
        navigate("/forgot-password"); // react-router-dom redirection
      }
    });
  }, [navigate]);

  const onSubmit = async (data: FormData) => {
    const { error } = await supabase.auth.updateUser({
      password: data.password,
    });

    if (error) {
      message.error(error.message);
    } else {
      message.success("Password updated successfully!");
      setTimeout(() => navigate("/password-success")); // redirect after success
    }
  };

  return (
    <div className="max-w-[400px] mx-auto p-4 items-center justify-center mt-[115px]">
      <Form
        onFinish={handleSubmit(onSubmit)}
        layout="vertical"
        className="w-full flex flex-col gap-2"
      >
        <img
          src={pwd}
          alt="passwordkey"
          className="w-[56px] h-[56px] text-center mx-auto mb-4"
        />
        <p className="text-4xl font-semibold flex justify-center items-center mb-4">
          Set new password
        </p>
        <p className="text-[#667085] text-base font-normal text-center mb-4">
          Your new password must be different to previously used passwords.
        </p>
        <Form.Item
          label="Password"
          className="text-[#344054] font-medium"
          validateStatus={errors.password ? "error" : ""}
          help={errors.password?.message}
        >
          <Controller
            name="password"
            control={control}
            render={({ field }) => <Input.Password {...field} />}
          />
        </Form.Item>

        <Form.Item
          label="Confirm Password"
          className="text-[#344054] font-medium"
          validateStatus={errors.confirmPassword ? "error" : ""}
          help={errors.confirmPassword?.message}
        >
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => <Input.Password {...field} />}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={isSubmitting}
            className="w-full bg-color-primary text-white font-normal p-4"
          >
            Reset password
          </Button>
        </Form.Item>
        <Link to="/login">
          <div className="flex justify-center items-center gap-4">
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
      </Form>
    </div>
  );
};

export default ResetPassword;
