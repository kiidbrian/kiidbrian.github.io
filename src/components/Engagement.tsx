import type { EngagementItem } from "../types";

type EngagementProps = {
  item: EngagementItem;
};

function host(url: string) {
  return new URL(url).host.replace(/^www\./, "");
}

const Engagement = ({ item }: EngagementProps) => {
  const meta = [item.engagement, item.dates, item.location]
    .filter(Boolean)
    .join(" · ");
  const plate =
    item.plate === "dark"
      ? "bg-[#0a0a0c]"
      : "border border-black/10 bg-white";

  return (
    <article className="flex h-full flex-col border border-skin-line p-4 transition-colors hover:border-skin-accent">
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-1 flex-col gap-3 no-underline"
      >
        <div className={`flex h-28 items-center justify-center px-4 ${plate}`}>
          <img
            src={item.logo}
            alt=""
            className="max-h-20 w-auto max-w-full object-contain"
          />
        </div>
        <div>
          <h3 className="m-0 text-lg font-extralight text-skin-base group-hover:text-skin-accent">
            {item.name}
          </h3>
          {item.role ? (
            <p className="m-0 mt-1 text-sm text-skin-base">{item.role}</p>
          ) : null}
          {meta ? (
            <p className="m-0 mt-1 text-xs text-skin-base/70">{meta}</p>
          ) : null}
        </div>
        <p className="m-0 text-sm leading-relaxed text-skin-base">{item.desc}</p>
        <span className="mt-auto pt-2 text-sm text-skin-accent underline underline-offset-4">
          {host(item.link)}
        </span>
      </a>
      {item.secondaryLink ? (
        <a
          href={item.secondaryLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 text-sm text-skin-accent underline underline-offset-4"
        >
          {item.secondaryLabel ?? host(item.secondaryLink)}
        </a>
      ) : null}
    </article>
  );
};

export default Engagement;
