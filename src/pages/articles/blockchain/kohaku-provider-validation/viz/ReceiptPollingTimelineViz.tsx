import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #receipt-wait — alpha.13 기본값 100ms polling·10초 timeout.
 * 한 RPC가 끝난 뒤 interval을 기다리므로 poll이 겹치지 않는다. 전체 timeout에는 stalled RPC 시간이 들어간다.
 * Timeout 뒤 helper timer와 후속 poll은 멈추지만 진행 중인 RPC는 취소하지 못한다.
 * Receipt는 포함 여부만 말한다(status=0 가능). 가로 위치는 축척이 아니다.
 */
const X0 = 24;
const DEADLINE = 360;
const END = 470;
const LANE_Y = 78;
const LANE_H = 34;
const AXIS_Y = 166;

const RPC1 = { from: X0, to: 84 };
const RPC2 = { from: 124, to: 184 };
const RPC3 = { from: 224, to: 284 };

const SCENES = [
  {
    label: "조회 간격",
    summary: "응답 뒤 100ms",
    note: "영수증이 없다는 답을 받으면 그때부터 100ms를 기다린다. 한 번의 대기에서는 앞의 조회가 끝나야 다음 조회를 시작한다.",
    result: "두 번은 영수증이 없었고 세 번째에 영수증을 찾았다.",
  },
  {
    label: "영수증 발견",
    summary: "블록에 포함됨",
    note: "영수증을 받았어도 실행이 실패한 경우가 있다. 그 뒤로 쌓인 블록 수와 최종 확정 여부는 따로 확인한다.",
    result: "영수증이 있어도 실행 상태가 0일 수 있다.",
  },
  {
    label: "응답 지연",
    summary: "첫 조회부터 10초",
    note: "이번에는 두 번째 요청에 답이 오지 않는다. 다음 조회를 시작하지 않아도 제한 시간은 계속 흐른다.",
    result: "응답을 기다리는 시간도 10초 안에 들어간다.",
  },
  {
    label: "시간 초과",
    summary: "후속 조회 중단",
    note: "대기 함수가 타이머를 정리해도 이미 보낸 요청은 계속 진행될 수 있다.",
    result: "10초 안에 영수증을 확인하지 못했다. 실행 결과는 아직 모른다.",
  },
] as const;

const TIMELINES = [
  [
    ["0초 · 첫 조회", "아직 영수증이 없음"],
    ["응답 뒤 100ms", "둘째 조회도 비어 있음"],
    ["응답 뒤 100ms", "셋째 조회에서 발견"],
  ],
  [
    ["0초 · 첫 조회", "아직 영수증이 없음"],
    ["응답 뒤 100ms", "둘째 조회도 비어 있음"],
    ["응답 뒤 100ms", "영수증 발견 · 대기 종료"],
  ],
  [
    ["0초 · 첫 조회", "아직 영수증이 없음"],
    ["응답 뒤 100ms", "둘째 조회 시작"],
    ["응답 대기 중", "셋째 조회는 시작 전"],
  ],
  [
    ["0초 · 첫 조회", "아직 영수증이 없음"],
    ["응답 뒤 100ms", "둘째 조회 시작"],
    ["시작부터 10초", "대기 종료 · 추가 조회 없음"],
  ],
] as const;

function MobileTimeline({ active }: { active: number }) {
  return (
    <StableSceneStack
      active={active}
      className="md:hidden"
      scenes={TIMELINES.map((timeline, i) => (
        <ol key={SCENES[i].label} className="border-l border-border pl-3">
          {timeline.map(([time, event], j) => (
            <li key={event} className="relative py-1">
              <span aria-hidden="true" className="absolute -left-[16px] top-2.5 size-2 rounded-full border border-primary bg-background" />
              <span className="block text-xs leading-5 text-muted-foreground">{time}</span>
              <strong className={j === 2 ? "block text-sm text-primary" : "block text-sm"}>{event}</strong>
            </li>
          ))}
        </ol>
      ))}
    />
  );
}

function Rpc({ from, to, label, fill, stroke, dashed = false }: { from: number; to: number; label: string; fill: string; stroke: string; dashed?: boolean }) {
  return (
    <g>
      <rect x={from} y={LANE_Y} width={to - from} height={LANE_H} rx={4} fill={fill} stroke={stroke} strokeWidth={1} strokeDasharray={dashed ? "4 3" : undefined} />
      <text x={(from + to) / 2} y={LANE_Y + 22} textAnchor="middle" fontSize={14} fontWeight={700} fill={stroke}>{label}</text>
    </g>
  );
}

