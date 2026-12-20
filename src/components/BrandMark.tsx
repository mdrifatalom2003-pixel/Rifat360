export function BrandMark({ className = "" }: { className?: string }) {
  return <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <svg aria-hidden="true" viewBox="0 0 40 42" className="h-9 w-9 text-primary fill-current"><path d="M2 2h22c9 0 14 5 14 12 0 6-4 11-10 12l11 14H27L13 22h10c4 0 6-3 6-6s-2-5-6-5H8L2 2Zm0 16h9v22H2V18Z" /></svg>
    <span className="text-xl font-body font-semibold tracking-tight">Rifat360</span>
  </span>;
}
