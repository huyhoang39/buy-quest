import Image from "next/image";
import { Button } from "./ui/button";

type CompleteButtonProps = {
  disabled: boolean;
  onClick: () => void;
};

export function CompleteButton({ disabled, onClick }: CompleteButtonProps) {
  return (
    <div className="group relative w-fit rounded-full">
      <Image
        className="size-23 opacity-75 transition-opacity group-hover:opacity-100"
        alt="purchase-available"
        src="/images/purchase-available.webp"
        width={92}
        height={92}
      />
      <button
        className="text-a-card-tail absolute top-0 size-23 rounded-full text-2xl"
        type="button"
        disabled={disabled}
        onClick={onClick}
      >
        Claim
      </button>
    </div>
  );
}
