import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

const linkClass =
  "font-medium text-foreground underline decoration-brand-green/60 underline-offset-4 transition-colors hover:text-brand-green";

const ProjectCard = ({
  title,
  period,
  blurb,
  tags,
  href,
  lookingFor,
  commitment,
  contacts,
}: Project) => {
  const hasContacts = !!contacts && contacts.length > 0;
  /* A card with contact links can't itself be a link (nested <a> is invalid
     HTML and breaks the inner links), so in that case only the title links
     out. Cards without contacts keep the whole-card link. */
  const cardIsLink = !!href && !hasContacts;
  const Wrapper = cardIsLink ? "a" : "div";

  return (
    <Wrapper
      {...(cardIsLink
        ? { href, target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={`group flex h-full flex-col rounded-2xl border border-white/10 bg-card p-8 transition-all ${
        cardIsLink
          ? "hover:-translate-y-0.5 hover:border-white/25 hover:shadow-[0_12px_44px_hsl(var(--brand-blue)/0.25)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          : ""
      }`}
    >
      <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-brand-green">
        {period}
      </p>
      <h3 className="mb-3 text-xl font-medium">
        {href && !cardIsLink ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group/title inline-flex items-start gap-2 transition-colors hover:text-brand-green"
          >
            {title}
            <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover/title:-translate-y-0.5 group-hover/title:translate-x-0.5" />
          </a>
        ) : (
          <span className="flex items-start gap-2">
            {title}
            {href && (
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            )}
          </span>
        )}
      </h3>
      <p className="font-light leading-relaxed text-muted-foreground">{blurb}</p>

      {(lookingFor || commitment || hasContacts) && (
        <dl className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm font-light leading-relaxed text-muted-foreground">
          {lookingFor && (
            <div>
              <dt className="font-medium text-foreground">Looking for</dt>
              <dd>{lookingFor}</dd>
            </div>
          )}
          {commitment && (
            <div>
              <dt className="font-medium text-foreground">Time commitment</dt>
              <dd>{commitment}</dd>
            </div>
          )}
          {hasContacts && (
            <div>
              <dt className="font-medium text-foreground">Contact</dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1">
                {contacts.map((c) =>
                  c.href ? (
                    <a
                      key={c.label}
                      href={c.href}
                      {...(c.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className={linkClass}
                    >
                      {c.label}
                    </a>
                  ) : (
                    <span key={c.label}>{c.label}</span>
                  ),
                )}
              </dd>
            </div>
          )}
        </dl>
      )}

      {tags && tags.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/15 px-3 py-1 text-xs font-light text-muted-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </Wrapper>
  );
};

export default ProjectCard;
