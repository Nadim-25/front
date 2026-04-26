import LogoutButton from "@/components/LogoutButton";
import { useAuth } from "@/context/AuthContext";

export default function AdminDashboard() {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  return (
    <>
      Admin Dashboard Page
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
    </>
  );
}
