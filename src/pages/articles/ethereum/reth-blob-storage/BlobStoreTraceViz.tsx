import { StableSceneStack } from "@/components/viz/StableSceneStack";
import type { ReactNode } from "react";
import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const labels = [
  "대기열 등록",
  "조회 키",
  "디스크 쓰기",
  "조회",
  "블록 추적",
  "최종 확정",
  "정리",
] as const;

const notes = [
  "검증을 마친 T₀가 대기열에 들어갔다. 거래에 딸린 사이드카 S₀는 따로 떼어 BlobStore로 넘긴다.",
  "거래 해시 H₀로 S₀를 찾는다. Engine API에서 쓸 수 있게 버전이 붙은 해시를 H₀와 연결하는 별도의 LRU 색인도 둔다.",
  "디스크 방식은 S₀를 RLP 형식으로 변환하고 색인과 캐시를 갱신한 뒤 blob_dir/H₀ 파일을 쓴다. 별도 요약값이나 세대 번호가 담긴 영수증을 남기지 않는다.",
  "get(H₀)은 캐시에서 못 찾을 때 파일을 읽는다. 파일이 없으면 None, 해석할 수 없으면 DecodeError다. get_exact는 하나라도 빠지면 MissingSidecar를 돌려준다.",
  "기준 체인의 블록 번호에 거래 해시를 연결한다. 블록이 확정되기 전에 체인이 바뀌면 빠진 거래를 다시 넣어야 할 수 있어 자료를 남겨 둔다.",
  "확정한 블록 높이 이하의 해시가 나오면 디스크 방식은 삭제 대기 목록에 넣는다. 메모리 방식은 바로 지운다.",
  "정리 작업은 목록에 든 파일을 지운다. 이미 없어도 성공으로 센다. 디스크 방식은 다시 열 때 예전 디렉터리를 지우므로 재시작 뒤의 복구를 보장하지 않는다.",
] as const;

