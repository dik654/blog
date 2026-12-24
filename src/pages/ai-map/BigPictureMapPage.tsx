import { useEffect, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  MAPS,
  cardById,
  cardHref,
  cardPathLabel,
  cardsInLayer,
  layerById,
  mapCards,
  type BigPictureMap,
  type MapLayer,
} from "@/content/maps";
import MapCardView from "./MapCardView";
import { useCardMarks, type CardMarks } from "./map-state";

/**
 * 큰 그림 지도 한 장을 보여 주는 페이지 (예: /cs/ai/map, /cs/cloud/map).
 *
 * 글을 읽기 전에 "지금 전체 중 어디를 보고 있고 다음에 무엇을 알아야 하는지"를 질문으로 찾는 독립 페이지입니다.
 * 원장은 지도마다 src/content/<지도 폴더>/의 카드 파일이고, 이 페이지는 그 데이터를 보여 주기만 합니다.
 * 상태는 주소(?layer=…&card=…&only=confused)에 두어 뒤로 가기와 링크 공유가 그대로 동작합니다.
 */

function findLayer(map: BigPictureMap, value: string | null): MapLayer | undefined {
  return map.layers.find((layer) => layer.id === value);
}

function layerProgress(map: BigPictureMap, layerId: string, marks: CardMarks) {
  const cards = cardsInLayer(map, layerId);
  return {
    total: cards.length,
    known: cards.filter((card) => marks[card.id] === "known").length,
    confused: cards.filter((card) => marks[card.id] === "confused").length,
  };
}

function LayerTile({
  map,
  layer,
  index,
  marks,
  onlyConfused,
}: {
  map: BigPictureMap;
  layer: MapLayer;
  index: string;
  marks: CardMarks;
  onlyConfused: boolean;
}) {
  const progress = layerProgress(map, layer.id, marks);
  const dimmed = onlyConfused && progress.confused === 0;
  return (
    <Link
      to={`?layer=${layer.id}${onlyConfused ? "&only=confused" : ""}`}
      className={`block min-h-11 rounded-lg border bg-background p-3 hover:border-primary ${
        dimmed ? "border-dashed border-border opacity-60" : "border-border"
      }`}
      data-map-layer={layer.id}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="flex min-w-0 items-start gap-2">
          <span className="shrink-0 font-mono text-sm sm:text-xs font-bold leading-6 text-primary">{index}</span>
          <span className="min-w-0 break-keep text-[17px] font-bold leading-7 [overflow-wrap:anywhere] sm:text-base sm:leading-6" data-map-size="title">{layer.title}</span>
        </p>
        <span className="shrink-0 text-sm sm:text-xs leading-6 text-muted-foreground" data-map-progress={layer.id}>
          알겠음 {progress.known}/{progress.total}
        </span>
      </div>
      <p className="mt-1 break-keep text-sm leading-6 text-muted-foreground">{layer.summary}</p>
      <p className="mt-1 break-keep text-sm sm:text-xs leading-5">
        <span className="font-semibold text-primary">실무에서 만나는 때</span> · {layer.scene}
      </p>
      {layer.parts ? (
        <p className="mt-1 break-keep text-sm sm:text-xs leading-5 text-muted-foreground">
          {layer.parts.map((part) => part.title).join(" · ")}
        </p>
      ) : null}
      {progress.confused > 0 ? (
        <p className="mt-1 text-sm sm:text-xs font-semibold leading-5 text-amber-600 dark:text-amber-400">헷갈림 {progress.confused}장</p>
      ) : null}
    </Link>
  );
}

