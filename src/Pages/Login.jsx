import { useFormik } from "formik";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../Features/auth/authSlice";
import { useEffect } from "react";
import { Navigate, redirect, replace, useNavigate } from "react-router-dom";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((state) => state.auth);

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: yup.object({
      email: yup
        .string()
        .email("Enter a valid email")
        .required("Email id Required"),
      password: yup.string().required("Password is required"),
    }),
    onSubmit: (values) => {
      dispatch(loginUser(values));
    },
  });

  // Redirect after login
  useEffect(() => {
    if (user) {
      if (user.role === "HOST") {
        navigate("/admindashboard", { replace: true });
      } else {
        navigate("/userdashboard", { replace: true });
      }
    } else {
      navigate("/login", { replace: true });
    } // or "/dashboard"
  }, [user, navigate]);

  return (
    <>
      {/* Page Title */}
      <div className="text-center mt-6 mb-4">
        <h1 className="text-3xl font-bold text-gray-800">Login</h1>
        <p className="text-gray-600 mt-2">
          Welcome back! Please log in to manage your events or RSVP to attend.
        </p>
      </div>

      {/* Form Container */}
      <div className="max-w-7xl min-w-[350px] m-auto bg-gray-100 py-8 px-4">
        <div className="max-w-md w-full mx-auto bg-white shadow-lg rounded-xl p-6">
          <form onSubmit={formik.handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                       focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              />
              {formik.errors.email && formik.touched.email && (
                <p className="text-red-500 text-xs mt-1">Enter a valid email</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg 
                       focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
              />
              {formik.errors.password && formik.touched.password && (
                <p className="text-red-500 text-xs mt-1">
                  {formik.errors.password}
                </p>
              )}
            </div>

            {/* if invalid credential filled */}
            {error != "null" && <p className="text-red-500">{error}</p>}
            {/* Submit Button */}
            <button
              type="submit"
              className="w-full text-white bg-blue-600 hover:bg-blue-700 
                     focus:ring-4 focus:outline-none focus:ring-blue-300 
                     font-medium rounded-lg text-sm px-5 py-2.5 text-center"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Sign Up Link */}
          <p className="text-center mt-6 text-gray-600">
            Don't have an account?{" "}
            <a
              href="/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;
