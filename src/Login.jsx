import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Login.css";

function Login({ setUser }) {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const loginLogic = (userdata) => {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(
      (user) =>
        user.email === userdata.email &&
        user.password === userdata.password
    );

    if (validUser) {
localStorage.setItem(
  "loggedInUser",
  JSON.stringify(validUser)
);
      setUser(validUser);

      toast.success("Login successful!");

      reset();

      navigate("/home", { state: { loggedIn: true } });
    } else {
      toast.error("Invalid email or password!");
    }
  };

  return (
    <div className="login-container">
      <form
        className="login-form"
        onSubmit={handleSubmit(loginLogic)}
      >
        <h2>Welcome Back!</h2>
        <p>Login to your Foodie account</p>

        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />

        <button type="submit">Login</button>

        <div className="signup-link">
          Don't have an account?{" "}
          <span onClick={() => navigate("/register")}>
            Create New Account
          </span>
        </div>
      </form>
    </div>
  );
}

export default Login;