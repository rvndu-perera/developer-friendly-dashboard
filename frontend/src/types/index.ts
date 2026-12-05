// index file
export type Volume = {
  id: string;
  name: string;
  mount: string;
  usedTB: number;
  totalTB: number;
  nvmeTB: number;
  s3TB: number;
  throughputGBs: number;
  p99ms: number;
  nodes: number;
  status: "healthy" | "degraded";
  replicas: number;
};