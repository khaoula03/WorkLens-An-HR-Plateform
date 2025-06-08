import { Button, Form, Input, message } from "antd";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import supabase from "../../../supabaseClient";
import pwd from "../../assets/icons/pwd.png";

const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
});

type FormData = {
  email: string;
};

const ForgotPasswordForm: React.FC = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
      redirectTo: "http://localhost:5173/reset-password",
    });

    if (error) {
      message.error(error.message);
    } else {
      message.success("Password reset email sent.");
    }
  };

  return (
    <div className="max-w-[400px] mx-auto p-4 items-center justify-center mt-[195px]">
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
          Forgot password ?
        </p>
        <p className="text-[#667085] text-base font-normal text-center mb-4">
          No worries, we’ll send you reset instructions.
        </p>
        <Form.Item
          label="Email"
          className="text-[#344054]"
          validateStatus={errors.email ? "error" : ""}
          help={errors.email?.message}
        >
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Enter your email" />
            )}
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
      </Form>
    </div>
  );
};

export default ForgotPasswordForm;
