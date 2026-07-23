"use client";

import { useForm } from "react-hook-form";
import { register as signup } from "@/services/auth.service";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@/context/ToastContext";

export default function Register() {
  const router = useRouter();

  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  async function submit(data: any) {
    try {
      await signup(data);

      showToast("Registered successfully", "success");

      setTimeout(() => {
        router.push("/login");
      }, 1000);
    } catch (error: any) {
      showToast(
        error?.response?.data?.message || "Registration failed",

        "error",
      );
    }
  }

  return (
    <div
      className="
min-h-screen
flex
items-center
justify-center
bg-gradient-to-r
from-green-500
to-blue-600
"
    >
      <form
        className="
bg-white
p-8
shadow-2xl
rounded-2xl
w-96
space-y-4
"
        onSubmit={handleSubmit(submit)}
      >
        <div className="text-center mb-5">
          <h1
            className="
text-3xl
font-bold
text-gray-800
"
          >
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">Register to continue</p>
        </div>

        <input
          className="input"
          placeholder="Name"
          {...register("name", {
            required: "Name required",
          })}
        />

        {errors.name && <p className="text-red-500 text-sm">Name required</p>}

        <input
          className="input"
          placeholder="Email"
          {...register("email", {
            required: "Email required",
          })}
        />

        {errors.email && <p className="text-red-500 text-sm">Email required</p>}

        <input
          className="input"
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Password required",

            minLength: {
              value: 6,
              message: "Minimum 6 characters",
            },
          })}
        />

        {errors.password && (
          <p className="text-red-500 text-sm">Minimum 6 characters</p>
        )}

        <button
          disabled={isSubmitting}
          className="
bg-green-600
hover:bg-green-700
disabled:bg-gray-400
text-white
w-full
p-3
rounded-lg
"
        >
          {isSubmitting ? "Creating..." : "Create Account"}
        </button>

        <div
          className="
text-center
text-gray-600
pt-3
"
        >
          Already have an account?
          <Link
            href="/login"
            className="
ml-2
text-blue-600
font-semibold
hover:underline
"
          >
            Sign In
          </Link>
        </div>
      </form>
    </div>
  );
}
