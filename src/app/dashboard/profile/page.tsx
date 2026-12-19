"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

export default function ProfilePage() {
  const { user } = useAuth();
  const [fullName, setFullName] = useState(user?.displayName ?? "");
  const [saved, setSaved] = useState(false);

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    // TODO: updateProfile(auth.currentUser, { displayName: fullName }) +
    // update the /users/{uid} Firestore document.
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="max-w-lg space-y-8">
      <div>
        <h1 className="font-display text-2xl font-700 text-ink">Profile Settings</h1>
        <form onSubmit={handleSaveProfile} className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Full Name</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Email</label>
            <input
              disabled
              value={user?.email ?? "you@example.com"}
              className="w-full rounded-lg border border-black/10 bg-paper-muted px-3 py-2.5 text-sm text-ink-muted"
            />
          </div>
          <Button type="submit">Save Changes</Button>
          {saved && <p className="text-xs text-success">Profile updated.</p>}
        </form>
      </div>

      <div className="border-t border-black/5 pt-6">
        <h2 className="font-display text-lg font-700 text-ink">Change Password</h2>
        <form className="mt-4 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Current Password</label>
            <input
              type="password"
              className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">New Password</label>
            <input
              type="password"
              className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <Button type="submit" variant="secondary">Update Password</Button>
        </form>
      </div>
    </div>
  );
}
