import { handleLogin } from "../../api/login";
import FormView from "../../Components/FormView/FormView";
import Redirect from "../../Components/Redirect/Redirect";
import Illustration from "../../Components/Illustration/Illustration";
import Header from "../../Components/Header/Header";
import Footer from "../../Components/Footer/Footer";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../../../supabaseClient";

const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser(); //checks if user exists
      if (user) {
        console.log(user);
        //if yes he is redirected to home
        navigate("/");
      }
    };

    checkUser();
  }, [navigate]); //only run the useEffect() if navigate changes

  return (
    <div className="flex w-full h-screen justify-center items-center ">
      <div className="flex flex-col w-1/2 md:w-1/2 p-8 md:px-16  justify-center items-center h-screen ">
        <div className="max-w-[360px] mt-8">
          <div className="flex flex-col gap-2">
            <img
              src="src\assets\icons\logo.png"
              className="w-[72px] h-[49px]"
            />
            <Header
              title="Log In"
              subtitle="Welcome Back ! Please enter your details."
            />
            <FormView
              title="Log In"
              handleAuth={handleLogin}
              isSignup={false}
            />
          </div>

          <Redirect
            content="Don't have an account ?"
            to="/signup"
            title="Sign Up"
          />
        </div>
        <div className="flex items-end w-full h-screen ">
          <Footer />
        </div>
      </div>

      <div className="flex w-1/2 hidden md:flex h-screen justify-center items-center  ">
        <Illustration />
      </div>
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2">
        <img
          src="src\assets\icons\arrow.png"
          className="rotate-[30] w-[300px] h-[198.62px] md:flex hidden"
        />
      </div>
    </div>
  );
};

export default Login;
