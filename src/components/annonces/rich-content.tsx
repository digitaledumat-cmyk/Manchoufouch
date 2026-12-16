import type { RichBlock } from "@/data/annonces";

export function RichContent({ blocks }: { blocks: RichBlock[] }) {
  return (
    <div className="space-y-4 text-[15px] leading-7 text-zinc-300">
      {blocks.map((block, index) => {
        if (block.kind === "h3") {
          return (
            <h3 key={index} className="pt-2 text-lg font-semibold text-white">
              {block.text}
            </h3>
          );
        }
        if (block.kind === "list") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return <p key={index}>{block.text}</p>;
      })}
    </div>
  );
}
