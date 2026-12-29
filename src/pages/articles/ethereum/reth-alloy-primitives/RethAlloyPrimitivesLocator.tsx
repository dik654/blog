import ShortExplainer from "@/components/viz/ShortExplainer";
import { REVIEW } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { SERIES_READING_PATHS } from "@/content/series-reading-paths";

const GROUP = SERIES_READING_PATHS.reth.groups.find((group) =>
  (group.slugs as readonly string[]).includes("reth-alloy-primitives"),
);

const NEIGHBORS = [
  { slug: "reth-cli", label: "CLI와 노드 빌더" },
  { slug: "reth-chainspec", label: "체인 규칙" },
  { slug: "reth-alloy-primitives", label: "값과 직렬화" },
] as const;

const CURRENT_INDEX = NEIGHBORS.findIndex(
  (item) => item.slug === "reth-alloy-primitives",
);

export function RethAlloyPrimitivesLocator() {
  return (
    <aside
      className="not-prose mb-8 border-y border-border py-4 sm:py-5"
      aria-label="Reth 학습 지도에서 현재 글의 위치"
      data-reth-track="concept"
      data-reth-parent={GROUP?.label ?? "노드 조립과 규칙"}
    >
      <nav
        className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-5 text-muted-foreground"
        aria-label="Reth 글 위치"
      >
        <Link to="/cs/blockchain" className="hover:text-primary">블록체인</Link>
        <span aria-hidden>›</span>
        <Link to="/cs/blockchain/reth#overview" className="hover:text-primary">Reth 전체 구조</Link>
        <span aria-hidden>›</span>
        <span>개념 트랙</span>
        <span aria-hidden>›</span>
        <strong className="text-foreground" aria-current="page">값과 직렬화</strong>
      </nav>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-primary/40 px-2 py-1 text-[10px] font-bold text-primary">개념</span>
            <span className="text-[11px] text-muted-foreground">현재 영역 · {GROUP?.label ?? "노드 조립과 규칙"}</span>
          </div>
          <p className="mt-3 max-w-3xl break-keep text-base font-bold leading-7">
            주소와 숫자를 어떤 순서로 적고 다시 원래 값으로 읽을까?
          </p>
          <p className="mt-1 max-w-3xl text-xs leading-6 text-muted-foreground">
            한 계약 주소를 만드는 입력을 따라가며 자료형과 RLP, 복원 과정과 Keccak-256에서 각각 무엇을 확인할지 살펴본다.
          </p>
        </div>

        <div className="border-l-2 border-primary/45 pl-3">
          <p className="text-[10px] font-bold text-muted-foreground">전체 지도</p>
          <Link
            to="/cs/blockchain/reth#overview"
            className="mt-1 block break-keep text-sm font-bold leading-6 hover:text-primary"
          >
            한 블록의 검증·실행·저장 흐름 ↗
          </Link>
        </div>
      </div>

      <div
        className="mt-4 grid gap-px bg-border p-px sm:grid-cols-3"
        aria-label="같은 영역의 글 순서"
      >
        {NEIGHBORS.map((item, index) => {
          const current = index === CURRENT_INDEX;
          const direction = index < CURRENT_INDEX ? "이전" : index > CURRENT_INDEX ? "다음" : "현재";
          return current ? (
            <span
              key={item.slug}
              className="min-w-0 bg-primary px-3 py-3 text-primary-foreground"
              aria-current="page"
            >
              <small className="block text-[9px] font-bold opacity-75">
                {String(index + 1).padStart(2, "0")} · {direction}
              </small>
              <strong className="mt-1 block break-keep text-xs">{item.label}</strong>
            </span>
          ) : (
            <Link
              key={item.slug}
              to={`/cs/blockchain/${item.slug}`}
              className="min-w-0 bg-background px-3 py-3 hover:bg-muted/50"
            >
              <small className="block text-[9px] font-bold text-muted-foreground">
                {String(index + 1).padStart(2, "0")} · {direction}
              </small>
              <strong className="mt-1 block break-keep text-xs">{item.label}</strong>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}

export default function RethAlloyPrimitivesMapReturn() {
  return (
    <div className="not-prose my-8 space-y-8">
      <section id="return-map" className="scroll-mt-20 border-y border-border py-5" aria-labelledby="reth-alloy-review-title">
        <p className="text-[10px] font-bold text-primary">복습</p>
        <h2 id="reth-alloy-review-title" className="mt-2 text-xl font-bold">
          입력에서 주소까지 바이트 수를 다시 세어 보기
        </h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="mt-4 grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3">
          <li className="min-w-0 bg-background p-4">
            <strong className="block text-xs text-primary">01 · 목록 만들기</strong>
            <span className="mt-2 block">순번 1은 왜 <code>01</code>이고, 전체 목록은 왜 <code>d6</code>으로 시작할까?</span>
            <a href="#rlp" className="mt-3 inline-block text-xs font-semibold hover:text-primary">RLP 절에서 확인 ↗</a>
          </li>
          <li className="min-w-0 bg-background p-4">
            <strong className="block text-xs text-primary">02 · 정확히 복원하기</strong>
            <span className="mt-2 block">한 건만 받아야 할 때 올바른 객체 뒤에 <code>00</code>이 붙으면 왜 복원에 실패해야 할까?</span>
            <a href="#rlp-decoding" className="mt-3 inline-block text-xs font-semibold hover:text-primary">정확한 복원 절에서 확인 ↗</a>
          </li>
          <li className="min-w-0 bg-background p-4">
            <strong className="block text-xs text-primary">03 · 결과 해석하기</strong>
            <span className="mt-2 block">CREATE 주소와 블룸 필터는 Keccak-256의 결과를 각각 어떻게 쓸까?</span>
            <a href="#bytes-bloom" className="mt-3 inline-block text-xs font-semibold hover:text-primary">주소·Bloom 절에서 확인 ↗</a>
          </li>
        </ol>
      </section>

      <aside className="border-y border-border py-5" aria-label="Reth 전체 지도와 다음 글">
        <p className="text-[10px] font-bold text-primary">전체 흐름에서 확인할 점</p>
        <p className="mt-2 max-w-3xl break-keep text-base font-bold leading-7">
          Reth가 값을 실행하고 저장하고 주고받을 때는 같은 자료형과 표준 바이트 표현을 써야 한다. 자료형을 확인한 뒤 RLP 목록을 만들고 원래 값으로 돌아오는지 살핀다. 해시 함수에 넣을 바이트까지 같아야 같은 주소와 상태를 얻는다.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        <Link
          to="/cs/blockchain/reth#overview"
          className="inline-flex min-h-11 items-center border-b border-border text-xs font-semibold hover:border-primary hover:text-primary"
        >
          Reth 전체 구조로 돌아가기 ↗
        </Link>
        <Link
          to="/cs/blockchain/lsm-tree"
          className="inline-flex min-h-11 items-center border-b border-border text-xs font-semibold hover:border-primary hover:text-primary"
        >
          다음 글에서 볼 LSM 저장 구조 ↗
        </Link>
        </div>
      </aside>
    </div>
  );
}
