import SceneShell from "./SceneShell";

/**
 * 본문 대응: #committee-branch — r₀=HTR(K)에서 시작해 sibling b_i를 g_i가 정한 쪽에 두고
 * 다섯 번 hash해 r₅를 만들고 header의 R_state와 비교한다. 깊이 5는 본문의 작은 예이고,
 * 방향 bit 0·1·1·0·1과 "0이면 r_i가 왼쪽"이라는 표기는 그림을 위한 가정이다.
 * 마지막 장면은 한 단계(i=2)의 좌우만 뒤집었을 때 그 위 root가 모두 달라지는 모습이다.
 */
const BITS = [0, 1, 1, 0, 1] as const;
const DEPTH = BITS.length;
const FLIPPED = 2;
const SUB: readonly string[] = ["₀", "₁", "₂", "₃", "₄", "₅"];
const C = { r: "#2563eb", b: "#64748b", ok: "#059669", bad: "#dc2626", text: "#334155", line: "#cbd5e1", root: "#7c3aed" };

const SCENES = [
  {
    label: "재료 세 가지",
    summary: "HTR(K) · 이웃 값 5개 · R_state",
    note: "아래쪽 r₀는 받은 위원회 K의 SSZ 트리 루트다. 오른쪽 b₀…b₄는 응답에 든 머클 경로의 이웃 해시이고 위쪽 R_state는 체크포인트 C에 대조한 헤더 H의 상태 루트다.",
  },
  {
    label: "첫 번째 접기",
    summary: "g₀=0 → H(r₀, b₀) = r₁",
    note: "일반화 인덱스에서 읽은 방향 비트 g₀가 r₀의 좌우 위치를 정한다. 여기서는 0일 때 r₀를 왼쪽에 놓는다고 하자. 한 층 위에서 얻은 값이 r₁이다.",
  },
  {
    label: "다섯 층을 차례로 접기",
    summary: "r₁ → r₂ → … → r₅",
    note: "같은 규칙을 깊이 5까지 반복한다. 매 층의 결과가 다음 층의 입력이다. 비트 0·1·1·0·1은 그림의 좌우 순서를 보여 주기 위한 가정이다.",
  },
  {
    label: "루트 대조",
    summary: "r₅ = R_state → K 포함",
    note: "마지막 r₅가 헤더의 상태 루트와 같아야 K가 해당 상태에 포함된다고 판정한다. 이후 모든 갱신에 이 위원회가 충분히 참여할지는 따로 확인한다.",
  },
  {
    label: "좌우가 맞지 않는 경우",
    summary: "r₅′ ≠ R_state → 거부",
    note: "세 번째 층의 좌우 순서가 틀린 예에서는 r₃′와 그 위의 r₄′, r₅′가 달라진다. 마지막 루트가 R_state와 일치하지 않아 K를 다음 서명 검증에 쓰지 않는다.",
  },
] as const;

function Box({ x, y, w, label, color, dashed = false }: { x: number; y: number; w: number; label: string; color: string; dashed?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={22} rx={5} fill="none" stroke={color} strokeWidth={1.1} strokeDasharray={dashed ? "3 2" : undefined} />
      <text x={x + w / 2} y={y + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={color}>{label}</text>
    </g>
  );
}

export default function BranchFoldViz() {
  return (
    <SceneShell
      eyebrow="Merkle branch 접기"
      title="위원회에서 다섯 층을 올라가 헤더의 상태 루트와 비교한다"
      description="한 줄이 트리의 한 층이다. 아래에서 위로 올라가며, 각 줄의 결과가 바로 위 줄의 입력이 된다. 실제 해시 값은 생략하고 위치를 보여 준다."
      ariaLabel="committee root와 branch sibling 다섯 개를 방향 bit에 따라 접어 state root와 비교하는 과정"
      scenes={SCENES}
      render={(active) => {
        const shownRows = active === 0 ? 0 : active === 1 ? 1 : DEPTH;
        const flipped = active === 4;
        const rowY = (level: number) => 196 - level * 32;
        const finalOk = active === 3;
        return (
          <svg viewBox="0 0 360 236" className="mx-auto h-auto w-full max-w-[600px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={250} y={22} textAnchor="middle" fontSize={10} fill="#64748b">헤더 H의 값</text>
            <Box x={210} y={28} w={80} label="R_state" color={C.root} />
            {active >= 3 && (
              <text x={300} y={44} fontSize={11} fontWeight={700} fill={finalOk ? C.ok : C.bad}>{finalOk ? "= 일치" : "≠ 거부"}</text>
            )}
            {BITS.map((bit, level) => {
              const y = rowY(level);
              const visible = level < shownRows;
              const changed = flipped && level >= FLIPPED;
              const effectiveBit = flipped && level === FLIPPED ? 1 - bit : bit;
              const mark = changed && level > FLIPPED ? "′" : "";
              const inLabel = `r${SUB[level]}${mark}`;
              const sibLabel = `b${SUB[level]}`;
              const outLabel = `r${SUB[level + 1]}${changed ? "′" : ""}`;
              const left = effectiveBit === 0 ? inLabel : sibLabel;
              const right = effectiveBit === 0 ? sibLabel : inLabel;
              const inColor = mark ? C.bad : C.r;
              return (
                <g key={level}>
                  <text x={8} y={y + 15} fontSize={9.5} fill="#64748b">g{SUB[level]}={effectiveBit}</text>
                  {visible ? (
                    <>
                      <Box x={52} y={y} w={44} label={left} color={left === sibLabel ? C.b : inColor} />
                      <Box x={100} y={y} w={44} label={right} color={right === sibLabel ? C.b : inColor} />
                      <line x1={146} y1={y + 11} x2={176} y2={y + 11} stroke={C.line} strokeWidth={1} />
                      <text x={161} y={y + 7} textAnchor="middle" fontSize={9} fill="#64748b">hash</text>
                      <Box x={178} y={y} w={44} label={outLabel} color={changed ? C.bad : C.r} />
                      {level < DEPTH - 1 && (
                        <text x={230} y={y + 15} fontSize={9} fill="#64748b">→ 다음 줄 입력</text>
                      )}
                      {flipped && level === FLIPPED && (
                        <text x={300} y={y + 15} fontSize={9.5} fontWeight={700} fill={C.bad}>좌우 뒤집음</text>
                      )}
                    </>
                  ) : (
                    <>
                      {level === 0 && <Box x={52} y={y} w={92} label="r₀ = HTR(K)" color={C.r} />}
                      <Box x={level === 0 ? 178 : 100} y={y} w={44} label={sibLabel} color={C.b} dashed />
                    </>
                  )}
                </g>
              );
            })}
            {shownRows === DEPTH && (
              <line x1={200} y1={rowY(DEPTH - 1)} x2={240} y2={50} stroke={active === 4 ? C.bad : active === 3 ? C.ok : C.line} strokeWidth={1.1} strokeDasharray="3 3" />
            )}
            <text x={8} y={230} fontSize={9.5} fill="#64748b">g = 방향 bit (가정) · 0이면 r이 왼쪽 · 깊이 5</text>
          </svg>
        );
      }}
    />
  );
}
