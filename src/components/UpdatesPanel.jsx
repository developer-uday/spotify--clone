import { Bell, X } from "lucide-react";

function renderMessage(message) {
  if (typeof message === "string") return message;

  return message.map((part, index) => {
    if (typeof part === "string") {
      return <span key={index}>{part}</span>;
    }

    let content = part.text;
    if (part.italic) content = <em>{content}</em>;
    if (part.bold) content = <strong>{content}</strong>;

    return <span key={index}>{content}</span>;
  });
}

export default function UpdatesPanel({
  updates,
  isMobile = false,
  onClose,
}) {
  const sortedUpdates = [...updates].sort((first, second) =>
    second.date.localeCompare(first.date),
  );
  const panelId = isMobile ? "mobile-updates-panel" : "desktop-updates-panel";

  const panel = (
    <section
      id={panelId}
      aria-label="Updates"
      className={
        isMobile
          ? "fixed top-15.5 right-4 z-20 max-h-[calc(100svh-8rem)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-lg border border-[#e1e5d9] bg-[#fbfbf7] p-4 shadow-xl dark:border-[#39453d] dark:bg-[#202923]"
          : undefined
      }
    >
      <header className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="mb-1 text-[9px] font-extrabold tracking-[1.4px] text-[#8a928b] dark:text-[#9aa59c]">
            ROOM NOTES
          </p>  
          <h2 className="m-0 font-serif text-[22px] font-normal text-ink dark:text-[#edf1eb]">
            Updates
          </h2>
        </div>
        {isMobile && (
          <button
            className="grid size-7 cursor-pointer place-items-center rounded border-0 bg-transparent text-[#68716a] hover:bg-[#e8ece2] dark:text-[#c0c9c1] dark:hover:bg-[#29332d]"
            onClick={onClose}
            aria-label="Close updates"
          >
            <X size={16} />
          </button>
        )}
      </header>
      {sortedUpdates.length > 0 ? (
        <ol className="m-0 grid list-none gap-3 p-0">
          {sortedUpdates.map((update) => (
            <li
              key={update.id}
              className="rounded-md border border-[#e5e8de] bg-[#f7f8f2] p-3 dark:border-[#354139] dark:bg-[#1b221e]"
            >
              <article>
                <time
                  className="text-[9px] font-semibold tracking-wide text-[#879088] dark:text-[#9aa59c]"
                  dateTime={update.date}
                >
                  {update.date}
                </time>
                <h3 className="mb-1 mt-1.5 text-[12px] font-bold text-[#303a33] dark:text-[#e4e9e3]">
                  {update.title}
                </h3>
                <p className="whitespace-pre-wrap text-[11px] leading-relaxed text-[#68716a] dark:text-[#b2bdb4]">
                  {renderMessage(update.message)}
                </p>
              </article>
            </li>
          ))}
        </ol>
      ) : (
        <div className="grid justify-items-center gap-2 rounded-md border border-dashed border-[#dfe4d8] px-3 py-7 text-center dark:border-[#39453d]">
          <Bell size={19} className="text-[#8a928b] dark:text-[#9aa59c]" />
          <strong className="text-[11px] text-[#4a544c] dark:text-[#d4ddd5]">
            No updates yet
          </strong>
          <p className="text-[10px] leading-relaxed text-[#89928a] dark:text-[#9aa59c]">
            New messages will appear here.
          </p>
        </div>
      )}
    </section>
  );

  if (isMobile) {
    return <div className="min-[1101px]:hidden">{panel}</div>;
  }

  return (
    <aside className="fixed top-18.5 right-0 bottom-23.5 z-1 w-62 overflow-y-auto border-l border-t border-[#e6e8df] bg-[#f7f7f1] px-3.5 py-7 dark:border-[#2d3731] dark:bg-[#151a17] max-[1100px]:hidden">
      {panel}
    </aside>
  );
}
