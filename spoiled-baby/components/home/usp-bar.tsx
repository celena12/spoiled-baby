import { Feather, Heart, PackageCheck, Sparkles } from "lucide-react";

const USPS = [
  { icon: Feather, label: "Persoonlijk geborduurd" },
  { icon: Heart, label: "Met liefde gemaakt" },
  { icon: PackageCheck, label: "Snelle verzending" },
  { icon: Sparkles, label: "Perfect als kraamcadeau" },
];

export function UspBar() {
  return (
    <section className="border-b border-beige bg-champagne/60">
      <div className="container-lux grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 py-10">
        {USPS.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3 justify-center md:justify-start">
            <Icon size={20} className="text-gold-deep shrink-0" />
            <span className="text-sm md:text-[0.95rem] tracking-wide">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
