import { ProfileOverview } from "@/components/profile/ProfileSidebar";
import { getOrders } from "@/services/orderService";

export default async function ProfilePage() {
  const orders = await getOrders();
  const trips = orders.map(({ id, date, total, lines }) => ({ id, date, total, emojis: lines.map((l) => l.product.emoji) }));

  return <ProfileOverview trips={trips} />;
}
