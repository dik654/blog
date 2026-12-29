import SceneShell from "./SceneShell";

/**
 * 본문 대응: #global-scheduling·#task-loop — SM 132개의 역할 분담과 worker 한 개가 task 하나를 처리하는 순환.
 * 132 = 실행용 SM 128개 + scheduler 쪽 4 (MPK 자기보고). 위 칸 하나가 SM 하나다.
 * 아래 순환은 AlgorithmBlock 의 dequeue → spin → page → switch → counter 순서와 같다.
 */
const SCENES = [
  { label: "역할 나누기", summary: "132 = 실행용 SM 128개 + 4", note: "MPK는 H100의 SM 132개 중 128개에 작업을 맡기고 4개에 스케줄러 워프 16개를 둔다. Qwen3-8B의 연산자 293개를 나눈 작업 13,867개가 여기에 배정된다." },
  { label: "대기열 채우기", summary: "작업을 맡은 SM마다 대기열이 있다", note: "스케줄러가 실행할 작업을 대기열에 넣는다. 꺼낼 때는 다른 SM과 같은 잠금을 놓고 겨룰 필요가 없다." },
  { label: "꺼내서 기다리기", summary: "완료 횟수가 목표에 못 미치면 기다린다", note: "작업을 맡은 SM이 필요한 이벤트의 카운터를 확인한다. 목표에 도달할 때까지 값을 읽으며 명령 발행 기회를 쓴다. 이때 동기화 비용이 든다." },
  { label: "페이지를 빌려 계산", summary: "acquire_smem → switch(op)", note: "선행 작업이 끝나면 공유 메모리 페이지를 빌리고 작업 종류에 따라 분기한다. 모든 연산이 같은 커널에 있어 선택한 작업에 따라 캐시에 자주 쓰는 명령이 바뀐다." },
  { label: "완료 알리기", summary: "카운터를 올리고 후속 작업을 고른다", note: "배리어에서 결과를 쓰던 스레드를 기다린 뒤 페이지를 반환한다. 처음 기다렸던 이벤트와 구분해서 완료를 알릴 이벤트의 카운터를 올린다. 스케줄러는 이를 보고 후속 작업의 대기열을 정한다." },
] as const;

const WORKER = "#2563eb";
const SCHED = "#d97706";
const WAIT = "#dc2626";
const IDLE = "#94a3b8";

/** 장면별 queue 안 task 칸 수(그림용 가정)와 각 상자에 적을 상태입니다. */
const STATE = [
  { tokens: 0, worker: "대기", counter: "" },
  { tokens: 3, worker: "대기", counter: "" },
  { tokens: 2, worker: "확인 중", counter: "완료 수 < 목표" },
  { tokens: 2, worker: "페이지를 빌려 계산", counter: "완료 수 ≥ 목표" },
  { tokens: 2, worker: "페이지 반납", counter: "후속 신호 +1" },
] as const;

const LINKS = [
  { id: "sched", d: "M150 36 L206 36", active: 1, color: SCHED, label: "작업", lx: 179, ly: 28 },
  { id: "deq", d: "M280 62 L280 116", active: 2, color: WORKER, label: "꺼내기", lx: 286, ly: 94 },
  { id: "poll", d: "M208 136 L154 136", active: 2, color: WAIT, label: "확인", lx: 180, ly: 128 },
  { id: "done", d: "M208 156 L154 156", active: 4, color: WORKER, label: "+1", lx: 180, ly: 172 },
  { id: "see", d: "M80 118 L80 64", active: 4, color: SCHED, label: "다음 작업 확인", lx: 86, ly: 94 },
] as const;

