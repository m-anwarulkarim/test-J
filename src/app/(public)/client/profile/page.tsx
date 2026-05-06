"use client";

import { format } from "date-fns";
import { Loader2, Mail, Phone, ShieldCheck } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ClientProfilePage() {
  const { user, loading } = useAuth();

  const initials =
    user?.name
      ?.split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part: string) => part[0]?.toUpperCase())
      .join("") || "U";

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-4 md:p-6">
        <Loader2 className="h-7 w-7 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-4 md:p-6">
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
          Profile not found
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Profile</h1>
        <p className="text-sm text-muted-foreground">
          আপনার account information এখানে দেখতে পারবেন।
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Card className="rounded-2xl">
          <CardContent className="flex flex-col items-center p-8 text-center">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name}
                className="h-24 w-24 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-2xl font-bold text-white shadow-sm">
                {initials}
              </div>
            )}

            <h2 className="mt-4 text-xl font-semibold">{user.name}</h2>

            <p className="mt-1 text-sm text-muted-foreground">{user.role}</p>

            <div className="mt-6 w-full space-y-3 text-left">
              <div className="flex items-center gap-3 rounded-xl border p-3">
                <Mail className="h-4 w-4 text-blue-600" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="truncate text-sm font-medium">
                    {user.email || "No email"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border p-3">
                <Phone className="h-4 w-4 text-blue-600" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="truncate text-sm font-medium">
                    {user.phone || "No phone"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border p-3">
                <ShieldCheck className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="text-xs text-muted-foreground">Status</p>
                  <p className="text-sm font-medium">
                    {user.isActive ? "Active" : "Inactive"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Profile Details</CardTitle>
            </CardHeader>

            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Full Name</p>
                <p className="mt-1 font-semibold">{user.name}</p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Role</p>
                <p className="mt-1 font-semibold">{user.role}</p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Email Verified</p>
                <p className="mt-1 font-semibold">
                  {user.emailVerified ? "Verified" : "Not Verified"}
                </p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="mt-1 font-semibold">
                  {user.createdAt
                    ? format(new Date(user.createdAt), "dd MMM yyyy")
                    : "N/A"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Bio</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm leading-7 text-muted-foreground">
                {user.bio || "No bio added yet."}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Quick Summary</CardTitle>
            </CardHeader>

            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Account ID</p>
                <p className="mt-1 break-all font-medium">{user.id}</p>
              </div>

              <div className="rounded-xl border p-4">
                <p className="text-sm text-muted-foreground">Last Updated</p>
                <p className="mt-1 font-medium">
                  {user.updatedAt
                    ? format(new Date(user.updatedAt), "dd MMM yyyy, hh:mm a")
                    : "N/A"}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
