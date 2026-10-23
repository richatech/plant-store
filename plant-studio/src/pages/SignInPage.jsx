import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import heroImg from '../assets/hero.jpeg'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from "react-router-dom";

const passwordValidation = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
const emailValidation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validationSchema = Yup.object({
  email: Yup.string()
    .trim()
    .matches(emailValidation, "Please enter a valid email address with a domain")
    .required("Email is required"),
  password: Yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(
      passwordValidation,
      "Password must contain at least 8 characters, including letters and numbers"
    ),
});

export default function SignInPage({ onBack }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues = {
    email: "",
    password: "",
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      if (isRegisterMode) {
        await register(values.email, values.password);
      }

      const data = await login(values.email, values.password);
      const { user, is_admin } = data;

      console.log(isRegisterMode ? "Registration and login successful" : "Login successful", user);

      if (is_admin) {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setSubmitting(false);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f5f1ea] text-stone-900">
      <img
        src={heroImg}
        alt="Plant background"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-br from-[#102417]/85 via-[#102417]/70 to-[#102417]/55" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-10">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-4xl border border-white/15 bg-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-md md:grid-cols-2">
          <div className="relative hidden min-h-155 bg-[#dfece0] p-10 md:flex md:flex-col md:justify-between">
            <div>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/60 px-4 py-2 text-sm font-medium text-stone-800 backdrop-blur-sm transition hover:bg-white"
              >
                ← Back
              </button>
            </div>

            <div className="space-y-5">
              <p className="text-xs font-medium uppercase tracking-[0.32em] text-stone-600">
                {isRegisterMode ? "Join the community" : "Welcome back"}
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-[-0.06em] text-stone-900">
                {isRegisterMode ? "Create your green corner." : "Create a calmer routine."}
              </h1>
              <p className="max-w-sm text-base leading-7 text-stone-700">
                Discover plants, thoughtful styling, and easy care routines made for beautiful living.
              </p>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-stone-200 bg-white/70 p-5 shadow-lg shadow-black/5">
              <img
                src={heroImg}
                alt="Featured greenery"
                className="h-52 w-full rounded-[20px] object-cover"
              />
            </div>
          </div>

          <div className="flex items-center justify-center bg-[#f8f5f1]/95 p-8 md:p-12">
            <div className="w-full max-w-md">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.24em] text-stone-500">Verdant</p>
                  <h2 className="mt-2 text-3xl font-semibold tracking-[-0.06em] text-stone-900">
                    {isRegisterMode ? "Create account" : "Sign in"}
                  </h2>
                </div>
              </div>

              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting: formikSubmitting }) => (
                  <Form className="space-y-5">
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-medium text-stone-700">
                        Email address
                      </label>
                      <Field
                        id="email"
                        name="email"
                        type="email"
                        placeholder="hello@example.com"
                        className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none ring-0 transition focus:border-[#244f3d]"
                      />
                      <ErrorMessage name="email" component="div" className="mt-2 text-sm text-red-600" />
                    </div>

                    <div>
                      <label htmlFor="password" className="mb-2 block text-sm font-medium text-stone-700">
                        Password
                      </label>
                      <Field
                        id="password"
                        name="password"
                        type="password"
                        placeholder={isRegisterMode ? "Create a secure password" : "Enter your password"}
                        className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none ring-0 transition focus:border-[#244f3d]"
                      />
                      <ErrorMessage name="password" component="div" className="mt-2 text-sm text-red-600" />
                    </div>

                    {!isRegisterMode && (
                      <div className="flex items-center justify-between text-sm text-stone-600">
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="h-4 w-4 rounded border-stone-300 text-[#173c2d]" />
                          Remember me
                        </label>
                        <a href="#" className="font-medium text-[#173c2d] hover:text-[#1e4f3f]">
                          Forgot password?
                        </a>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={formikSubmitting || isSubmitting}
                      className="w-full rounded-full bg-[#173c2d] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#173c2d]/15 transition hover:bg-[#204a3b] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {formikSubmitting || isSubmitting
                        ? (isRegisterMode ? "Creating account..." : "Signing in...")
                        : isRegisterMode ? "Create account" : "Sign in"}
                    </button>
                  </Form>
                )}
              </Formik>

              {!isRegisterMode && (
                <>
                  <div className="mt-7 flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-stone-400">
                    <span className="h-px flex-1 bg-stone-300" />
                    or
                    <span className="h-px flex-1 bg-stone-300" />
                  </div>

                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    <button type="button" className="rounded-full border border-stone-300 bg-white px-4 py-3 text-sm font-medium text-stone-700 transition hover:bg-stone-50">
                      Google
                    </button>
                    <button type="button" className="rounded-full border border-stone-300 bg-white px-4 py-3 text-sm font-medium text-stone-700 transition hover:bg-stone-50">
                      Apple
                    </button>
                  </div>
                </>
              )}

              <p className="mt-7 text-center text-sm text-stone-600">
                {isRegisterMode ? "Already have an account?" : "Don’t have an account?"}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setIsRegisterMode((prev) => !prev);
                  }}
                  className="font-semibold text-[#173c2d] hover:text-[#1d4d3f]"
                >
                  {isRegisterMode ? "Sign in" : "Create one"}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
