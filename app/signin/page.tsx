import { auth, signIn } from "@/auth";
import { redirect } from "next/navigation";
import { SiGoogle } from "react-icons/si";

export default async function SignIn() {
  const session = await auth();
  if (session?.user) {
    // If the user is already logged in, redirect to the dashboard
    redirect("/");
  } else
    return (
      <section className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-pink-50 px-6">
        <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border bg-white shadow-2xl lg:grid-cols-2">
          {/* Left Side */}
          <div className="hidden flex-col justify-between bg-slate-950 p-12 text-white lg:flex">
            <div>
              <h1 className="text-5xl font-bold tracking-tight">
                Adepa's<span className="text-pink-500">Hub</span>
              </h1>

              <p className="mt-6 max-w-md text-lg leading-8 text-slate-300">
                Shop fashion, beauty, electronics, wigs, accessories and more—
                all in one trusted marketplace.
              </p>
            </div>

            <div className="space-y-5 text-slate-300">
              <div className="flex items-center gap-3">
                <span className="text-pink-500">✓</span>
                Secure Google Authentication
              </div>

              <div className="flex items-center gap-3">
                <span className="text-pink-500">✓</span>
                Fast & Safe Checkout
              </div>

              <div className="flex items-center gap-3">
                <span className="text-pink-500">✓</span>
                Track Your Orders
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center justify-center p-8 sm:p-14">
            <div className="w-full max-w-md">
              <div className="mb-10 text-center">
                <h2 className="text-4xl font-bold text-slate-900">
                  Welcome Back
                </h2>

                <p className="mt-3 text-gray-500">
                  Continue with your Google account to access your shopping
                  experience.
                </p>
              </div>

              <form
                action={async () => {
                  "use server";
                  await signIn("google");
                }}
              >
                <button
                  type="submit"
                  className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-400 hover:shadow-lg"
                >
                  <SiGoogle className="text-xl text-red-500" />
                  Continue with Google
                </button>
              </form>

              <p className="mt-8 text-center text-sm leading-6 text-gray-500">
                By continuing, you agree to our{" "}
                <span className="font-medium text-slate-900">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="font-medium text-slate-900">
                  Privacy Policy
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    );
}
