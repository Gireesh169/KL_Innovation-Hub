import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SignUpPage from "../../Images/SignUpPage.png";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    axios.post("http://localhost:8080/api/mail/login", {
      mail: form.email,
      password: form.password
    })
    .then((res) => {
      alert("Login successful");
      navigate("/dashboard");
    })
    .catch(() => alert("Invalid credentials"));
  };

  return (
    <div className="h-screen w-screen flex">
      <div className="w-full h-full bg-white flex">
        
        {/* LEFT IMAGE */}
        <div className="w-1/2 flex justify-center items-center p-10">
          <img src={SignUpPage} alt="login" />
        </div>

        {/* RIGHT FORM */}
        <div className="w-1/2 flex flex-col justify-center items-center bg-amber-100">
          <h1 className="text-5xl mb-9 font-extrabold text-red-500">
            LOGIN
          </h1>

          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-5">

              <input
                className="bg-gray-200 p-2"
                name="email"
                value={form.email}
                onChange={handleForm}
                type="email"
                placeholder="Enter Email"
              />

              <input
                className="bg-gray-200 p-2"
                name="password"
                value={form.password}
                onChange={handleForm}
                type="password"
                placeholder="Enter Password"
              />

              <button
                className="bg-red-500 active:scale-95 rounded-2xl p-2 text-white"
                type="submit"
              >
                Login
              </button>
            </div>

            <div className="mt-4">
              Don't have an account?{" "}
              <span
                className="text-red-500 cursor-pointer"
                onClick={() => navigate("/signup")}
              >
                Sign Up
              </span>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;