"use client";

import { useRouter } from "next/navigation";
import { AuthFormPanel } from "@/components/auth/AuthModal";
import { panel } from "@/components/common/PageHeader";

export default function RegisterPage() {
  const router = useRouter();

  return (
    <div className="mx-auto flex max-w-md items-center px-4 py-12">
      <div className={`${panel} w-full p-6 shadow-sm sm:p-8`}>
        <AuthFormPanel
          initialMode="register"
          onSuccess={() => router.push("/profile")}
        />
      </div>
    </div>
  );
}
