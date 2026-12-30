import { Reveal } from "@/components/motion/Reveal";

export function Items({ items }: { items: readonly (readonly [title: string, text: string])[] }) {
  return (
    <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(290px,100%),1fr))] gap-x-9 gap-y-8">
      {items.map(([title, text]) => (
        <Reveal key={title}><h3 className="text-[1.4375rem] font-bold leading-tight">{title}</h3><p className="mt-2">{text}</p></Reveal>
      ))}
    </div>
  );
}
