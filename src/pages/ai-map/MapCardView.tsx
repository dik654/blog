import { useId, useState } from "react";
import { Link } from "react-router-dom";
import {
  TIER_LABEL,
  cardById,
  cardHref,
  cardPathLabel,
  layerById,
  refCode,
  refLine,
  tiersOf,
  type BigPictureMap,
  type CardTierId,
  type MapCard,
} from "@/content/maps";
import CopyRefButton from "./CopyRefButton";
import MapFigureView from "./MapFigureView";
import type { CardMark } from "./map-state";

/**
 * 질문 카드 한 장. 질문만 먼저 보이고 "답 보기"를 누르면 층 탭(기본·쉽게·깊게·그림)이 열립니다.
 * 층 패널은 내용 길이만큼만 차지하고, 탭 줄은 패널 위에 있어 층을 바꿔도 제자리에 있습니다.
 */
export default function MapCardView({
  map,
  card,
  mark,
  onMark,
  initiallyOpen = false,
}: {
  map: BigPictureMap;
  card: MapCard;
  mark: CardMark | undefined;
  onMark: (mark: CardMark | undefined) => void;
  initiallyOpen?: boolean;
}) {
  const [open, setOpen] = useState(initiallyOpen);
  const tiers = tiersOf(card);
  const [active, setActive] = useState<CardTierId>("basic");
  const baseId = useId();
  const layer = layerById(map, card.layer);

  return (
    <article
      id={`card-${card.id}`}
      className="scroll-mt-24 rounded-lg border border-border bg-background p-3 sm:p-4"
      data-map-card={card.id}
      aria-labelledby={`${baseId}-q`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex min-w-0 flex-wrap items-center gap-x-1 text-sm sm:text-xs leading-5 text-muted-foreground">
          <span>지도</span>
          <span aria-hidden="true">›</span>
          <span>{layer.short}</span>
          <span aria-hidden="true">›</span>
          <span className="font-semibold text-foreground">{card.concept}</span>
        </p>
        <CopyRefButton code={refCode(card)} line={refLine(card)} />
      </div>

      <div className="mt-2 flex items-start gap-2">
        <span
          className={`mt-0.5 shrink-0 rounded px-1.5 text-sm sm:text-xs font-semibold leading-5 ${
            card.kind === "실무" ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
          }`}
          data-card-kind={card.kind}
        >
          {card.kind}
        </span>
        <h3 id={`${baseId}-q`} className="min-w-0 break-keep text-[17px] font-bold leading-7 [overflow-wrap:anywhere] sm:text-base" data-map-size="title">
          {card.question}
        </h3>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={`${baseId}-answer`}
          className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
          data-map-reveal
        >
          {open ? "답 접기" : "답 보기"}
        </button>
        <div className="flex gap-2" role="group" aria-label="스스로 표시">
          <button
            type="button"
            onClick={() => onMark(mark === "known" ? undefined : "known")}
            aria-pressed={mark === "known"}
            className={`inline-flex min-h-11 items-center rounded-md border px-3 text-sm ${
              mark === "known" ? "border-emerald-500 bg-emerald-500/15 font-semibold" : "border-border text-muted-foreground"
            }`}
          >
            알겠음
          </button>
          <button
            type="button"
            onClick={() => onMark(mark === "confused" ? undefined : "confused")}
            aria-pressed={mark === "confused"}
            className={`inline-flex min-h-11 items-center rounded-md border px-3 text-sm ${
              mark === "confused" ? "border-amber-500 bg-amber-500/15 font-semibold" : "border-border text-muted-foreground"
            }`}
          >
            헷갈림
          </button>
        </div>
      </div>

      {open ? (
        <div id={`${baseId}-answer`} className="mt-3 border-t border-border pt-3" data-map-answer>
          {tiers.length > 1 ? (
            <div role="tablist" aria-label="답의 층" className="flex flex-wrap gap-2">
              {tiers.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${tier}`}
                  aria-selected={active === tier}
                  aria-controls={`${baseId}-panel-${tier}`}
                  onClick={() => setActive(tier)}
                  className={`inline-flex min-h-11 items-center rounded-md border px-3 text-sm ${
                    active === tier ? "border-primary bg-primary/10 font-semibold text-primary" : "border-border text-muted-foreground"
                  }`}
                  data-map-tier={tier}
                >
                  {tier === "basic" ? "기본 답" : tier === "zoom" ? "그림 확대" : `더 ${TIER_LABEL[tier]}`}
                </button>
              ))}
            </div>
          ) : null}

          <div className="mt-3">
            {tiers.map((tier) => {
              const content = card.tiers[tier];
              if (!content) return null;
              const hidden = tier !== active;
              return (
                <section
                  key={tier}
                  id={`${baseId}-panel-${tier}`}
                  role={tiers.length > 1 ? "tabpanel" : undefined}
                  aria-labelledby={tiers.length > 1 ? `${baseId}-tab-${tier}` : undefined}
                  aria-hidden={hidden}
                  inert={hidden}
                  hidden={hidden}
                  className="min-w-0"
                  data-map-panel={tier}
                >
                  <div className="mb-2 flex justify-end">
                    <CopyRefButton code={refCode(card, tier)} line={refLine(card, tier)} />
                  </div>
                  <p className="break-keep text-base leading-7 [overflow-wrap:anywhere] sm:text-sm" data-map-size="body">{content.text}</p>
                  {content.figure ? <MapFigureView figure={content.figure} /> : null}
                  {content.source ? (
                    <p className="mt-2 flex flex-wrap items-center gap-x-1 text-sm sm:text-xs leading-5 text-muted-foreground">
                      <span>출처:</span>
                      <a
                        href={content.source.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center break-keep underline underline-offset-2 [overflow-wrap:anywhere] hover:text-primary"
                      >
                        {content.source.label}
                      </a>
                    </p>
                  ) : null}
                </section>
              );
            })}
          </div>

          {card.prereq.length > 0 ? (
            <div className="mt-4">
              <p className="text-sm sm:text-xs font-semibold leading-5 text-muted-foreground">이게 막히면 먼저</p>
              <ul className="mt-1 flex flex-wrap gap-2">
                {card.prereq.map((id) => {
                  const target = cardById(id);
                  if (!target) return null;
                  return (
                    <li key={id}>
                      <Link
                        to={cardHref(target)}
                        className="inline-flex min-h-11 items-center break-keep rounded-md border border-border px-3 text-sm [overflow-wrap:anywhere] hover:border-primary hover:text-primary"
                        data-map-prereq={id}
                      >
                        {cardPathLabel(target, map)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}

          <div className="mt-4">
            <p className="text-sm sm:text-xs font-semibold leading-5 text-muted-foreground">더 깊게 (블로그 글)</p>
            <ul className="mt-1 space-y-2">
              {card.deeper.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="inline-flex min-h-11 items-center break-keep text-sm underline underline-offset-2 hover:text-primary">
                    {link.label} ↗
                  </Link>
                </li>
              ))}
              {card.shorts ? (
                <li>
                  <Link to={card.shorts.href} className="inline-flex min-h-11 items-center break-keep text-sm underline underline-offset-2 hover:text-primary">
                    같은 질문을 짧은 장면으로 보기 ↗
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      ) : null}
    </article>
  );
}
