import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ProfileOverview } from "@/components/profile/ProfileSidebar";
import { getOrders } from "@/services/orderService";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  const orders = await getOrders(session.user.id || "default");
  const trips = orders.map(({ id, date, total, lines }) => ({
    id,
    date,
    total,
    emojis: lines.map((l) => l.product.emoji),
  }));

  return <ProfileOverview trips={trips} />;
}
