"use client";

export default function InfoRow({
  label,
  value,
}: {
  label: string;
  value?: string;
}) {
  return (
    <div className="flex min-h-[64px] items-center justify-between gap-6 border-b border-[#394056] py-4 last:border-b-0">
      <div className="shrink-0 text-sm text-[#9FA7BE]">{label}</div>
      <div className="break-all text-right text-sm font-medium text-[#F7F8FC]">
        {value ?? "—"}
      </div>
    </div>
  );
}
