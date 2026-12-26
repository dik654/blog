import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/** 본문 대응: overview 절 — 무엇이 죽었나와 요청이 어디까지 갔나가 함께 결과를 정한다 */
const SCENES = [
  "GPU 한 장이 죽으면",
  "클러스터 데이터 경로가 끊기면",
  "클러스터 컨트롤 플레인이 죽으면",
  "리전 하나가 사라지면",
] as const;

/** 죽는 것마다 누가 흡수하고, 얼마나 걸리고, 요청 상태별로 어떻게 되는지 */
const CASES = [
  {
    what: "GPU 한 장",
    detect: "DCGM → node-problem-detector → taint",
    absorb: "파드 재스케줄 · EPP가 즉시 제외",
    time: "초~분",
    states: ["영향 없음", "자동 재시도", "스트림 끊김"],
  },
  {
    what: "클러스터 데이터 경로",
    detect: "리전 게이트웨이 헬스체크",
    absorb: "인접 클러스터·리전·외부로 fallback",
    time: "초",
    states: ["TTFT 증가", "자동 재시도", "스트림 끊김"],
  },
  {
    what: "클러스터 컨트롤 플레인",
    detect: "hub·게이트웨이 헬스체크",
    absorb: "흡수할 것이 없음 · 데이터 경로는 살아 있음",
    time: "—",
    states: ["영향 없음", "영향 없음", "영향 없음"],
  },
  {
    what: "리전",
    detect: "Anycast 헬스 / GeoDNS",
    absorb: "엣지가 다른 리전으로",
    time: "초~분",
    states: ["다른 리전으로", "자동 재시도", "스트림 끊김"],
  },
] as const;

const STATE_LABELS = ["신규 요청", "출력 전 요청", "출력 중 요청"] as const;

const NOTES = [
  "장애를 감지해 노드에 표시를 남기면 파드가 다시 스케줄되고, 파드를 고르는 쪽은 그 파드를 바로 뺀다. 새로 오는 요청은 영향이 없고 출력 전 요청은 다시 보내지지만, 토큰이 이미 나가던 요청의 생성 상태는 복원되지 않는다.",
  "클러스터 하나로 가는 길이 끊기면 리전 게이트웨이가 인접 클러스터나 다른 리전으로 넘긴다. 상주 제약은 이때도 그대로라서 넘길 곳이 없으면 넘기지 않고 실패시킨다. 출력 중이던 요청은 여기서도 끊긴다.",
  "이 경우만 성격이 다르다. 데이터 경로가 살아 있어 세 상태의 요청이 모두 정상이고, 멈추는 것은 스케일과 재스케줄뿐이다. 요청 경로에서 결정 경로를 빼 둔 설계가 실제로 값을 하는 자리다.",
  "리전이 통째로 사라지면 엣지가 다른 리전으로 보낸다. DNS로 넘기는 방식은 전파 시간만큼 늦는 대신 새 연결만 옮겨서 진행 중인 스트림에는 오히려 안전하다. 상주 제약이 걸린 요청은 넘어가지 못한다.",
] as const;

const tone = (v: string) =>
  v.includes("끊김")
    ? "border-red-600 text-red-700 dark:text-red-400"
    : v.includes("없음")
      ? "border-emerald-600 text-emerald-700 dark:text-emerald-400"
      : "border-indigo-500 text-indigo-700 dark:text-indigo-300";

const ITEMS = CASES.map((c, i) => ({ label: SCENES[i], summary: c.time === "—" ? "전환 없음" : `전환 ${c.time}`, note: NOTES[i] }));

export default function FailureLadderViz() {
  return (
    <SceneShell
      eyebrow="무엇이 죽었나 × 요청이 어디까지 갔나"
      title="같은 장애라도 요청이 어디까지 갔느냐에 따라 결과가 갈린다"
      description="계층마다 흡수할 수 있는 장애와 걸리는 시간이 다르고, 이미 출력이 나간 요청은 어느 계층도 구하지 못한다."
      note="네 가지만 추린 것이다. 실제로는 스위치·랙·전원처럼 여러 노드를 한꺼번에 묶는 공통 장애점이 더 있다."
      ariaLabel="장애 흡수 계층과 요청 상태별 결과"
      scenes={ITEMS}
      render={(active) => (
        <StableSceneStack
          active={active}
          scenes={CASES.map((c) => (
            <div key={c.what} className="min-w-0">
              <dl className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm leading-6">
                <dt className="font-bold text-muted-foreground">감지</dt>
                <dd className="min-w-0 break-words">{c.detect}</dd>
                <dt className="font-bold text-muted-foreground">흡수</dt>
                <dd className="min-w-0 break-words">{c.absorb}</dd>
              </dl>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {STATE_LABELS.map((label, i) => (
                  <div key={label} className="flex min-w-0 flex-col">
                    <p className="min-h-10 break-keep text-xs font-bold leading-5 text-muted-foreground">{label}</p>
                    <p className={`mt-1 flex min-h-14 flex-1 items-center justify-center break-keep rounded-md border px-1 text-center text-sm font-bold leading-5 ${tone(c.states[i])}`}>
                      {c.states[i]}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                <strong className="text-foreground">왜 갈리는가</strong> · 신규는 아직 아무 곳에도 매이지 않았고, 출력 전은 200이 아직 커밋되지 않았으며,{" "}
                <strong className="text-red-700 dark:text-red-400">출력 중은 이미 나간 글자를 되돌릴 수 없다.</strong>
              </p>
              <p className={`mt-2 border-t border-border pt-2 text-xs font-bold leading-5 ${c.states[2].includes("끊김") ? "text-red-700 dark:text-red-400" : "text-emerald-700 dark:text-emerald-400"}`}>
                {c.states[2].includes("끊김")
                  ? "이 장애는 진행 중인 스트림을 살리지 못한다"
                  : "이 장애는 세 상태 모두에 영향을 주지 않는다"}
              </p>
            </div>
          ))}
        />
      )}
    />
  );
}
