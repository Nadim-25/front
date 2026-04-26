"use client";

import LogoutButton from "@/components/LogoutButton";
import AdminDashboard from "../admindhashboard/page";
import { useAuth } from "@/context/AuthContext";

export default function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  if (!user) {
    return <p>Not authenticated</p>;
  }

  if (user.role === "admin") {
    return <AdminDashboard />;
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <div>
        {user ? (
          <>
            <p>{user.email}</p>
            <p>{user.role}</p>
          </>
        ) : (
          <p>Guest</p>
        )}
      </div>
      <div>
        <LogoutButton />
      </div>
    </div>
  );
}
