export default function StatusBadge({ replicas, status }: { replicas: number; status: "healthy" | "degraded" }) {
  const ok = status === "healthy";
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[15px] font-medium ${ok ? "bg-success-soft text-success" : "bg-red-100 text-red-700"}`}>
      <span className={`size-2 rounded-full ${ok ? "bg-green-600" : "bg-red-600"}`} />
      {ok ? "Healthy" : "Degraded"} | x{replicas} replicated
    </span>
  );
}