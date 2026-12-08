import { Boxes, Cloud, Compass, Landmark, Layers, Network, Plug, Rocket, ShieldCheck, Sparkles, type LucideIcon, type LucideProps } from "lucide-react";

const icons: Record<string, LucideIcon> = { Boxes, Cloud, Compass, Landmark, Layers, Network, Plug, Rocket, ShieldCheck, Sparkles };

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Component = icons[name] ?? Compass;
  return <Component aria-hidden="true" {...props} />;
}
