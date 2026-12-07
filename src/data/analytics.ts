import { CLVSegment, ForecastPoint } from "@/types/retail";

export const DEMAND_FORECAST_SERIES: ForecastPoint[] = [
  { day: "Mon -6", actual: 184, forecast: 179, lowerBound: 165, upperBound: 193 },
  { day: "Tue -5", actual: 196, forecast: 191, lowerBound: 176, upperBound: 206 },
  { day: "Wed -4", actual: 212, forecast: 208, lowerBound: 192, upperBound: 224 },
  { day: "Thu -3", actual: 228, forecast: 221, lowerBound: 205, upperBound: 237 },
  { day: "Fri -2", actual: 274, forecast: 268, lowerBound: 249, upperBound: 287 },
  { day: "Sat -1", actual: 332, forecast: 325, lowerBound: 304, upperBound: 346 },
  { day: "Today", actual: 318, forecast: 314, lowerBound: 295, upperBound: 333 },
  { day: "Day +1", actual: null, forecast: 262, lowerBound: 242, upperBound: 282 },
  { day: "Day +2", actual: null, forecast: 278, lowerBound: 256, upperBound: 300 },
  { day: "Day +3", actual: null, forecast: 295, lowerBound: 271, upperBound: 319 },
  { day: "Day +4", actual: null, forecast: 310, lowerBound: 284, upperBound: 336 },
  { day: "Day +5", actual: null, forecast: 356, lowerBound: 328, upperBound: 384 },
  { day: "Day +6", actual: null, forecast: 388, lowerBound: 358, upperBound: 418 },
  { day: "Day +7", actual: null, forecast: 372, lowerBound: 341, upperBound: 403 },
];

export const CATEGORY_TREND_METRICS = [
  {
    category: "Dairy & Bakery",
    weeklyGrowth: "+18.4%",
    arimaConfidence: "94.2%",
    peakWindow: "07:00 AM – 10:30 AM",
    topDriver: "FarmFresh A2 Cow Milk",
  },
  {
    category: "Fresh Produce",
    weeklyGrowth: "+14.1%",
    arimaConfidence: "91.8%",
    peakWindow: "05:00 PM – 08:00 PM",
    topDriver: "Organic Cavendish Bananas",
  },
  {
    category: "Snacks & Confectionery",
    weeklyGrowth: "+22.7%",
    arimaConfidence: "89.5%",
    peakWindow: "06:00 PM – 09:30 PM",
    topDriver: "Sea Salt Kettle Cooked Chips",
  },
  {
    category: "Beverages",
    weeklyGrowth: "+11.6%",
    arimaConfidence: "92.4%",
    peakWindow: "04:00 PM – 07:30 PM",
    topDriver: "Nilgiri Arabica Filter Coffee",
  },
];

export const CLV_SEGMENTS: CLVSegment[] = [
  {
    id: "seg-1",
    segment: "Smart-Basket Champions",
    clusterCode: "K-Cluster 0 (RFM High)",
    customers: 412,
    avgClv: 48600,
    avgBasketValue: 1420,
    churnRisk: "Low",
    recommendedOffer: "Priority Early-Access + 10% Organic Bundle",
    color: "bg-emerald-600",
  },
  {
    id: "seg-2",
    segment: "Morning Commuter Loyalists",
    clusterCode: "K-Cluster 1 (High Freq)",
    customers: 685,
    avgClv: 29400,
    avgBasketValue: 640,
    churnRisk: "Low",
    recommendedOffer: "Milk + Sourdough + Coffee Morning Pass",
    color: "bg-sky-600",
  },
  {
    id: "seg-3",
    segment: "Weekend Family Stockers",
    clusterCode: "K-Cluster 2 (High Monetary)",
    customers: 530,
    avgClv: 36800,
    avgBasketValue: 2180,
    churnRisk: "Moderate",
    recommendedOffer: "Free Olive Oil Upgrade on ₹2000+ Cart",
    color: "bg-amber-500",
  },
  {
    id: "seg-4",
    segment: "At-Risk Infrequent Shoppers",
    clusterCode: "K-Cluster 3 (Recency Drop)",
    customers: 248,
    avgClv: 9200,
    avgBasketValue: 410,
    churnRisk: "High",
    recommendedOffer: "₹120 Instant UPI Self-Checkout Cashback",
    color: "bg-rose-500",
  },
];

export const TEAM_MEMBERS = [
  { name: "ANANDHU K R", regNo: "MBI23CD006", role: "IoT Smart Basket & Full-Stack Architecture" },
  { name: "AYISHA C BASHEER", regNo: "MBI23CD015", role: "ML Forecasting (ARIMA / Prophet) & CLV Modeling" },
  { name: "BEVAN YELDHO BOBBY", regNo: "MBI23CD016", role: "Recommendation Engine & Backend APIs" },
  { name: "MARWA ALI M", regNo: "MBI23CD030", role: "Dashboard UI, Data Mining & Analytics" },
];
