import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/login");

  return (
    <div className="p-10 h-screen">
      <h1 className="text-2xl font-bold">Welcome, {session.user.name}</h1>
      <p className="text-gray-600">You are logged in as <b>{session.user.role}</b>.</p>
    </div>
  );
}
