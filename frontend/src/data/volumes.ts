import type { Volume } from "@/types";

export const PAGE_SIZE = 4;

export const volumes: Volume[] = Array.from({ length: 14 }, (_, i) => ({
  id: `vol-${i}`,
  name: "vol-prod-postgres-wal",
  mount: "/mnt/fast-wall",
  usedTB: 14.2,
  totalTB: 20,
  nvmeTB: 82.4,
  s3TB: 158.1,
  throughputGBs: 1.45,
  p99ms: 0.32,
  nodes: 8,
  status: "healthy",
  replicas: 3,
}));