function Wait({ from, to }: { from: number; to: number }) {
  return (
    <g>
      <line x1={from + 2} x2={to - 2} y1={LANE_Y + LANE_H / 2} y2={LANE_Y + LANE_H / 2} stroke="#94a3b8" strokeWidth={1} strokeDasharray="2 3" />
      <text x={(from + to) / 2} y={LANE_Y - 8} textAnchor="middle" fontSize={13} fill="#64748b">100ms</text>
    </g>
  );
}

export default function ReceiptPollingTimelineViz() {
  return (
    <SceneShell
      eyebrow="영수증 대기 · alpha.13"
      title="처음 기다린 순간부터 10초를 센다"
      description="첫 조회에서 영수증을 찾지 못했다. 100ms와 10초는 기본값이고 각 조회의 응답 시간은 가정이다. 먼저 영수증을 찾는 경우를 보고, 이어서 응답이 늦어지는 경우를 본다."
      ariaLabel="영수증을 찾은 경우와 두 번째 응답이 지연돼 대기만 끝난 경우의 시간 순서"
      scenes={SCENES}
      render={(active) => {
        const stalled = active >= 2;
        return (
          <div className="min-w-0">
            <MobileTimeline active={active} />
            <svg viewBox="0 0 480 192" className="mx-auto hidden h-auto w-full max-w-[640px] md:block" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
              <text x={X0} y={16} fontSize={13} fontWeight={700} fill="#64748b">영수증 조회</text>
              {stalled && (
                <g>
                  <line x1={X0} x2={DEADLINE} y1={46} y2={46} stroke="#dc2626" strokeWidth={1} />
                  <line x1={X0} x2={X0} y1={42} y2={50} stroke="#dc2626" strokeWidth={1} />
                  <line x1={DEADLINE} x2={DEADLINE} y1={42} y2={50} stroke="#dc2626" strokeWidth={1} />
                  <text x={(X0 + DEADLINE) / 2} y={38} textAnchor="middle" fontSize={13} fill="#dc2626">응답 지연 포함 · 전체 10초</text>
                </g>
              )}
              <Rpc {...RPC1} label="없음" fill="#f1f5f9" stroke="#475569" />
              <Wait from={RPC1.to} to={RPC2.from} />
              {stalled ? (
                <>
                  <Rpc from={RPC2.from} to={DEADLINE} label="응답 대기 중" fill="#fef3c7" stroke="#b45309" />
                  {active === 3 && <Rpc from={DEADLINE} to={END} label="진행 중" fill="#ffffff" stroke="#b45309" dashed />}
                </>
              ) : (
                <>
                  <Rpc {...RPC2} label="없음" fill="#f1f5f9" stroke="#475569" />
                  <Wait from={RPC2.to} to={RPC3.from} />
                  <Rpc {...RPC3} label="영수증" fill={active === 1 ? "#dbeafe" : "#dcfce7"} stroke={active === 1 ? "#1d4ed8" : "#15803d"} />
                  <text x={RPC3.to + 8} y={LANE_Y + 22} fontSize={13} fill="#64748b">대기 종료</text>
                </>
              )}
              {active === 3 && (
                <g>
                  <text x={DEADLINE + 6} y={LANE_Y + LANE_H + 20} fontSize={13} fill="#dc2626">추가 조회 없음</text>
                  <text x={DEADLINE + 6} y={LANE_Y + LANE_H + 38} fontSize={13} fill="#dc2626">타이머 정리</text>
                </g>
              )}
              <line x1={DEADLINE} x2={DEADLINE} y1={52} y2={AXIS_Y} stroke="#dc2626" strokeWidth={1} strokeDasharray={stalled ? undefined : "3 3"} opacity={stalled ? 1 : 0.4} />
              <line x1={X0} x2={END} y1={AXIS_Y} y2={AXIS_Y} stroke="#94a3b8" strokeWidth={1} />
              <text x={X0} y={AXIS_Y + 20} fontSize={13} fill="#64748b">0 · 대기 시작</text>
              <text x={DEADLINE} y={AXIS_Y + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill="#dc2626" opacity={stalled ? 1 : 0.5}>10초</text>
              <text x={END} y={AXIS_Y + 20} textAnchor="end" fontSize={12} fill="#94a3b8">축척 아님</text>
            </svg>
            <StableSceneStack
              active={active}
              className="mt-3"
              scenes={SCENES.map((scene) => (
                <p key={scene.label} className="rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs font-semibold leading-5">
                  {scene.result}
                </p>
              ))}
            />
          </div>
        );
      }}
    />
  );
}
