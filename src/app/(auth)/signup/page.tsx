import { SignupForm } from "@/components/auth/signup-form";
import { PublicHeader } from "@/components/layout/public-header";

export const metadata = {
  title: "Sign Up",
};

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <SignupForm />
      </main>
    </div>
  );
}
