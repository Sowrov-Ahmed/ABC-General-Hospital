import * as Icons from "lucide-react";
export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const C = (Icons as any)[name] || Icons.Stethoscope;
  return <C size={size}/>;
}
