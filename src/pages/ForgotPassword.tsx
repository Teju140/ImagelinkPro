import { Link } from "react-router-dom";
import { PageTransition } from "@/components/ui/PageTransition";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { KeyRound, ArrowLeft } from "lucide-react";
import { useState } from "react";

export function ForgotPassword() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <PageTransition className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shadow-sm">
            <KeyRound size={24} className="text-primary-600" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-heading font-bold tracking-tight text-gray-900">
          Reset password
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          No worries, we'll send you reset instructions.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-soft sm:rounded-2xl sm:px-10 border border-gray-100">
          {!submitted ? (
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <Input label="Email address" type="email" placeholder="you@example.com" required />
              <Button type="submit" className="w-full">
                Reset Password
              </Button>
            </form>
          ) : (
            <div className="text-center space-y-4">
              <p className="text-sm text-gray-600 mb-6">
                We've sent a password reset link to your email. Please check your inbox and spam folder.
              </p>
              <Button variant="outline" className="w-full" onClick={() => setSubmitted(false)}>
                Didn't receive the email? Click to resend
              </Button>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link to="/login" className="inline-flex items-center font-medium text-sm text-gray-600 hover:text-gray-900">
              <ArrowLeft size={16} className="mr-2" />
              Back to log in
            </Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
