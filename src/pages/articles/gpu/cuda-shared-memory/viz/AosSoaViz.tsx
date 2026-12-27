import SceneShell from "./SceneShell";

/**
 * 본문 대응: #aos-soa — 기록 16 B(x, y, z, mass float). x만 32개 읽기.
 * AoS: 정렬된 512 B, sector 16개, 128/512=25%. SoA: sector 4개, 100%.
 * AoSoA의 묶음 크기 4는 가정입니다.
 */
const AOS = ["x", "y", "z", "m", "x", "y", "z", "m"];
const SOA = ["x", "x", "x", "x", "x", "x", "x", "x"];
const AOSOA = ["x", "x", "x", "x", "y", "y", "y", "y"];
const AOSOA_2 = ["z", "z", "z", "z", "m", "m", "m", "m"];
const SCENES: { label: string; summary: string; note: string; sectors: string[][]; highlight: string }[] = [
  { label: "기록별 배치", summary: "AoS · 섹터 16개 · 25%", sectors: Array.from({ length: 16 }, () => AOS), highlight: "x", note: "x와 y, z, mass를 한 기록으로 묶으면 x 주소의 간격이 16바이트다. x 값 32개를 읽으려면 정렬된 512바이트 범위에서 섹터 16개가 필요하다. 그중 128바이트를 쓴다." },
  { label: "항목별 배치", summary: "SoA · 섹터 4개 · 100%", sectors: Array.from({ length: 4 }, () => SOA), highlight: "x", note: "x를 별도 배열에 모으면 주소 간격은 4바이트다. 같은 값 32개를 정렬된 섹터 4개에서 읽을 수 있다." },
  { label: "모든 항목을 쓰면?", summary: "한 기록의 항목이 이웃한다", sectors: Array.from({ length: 1 }, () => AOS), highlight: "xyzm", note: "한 작업이 기록의 모든 항목을 곧바로 쓴다면 기록별 배치도 유용할 수 있다. 실제로 읽는 항목과 다음 계산에서 접근하는 방법을 살핀다." },
  { label: "묶음 안에서 항목별로 배치", summary: "AoSoA · 묶음 크기 4 가정", sectors: [AOSOA, AOSOA_2], highlight: "x", note: "작은 기록 묶음 안에서 항목별 배열을 구성한다. 같은 항목을 나란히 놓으면서 관련 기록들이 너무 멀어지지 않게 한다. 여기서는 네 개씩 묶었다." },
];

const COLS = 4;
const W = 84;
const SLOT = 10;
const H = 22;
const X0 = 12;
const Y0 = 10;

export default function AosSoaViz() {
  return (
    <SceneShell
      eyebrow="같은 값, 다른 간격"
      title="x만 읽으면 배치에 따라 필요한 섹터 수가 달라진다"
      description="큰 칸 하나는 32바이트 섹터고 글자 하나는 4바이트 float다. m은 질량 mass를 뜻한다. 파란색은 이번에 읽을 항목이다."
      ariaLabel="AoS와 SoA, AoSoA에서 x 값이 걸친 섹터"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <svg viewBox="0 0 360 128" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {scene.sectors.map((slots, index) => {
              const x = X0 + (index % COLS) * W;
              const y = Y0 + Math.floor(index / COLS) * (H + 6);
              return (
                <g key={index}>
                  <rect x={x} y={y} width={W - 4} height={H} rx={3} fill="none" stroke="#94a3b8" strokeWidth={1} />
                  {slots.map((item, slot) => {
                    const hit = scene.highlight.includes(item);
                    return (
                      <g key={slot}>
                        {hit && <rect x={x + slot * SLOT} y={y + 1} width={SLOT - 0.6} height={H - 2} fill="#2563eb" fillOpacity={0.25} />}
                        <text x={x + slot * SLOT + SLOT / 2} y={y + 15} textAnchor="middle" fontSize={9} fontWeight={hit ? 700 : 400} fill={hit ? "#2563eb" : "#94a3b8"}>{item}</text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
