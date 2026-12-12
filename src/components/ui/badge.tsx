import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva("badge", {
  variants: {
    variant: {
      "hard-no": "badge-hard-no",
      "too-early": "badge-too-early",
      referral: "badge-referral",
      bounced: "badge-bounced",
      open: "badge-open",
    },
  },
  defaultVariants: {
    variant: "open",
  },
});

type BadgeProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
