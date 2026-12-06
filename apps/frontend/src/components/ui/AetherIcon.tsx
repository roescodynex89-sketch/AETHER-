import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Brain,
  Check,
  CheckCircle2,
  FileSearch,
  FileText,
  Layers,
  Lightbulb,
  Menu,
  Network,
  RefreshCw,
  Workflow,
  Zap,
} from "lucide-react";
import type { AetherIconName } from "@/types";

interface AetherIconProps {
  name: AetherIconName;
  className?: string;
}

const ICON_MAP = {
  neurology: Brain,
  manage_search: FileSearch,
  analytics: BarChart3,
  description: FileText,
  lightbulb: Lightbulb,
  account_tree: Workflow,
  bolt: Zap,
  hub: Network,
  verified: BadgeCheck,
  layers: Layers,
  check_circle: CheckCircle2,
  sync: RefreshCw,
  arrow_forward: ArrowRight,
  south: ArrowDown,
  menu: Menu,
  check: Check,
  north_east: ArrowUpRight,
} as const;

export function AetherIcon({ name, className = "" }: AetherIconProps) {
  const Icon = ICON_MAP[name];
  return (
    <Icon
      className={`w-[18px] h-[18px] shrink-0 ${className}`.trim()}
      strokeWidth={1.75}
      aria-hidden="true"
    />
  );
}
