import SceneShell from "./SceneShell";

const GiB = 2 ** 30;
const capacity = 192e9 / GiB;
const weights = (70e9 * 2) / GiB;
const perRequest = (2 * 80 * 8 * 128 * 2 * 32_768) / GiB;
const x = (gib: number) => 10 + (268 * gib) / 220;

const cases = [1, 4, 8].map((requests) => {
  const cache = requests * perRequest;
  const total = weights + cache;
  const free = capacity - total;
  const room = Math.abs(free).toFixed(1);
  return {
    requests, cache, total, free, room,
    label: `요청 ${requests}개`,
    summary: `${weights.toFixed(1)} + ${cache} = ${total.toFixed(1)} GiB`,
    note: free < 0
      ? `두 항목만 담아도 한 장에 ${room} GiB가 모자란다.`
      : `두 항목을 담은 뒤 남을 ${room} GiB 안에 실행용 공간까지 들어가야 한다.`,
  };
});

/** 앞에서 계산한 가중치와 요청당 KV 용량을 같은 눈금에 올린다. */
export default function RequestBudgetViz() {
  return (
    <SceneShell
      eyebrow="한 장의 공간"
      title="요청을 한 개에서 여덟 개로 늘리면 어디부터 넘칠까?"
      description="왼쪽 막대는 모든 요청이 함께 읽는 가중치다. 오른쪽의 작은 칸은 32K 문맥 한 건의 키와 값 10 GiB다."
      note="192 GB는 약 178.8 GiB다. 점선은 카드의 표기 용량이고, 두 막대에는 실행용 공간을 넣지 않았다."
      ariaLabel="요청 수에 따라 가중치와 키·값이 차지하는 메모리"
      scenes={cases}
      render={(active) => {
        const row = cases[active];
        const ink = row.free < 0 ? "#fda4af" : "#5eead4";
        return (
          <svg
            viewBox="0 0 288 196"
            role="img"
            aria-label={`${row.label}, ${row.summary}. ${row.note}`}
            className="mx-auto block h-auto w-full max-w-[420px]"
          >
            <rect width="288" height="196" rx="12" fill="#0f172a" />
            <text x="10" y="24" fontSize="15" fill="#bae6fd">가중치 {weights.toFixed(1)} GiB</text>
            <text x="278" y="24" textAnchor="end" fontSize="15" fill="#fde68a">키·값 {row.cache} GiB</text>
            <rect x="10" y="71" width="268" height="38" rx="3" fill="#334155" />
            <rect x="10" y="71" width={x(weights) - 10} height="38" rx="3" fill="#38bdf8" />
            {Array.from({ length: row.requests }, (_, i) => (
              <rect
                key={i}
                x={x(weights + i * perRequest) + 1}
                y="71"
                width={x(perRequest) - 12}
                height="38"
                rx="1"
                fill="#fbbf24"
              />
            ))}
            <text x={x(capacity)} y="53" textAnchor="end" fontSize="14" fill="#f8fafc">
              한 장 {capacity.toFixed(1)} GiB
            </text>
            <rect x={x(capacity) - 1.5} y="71" width="3" height="38" fill="#0f172a" />
            <line x1={x(capacity)} y1="58" x2={x(capacity)} y2="118" stroke="#f8fafc" strokeDasharray="4 3" strokeWidth="1.25" />
            <text x="10" y="136" fontSize="14" fill="#cbd5e1">0</text>
            <text x="278" y="136" fontSize="14" textAnchor="end" fill="#cbd5e1">220 GiB</text>
            <text x="144" y="173" textAnchor="middle" fontSize="17" fontWeight="bold" fill={ink}>
              {row.label} · {row.room} GiB {row.free < 0 ? "부족" : "남음"}
            </text>
          </svg>
        );
      }}
    />
  );
}
