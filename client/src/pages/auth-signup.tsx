import { useEffect } from "react";
import { useLocation } from "wouter";
import AuthLayout from "@/components/auth/AuthLayout";
import SignUpForm from "@/components/auth/SignUpForm";
import { useAuth } from "@/lib/store/auth";

export default function SignUpPage() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/dashboard");
    }
  }, [isAuthenticated, setLocation]);

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Start growing your social presence today"
    >
      <SignUpForm />
    </AuthLayout>
  );
}
