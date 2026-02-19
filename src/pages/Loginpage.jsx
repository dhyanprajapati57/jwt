import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { loginUser } from "../redux/reducer/authSlice";
import { toast } from "react-toastify";

import Input from "../componenst/Input";
import Button from "../componenst/Input";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "dhyan@gmail.com",
      password: "Test@123",
    },
  });

  const onSubmit = async (data) => {
    try {
      await dispatch(loginUser(data)).unwrap();

      toast.success("Login Success");
      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error?.message || "Invalid user name or password!"
      );
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            type="email"
            placeholder="Enter Email"
            name="email"
            register={register}
            errors={errors}
            validation={{
              required: "Email is required",
            }}
          />

          <Input
            placeholder="Enter Password"
            name="password"
            register={register}
            errors={errors}
            validation={{
              required: "Password is required",
            }}
            isPassword={true}
          />

          <Button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
