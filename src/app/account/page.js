"use client";

import Button from "@/components/common/Button";
import PageHeader from "@/components/common/PageHeader";
import AccountNav from "@/components/account/AccountNav";
import RequireDemoAuth from "@/components/account/RequireDemoAuth";
import { useAuthStore } from "@/store/authStore";

export default function AccountPage() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <RequireDemoAuth>
      <div className="container-page py-10">
        <PageHeader eyebrow="Account" title="Your demo account" description="This account exists only in the current browser." />
        <AccountNav />
        <div className="surface-card p-5">
          <p>Name: {user?.name}</p>
          <p className="mt-2">Email: {user?.email}</p>
          <div className="mt-4">
            <Button variant="outline" onClick={logout}>
              Log out
            </Button>
          </div>
        </div>
      </div>
    </RequireDemoAuth>
  );
}
