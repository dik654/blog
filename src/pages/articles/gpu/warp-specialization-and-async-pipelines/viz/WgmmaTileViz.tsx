import SceneShell from "./SceneShell";

/**
 * 본문 대응: #warpgroup-wgmma — threadblock tile M128 × N128 × K64 를 consumer 2번 그룹개가 나누는 방식.
 * 각 warpgroup M64 × N128, wgmma.m64n128k16 은 K 16 씩 → 64 ÷ 16 = 4번.
 * accumulator 64 × 128 = 8,192, ÷ 128개 = 64.
 * 길이는 원소 수에 비례(1 원소 = 1.1 px).
 */
const U = 1.1;
const M = 128 * U;
const N = 128 * U;
const K = 64 * U;
const AX = 34;
const BY = 10;
const CX = AX + K + 10;
const CY = BY + K + 10;
const K_STEP = 16 * U;

const SCENES = [
  { label: "블록 한 개의 몫", summary: "M 128 × N 128, K 64", note: "왼쪽 A의 128행 64열과 위의 B 64행 128열을 곱하면 가운데 C는 128행 128열이다. 입력인 A와 B 한 벌을 공유 메모리 한 칸에 담는다." },
  { label: "행 나누기", summary: "한 그룹이 64행 128열씩", note: "소비자 1번 그룹은 위의 64행을, 2번은 아래의 64행을 맡는다. 두 그룹 모두 같은 B를 전부 읽는다." },
  { label: "첫 wgmma", summary: "K 방향으로 64 ÷ 16 = 4번", note: "wgmma.m64n128k16을 한 번 실행하면 K를 16씩 진행한다. 진한 띠는 첫 명령에서 읽는 부분이다. 한 그룹이 띠 네 개를 처리하므로 네 번 실행한다. 두 입력 모두 공유 메모리에서 직접 읽는다." },
  { label: "누산용 레지스터", summary: "8,192 ÷ 128 = 64개씩", note: "한 그룹이 64 × 128 = 8,192칸을 맡는다. 스레드 128개가 FP32 값 64개씩 레지스터에 담는다. 출력을 128 × 256으로 키우면 스레드마다 128개가 된다." },
] as const;

const C = { wg1: "#d97706", wg2: "#7c3aed", base: "#64748b", strong: "#0284c7" } as const;

export default function WgmmaTileViz() {
  return (
    <SceneShell
      eyebrow="wgmma의 일 분담"
      title="두 그룹이 64행씩 나누고 K를 16씩 네 번 계산한다"
      description="길이는 원소 수에 비례한다. 연속한 워프 네 개로 이뤄진 한 그룹의 스레드 128개가 텐서 코어에 wgmma 명령을 함께 낸다."
      ariaLabel="출력 한 타일을 소비자 두 그룹이 나눠 각각 wgmma를 네 번 실행하는 과정"
      scenes={SCENES}
      render={(active) => {
        const split = active >= 1;
        const kStep = active === 2;
        const acc = active === 3;
        const halfFill = (color: string, on: boolean) => (on ? `${color}2e` : "none");
        return (
          <svg viewBox="0 0 360 252" className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {/* B: K × N */}
            <rect x={CX} y={BY} width={N} height={K} fill="none" stroke={C.base} strokeWidth={1} />
            {kStep ? <rect x={CX} y={BY} width={N} height={K_STEP} fill={`${C.strong}55`} stroke={C.strong} strokeWidth={1} /> : null}
            {kStep
              ? [1, 2, 3].map((i) => <line key={i} x1={CX} y1={BY + i * K_STEP} x2={CX + N} y2={BY + i * K_STEP} stroke={C.base} strokeWidth={1} strokeDasharray="2 2" />)
              : null}
            <text x={CX + N / 2} y={kStep ? BY + 2.5 * K_STEP + 4 : BY + K / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">B</text>
            <text x={CX + N + 8} y={BY + 14} fontSize={12} fill="currentColor" opacity={0.8}>K 64 × N 128</text>
            {kStep ? <text x={CX + N + 8} y={BY + 30} fontSize={12} fontWeight={700} fill={C.strong}>K 16 × 4</text> : null}

            {/* A: M × K */}
            <rect x={AX} y={CY} width={K} height={M / 2} fill={halfFill(C.wg1, split && !acc)} stroke={split ? C.wg1 : C.base} strokeWidth={1} />
            <rect x={AX} y={CY + M / 2} width={K} height={M / 2} fill={halfFill(C.wg2, split && !kStep && !acc)} stroke={split ? C.wg2 : C.base} strokeWidth={1} />
            {kStep ? <rect x={AX} y={CY} width={K_STEP} height={M / 2} fill={`${C.strong}55`} stroke={C.strong} strokeWidth={1} /> : null}
            {kStep
              ? [1, 2, 3].map((i) => <line key={i} x1={AX + i * K_STEP} y1={CY} x2={AX + i * K_STEP} y2={CY + M / 2} stroke={C.base} strokeWidth={1} strokeDasharray="2 2" />)
              : null}
            <text x={AX + K / 2} y={CY + M + 14} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">A</text>
            <text x={AX - 6} y={CY + M / 2 + 4} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.8}>M</text>
            <text x={AX - 6} y={CY + M / 2 + 18} textAnchor="end" fontSize={12} fill="currentColor" opacity={0.8}>128</text>

            {/* C: M × N */}
            <rect x={CX} y={CY} width={N} height={M / 2} fill={halfFill(C.wg1, split)} stroke={split ? C.wg1 : C.base} strokeWidth={acc ? 1.25 : 1} />
            <rect x={CX} y={CY + M / 2} width={N} height={M / 2} fill={halfFill(C.wg2, split && !kStep && !acc)} stroke={split ? C.wg2 : C.base} strokeWidth={1} opacity={kStep || acc ? 0.4 : 1} />
            {split ? (
              <>
                <text x={CX + N / 2} y={CY + M / 4 - 2} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.wg1}>1번 그룹</text>
                <text x={CX + N / 2} y={CY + M / 4 + 13} textAnchor="middle" fontSize={12} fill="currentColor">{acc ? "64 × 128 = 8,192" : "64 × 128"}</text>
                <text x={CX + N / 2} y={CY + (3 * M) / 4 - 2} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.wg2} opacity={kStep || acc ? 0.4 : 1}>2번 그룹</text>
                <text x={CX + N / 2} y={CY + (3 * M) / 4 + 13} textAnchor="middle" fontSize={12} fill="currentColor" opacity={kStep || acc ? 0.4 : 1}>64 × 128</text>
              </>
            ) : (
              <text x={CX + N / 2} y={CY + M / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">출력 C</text>
            )}
            <text x={CX + N + 8} y={CY + M / 2 - 4} fontSize={12} fill="currentColor" opacity={0.8}>M 128</text>
            <text x={CX + N + 8} y={CY + M / 2 + 9} fontSize={12} fill="currentColor" opacity={0.8}>× N 128</text>
            {acc ? (
              <>
                <text x={CX + N + 8} y={CY + 18} fontSize={12} fontWeight={700} fill={C.wg1}>÷ 스레드 128개</text>
                <text x={CX + N + 8} y={CY + 31} fontSize={12} fontWeight={700} fill={C.wg1}>= 64개씩</text>
              </>
            ) : null}
            {kStep ? (
              <text x={CX + N + 8} y={CY + 18} fontSize={12} fontWeight={700} fill={C.strong}>첫 wgmma</text>
            ) : null}
          </svg>
        );
      }}
    />
  );
}
