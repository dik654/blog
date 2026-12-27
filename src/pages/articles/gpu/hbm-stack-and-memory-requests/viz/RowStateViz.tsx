import SceneShell from "./SceneShell";

/**
 * 본문 대응: #mechanism — cache 조회 → 제어기 → channel·bank 대기열 → 행 동작 → 데이터 반환.
 * 다른 행이 열려 있으면 precharge·activate가 더 필요합니다. 칸 크기는 시간 길이가 아닙니다.
 * 행 번호 1·3과 행 수는 그림의 가정입니다.
 */
const SCENES = [
  { label: "캐시 조회", summary: "찾지 못하면 다음 단계로", note: "작업별 주소를 모아 캐시를 조회한다. 캐시에서 값을 찾지 못하면 메모리 제어기로 요청을 보낸다." },
  { label: "제어기와 대기열", summary: "주소 해석 → 대기열", note: "제어기가 물리 주소를 해석해 해당 채널과 뱅크의 대기열에 요청을 넣는다. 주소 배정 규칙은 GPU마다 달라서 자료가 없으면 어느 칸에 들어갈지 알 수 없다. 물음표가 그 자리다." },
  { label: "필요한 행이 열린 경우", summary: "열 읽기 → 값 반환", note: "행 버퍼에 1번 행이 있고 요청한 행도 1번이라고 가정한다. 바로 그 행에서 필요한 열을 읽으면 데이터가 통로를 지나 돌아온다." },
  { label: "다른 행이 열린 경우", summary: "닫기 → 열기 → 읽기", note: "1번 행이 열렸는데 3번 행을 요청했다고 가정한다. 1번을 닫고 3번을 연 뒤에야 읽을 수 있다. 통로가 넓어도 이 두 동작은 필요하다." },
  { label: "리프레시할 구역", summary: "동작 사이에 필요한 시간", note: "저장한 값을 되살리는 동안 정해진 동작 간격을 지킨다. 다른 뱅크의 작업과 얼마나 겹칠 수 있는지는 제품과 제어기마다 달라 그림에서는 따로 정하지 않았다." },
] as const;

const PATH = [
  { name: "캐시", sub: "조회" },
  { name: "제어기", sub: "주소 해석" },
  { name: "대기열", sub: "채널과 뱅크" },
  { name: "뱅크", sub: "행 동작" },
];
const PATH_ACTIVE = [[0], [1, 2], [3], [3], [3]] as readonly (readonly number[])[];
const STEPS = ["precharge · 닫기", "activate · 열기", "열 읽기", "데이터 반환", "리프레시 · 별도 간격"];
const STEP_ACTIVE = [[], [], [2, 3], [0, 1, 2, 3], [4]] as readonly (readonly number[])[];
const ROWS = [0, 1, 2, 3];
const COLS = Array.from({ length: 10 }, (_, index) => index);
const CELL = 19;
const ROW_H = 17;
const GRID_X = 44;
const GRID_Y = 82;

export default function RowStateViz() {
  return (
    <SceneShell
      eyebrow="요청 하나의 길"
      title="읽을 행이 이미 열려 있으면 새로 열 필요가 없다"
      description="뱅크는 메모리 안의 작업 구역이다. 행 버퍼는 열린 행의 값을 잠시 담아 둔다. 오른쪽 칸의 크기로 걸린 시간을 비교할 수는 없다."
      ariaLabel="캐시를 조회한 뒤 행을 열고 값을 읽어 돌려주는 순서"
      scenes={SCENES}
      render={(active) => {
        const target = active === 2 ? 1 : active === 3 ? 3 : null;
        const known = active >= 2;
        return (
          <svg viewBox="0 0 360 244" className="mx-auto h-auto w-full max-w-[430px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            {PATH.map((box, index) => {
              const on = PATH_ACTIVE[active].includes(index);
              const x = 7 + index * 90;
              return (
                <g key={box.name}>
                  <rect x={x} y={6} width={76} height={44} rx={6} fill={on ? "#2563eb" : "none"} fillOpacity={on ? 0.12 : 0} stroke={on ? "#2563eb" : "#94a3b8"} strokeWidth={on ? 1.25 : 1} />
                  <text x={x + 38} y={25} textAnchor="middle" fontSize={13} fontWeight={700} fill={on ? "#2563eb" : "#64748b"}>{box.name}</text>
                  <text x={x + 38} y={41} textAnchor="middle" fontSize={11} fill="#64748b">{box.sub}</text>
                  {index < 3 && <path d={`M${x + 78} 28h10m-4 -3 4 3 -4 3`} fill="none" stroke="#94a3b8" strokeWidth={1} />}
                </g>
              );
            })}
            <text x={7} y={72} fontSize={12} fontWeight={700} fill="#64748b">뱅크 (행·열 수는 가정)</text>
            {ROWS.map((row) => (
              <g key={row}>
                <text x={GRID_X - 6} y={GRID_Y + row * ROW_H + 12} textAnchor="end" fontSize={11} fill="#64748b">{known ? `행 ${row}` : "행 ?"}</text>
                {COLS.map((col) => {
                  const refresh = active === 4;
                  const open = active === 3 && row === 1;
                  const wanted = target === row;
                  const fill = wanted ? "#2563eb" : open ? "#d97706" : refresh ? "#16a34a" : "#94a3b8";
                  return (
                    <rect key={col} x={GRID_X + col * (CELL - 3)} y={GRID_Y + row * ROW_H} width={CELL - 5} height={ROW_H - 3} rx={1} fill={fill} fillOpacity={wanted || open ? 0.75 : refresh ? 0.45 : 0.22} />
                  );
                })}
              </g>
            ))}
            <rect x={GRID_X} y={GRID_Y + 78} width={158} height={24} rx={4} fill="none" stroke="#d97706" strokeWidth={1} />
            <text x={GRID_X + 79} y={GRID_Y + 94} textAnchor="middle" fontSize={12} fontWeight={700} fill={known && active < 4 ? "#d97706" : "#64748b"}>
              {active === 2 ? "행 버퍼의 1번 행 (그대로)" : active === 3 ? "행 버퍼의 1번 행 → 행 3" : "행 버퍼"}
            </text>
            <text x={GRID_X + 79} y={GRID_Y + 122} textAnchor="middle" fontSize={12} fill="#64748b">
              {active === 2 ? "파랑 = 요청한 행, 이미 열림" : active === 3 ? "주황 = 열린 행 · 파랑 = 요청한 행" : active === 4 ? "초록 = 리프레시 대상(가정)" : "주소 → 칸 대응은 정하지 않음"}
            </text>
            {STEPS.map((step, index) => {
              const on = STEP_ACTIVE[active].includes(index);
              const y = 66 + index * 34;
              return (
                <g key={step}>
                  <rect x={232} y={y} width={121} height={26} rx={5} fill={on ? "#2563eb" : "none"} fillOpacity={on ? 0.12 : 0} stroke={on ? "#2563eb" : "#94a3b8"} strokeWidth={on ? 1.25 : 1} strokeDasharray={on ? undefined : "3 3"} />
                  <text x={292.5} y={y + 17} textAnchor="middle" fontSize={12} fontWeight={on ? 700 : 400} fill={on ? "#2563eb" : "#64748b"}>{step}</text>
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
