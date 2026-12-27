import SceneShell from "./SceneShell";

/**
 * 본문 대응: #release — 실패를 경계별로 나눠 처리하고 receipt에 따로 남긴다.
 * 위 다섯 칸 = 경계(아래 작은 글씨 = 그 경계를 기록하는 receipt 칸). 표시된 칸에서 실패가 났을 때의 처리.
 * path: Inactive/Unusable 뒤 남은 usable 후보로 다시 선택할 수 있음(2절 caveat).
 * endpoint ID mismatch·unknown ALPN: fail closed. stream reset: 연결·애플리케이션 경계를 나눠 재시도 결정.
 * hash mismatch: publish 하지 않는 payload 실패.
 */
const W = 360;
const H = 206;
const COL_W = 62;
const COL_X: readonly number[] = [10, 79, 148, 217, 286];
const COLS = [
  { name: "경로", field: "path · tier" },
  { name: "신원", field: "endpoint ID" },
  { name: "ALPN", field: "negotiated" },
  { name: "stream", field: "마지막 오류" },
  { name: "payload", field: "hash 판정" },
] as const;

const RETRY = "#d97706";
const CLOSE = "#dc2626";
const SPLIT = "#7c3aed";
const ALL = "#2563eb";

const SCENES = [
  { label: "path가 사라지거나 못 씀", summary: "Inactive · Unusable", col: 0, color: RETRY, lines: ["열렸던 path가 사라짐 → Inactive", "hole punching 했지만 한 번도 못 씀 → Unusable"], verdict: "남은 usable 후보로 다시 고를 수 있음", note: "열렸던 경로가 사라지면 Inactive, 홀 펀칭을 시도했지만 한 번도 쓰지 못했다면 Unusable이다. 남은 후보에서 다시 고를 수 있다. 중계가 아닌 경로가 이 상태로 오래 남으면 정리할 수 있다." },
  { label: "endpoint ID 불일치", summary: "다른 IP로 재시도하지 않음", col: 1, color: CLOSE, lines: ["상대의 endpoint key가 기대한 Bob이 아님", "주소를 바꿔도 신원은 그대로 틀림"], verdict: "fail closed", note: "상대 ID가 기대한 값과 다르면 연결을 닫고 기록에 상대 ID를 남긴다. 다른 IP로 다시 시도하지 않는다." },
  { label: "지원하지 않는 ALPN", summary: "fail closed", col: 2, color: CLOSE, lines: ["등록된 ProtocolHandler가 없는 ALPN", "프로토콜 계약이 맞지 않음"], verdict: "fail closed", note: "ALPN으로 처리기를 고른다. 지원하지 않는 프로토콜이면 요청을 거절하고 합의한 ALPN 항목으로 원인을 추적한다." },
  { label: "stream reset", summary: "경계를 나눠 재시도 결정", col: 3, color: SPLIT, lines: ["연결 경계의 reset인가", "애플리케이션 경계의 reset인가"], verdict: "어느 경계인지 나눈 뒤 재시도 여부 결정", note: "스트림이 재설정되면 연결과 응용 프로그램 중 어디에서 일어났는지에 따라 다시 시도할지 정한다. 결과는 마지막 오류 항목에 남긴다." },
  { label: "hash 불일치", summary: "publish 하지 않음", col: 4, color: CLOSE, lines: ["hash(received) ≠ H", "연결과 프로토콜은 정상이었어도"], verdict: "그 보고서를 공개하지 않는 payload 실패", note: "받은 바이트의 해시가 H와 다르면 연결에 성공했어도 보고서를 공개하지 않는다. 기록에는 내용 검사 실패로 남긴다." },
  { label: "receipt 다섯 칸", summary: "어느 경계가 무너졌는지 추적", col: -1, color: ALL, lines: ["selected path와 tier · remote endpoint ID", "negotiated ALPN · 마지막 오류 · payload hash 판정"], verdict: "하나의 “다운로드 실패”로 뭉치지 않음", note: "직접 연결 성공과 중계 전환, 같은 순위에서 잦은 전환, 주소 조회 실패를 나눠 시험한다. 상대 ID 불일치, 미등록 ALPN, 스트림 재설정, 해시 불일치도 따로 시험한다. 다섯 항목을 남겨야 실패한 단계를 찾을 수 있다." },
] as const;

export default function FailureBoundaryViz() {
  return (
    <SceneShell
      eyebrow="경계별 실패"
      title="어느 단계에서 실패했는지에 따라 처리 방법이 달라진다"
      description="위 다섯 칸은 급여 보고서 요청이 거치는 단계다. 칸 아래 작은 글씨는 그 단계에서 남기는 기록이다. 색과 함께 처리 방법을 적었다."
      ariaLabel="경로, 신원, ALPN, stream, payload 경계마다 실패했을 때의 처리와 receipt 항목"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto h-auto w-full max-w-[520px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {COLS.map((col, index) => {
              const x = COL_X[index];
              const hit = scene.col === index || scene.col === -1;
              return (
                <g key={col.name} opacity={hit ? 1 : 0.4}>
                  <rect x={x} y={12} width={COL_W} height={50} rx={9} fill={hit ? `${scene.color}14` : "none"} stroke={hit ? scene.color : "#94a3b8"} strokeWidth={hit ? 1.25 : 1} />
                  <text x={x + COL_W / 2} y={33} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={hit ? scene.color : "currentColor"}>{col.name}</text>
                  <text x={x + COL_W / 2} y={51} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.7}>{col.field}</text>
                  {index < COLS.length - 1 && <line x1={x + COL_W} x2={COL_X[index + 1]} y1={37} y2={37} stroke="#94a3b8" strokeWidth={1} />}
                </g>
              );
            })}
            {scene.col >= 0 ? (
              <line x1={(COL_X[scene.col] ?? 0) + COL_W / 2} x2={(COL_X[scene.col] ?? 0) + COL_W / 2} y1={62} y2={86} stroke={scene.color} strokeWidth={1.25} />
            ) : (
              <line x1={COL_X[0] + COL_W / 2} x2={COL_X[4] + COL_W / 2} y1={74} y2={74} stroke={scene.color} strokeWidth={1.25} />
            )}
            <rect x={10} y={86} width={340} height={66} rx={10} fill="none" stroke={scene.color} strokeWidth={1} />
            <text x={24} y={110} fontSize={11.5} fill="currentColor">{scene.lines[0]}</text>
            <text x={24} y={134} fontSize={11.5} fill="currentColor">{scene.lines[1]}</text>
            <rect x={10} y={164} width={340} height={32} rx={8} fill={`${scene.color}14`} />
            <text x={180} y={185} textAnchor="middle" fontSize={12} fontWeight={700} fill={scene.color}>처리 · {scene.verdict}</text>
          </svg>
        );
      }}
    />
  );
}
