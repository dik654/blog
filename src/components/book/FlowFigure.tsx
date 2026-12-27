import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import type { BookFlowEntry } from "@/content/book-toc/flow";
import type { ResolvedBook } from "@/content/book-toc/resolve";
import { resolveFlowTargets, type FlowTargetInfo } from "./flow-targets";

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

function TargetLine({ info, visible }: { info: FlowTargetInfo | null; visible: boolean }) {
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
      <Link to={info.to} data-flow-target tabIndex={visible ? undefined : -1} className={`${LINK_CLASS} ${hiddenClass}`}>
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

export default function FlowFigure({
  entry,
  book,
  initialScene = 0,
  autoPlay = true,
}: {
  entry: BookFlowEntry;
  book: ResolvedBook;
  initialScene?: number;
  autoPlay?: boolean;
}) {
  const targets = resolveFlowTargets(book, entry);
  const [active, setActive] = useState(initialScene);
  return (
    <div data-flow-figure={`${entry.layer}:${entry.id}`} className="min-w-0 [&>figure]:mb-3 [&>figure]:mt-2">
      <ShortExplainer
        spec={entry.spec}
        articleHead
        showZoomPath
        autoPlay={autoPlay}
        initialScene={initialScene}
        onSceneChange={setActive}
      />
      {/* 그림 카드 밖(아래)에 둔다. 모든 장면의 줄을 한 칸에 겹쳐 가장 높은 줄 기준으로 높이를 잡으므로 장면을 넘겨도 아래가 움직이지 않는다. */}
      <div data-flow-targets className="mb-6 grid min-w-0">
        {targets.map((info, index) => (
          <div
            key={index}
            className="col-start-1 row-start-1 min-w-0 aria-hidden:pointer-events-none"
            aria-hidden={index === active ? undefined : true}
            inert={index !== active}
          >
            <TargetLine info={info} visible={index === active} />
          </div>
        ))}
      </div>
    </div>
  );
}
