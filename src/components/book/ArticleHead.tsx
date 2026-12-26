import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { getArticleFlow, loadArticleSpec } from "@/content/book-toc/flow/article-flow-loader";
import ChapterPosition from "./ChapterPosition";
import BookPosition from "./BookPosition";

/**
 * 글 머리: 제목 바로 아래에 두 그림을 접지 않고 기본으로 보인다.
 *  1. 위치 띠(낮은 한 줄): 장 흐름 그림에서 이 글이 맡은 칸이 켜져 있고, 앞 칸과 다음 칸이 양옆에 보인다.
 *  2. 이 글의 큰 그림: 켜진 칸을 확대한 ShortExplainer. 장면 하나가 본문 절 하나이고, 장면에서 그 절로 내려갈 수 있다.
 * 원장(ai-articles.ts)에 없는 글은 예전 BookPosition 그대로이고, 장 그림도 없으면 아무것도 그리지 않는다.
 * 모든 장면의 "절로 내려가기" 줄을 한 칸에 겹쳐 가장 높은 줄 기준으로 높이를 잡으므로, 장면을 넘겨도 아래가 움직이지 않는다.
 */

const LINK_CLASS =
  "flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg border border-primary/40 bg-primary/5 px-3 py-2 text-left text-base font-bold leading-6 text-foreground hover:border-primary";

function BigPicture({ category, slug, route }: { category: string; slug: string; route: string }) {
  const [spec, setSpec] = useState<ShortExplainerSpec | null>(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    let cancelled = false;
    const entry = getArticleFlow(route)?.entry;
    if (!entry) return;
    loadArticleSpec(category, slug, entry)
      .then((value) => !cancelled && setSpec(value))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [category, slug, route]);
  const found = getArticleFlow(route);
  if (!found || failed) return null;
  if (!spec) {
    // 불러오는 동안 자리를 먼저 잡아 아래 글이 밀리지 않게 한다.
    return <div data-article-head-loading aria-hidden="true" className="mb-6 min-h-[34rem]" />;
  }
  const scenes = found.entry.scenes;
  const goTo = (id: string) => {
    navigate({ pathname: location.pathname, hash: `#${id}` });
    // 정적 fallback 사본이 아니라 React가 그린 #root 안의 요소로만 내려간다.
    const target = document.getElementById("root")?.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
    target?.scrollIntoView({ block: "start" });
  };
  return (
    <div data-article-big-picture={spec.id} className="min-w-0 [&>figure]:mb-3 [&>figure]:mt-0">
      <ShortExplainer articleHead spec={spec} onSceneChange={setActive} />
      <div data-article-head-targets className="mb-6 grid min-w-0">
        {scenes.map((scene, index) => (
          <div
            key={index}
            className="col-start-1 row-start-1 min-w-0 aria-hidden:pointer-events-none"
            aria-hidden={index === active ? undefined : true}
            inert={index !== active}
          >
            {scene.target ? (
              <button
                type="button"
                data-flow-target
                tabIndex={index === active ? undefined : -1}
                onClick={() => goTo(scene.target as string)}
                className={`${LINK_CLASS} cursor-pointer ${index === active ? "" : "invisible"}`}
              >
                <span className="min-w-0 flex-1 break-keep">
                  <span className="block text-sm font-semibold text-primary">이 장면의 절로 내려가기</span>
                  {spec.scenes[index].title}
                </span>
                <span aria-hidden="true" className="text-primary">↓</span>
              </button>
            ) : (
              <span aria-hidden="true" className={`${LINK_CLASS} !border-transparent !bg-transparent invisible`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ArticleHead({ route }: { route: string }) {
  const found = getArticleFlow(route);
  if (!found) return <BookPosition route={route} />;
  return (
    <div data-article-head={route} className="mb-2">
      <ChapterPosition route={route} />
      <BigPicture key={route} category={found.category} slug={found.slug} route={route} />
    </div>
  );
}
