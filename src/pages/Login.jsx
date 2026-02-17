import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../reducer/authSlice";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("dhyan@gmail.com");
  const [password, setPassword] = useState("Test@123");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await dispatch(
        loginUser({
          email,
          password,
        }),
      );
      console.log(loginUser)
      if (loginUser.fulfilled.match(result)) {
        toast.success("Login Success");
        navigate("/dashboard");
      }
      if(loginUser.rejected.match(result)) {
      toast.error('Invalid user name or password!');
      }
    } catch (error) {
      console.log(error)
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete 
          />

          <input
            type="password"
            value={password}
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete 
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          {error && (
            <p style={{ color: "red", marginTop: "10px" }}>
              {error.message || "Login failed"}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;
