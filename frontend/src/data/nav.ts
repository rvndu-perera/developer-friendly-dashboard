import { Database, Network, Layers, BarChart3, History, KeyRound, BookOpen, Settings } from "lucide-react";

export const navGroups = [
  {
    title: "Distributed Storages",
    items: [
      { label: "Volumes & Storage", icon: Database, active: true },
      { label: "Compute Nodes", icon: Network },
      { label: "S3 Tiering & Buckets", icon: Layers },
      { label: "Performances", icon: BarChart3 },
      { label: "Snapshots & Backups", icon: History },
    ],
  },
  {
    title: "System Controls",
    items: [
      { label: "Access Keys & APIs", icon: KeyRound },
      { label: "Documentations", icon: BookOpen },
      { label: "Settings", icon: Settings },
    ],
  },
];