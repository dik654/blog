import SceneShell from "./SceneShell";

/**
 * 본문 대응: #source — 768B ÷ 1.024TB/s = 0.75ns. 1.024TB/s는 1ns에 1,024B입니다.
 * 입력 256B + 입력 256B + 출력 256B = 768B. 앞쪽 대기 구간의 길이는 글에 없어 축척을 쓰지 않습니다.
 */
const SCENES = [
  { label: "데이터 양을 속도로 나누기", summary: "768 B ÷ 1,024 B/ns = 0.75 ns", note: "1.024 TB/s는 1 ns에 1,024바이트를 옮기는 속도다. 768바이트는 그중 4분의 3을 채운다. 통로가 계속 가득 찼을 때 각 칸이 차지하는 몫을 그렸다. 칸 순서대로 실행하는 것은 아니다." },
  { label: "첫 응답까지 기다리는 시간", summary: "0.75 ns에 빠진 대기", note: "요청과 주소 해석, 행 동작과 값을 돌려받는 대기 시간이 더 든다. 이 계산으로는 첫 값이 언제 오고 커널이 언제 끝날지 알 수 없다. 각 대기 시간을 알 수 없어 점선 칸은 모두 같은 크기로 그렸다." },
] as const;

const CHUNKS = ["입력 256B", "입력 256B", "출력 256B"];
const WAITS = ["요청·주소 해석", "행 동작", "돌아오는 대기"];
const X0 = 8;
const CELL = 86;

export default function FlowVsFirstValueViz() {
  return (
    <SceneShell
      eyebrow="처리량과 대기"
      title="0.75 ns에 첫 응답을 기다리는 시간도 들어 있을까?"
      description="스택 하나의 이론상 상한은 1.024 TB/s다. 덧셈 64번에 필요한 유효 데이터 768바이트를 옮긴다고 가정한다."
      ariaLabel="유효 데이터 768바이트를 초당 1.024테라바이트로 나눠 구한 0.75나노초와 첫 값이 도착하기 전의 대기 구간"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 132" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          {active === 0 ? (
            <>
              <text x={X0} y={16} fontSize={12} fontWeight={700} fill="#64748b">1ns 동안 옮길 수 있는 1,024B</text>
              {CHUNKS.map((chunk, index) => (
                <g key={index}>
                  <rect x={X0 + index * CELL} y={28} width={CELL - 2} height={44} rx={2} fill="#2563eb" />
                  <text x={X0 + index * CELL + 42} y={55} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">{chunk}</text>
                </g>
              ))}
              <rect x={X0 + 3 * CELL} y={28} width={CELL - 2} height={44} rx={2} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
              <text x={X0 + 3 * CELL + 42} y={55} textAnchor="middle" fontSize={12} fill="#64748b">남은 256B</text>
              <path d={`M${X0} 84v6h${3 * CELL - 2}v-6`} fill="none" stroke="#2563eb" strokeWidth={1} />
              <text x={X0 + (3 * CELL) / 2} y={108} textAnchor="middle" fontSize={13} fontWeight={700} fill="#2563eb">768B = 0.75ns</text>
              <text x={X0 + 3.5 * CELL} y={108} textAnchor="middle" fontSize={12} fill="#64748b">0.25ns</text>
            </>
          ) : (
            <>
              <text x={X0} y={16} fontSize={12} fontWeight={700} fill="#64748b">시간 → (축척 없음)</text>
              {WAITS.map((wait, index) => (
                <g key={wait}>
                  <rect x={X0 + index * CELL} y={28} width={CELL - 2} height={44} rx={2} fill="none" stroke="#94a3b8" strokeWidth={1} strokeDasharray="3 3" />
                  <text x={X0 + index * CELL + 42} y={46} textAnchor="middle" fontSize={12} fill="#64748b">{wait}</text>
                  <text x={X0 + index * CELL + 42} y={62} textAnchor="middle" fontSize={12} fill="#64748b">길이 미정</text>
                </g>
              ))}
              <rect x={X0 + 3 * CELL} y={28} width={CELL - 2} height={44} rx={2} fill="#2563eb" />
              <text x={X0 + 3 * CELL + 42} y={46} textAnchor="middle" fontSize={12} fontWeight={700} fill="#ffffff">768B 흐름</text>
              <text x={X0 + 3 * CELL + 42} y={62} textAnchor="middle" fontSize={12} fill="#ffffff">0.75ns</text>
              <path d={`M${X0 + 3 * CELL} 84v-8m-3 3 3 -3 3 3`} fill="none" stroke="#2563eb" strokeWidth={1} />
              <text x={X0 + 3 * CELL + 6} y={104} textAnchor="middle" fontSize={13} fontWeight={700} fill="#2563eb">첫 값 도착</text>
            </>
          )}
        </svg>
      )}
    />
  );
}
