import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserShield,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

function Login() {
  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const navigate =
    useNavigate();

  useEffect(() => {
    const isLoggedIn =
      localStorage.getItem(
        "isLoggedIn"
      );

    if (
      isLoggedIn === "true"
    ) {
      navigate(
        "/dashboard"
      );
    }
  }, [navigate]);

  const handleLogin =
    () => {
      setLoading(true);

      setTimeout(() => {
        if (
          username ===
            "admin" &&
          password ===
            "admin123"
        ) {
          localStorage.setItem(
            "isLoggedIn",
            "true"
          );

          localStorage.setItem(
            "adminName",
            "Admin"
          );

          navigate(
            "/dashboard"
          );
        } else {
          alert(
            "Invalid Username or Password"
          );
        }

        setLoading(false);
      }, 800);
    };

  return (
    <div
      className="
      min-h-screen
      flex
      justify-center
      items-center
      bg-linear-to-r
      from-blue-600
      to-purple-700
      p-5
      "
    >
      <div
        className="
        bg-white
        rounded-2xl
        shadow-2xl
        p-8
        w-full
        max-w-md
        "
      >
        <div className="text-center mb-8">
          <FaUserShield
            className="
            text-6xl
            text-blue-600
            mx-auto
            mb-4
            "
          />

          <h1 className="text-3xl font-bold">
            MediFlow ERP
          </h1>

          <p className="text-gray-500 mt-2">
            Admin Login
          </p>
        </div>

        {/* Username */}

        <div className="mb-5">
          <label className="font-medium block mb-2">
            Username
          </label>

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) =>
              setUsername(
                e.target.value
              )
            }
            className="
            w-full
            border
            rounded-lg
            p-3
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
            "
          />
        </div>

        {/* Password */}

        <div className="mb-6">
          <label className="font-medium block mb-2">
            Password
          </label>

          <div className="relative">
            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="
              w-full
              border
              rounded-lg
              p-3
              pr-12
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
              "
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="
              absolute
              right-4
              top-4
              text-gray-500
              "
            >
              {showPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>
          </div>
        </div>

        {/* Login Button */}

        <button
          onClick={
            handleLogin
          }
          disabled={loading}
          className="
          w-full
          bg-blue-600
          hover:bg-blue-700
          text-white
          p-3
          rounded-lg
          font-semibold
          transition
          "
        >
          {loading
            ? "Logging In..."
            : "Login"}
        </button>

        {/* Credentials */}

        <div className="mt-6 text-center text-gray-500 text-sm">
          <p>
            Username :
            <span className="font-bold">
              {" "}
              admin
            </span>
          </p>

          <p>
            Password :
            <span className="font-bold">
              {" "}
              admin123
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;