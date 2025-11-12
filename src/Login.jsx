import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [role, setRole] = useState("user");
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email address";

    if (!formData.password.trim())
      newErrors.password = "Password is required";

    if (role === "user" && isRegistering && !formData.name.trim())
      newErrors.name = "Name is required";

    if (role === "user" && isRegistering && formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      try {
        if (role === "admin") {
          // ✅ Hardcoded admin login
          if (
            formData.email === "example@gmail.com" &&
            formData.password === "12345"
          ) {
            alert("✅😄 Admin registered successfully!");

            // ✅ Save special admin data
            localStorage.setItem("user", JSON.stringify({
              name: "Agilandeswari P",
              email: "owner of Tasty Bites",
              role: "admin"
            }));

            navigate("/admin");

          } else {
            alert("Invalid admin credentials");
          }
        } else {
          // ✅ Normal user registration/login
          if (isRegistering) {
            const response = await fetch("http://localhost:5000/api/users/register", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                role
              }),
            });

            const data = await response.json();
            if (response.ok) {
              alert("✅😄 User registered successfully!");

              // ✅ Save user details
              localStorage.setItem("user", JSON.stringify(data.user));

              navigate("/home");
            } else {
              alert(data.message);
            }
          } else {
            // ✅ For normal user login
            const response = await fetch("http://localhost:5000/api/users/login", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: formData.email,
                password: formData.password
              }),
            });

            const data = await response.json();
            if (response.ok) {
              alert("✅😄 Login Successful");

              // ✅ Save user details
              localStorage.setItem("user", JSON.stringify(data.user));

              navigate("/home");
            } else {
              alert(data.message);
            }
          }
        }
      } catch (error) {
        console.error(error);
        alert("❌ Login failed");
      }
    }
  };
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white w-[90%] max-w-sm p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          {isRegistering ? "Create Account" : "Login"}
        </h2>

        {/* Role Toggle */}
        <div className="flex justify-center gap-4 mb-6">
          {["admin", "user"].map((r) => (
            <button
              key={r}
              type="button"
              className={`px-4 py-2 rounded-md text-sm font-medium transition ${role === r
                ? "bg-orange-500 text-white shadow-md"
                : "bg-gray-100 text-gray-600 hover:bg-orange-100"
                }`}
              onClick={() => {
                setRole(r);
                setIsRegistering(false);
              }}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegistering && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                className={`w-full px-3 py-2 border rounded-md outline-none text-sm ${errors.name
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-orange-500"
                  }`}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={`w-full px-3 py-2 border rounded-md outline-none text-sm ${errors.email
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-orange-500"
                }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className={`w-full px-3 py-2 border rounded-md outline-none text-sm ${errors.password
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-orange-500"
                }`}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* Confirm Password (only for register) */}
          {isRegistering && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className={`w-full px-3 py-2 border rounded-md outline-none text-sm ${errors.confirmPassword
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-orange-500"
                  }`}
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-4 bg-orange-500 text-white py-2 rounded-md hover:bg-orange-600 transition"
          >
            {isRegistering ? "Create Account" : "Login"}
          </button>
        </form>

        {/* Toggle Login/Register */}
        {role === "user" && (
          <p className="text-center text-sm text-gray-600 mt-5">
            {isRegistering ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  className="text-orange-500 font-medium hover:underline"
                  onClick={() => setIsRegistering(false)}
                >
                  Login
                </button>
              </>
            ) : (
              <>
                Don’t have an account?{" "}
                <button
                  type="button"
                  className="text-orange-500 font-medium hover:underline"
                  onClick={() => setIsRegistering(true)}
                >
                  Create New Account
                </button>
              </>
            )}
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
