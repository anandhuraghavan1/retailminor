export interface Order {
  id: string;
  date: string;
  method: "UPI" | "Card";
  lines: { productId: string; quantity: number }[];
}
