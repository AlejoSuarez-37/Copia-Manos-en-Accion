import { HeartIcon } from "@/components/icons";

export function DonateButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={`inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-primary px-6 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
    >
      Quiero donar
      <HeartIcon className="size-4" />
    </button>
  );
}