function MapOverview({ map, marks, onlyConfused }: { map: BigPictureMap; marks: CardMarks; onlyConfused: boolean }) {
  const main = map.layers.filter((layer) => !layer.side);
  const side = map.layers.filter((layer) => layer.side);
  return (
    <>
      <section aria-labelledby="map-practice-flow" className="mt-6 rounded-lg border border-primary/40 bg-primary/5 p-3 sm:p-4">
        <h2 id="map-practice-flow" className="text-sm font-bold leading-6">처음이면 이 순서로 (실무 흐름)</h2>
        <ol className="mt-2 space-y-2">
          {map.practiceFlow.map((step, index) => (
            <li key={step.label} className="rounded-md bg-background p-2">
              <p className="flex flex-wrap items-baseline gap-x-2 text-sm leading-6">
                <span className="font-mono text-sm sm:text-xs font-bold text-primary">{index + 1}</span>
                <strong className="break-keep">{step.label}</strong>
                <span className="break-keep text-sm sm:text-xs text-muted-foreground">{step.note}</span>
              </p>
              <div className="mt-1 flex flex-wrap gap-2">
                {step.layers.map((id) => (
                  <Link
                    key={id}
                    to={`?layer=${id}`}
                    className="inline-flex min-h-11 items-center rounded-md border border-border px-3 text-sm hover:border-primary hover:text-primary"
                    data-map-flow-layer={id}
                  >
                    {layerById(map, id).short}
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="map-layers" className="mt-8">
        <h2 id="map-layers" className="text-sm font-bold leading-6">{map.flowHeading}</h2>
        <ol className="mt-2 flex flex-col">
          {main.map((layer, index) => (
            <li key={layer.id} className="flex flex-col">
              <LayerTile map={map} layer={layer} index={String(index + 1)} marks={marks} onlyConfused={onlyConfused} />
              {index < main.length - 1 ? (
                <span className="py-1 pl-5 text-sm leading-5 text-muted-foreground" aria-hidden="true">
                  ↓
                </span>
              ) : null}
            </li>
          ))}
        </ol>
        <h2 className="mt-8 text-sm font-bold leading-6">옆 갈래</h2>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">
          {side.map((layer, index) => (
            <li key={layer.id}>
              <LayerTile map={map} layer={layer} index={String.fromCharCode(65 + index)} marks={marks} onlyConfused={onlyConfused} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function LayerView({
  map,
  layer,
  focusCard,
  marks,
  setMark,
  onlyConfused,
}: {
  map: BigPictureMap;
  layer: MapLayer;
  focusCard: string | null;
  marks: CardMarks;
  setMark: ReturnType<typeof useCardMarks>["setMark"];
  onlyConfused: boolean;
}) {
  const allCards = cardsInLayer(map, layer.id);
  const cards = onlyConfused ? allCards.filter((card) => marks[card.id] === "confused" || card.id === focusCard) : allCards;
  const order = map.layers.findIndex((candidate) => candidate.id === layer.id);
  const previous = map.layers[order - 1];
  const next = map.layers[order + 1];
  const keep = onlyConfused ? "&only=confused" : "";
  // 부분으로 나뉜 칸은 부분마다 제목을 두고 묶습니다. 나뉘지 않은 칸은 묶음 하나입니다.
  const groups = layer.parts
    ? layer.parts
        .map((part) => ({ id: part.id, part, cards: cards.filter((card) => card.part === part.id) }))
        .filter((group) => group.cards.length > 0)
    : [{ id: "all", part: undefined, cards }];

  return (
    <section aria-labelledby="map-layer-title" className="mt-6" data-map-layer-view={layer.id}>
      <nav aria-label="지도 경로" className="flex flex-wrap items-center gap-x-1 text-sm leading-6">
        <Link to={onlyConfused ? "?only=confused" : "?"} className="inline-flex min-h-11 min-w-11 items-center text-primary underline underline-offset-2">
          지도
        </Link>
        <span aria-hidden="true" className="text-muted-foreground">›</span>
        <span className="font-semibold" aria-current="page">{layer.short}</span>
      </nav>
      <h2 id="map-layer-title" className="mt-1 break-keep text-xl font-bold leading-8" data-map-size="title">{layer.title}</h2>
      <p className="mt-1 break-keep text-sm leading-6 text-muted-foreground">{layer.summary}</p>
      <p className="mt-1 break-keep text-sm leading-6">
        <span className="font-semibold text-primary">실무에서 만나는 때</span> · {layer.scene}
      </p>

      {cards.length === 0 ? (
        <p className="mt-4 rounded-lg border border-dashed border-border p-3 text-sm leading-6 text-muted-foreground">
          이 칸에는 헷갈림으로 표시한 카드가 없습니다.
        </p>
      ) : null}

      {layer.parts ? (
        <nav aria-label="칸 안의 부분" className="mt-4 flex flex-wrap gap-2">
          {layer.parts.map((part) => (
            <a
              key={part.id}
              href={`#part-${part.id}`}
              className="inline-flex min-h-11 items-center rounded-md border border-border px-3 text-sm hover:border-primary hover:text-primary"
              data-map-part-link={part.id}
            >
              {part.title}
            </a>
          ))}
        </nav>
      ) : null}

      {groups.map((group) => (
        <div key={group.id} id={group.part ? `part-${group.part.id}` : undefined} className="mt-4 scroll-mt-24" data-map-part={group.part?.id}>
          {group.part ? (
            <div className="mb-2">
              <h3 className="text-[17px] font-bold leading-7 sm:text-base" data-map-size="title">{group.part.title}</h3>
              <p className="break-keep text-sm leading-6 text-muted-foreground">{group.part.note}</p>
            </div>
          ) : null}
          <div className="space-y-3">
            {group.cards.map((card) => (
              // 다른 카드의 링크로 같은 칸 안의 카드에 들어오면 key가 바뀌어 그 카드가 열린 채 다시 그려집니다.
              <MapCardView
                key={card.id === focusCard ? `${card.id}:focus` : card.id}
                map={map}
                card={card}
                mark={marks[card.id]}
                onMark={(mark) => setMark(card.id, mark)}
                initiallyOpen={card.id === focusCard}
              />
            ))}
          </div>
        </div>
      ))}

      {layer.alsoSee?.length ? (
        <div className="mt-4 rounded-lg border border-border p-3">
          <p className="text-sm sm:text-xs font-semibold leading-5 text-muted-foreground">다른 칸·다른 지도에 있는 함께 볼 카드</p>
          <ul className="mt-1 flex flex-wrap gap-2">
            {layer.alsoSee.map((id) => {
              const target = cardById(id);
              if (!target) return null;
              return (
                <li key={id}>
                  <Link
                    to={cardHref(target)}
                    className="inline-flex min-h-11 items-center break-keep rounded-md border border-border px-3 text-sm [overflow-wrap:anywhere] hover:border-primary hover:text-primary"
                    data-map-also-see={id}
                  >
                    → 이 카드 참고: {cardPathLabel(target, map)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      <nav aria-label="이웃 칸" className="mt-6 grid grid-cols-2 gap-2">
        {previous ? (
          <Link to={`?layer=${previous.id}${keep}`} className="flex min-h-11 flex-col justify-center rounded-md border border-border p-2 text-sm hover:border-primary">
            <span className="text-sm sm:text-xs text-muted-foreground">← 이전 칸</span>
            <span className="break-keep font-semibold">{previous.short}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`?layer=${next.id}${keep}`} className="flex min-h-11 flex-col justify-center rounded-md border border-border p-2 text-right text-sm hover:border-primary">
            <span className="text-sm sm:text-xs text-muted-foreground">다음 칸 →</span>
            <span className="break-keep font-semibold">{next.short}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </section>
  );
}

export default function BigPictureMapPage({ map }: { map: BigPictureMap }) {
  const [params, setParams] = useSearchParams();
  const { marks, setMark } = useCardMarks(map.storageKey);
  const layerParam = params.get("layer");
  const layer = findLayer(map, layerParam);
  const others = MAPS.filter((candidate) => candidate.id !== map.id);
  const focusCard = params.get("card");
  const onlyConfused = params.get("only") === "confused";

  const totals = useMemo(() => {
    const values = Object.values(marks);
    return {
      known: values.filter((mark) => mark === "known").length,
      confused: values.filter((mark) => mark === "confused").length,
    };
  }, [marks]);

  // 칸을 바꾸면 맨 위로, 카드를 지정하면 그 카드로 스크롤합니다.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = focusCard ? document.getElementById(`card-${focusCard}`) : null;
      if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [layerParam, focusCard]);

  const toggleConfused = () => {
    const next = new URLSearchParams(params);
    if (onlyConfused) next.delete("only");
    else next.set("only", "confused");
    setParams(next, { replace: true });
  };

  return (
    <div className="max-w-3xl" data-standalone-page={map.pageKey}>
      <p className="text-sm sm:text-xs leading-5 text-muted-foreground">
        <Link to={map.category.href} className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-primary">
          {map.category.label}
        </Link>
      </p>
      <h1 className="break-keep text-2xl font-bold leading-9 tracking-tight">{map.title}</h1>
      <p className="mt-2 break-keep text-sm leading-7 text-muted-foreground">{map.intro}</p>
      {others.length ? (
        <p className="mt-2 flex flex-wrap items-center gap-2 text-sm leading-6">
          <span className="text-sm sm:text-xs text-muted-foreground">다른 지도</span>
          {others.map((other) => (
            <Link
              key={other.id}
              to={other.path}
              className="inline-flex min-h-11 items-center break-keep underline underline-offset-2 hover:text-primary"
              data-map-other={other.id}
            >
              {other.title} →
            </Link>
          ))}
        </p>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={toggleConfused}
          aria-pressed={onlyConfused}
          className={`inline-flex min-h-11 items-center rounded-md border px-3 text-sm ${
            onlyConfused ? "border-amber-500 bg-amber-500/15 font-semibold" : "border-border"
          }`}
          data-map-filter
        >
          헷갈림만 보기
        </button>
        <span className="text-sm sm:text-xs leading-5 text-muted-foreground" data-map-total>
          알겠음 {totals.known} · 헷갈림 {totals.confused} · 전체 {mapCards(map).length}장
        </span>
      </div>

      {layer ? (
        <LayerView key={layer.id} map={map} layer={layer} focusCard={focusCard} marks={marks} setMark={setMark} onlyConfused={onlyConfused} />
      ) : (
        <MapOverview map={map} marks={marks} onlyConfused={onlyConfused} />
      )}
    </div>
  );
}