function Stage({
  number,
  title,
  detail,
  state,
}: {
  number: number;
  title: string;
  detail: string;
  state: "future" | "current" | "done";
}) {
  return (
    <div
      className={`min-w-0 border p-3 transition-colors duration-300 ${
        state === "current"
          ? "border-primary bg-primary/5"
          : state === "done"
            ? "border-primary/35 bg-background"
            : "border-border bg-background text-muted-foreground/65"
      }`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <strong className="break-keep text-xs">{title}</strong>
        <span className="font-mono text-[9px] font-black text-primary">
          {String(number + 1).padStart(2, "0")}
        </span>
      </div>
      <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">
        {detail}
      </p>
    </div>
  );
}

function MobileCard({
  eyebrow,
  title,
  rows,
}: {
  eyebrow: string;
  title: string;
  rows: readonly [string, string][];
}) {
  return (
    <section className="border border-primary p-3">
      <span className="text-[8px] font-black tracking-[0.12em] text-muted-foreground">
        {eyebrow}
      </span>
      <h4 className="mt-1 break-keep text-sm font-bold">{title}</h4>
      <dl className="mt-3 grid gap-px bg-border p-px text-[10px] leading-4">
        {rows.map(([term, description]) => (
          <div
            key={term}
            className="grid grid-cols-[5rem_minmax(0,1fr)] gap-2 bg-background px-2 py-2"
          >
            <dt className="font-bold text-primary">{term}</dt>
            <dd className="break-keep text-muted-foreground">{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function BlobStoreTraceViz() {
  const scenes = useAnimatedScenes(labels.length, 9000, { loop: false });
  const active = scenes.active;
  const status = (step: number) =>
    active === step ? "current" : active > step ? "done" : "future";

  const mobileScenes: readonly ReactNode[] = [
    <MobileCard
      key="pool"
      eyebrow="POOL INSERTION RESULT"
      title="거래 T₀와 사이드카 S₀를 나눈다"
      rows={[
        ["Pool entry", "실행과 순서 결정에 쓸 거래"],
        ["사이드카", "블롭과 커밋먼트, 증명을 담은 S₀"],
        ["저장 시점", "대기열 잠금을 푼 뒤 저장"],
      ]}
    />,
    <MobileCard
      key="key"
      eyebrow="BLOBSTORE KEY"
      title="거래 해시 H₀로 S₀를 찾는다"
      rows={[
        ["기본 키", "H₀ = T₀의 거래 해시"],
        ["자료", "PooledBlobSidecar S₀"],
        ["보조 색인", "버전이 붙은 해시 → H₀ · LRU"],
      ]}
    />,
    <MobileCard
      key="insert"
      eyebrow="DISKFILEBLOBSTORE"
      title="캐시를 바꾼 뒤 파일을 쓴다"
      rows={[
        ["변환", "S₀를 RLP 바이트로 변환"],
        ["메모리", "색인과 사이드카 캐시 갱신"],
        ["파일", "blob_dir/H₀에 기록"],
      ]}
    />,
    <MobileCard
      key="read"
      eyebrow="GET H₀"
      title="캐시에 없을 때만 파일을 읽는다"
      rows={[
        ["캐시", "공유 참조인 Arc를 바로 반환"],
        ["파일", "RLP를 해석한 뒤 캐시에 다시 등록"],
        ["실패", "None · DecodeError · I/O Error"],
      ]}
    />,
    <MobileCard
      key="canonical"
      eyebrow="CANON TRACKER"
      title="확정 전에 다시 쓸 자료를 남긴다"
      rows={[
        ["기록", "블록 번호 → 블롭 거래 해시"],
        ["체인 변경", "이전 갈래에서 빠진 거래를 다시 등록"],
        ["조건", "아직 확정되지 않은 블록"],
      ]}
    />,
    <MobileCard
      key="finalized"
      eyebrow="FINALIZED UPDATE"
      title="확정된 거래의 해시로 삭제를 예약한다"
      rows={[
        ["추적기", "확정 높이 이하의 해시 반환"],
        ["디스크", "txs_to_delete에 추가"],
        ["메모리", "HashMap에서 즉시 제거"],
      ]}
    />,
    <MobileCard
      key="cleanup"
      eyebrow="MAINTENANCE"
      title="파일 정리와 프로세스 재시작을 구분한다"
      rows={[
        ["정리", "파일 삭제 · NotFound도 성공"],
        ["처음 열기", "이전 blob_dir을 지우고 다시 생성"],
        ["보장 밖", "재시작 복구와 장기 보존"],
      ]}
    />,
  ];

  return (
    <VizFrame
      className="scroll-mt-20"
      eyebrow="T₀의 사이드카를 보관하는 기간"
      title="블록이 최종 확정될 때까지 사이드카를 남긴다"
      description="Reth v2.8.1은 거래 해시 H₀로 사이드카 S₀를 저장한다. 캐시와 파일을 조회하고 기준 블록을 추적해 파일을 정리하는 순서를 살핀다."
      note="앞 글의 거래 T₀와 S₀, H₀는 설명용이다. 이 노드의 보관만으로 합의 계층의 자료 제공이나 장기 보존까지 보장할 수는 없다."
      canvasClassName="flex flex-col justify-center px-2 py-0 sm:px-5 sm:py-0"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-blob-storage-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Reth가 BlobStore에 사이드카를 저장하고 블록이 확정된 뒤 정리하는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="sm:hidden">
          <div className="grid grid-cols-7 gap-1" aria-label="BlobStore의 일곱 단계">
            {labels.map((label, index) => (
              <div key={label} className="min-w-0 text-center">
                <span
                  className={`block h-1 ${
                    index === active
                      ? "bg-primary"
                      : index < active
                        ? "bg-primary/35"
                        : "bg-border"
                  }`}
                />
                <span
                  className={`mt-1 block font-mono text-[8px] font-black ${
                    index === active ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex h-72 items-center">
            <div className="w-full"><StableSceneStack active={active} scenes={mobileScenes} /></div>
          </div>
        </div>

        <div className="hidden gap-3 border border-border bg-background p-3 sm:grid">
          <div className="grid grid-cols-[minmax(0,1fr)_2rem_minmax(0,1fr)] items-stretch gap-3">
            <section className="grid gap-2" aria-label="대기열과 BlobStore의 저장 순서">
              <p className="text-[9px] font-black tracking-[0.12em] text-muted-foreground">
                INSERT PATH
              </p>
              <Stage number={0} title="대기열 등록" detail="거래 T₀와 사이드카 S₀ 분리" state={status(0)} />
              <Stage number={1} title="저장 키" detail="H₀ → PooledBlobSidecar S₀" state={status(1)} />
              <Stage number={2} title="디스크 쓰기" detail="RLP · 색인 · 캐시 · 파일" state={status(2)} />
              <Stage number={3} title="조회" detail="캐시 → 파일 확인 → 값 또는 오류" state={status(3)} />
            </section>

            <div className="flex items-center justify-center" aria-hidden>
              <span
                className={`text-2xl transition-colors ${
                  active >= 4 ? "text-primary" : "text-muted-foreground/30"
                }`}
              >
                →
              </span>
            </div>

            <section className="grid gap-2" aria-label="기준 체인 추적과 삭제">
              <p className="text-[9px] font-black tracking-[0.12em] text-muted-foreground">
                RETENTION PATH
              </p>
              <Stage number={4} title="기준 블록 추적" detail="블록 번호 → 블롭 거래 해시" state={status(4)} />
              <Stage number={5} title="최종 확정" detail="delete_all로 디스크 삭제 예약" state={status(5)} />
              <Stage number={6} title="정리" detail="remove_file은 NotFound도 성공으로 처리" state={status(6)} />
              <div className="grid grid-cols-2 gap-px bg-border p-px text-center text-[9px] leading-4">
                <div className={`bg-background px-2 py-2 ${active >= 2 ? "opacity-100" : "opacity-45"}`}>
                  <strong className="block text-primary">DISK</strong>
                  <span>LRU + 임시 파일</span>
                </div>
                <div className={`bg-background px-2 py-2 ${active >= 6 ? "opacity-100" : "opacity-45"}`}>
                  <strong className="block text-amber-700">RESTART</strong>
                  <span>이전 디렉터리 삭제</span>
                </div>
              </div>
            </section>
          </div>
        </div>

        <StableSceneStack
          active={active}
          scenes={labels.map((_, step) => {
            const content = <>
              <strong className="mb-1 block font-mono text-[9px] text-primary">
                {String(step + 1).padStart(2, "0")}/{String(labels.length).padStart(2, "0")} · {labels[step]}
              </strong>
              {notes[step]}
            </>;
            return step === active
              ? <p key={step} data-scene-note className="mt-2 min-h-28 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:h-auto sm:min-h-14 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>
              : <p key={step} className="mt-2 min-h-28 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:h-auto sm:min-h-14 sm:pl-4 sm:text-sm sm:leading-6">{content}</p>;
          })}
        />
        <AnimatedSceneControls
          {...scenes}
          labels={labels}
          controlLabels={["Pool", "조회 키", "Insert", "조회", "추적", "Final", "정리"]}
          playLabel="BlobStore의 저장과 정리 재생"
          className="mt-0 sm:!min-h-0 sm:!border-t-0 sm:!pt-2 [&>p]:hidden [&_[data-viz-desktop-controls]]:gap-1 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button]:px-1 [&_[data-viz-desktop-controls]>button]:py-1 [&_[data-viz-desktop-controls]>button:last-child]:w-20"
        />
      </div>
      <StaticSceneList labels={labels} notes={notes} />
    </VizFrame>
  );
}
