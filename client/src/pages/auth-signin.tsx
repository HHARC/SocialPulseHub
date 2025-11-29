import { useEffect } from "react";
import { useLocation } from "wouter";
import AuthLayout from "@/components/auth/AuthLayout";
import SignInForm from "@/components/auth/SignInForm";
import { useAuth } from "@/lib/store/auth";

export default function SignInPage() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/dashboard");
    }
  }, [isAuthenticated, setLocation]);

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your account"
    >
      <SignInForm />
    </AuthLayout>
  );
}
