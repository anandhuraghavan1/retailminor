import Link from "next/link";
import { auth } from "@/auth";
import { PageShell, panel } from "@/components/common/PageHeader";
import { getOrders } from "@/services/orderService";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

export const dynamic = "force-dynamic";

export default async function PurchaseHistoryPage() {
  const session = await auth();
  const orders = await getOrders(session?.user?.id || "default");

  return (
    <PageShell title="Purchase history" text="Your past in-store trips." narrow>
      {orders.length === 0 ? (
        <p className="text-muted">No purchases yet.</p>
      ) : (
        <ul className={`${panel} divide-y divide-line`}>
          {orders.map((order) => (
            <li key={order.id}>
              <Link href={`/orders/${order.id}`} className="flex justify-between gap-4 px-5 py-4">
                <span>
                  <span className="block font-semibold">{formatDate(order.date)}</span>
                  <span className="text-sm text-muted">{order.id} · {order.lines.length} products · {order.method}</span>
                </span>
                <span className="font-extrabold">{formatCurrency(order.total)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