export default function TaskLoopViz() {
  return (
    <SceneShell
      eyebrow="GPU의 스케줄러"
      title="SM이 작업 하나를 마치면 대기열은 어떻게 바뀔까"
      description="위쪽 한 칸은 GPU의 연산 장치인 SM 하나다. 스레드 32개가 한 워프를 이룬다. 아래 그림은 SM 하나가 작업을 받는 과정이다."
      note="SM과 워프, 작업 개수는 MPK 논문에서 가져왔다. 대기열의 칸 수는 예시다."
      ariaLabel="SM 132개가 일을 나눠 맡고 작업이 대기열에서 나와 완료 신호로 이어지는 순서"
      scenes={SCENES}
      render={(active) => {
        const state = STATE[active];
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-[repeat(33,minmax(0,1fr))] gap-px" aria-hidden="true">
              {Array.from({ length: 132 }, (_, index) => {
                const isScheduler = index >= 128;
                const isCurrent = index === 0 && active > 0;
                return (
                  <span
                    key={index}
                    className="h-2 rounded-[1px] border"
                    style={{
                      borderColor: isScheduler ? SCHED : WORKER,
                      backgroundColor: isCurrent ? WORKER : isScheduler ? `${SCHED}55` : `${WORKER}1a`,
                    }}
                  />
                );
              })}
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] leading-4 text-muted-foreground">
              <span><span className="font-bold" style={{ color: WORKER }}>파랑</span> 실행용 SM 128개</span>
              <span><span className="font-bold" style={{ color: SCHED }}>주황</span> 스케줄러 워프 16개가 있는 SM 4개</span>
              <span className={active > 0 ? "" : "invisible"}>진한 칸은 아래에 표시한 SM이다.</span>
            </div>
            <svg viewBox="0 0 360 196" className="mx-auto mt-3 block w-full max-w-[20rem]" role="img" aria-label={SCENES[active].label}>
              <defs>
                {LINKS.map((link) => (
                  <marker key={link.id} id={`loop-${link.id}`} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                    <path d="M0 0 L7 3.5 L0 7 Z" fill={link.active === active ? link.color : IDLE} />
                  </marker>
                ))}
              </defs>

              <rect x="10" y="10" width="140" height="52" rx="8" fill={`${SCHED}14`} stroke={SCHED} strokeWidth="1" />
              <text x="80" y="32" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">스케줄러</text>
              <text x="80" y="50" textAnchor="middle" fontSize="14" fill="currentColor">후속 작업 결정</text>

              <rect x="208" y="10" width="142" height="52" rx="8" fill="none" stroke="#64748b" strokeWidth="1" />
              <text x="279" y="28" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">queue[w]</text>
              {[0, 1, 2].map((slot) => (
                <rect
                  key={slot}
                  x={247 + slot * 28}
                  y="36"
                  width="22"
                  height="16"
                  rx="3"
                  fill={slot < state.tokens ? `${WORKER}33` : "none"}
                  stroke={slot < state.tokens ? WORKER : IDLE}
                  strokeWidth="1"
                  strokeDasharray={slot < state.tokens ? undefined : "2 2"}
                />
              ))}

              <rect x="208" y="118" width="142" height="52" rx="8" fill={`${WORKER}14`} stroke={WORKER} strokeWidth="1" />
              <text x="279" y="139" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">실행용 SM w</text>
              <text x="279" y="157" textAnchor="middle" fontSize="14" fill={active === 2 ? WAIT : "currentColor"}>{state.worker}</text>

              <rect x="10" y="118" width="142" height="52" rx="8" fill="none" stroke="#64748b" strokeWidth="1" />
              <text x="81" y="139" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">counter[e]</text>
              <text x="81" y="157" textAnchor="middle" fontSize="14" fill={active === 2 ? WAIT : "currentColor"}>{state.counter || "전역 메모리"}</text>

              {LINKS.map((link) => {
                const on = link.active === active;
                return (
                  <g key={link.id} opacity={on ? 1 : 0.4}>
                    <path d={link.d} fill="none" stroke={on ? link.color : IDLE} strokeWidth={on ? 1.25 : 1} markerEnd={`url(#loop-${link.id})`} />
                    <text x={link.lx} y={link.ly} textAnchor={link.id === "deq" || link.id === "see" ? "start" : "middle"} fontSize="14" fontWeight={on ? 700 : 400} fill="currentColor">{link.label}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        );
      }}
    />
  );
}
