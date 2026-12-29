import SceneShell from "./SceneShell";

/**
 * 본문 대응: #evidence — 같은 slot에서 충돌하는 quorum certificate를 만들지 못하게 하는 교집합.
 * 명부 4명, 정족수 3표는 설명용 가정이다. 같은 명부에서 3명씩 두 번 뽑으면
 * 최소 3 + 3 − 4 = 2명이 겹친다.
 */
const VALIDATORS = ["V1", "V2", "V3", "V4"] as const;
const X_SET = [0, 1, 2];
const Y_SET = [1, 2, 3];

const SCENES = [
  {
    label: "고정 명부",
    summary: "명부 4명 · 정족수 3표 (가정)",
    note: "전통적 BFT는 이번 에포크의 고정된 검증자 명부에서 서명한 표를 센다. 필요한 표가 모였다는 기록이 정족수 인증서(QC)다. 여기서는 명부에 4명이 있고 정족수는 3표라고 가정한다.",
  },
  {
    label: "블록 X의 QC",
    summary: "슬롯 s · X ← V1·V2·V3",
    note: "슬롯 s에서 V1, V2, V3가 블록 X에 서명했다. 3표가 모여 X의 정족수 인증서가 생겼다.",
  },
  {
    label: "충돌 블록 Y",
    summary: "3 + 3 − 4 = 2명 겹침",
    note: "같은 슬롯 s에서 X와 충돌하는 블록 Y에도 같은 명부에서 3표가 필요하다. 4명 중 3명을 어떻게 고르든 X의 3명과 최소 3 + 3 − 4 = 2명이 겹친다. 그림에서는 V2·V3·V4를 골랐다.",
  },
  {
    label: "겹친 표",
    summary: "겹친 2명이 모두 양쪽에 서명했는지 확인",
    note: "Y의 인증서까지 있다면 V2와 V3가 같은 슬롯에서 X와 Y 모두에 서명했다는 뜻이다. 공통 검증자 중 한 사람이라도 X에만 서명하면 Y의 표는 모자란다. 모두 두 블록에 서명한 경우에는 교집합만으로 충돌을 막을 수 없다. 정족수는 장애 노드 수에 관한 가정과 함께 정한다. 잠금과 리더 교체 절차로 이 조건을 지키는 방식은 프로토콜마다 다르다.",
  },
] as const;

const X0 = 40;
const STEP = 80;
const CY = 112;
const vx = (index: number) => X0 + STEP * index + 20;

export default function QuorumIntersectionViz() {
  return (
    <SceneShell
      eyebrow="정족수의 교집합"
      title="4명 중 3명씩 두 번 뽑으면 몇 명이 겹칠까?"
      description="원 하나가 검증자 한 명이다. 명부 크기 4와 정족수 3은 설명을 위한 가정이다."
      ariaLabel="검증자 네 명의 명부에서 두 블록의 정족수 인증서에 공통으로 참여한 검증자를 찾는 과정"
      scenes={SCENES}
      render={(active) => {
        const showX = active >= 1;
        const showY = active >= 2;
        const overlap = active >= 2;
        return (
          <svg viewBox="0 0 360 200" className="mx-auto block h-auto w-full max-w-[460px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={180} y={24} textAnchor="middle" fontSize={12} fill="#475569">
              이번 명부 · 슬롯 s
            </text>
            {showX && (
              <>
                <rect x={vx(0) - 34} y={CY - 46} width={vx(2) - vx(0) + 68} height={92} rx={12} fill="none" stroke="#2563eb" strokeWidth={1.25} />
                <text x={vx(0) - 30} y={CY - 52} fontSize={12} fontWeight={700} fill="#2563eb">X의 QC · 3표</text>
              </>
            )}
            {showY && (
              <>
                <rect x={vx(1) - 28} y={CY - 38} width={vx(3) - vx(1) + 56} height={76} rx={10} fill="none" stroke="#d97706" strokeWidth={1.25} strokeDasharray="5 3" />
                <text x={vx(3) + 28} y={CY + 56} textAnchor="end" fontSize={12} fontWeight={700} fill="#b45309">Y의 QC · 3표 필요</text>
              </>
            )}
            {VALIDATORS.map((name, index) => {
              const inX = showX && X_SET.includes(index);
              const inY = showY && Y_SET.includes(index);
              const both = overlap && inX && inY;
              return (
                <g key={name}>
                  <circle cx={vx(index)} cy={CY} r={18} fill={both ? "#fde68a" : inX ? "#dbeafe" : "#ffffff"} stroke={both ? "#b45309" : "#64748b"} strokeWidth={both ? 1.25 : 1} />
                  <text x={vx(index)} y={CY + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1e293b">
                    {name}
                  </text>
                  {active === 3 && both && (
                    <text x={vx(index)} y={CY + 34} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309">
                      X·Y 둘 다
                    </text>
                  )}
                </g>
              );
            })}
            <text x={180} y={192} textAnchor="middle" fontSize={11} fill="#475569">
              {active === 0 ? "정족수 = 4명 중 3표 (가정)" : active === 1 ? "V1·V2·V3 → X" : "겹침 ≥ 3 + 3 − 4 = 2명 (V2·V3)"}
            </text>
          </svg>
        );
      }}
    />
  );
}
