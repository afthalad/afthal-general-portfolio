import { Globe, Smartphone, UsersRound, Workflow } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import type { ProjectCategory } from "@/config/site";
import { cn } from "@/lib/utils";

const lucideIcons = {
  mobile: Smartphone,
  web: Globe,
  automation: Workflow,
  crm: UsersRound,
} satisfies Record<Exclude<ProjectCategory, "wordpress">, unknown>;

/**
 * WordPress has an official mark, shown in brand colour. Mobile, web,
 * automation and CRM are kinds of work rather than brands, so they keep
 * neutral lucide icons.
 */
export function CategoryIcon({
  category,
  className,
}: {
  category: ProjectCategory;
  className?: string;
}) {
  if (category === "wordpress") {
    return (
      <BrandIcon slug="wordpress" colored className={cn("size-5", className)} />
    );
  }

  const Icon = lucideIcons[category];
  return <Icon aria-hidden className={cn("size-5", className)} />;
}
