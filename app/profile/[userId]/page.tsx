import { notFound } from "next/navigation";

interface UserProps {
  params: Promise<{ userId: string }>;
}

async function User({ params }: UserProps) {
  const { userId } = await params;

  if (Number.parseInt(userId, 10) === 10) {
    return notFound();
  }

  return <h1>Profile {userId}</h1>;
}

export default User;
