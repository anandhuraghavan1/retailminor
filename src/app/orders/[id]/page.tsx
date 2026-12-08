import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell, panel, textLink } from "@/components/common/PageHeader";
import { getOrder, getOrders } from "@/services/orderService";
import { formatCurrency } from "@/utils/formatCurrency";
import { formatDate } from "@/utils/formatDate";

export async function generateStaticParams() {
  const orders = await getOrders();
  return orders.length > 0 ? orders.map(({ id }) => ({ id })) : [{ id: "none" }];
}

export default async function OrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const order = await getOrder((await params).id);
  if (!order) notFound();

  return (
    <PageShell title={order.id} text={`${formatDate(order.date)} · Paid by ${order.method}`} narrow>
      <ul className={`${panel} divide-y divide-line`}>
        {order.lines.map(({ product, quantity }) => (
          <li key={product.id} className="flex justify-between gap-4 px-5 py-3 text-sm">
            <Link href={`/product/${product.id}`}>{product.name} × {quantity}</Link>
            <span className="font-semibold">{formatCurrency(product.price * quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between font-extrabold"><span>Total</span><span>{formatCurrency(order.total)}</span></p>
      <p className="mt-6 text-sm"><Link href="/orders" className={textLink}>Back to purchase history</Link></p>
    </PageShell>
  );
}
