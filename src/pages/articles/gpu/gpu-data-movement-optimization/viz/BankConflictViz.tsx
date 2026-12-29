import SceneShell from "./SceneShell";

/**
 * 본문 대응: #shared-to-register — bank conflict. SM당 128 B/클록 = bank 32개 × 4 B.
 * 8×8 fp16 행렬 = 128 B, 행 하나 16 B = bank 4개. 흩어지면 128 ÷ 128 = 1클록(이상 조건), 8행이 같은 bank면 8 clock.
 */
const SCENES = [
  { label: "뱅크 32개", summary: "32 × 4 B = 128 B/클록", note: "공유 메모리를 나눈 단위를 뱅크라 한다. 뱅크 하나가 클록당 4바이트를 내준다. 8 × 8 FP16 행렬의 한 행은 16바이트여서 뱅크 네 개에 걸친다." },
  { label: "여덟 행이 흩어지면", summary: "128 B ÷ 128 B/클록 = 1클록", note: "행이 겹치지 않으면 뱅크 32개를 한 번씩 써서 128바이트를 한 클록에 읽는다. 충돌이 없을 때의 이상적인 상한이다. 행의 위치는 예시다." },
  { label: "같은 뱅크에 몰리면", summary: "1클록 → 8클록", note: "같은 뱅크에서 서로 다른 주소를 읽으려면 한 행씩 차례를 기다린다. 이 예에서는 한 명령에 8클록이 걸려 명령 수를 줄인 이득이 사라진다." },
] as const;

const X0 = 38;
const CW = 9.4;
const CH = 15;
const Y0 = 22;
const COLORS: readonly string[] = ["#2563eb", "#d97706"];

function RowBlock({ startBank, clock, row, muted = false }: { startBank: number; clock: number; row: number; muted?: boolean }) {
  const x = X0 + startBank * CW;
  const y = Y0 + clock * CH;
  return (
    <g opacity={muted ? 0.4 : 1}>
      <rect x={x + 0.5} y={y + 0.5} width={CW * 4 - 1} height={CH - 1} fill={COLORS[row % 2]} fillOpacity={0.85} />
      <text x={x + CW * 2} y={y + 11.5} textAnchor="middle" fontSize={10} fontWeight={700} fill="#ffffff">{`행${row}`}</text>
    </g>
  );
}

export default function BankConflictViz() {
  return (
    <SceneShell
      eyebrow="뱅크 충돌"
      title="여덟 행이 같은 뱅크 묶음에 몰리면 읽기에 8클록이 든다"
      description="ldmatrix로 8 × 8 행렬 한 장을 읽는다. 가로축에 뱅크 32개를, 세로축에 클록을 놓았다. 색칠한 한 묶음이 16바이트짜리 행 하나다. 아래로 쌓일수록 읽는 시간이 늘어난다."
      ariaLabel="여덟 행을 서로 다른 뱅크에 둘 때와 같은 뱅크에 둘 때 필요한 클록 수 비교"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 346 150" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          <text x={X0} y={13} fontSize={11} fill="#64748b">뱅크 0</text>
          <text x={X0 + 32 * CW} y={13} textAnchor="end" fontSize={11} fill="#64748b">뱅크 31</text>
          {Array.from({ length: 8 }, (_, clock) => (
            <text key={clock} x={X0 - 6} y={Y0 + clock * CH + 11.5} textAnchor="end" fontSize={10} fill="#64748b">{`c${clock + 1}`}</text>
          ))}
          {Array.from({ length: 8 }, (_, clock) =>
            Array.from({ length: 32 }, (_unused, bank) => (
              <rect key={`${clock}-${bank}`} x={X0 + bank * CW} y={Y0 + clock * CH} width={CW} height={CH} fill="none" stroke="#94a3b8" strokeOpacity={0.25} strokeWidth={0.5} />
            )),
          )}
          {active === 0 && <RowBlock startBank={0} clock={0} row={0} />}
          {active === 1 && Array.from({ length: 8 }, (_, row) => <RowBlock key={row} startBank={row * 4} clock={0} row={row} />)}
          {active === 2 && Array.from({ length: 8 }, (_, row) => <RowBlock key={row} startBank={0} clock={row} row={row} />)}
        </svg>
      )}
    />
  );
}
