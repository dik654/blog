import SceneShell from "./SceneShell";

/**
 * 본문 대응: #case — 4바이트 원소, 32바이트 요청 조각, 128바이트 정렬(가정).
 * 연속 32개 = 원소 0~31 → 조각 4개. 8칸 간격 32개 = 원소 0, 8, …, 248 → 조각 32개.
 * 마지막 원소 번호 31×8 = 248이므로 원소는 최소 249개. 칸 하나가 원소 하나입니다.
 */
const SCENES = [
  { label: "한 조각에 여덟 개", summary: "32 B ÷ 4 B = 8개", note: "작은 칸 하나가 4바이트짜리 원소다. NVIDIA의 32바이트 요청 단위에 여덟 칸이 들어간다. 시작 주소가 128바이트 경계에 맞으므로 첫 조각의 첫 칸이 0번이다." },
  { label: "연속으로 32개", summary: "128 B에 네 조각", note: "0번부터 31번까지 연속해서 읽는다. 네 조각에 여덟 칸씩 들어가니 128바이트를 빈칸 없이 채울 수 있다." },
  { label: "여덟 칸씩 띄워 32개", summary: "128 B에 32조각", note: "원소 번호가 8씩 늘면 주소는 32바이트씩 떨어진다. 조각마다 한 칸씩 읽어도 유효 데이터는 같은 128바이트다. 요청 조각 수로 HBM 명령 수를 바로 알 수는 없다." },
  { label: "최소 입력 길이", summary: "31 × 8 + 1 = 249개", note: "마지막 원소가 31 × 8 = 248번이다. 0번부터 세므로 입력에 적어도 249개가 있어야 한다. 이 경우에는 64개짜리 원래 배열을 그대로 쓸 수 없어 더 긴 배열을 쓴다." },
] as const;

const SECTORS = Array.from({ length: 32 }, (_, index) => index);
const ELEMENTS = Array.from({ length: 8 }, (_, index) => index);
const ROW_Y = [20, 66, 92, 118] as readonly number[];
const SECTOR_W = 38;
const SECTOR_H = 20;
const LEFT = 7;
const STEP = 44;

function isRead(active: number, element: number) {
  if (active === 0) return element < 8;
  if (active === 1) return element < 32;
  return element % 8 === 0 && element <= 248;
}

function isTouched(active: number, sector: number) {
  if (active === 0) return sector === 0;
  if (active === 1) return sector < 4;
  return true;
}

export default function SectorCellsViz() {
  return (
    <SceneShell
      eyebrow="같은 128바이트"
      title="같은 양을 읽어도 필요한 조각 수가 여덟 배까지 차이 난다"
      description="진한 칸이 읽을 원소이고 파란 테두리는 요청이 걸친 조각이다. 두 경우 모두 원소 32개에서 128바이트를 읽는다."
      ariaLabel="연속으로 읽을 때와 여덟 칸씩 띄워 읽을 때 필요한 32바이트 조각 수"
      scenes={SCENES}
      render={(active) => {
        const wide = active >= 2;
        return (
          <svg viewBox="0 0 360 158" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <text x={LEFT} y={13} fontSize={12} fontWeight={700} fill="#64748b">64개 배열 · 조각 8개</text>
            <text x={LEFT} y={59} fontSize={12} fontWeight={700} fill="#64748b">{wide ? "더 넓은 입력" : "64개 배열 밖"}</text>
            {SECTORS.map((sector) => {
              const row = Math.floor(sector / 8);
              const x = LEFT + (sector % 8) * STEP;
              const y = ROW_Y[row];
              const touched = isTouched(active, sector);
              const outside = row > 0 && !wide;
              return (
                <g key={sector} opacity={outside ? 0.35 : 1}>
                  <rect
                    x={x}
                    y={y}
                    width={SECTOR_W}
                    height={SECTOR_H}
                    rx={2}
                    fill="none"
                    stroke={touched ? "#2563eb" : "#94a3b8"}
                    strokeWidth={touched ? 1.25 : 1}
                    strokeDasharray={outside ? "2 2" : undefined}
                  />
                  {ELEMENTS.map((offset) => {
                    const element = sector * 8 + offset;
                    const beyond = active === 3 && element > 248;
                    return (
                      <rect
                        key={offset}
                        x={x + 2 + (offset % 4) * 8.75}
                        y={y + 2 + Math.floor(offset / 4) * 8.5}
                        width={7.75}
                        height={7.5}
                        fill={isRead(active, element) ? "#2563eb" : beyond ? "none" : "#94a3b8"}
                        fillOpacity={isRead(active, element) ? 1 : beyond ? 0 : 0.25}
                        stroke={beyond ? "#94a3b8" : "none"}
                        strokeWidth={0.75}
                        strokeDasharray={beyond ? "1.5 1.5" : undefined}
                      />
                    );
                  })}
                </g>
              );
            })}
            {active === 3 ? (
              <text x={353} y={152} textAnchor="end" fontSize={12} fontWeight={700} fill="#2563eb">마지막 조각의 첫 칸 = 248번, 뒤 칸은 없어도 됨</text>
            ) : (
              <text x={LEFT} y={152} fontSize={12} fill="#64748b">진한 칸 = 읽는 원소 · 걸린 조각 {active === 0 ? "1개(예)" : active === 1 ? "4개" : "32개"}</text>
            )}
          </svg>
        );
      }}
    />
  );
}
