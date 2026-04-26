export async function loginUser(email: string, password: string) {
  const res = await fetch("http://localhost:8000/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) throw new Error("Login failed");

  return res.json();
}

export async function getMe() {
  const token = document.cookie
    .split("; ")
    .find((row) => row.startsWith("token="))
    ?.split("=")[1];

  const res = await fetch("http://localhost:8000/auth/is-auth", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
}
