import type { Client } from "@/constants";

export interface ClientCellProps {
  readonly client: Client;
  readonly note: string | undefined;
  readonly decorative?: boolean;
}

export default function ClientCell({ client, note, decorative = false }: ClientCellProps) {
  const { logo } = client;

  return (
    <li className="group/client relative flex h-24 w-48 shrink-0 items-center justify-center border-r border-white/10 px-6 md:h-28 md:w-56">
      {logo ? (
        <>
          <span
            aria-hidden="true"
            style={{
              height: `${logo.displayHeight}rem`,
              aspectRatio: `${logo.width} / ${logo.height}`,
              maskImage: `url(${logo.src})`,
              WebkitMaskImage: `url(${logo.src})`,
            }}
            className="block max-w-full bg-ink-muted transition-colors duration-300 [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain] group-hover/client:bg-ink motion-reduce:transition-none"
          />
          {decorative ? null : (
            <span className="sr-only">{note ? `${client.name}, ${note}` : client.name}</span>
          )}
        </>
      ) : (
        <span className="text-center font-mono text-xs tracking-widest text-ink-muted uppercase transition-colors duration-300 group-hover/client:text-ink motion-reduce:transition-none">
          {client.name}
        </span>
      )}
      {note ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap bg-canvas px-2 py-0.5 text-center font-mono text-[0.6875rem] text-ink-muted opacity-0 transition-opacity duration-300 group-hover/client:opacity-100 motion-reduce:transition-none"
        >
          {note}
        </span>
      ) : null}
    </li>
  );
}
