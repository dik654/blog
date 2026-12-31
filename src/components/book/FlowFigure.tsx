import { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ShortExplainer, { type ShortExplainerPlayback } from "@/components/viz/ShortExplainer";
import type { BookFlowEntry } from "@/content/book-toc/flow";
import { findBranchBox } from "@/content/book-toc/flow/article-origin";
import { BOOK_BRANCHES } from "@/content/book-toc/flow/branches";
import type { ResolvedBook, ResolvedSection } from "@/content/book-toc/resolve";
import { findChapter, resolveFlowTargets, type FlowTargetInfo } from "./flow-targets";

/**
 * 책 목차의 층(책·권·부·장)마다 하나씩 놓는 흐름 그림.
 * ShortExplainer를 그대로 쓰고, 장면마다 그 장면이 가리키는 아래 층(또는 글)으로 들어가는 줄을 카드 안에 붙인다.
 * 모든 장면의 줄을 한 칸에 겹쳐 가장 높은 줄 기준으로 높이를 잡으므로, 장면을 넘겨도 조작 버튼이 움직이지 않는다.
 */

const LINK_CLASS =
  "flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg border border-primary/40 bg-primary/5 px-3 py-2 text-left text-base font-bold leading-6 text-foreground hover:border-primary";

function TargetContent({ info }: { info: FlowTargetInfo }) {
  return (
    <>
      <span className="min-w-0 flex-1 break-keep">
        <span className="block text-sm font-semibold text-primary">
          {info.lead}
        </span>
        {info.label}
      </span>
      <span aria-hidden="true" className="text-primary">
        →
      </span>
    </>
  );
}

const trimPath = (path: string) => path.split("#")[0].replace(/\/$/, "");

function TargetLine({ info, visible, onOpen }: {
  info: FlowTargetInfo | null;
  visible: boolean;
  onOpen?: () => void;
}) {
  const location = useLocation();
  const hiddenClass = visible ? "" : "invisible";
  if (info?.to && trimPath(info.to) === trimPath(location.pathname)) {
    // 지금 읽는 글 자신을 가리키는 장면에서는 링크 대신 표시만 한다(높이는 다른 줄과 같게 둔다).
    return (
      <span data-flow-target aria-current="page" className={`${LINK_CLASS} border-transparent bg-transparent ${hiddenClass}`}>
        <span className="min-w-0 flex-1 break-keep">
          <span className="block text-sm font-semibold text-primary">지금 읽는 글</span>
          {info.label}
        </span>
      </span>
    );
  }
  if (!info) return <span aria-hidden="true" className={`${LINK_CLASS} !border-transparent !bg-transparent ${hiddenClass}`} />;
  if (info.to) {
    return (
      <Link to={info.to} onClick={onOpen} data-flow-target tabIndex={visible ? undefined : -1} className={`${LINK_CLASS} ${hiddenClass}`}>
        <TargetContent info={info} />
      </Link>
    );
  }
  return (
    <button
      type="button"
      data-flow-target
      tabIndex={visible ? undefined : -1}
      onClick={() => {
        const element = info.scrollToId ? document.getElementById(info.scrollToId) : null;
        element?.scrollIntoView({ block: "start" });
      }}
      className={`${LINK_CLASS} cursor-pointer ${hiddenClass}`}

    >
      <TargetContent info={info} />
    </button>
  );
}

type SideArticle = ResolvedSection & { label: string };

function chapterChoices(book: ResolvedBook, entry: BookFlowEntry) {
  const groups = new Map<string, SideArticle[]>();
  if (entry.layer !== "chapter") return groups;
  const found = findChapter(book, entry.id);
  if (!found) return groups;
  for (const item of [...found.chapter.more, ...found.chapter.cases]) {
    const branch = BOOK_BRANCHES[item.route];
    if (!branch) continue;
    const articles = groups.get(branch.parent) ?? [];
    const box = findBranchBox(book.category, entry.id, item.slug);
    articles.push({ ...item, label: box?.name ?? branch.position.label });
    groups.set(branch.parent, articles);
  }
  return groups;
}

function SideLinks({ items, scene, current, onRead }: {
  items: SideArticle[];
  scene: number;
  current?: string;
  onRead?: (route: string) => void;
}) {
  const one = items.length === 1;
  const selected = items.find(item => item.route === current);
  const kind = (item: SideArticle) => one ? "곁가지" : item.level === "case" ? "사례" : "더 읽기";
  const links = items.map(item => (
    <Link
      key={item.route}
      to={item.href}
      onClick={() => onRead?.(item.route)}
      data-flow-branch={item.route}
      aria-current={item.route === current ? "location" : undefined}
      aria-label={`${kind(item)} · ${item.label}, ${item.title}`}
      title={item.title}
      className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-sm leading-5 font-semibold hover:underline"
    >
      <span className="min-w-0 flex-1 break-keep">
        <span className="font-medium">{kind(item)} · </span>
        {item.label}
      </span>
      <span aria-hidden="true">→</span>
    </Link>
  ));
  if (one) return links[0];
  return (
    <details data-book-fold={`장면-${scene}`} className="min-w-0">
      <summary className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-sm leading-5 font-semibold hover:underline">
        <span className="min-w-0 flex-1 break-keep">
          {selected ? `읽던 글 · ${selected.label} 외 ${items.length - 1}편` : `이 장면의 곁가지 ${items.length}편`}
        </span>
        <span aria-hidden="true">⌄</span>
      </summary>
      <div className="mt-1 grid min-w-0 gap-1">{links}</div>
    </details>
  );
}


export default function FlowFigure({
  entry,
  book,
  initialScene = 0,
  autoPlay = true,
  inToc = false,
  currentRoute,
  onRead,
}: {
  entry: BookFlowEntry;
  book: ResolvedBook;
  initialScene?: number;
  autoPlay?: boolean;
  inToc?: boolean;
  currentRoute?: string;
  onRead?: (route: string) => void;
}) {
  const targets = resolveFlowTargets(book, entry);
  const groups = inToc ? chapterChoices(book, entry) : undefined;
  const [active, setActive] = useState(initialScene);
  const player = useRef<ShortExplainerPlayback>(null);
  // 장면별 링크를 한 칸에 겹쳐 두면 긴 제목이 나와도 다음 단추의 위치가 같다.
  const links = (
    <div
      data-flow-targets
      onFocusCapture={() => player.current?.pause()}
      onPointerDownCapture={() => player.current?.pause()}
      className="mb-6 grid min-w-0"
    >
      {targets.map((info, index) => {
        const target = entry.scenes[index].target;
        const route = target?.includes("/") ? target : book.category + "/" + target;
        const choices = info && target && groups?.get(route);
        return (
          <div
            key={index}
            data-flow-pair={choices ? "" : undefined}
            className="col-start-1 row-start-1 min-w-0 aria-hidden:invisible aria-hidden:pointer-events-none"
            aria-hidden={index === active ? undefined : true}
            inert={index !== active}
          >
            <TargetLine
              info={info}
              visible={index === active}
              onOpen={onRead && target ? () => onRead(route) : undefined}
            />
            {choices && (
              <div data-flow-side className="self-center">
                <SideLinks items={choices} scene={index} current={currentRoute} onRead={onRead} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
  return (
    <div data-flow-active={active} data-flow-figure={`${entry.layer}:${entry.id}`} className="min-w-0 [&>figure]:mb-3 [&>figure]:mt-2">
      <ShortExplainer
        spec={entry.spec}
        articleHead
        showZoomPath
        autoPlay={autoPlay}
        initialScene={initialScene}
        onSceneChange={setActive}
        playbackRef={player}
        bookTargets={inToc ? { links, hasTarget: targets.map(Boolean) } : undefined}
      />
      {!inToc && links}
    </div>
  );
}
