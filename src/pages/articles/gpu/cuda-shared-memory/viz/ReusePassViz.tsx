import SceneShell from "./SceneShell";

/**
 * 본문 대응: #reuse — 128 B 조각을 여덟 차례(가정). 매번 읽기 8×128=1024 B, 보관 128 B.
 * 출력 128 B는 별도. (128+128)/8=32 B/차례, R=1이면 (128+128)/1=256 B/차례입니다.
 */
const SCENES: { label: string; summary: string; note: string; passes: number; reads: number; store: boolean; every: boolean }[] = [
  { label: "매번 읽기", summary: "입력 8 × 128 = 1,024 B", passes: 8, reads: 8, store: true, every: true, note: "한 차례에 조각 전체를 쓴다. 매번 같은 입력을 다시 읽으면 입력 요청은 1,024바이트다. 출력 128바이트는 별도로 센다." },
  { label: "한 번 읽기", summary: "입력 128 B", passes: 8, reads: 1, store: true, every: false, note: "처음 한 번만 읽고 공유 메모리에 두면 나머지 차례에서 다시 쓸 수 있다. 입력 요청은 128바이트다." },
  { label: "한 차례에 드는 양", summary: "(128 + 128) ÷ 8 = 32 B", passes: 8, reads: 1, store: true, every: false, note: "처음 읽은 입력과 마지막에 쓴 출력을 더한 256바이트를 여덟 차례에 나눈다. 이미 캐시가 요청을 처리했거나 컴파일러가 중복된 읽기를 합쳤다면 실제 전송량이 이 비율대로 줄지는 않는다." },
  { label: "한 번만 쓴다면?", summary: "R = 1 · 다시 읽는 양 0", passes: 1, reads: 1, store: true, every: false, note: "조각을 한 번만 사용하면 거듭 읽는 양을 줄일 여지가 없다. 추가로 복사하는 비용만 생길 수 있다." },
];

const X0 = 68;
const SLOT = 35.5;
const ROW_READ = 34;
const ROW_USE = 74;
const ROW_WRITE = 114;
const H = 30;

export default function ReusePassViz() {
  return (
    <SceneShell
      eyebrow="여덟 차례"
      title="같은 입력을 몇 번 읽어야 할까?"
      description="한 열은 조각 전체를 쓰는 한 차례다. 한 칸은 128바이트다. 캐시 적중과 요청한 구간의 남는 바이트는 생략했다."
      ariaLabel="여덟 차례 동안 입력을 읽고 출력을 쓰는 횟수 비교"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <svg viewBox="0 0 360 154" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            <text x={6} y={ROW_READ + 20} fontSize={10} fontWeight={700} fill="#2563eb">전역 읽기</text>
            <text x={6} y={ROW_USE + 20} fontSize={10} fill="#64748b">조각 사용</text>
            <text x={6} y={ROW_WRITE + 20} fontSize={10} fontWeight={700} fill="#d97706">전역 쓰기</text>
            {Array.from({ length: 8 }, (_, pass) => {
              const live = pass < scene.passes;
              const read = live && pass < scene.reads;
              const last = pass === scene.passes - 1;
              const x = X0 + pass * SLOT;
              return (
                <g key={pass} opacity={live ? 1 : 0.18}>
                  <text x={x + 16} y={22} textAnchor="middle" fontSize={10} fill="#64748b">{pass + 1}</text>
                  <rect x={x} y={ROW_READ} width={32} height={H} rx={4} fill={read ? "#2563eb" : "none"} fillOpacity={read ? 0.25 : 0} stroke={read ? "#2563eb" : "#94a3b8"} strokeWidth={1} strokeDasharray={read ? undefined : "3 3"} />
                  {read && <text x={x + 16} y={ROW_READ + 19} textAnchor="middle" fontSize={10} fontWeight={700} fill="#2563eb">128</text>}
                  <rect x={x} y={ROW_USE} width={32} height={H} rx={4} fill="#64748b" fillOpacity={0.15} stroke="#94a3b8" strokeWidth={1} />
                  <rect x={x} y={ROW_WRITE} width={32} height={H} rx={4} fill={last ? "#d97706" : "none"} fillOpacity={last ? 0.25 : 0} stroke={last ? "#d97706" : "#94a3b8"} strokeWidth={1} strokeDasharray={last ? undefined : "3 3"} />
                  {last && <text x={x + 16} y={ROW_WRITE + 19} textAnchor="middle" fontSize={10} fontWeight={700} fill="#d97706">128</text>}
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
