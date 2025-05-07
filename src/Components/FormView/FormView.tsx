import { Checkbox, Input, message } from "antd";
import { Controller, useForm } from "react-hook-form";
import PrimaryButton from "../../Components/PrimaryButton/Primarybutton";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { IAuthData } from "../../types";
import { FC } from "react";
import { handleGoogleAuth } from "../../api/login";
import { useNavigate } from "react-router-dom";

interface IForm {
  title: "Log In" | "Sign Up";
  handleAuth: (email: string, password: string, name: string) => void;
  isSignup: boolean;
}

const FormView: FC<IForm> = ({ title, handleAuth, isSignup }) => {
  const schema = yup.object().shape({
    email: yup
      .string()
      .required("email is required")
      .matches(
        /^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim,
        "email is not valid"
      ),
    password: yup
      .string()
      .required("password is required")
      .min(8, "password must be at least 8 characters"),
    name: isSignup ? yup.string().required("name is required") : yup.string(),
  });

  const resolver = yupResolver(schema);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver,
  });
  const navigate = useNavigate();
  const onSubmit = async (data: IAuthData | any) => {
    const { email, password, name } = data;

    try {
      await handleAuth(email, password, name);
      navigate(isSignup ? "/login" : "/");
    } catch (err: any) {
      message.error(err.message);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        {isSignup && (
          <>
            <label className="text-form-labels  text-sm ">Name</label>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <Input {...field} placeholder="Type your name" />
              )}
            />
            {errors.name?.message && (
              <p style={{ color: "red" }}>{errors.name?.message}</p>
            )}
          </>
        )}

        <label className="text-gray-600  text-sm ">Email</label>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <Input {...field} placeholder="Type your email" />
          )}
        />
        {errors.email?.message && (
          <p style={{ color: "red" }}>{errors.email?.message}</p>
        )}
        <label className="text-gray-600  text-sm">Password</label>
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <Input.Password {...field} placeholder="Enter your password" />
          )}
        />
        {errors.password?.message && (
          <p style={{ color: "red" }}>{errors.password?.message}</p>
        )}

        <div className="flex justify-between items-center">
          <Checkbox className="text-sm">Remember for 30 days</Checkbox>
          <a href="#" className="text-purple-700 hover:underline text-sm">
            Forgot password?
          </a>
        </div>
        <div className="flex flex-col gap-4">
          <PrimaryButton text={title}>{title}</PrimaryButton>
          <button
            type="button"
            className="bg-white border py-2 w-full rounded-xl  flex justify-center items-center text-sm hover:scale-105 duration-300 text-purple-700"
            onClick={handleGoogleAuth}
          >
            <svg
              className="mr-3"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              width="25px"
            >
              <path
                fill="#FFC107"
                d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
              />
              <path
                fill="#FF3D00"
                d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
              />
              <path
                fill="#4CAF50"
                d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
              />
              <path
                fill="#1976D2"
                d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
              />
            </svg>
            {title} with Google
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormView;
