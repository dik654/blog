import SceneShell from "./SceneShell";

// #hybrid. 한 칸은 한 층에서 토큰 하나의 키와 값을 저장하는 자리다.
// 토큰당 크기가 같은 30개 층을 가정하고, 최근 창을 쓰는 5개 층 뒤에 전체를 읽는 층을 둔다.
const N = 32_768;
const WINDOW = 1_024;
const layers = Array.from({ length: 30 }, (_, i) => (i + 1) % 6 === 0);
const full = layers.filter(Boolean).length;
const baseline = layers.length * N;
const long = full * N;
const short = (layers.length - full) * WINDOW;
const fmt = (n: number) => n.toLocaleString("ko-KR");
const share = (n: number) => ((100 * n) / baseline).toFixed(1) + "%";

const steps = [
  { label: "전체 저장", summary: `30×${fmt(N)} = ${fmt(baseline)}`, note: "한 줄이 한 층이다. 지금은 30줄 모두 32,768칸이라 합하면 983,040칸이다." },
  { label: "창 적용", summary: `25×${fmt(WINDOW)} = ${fmt(short)}`, note: "파란 줄 25개를 줄인다. 각 줄은 최근 1,024칸만 남으므로 원래 길이의 1/32이다." },
  { label: "합계", summary: `${fmt(long + short)}칸 · ${share(long + short)}`, note: "긴 줄은 5개다. 163,840칸에 짧은 줄 25개의 25,600칸을 더하고 원래 983,040칸으로 나눈다." },
  { label: "하한", summary: `5/30 ≈ ${share(long)}`, note: "짧은 줄 25개를 모두 빼도 긴 줄 5개에 163,840칸이 남는다. 하한은 약 16.7%다." },
] as const;

function LayerLengths({ active }: { active: number }) {
  const mixed = active > 0;
  const minimum = active === 3;
  const local = minimum ? 0 : mixed ? short : baseline - long;
  return (
    <div className="kv-lengths">
      <div className="kv-rows" role="img" aria-label={
        `여섯 층마다 한 줄씩 전체 길이를 유지한다. 나머지 스물다섯 줄은 ${minimum ? "계산에서 뺀다" : mixed ? "각각 1,024칸으로 줄인다" : "아직 전체 길이다"}.`
      }>
        {layers.map((keep, i) => (
          <div key={i} className="kv-track" style={{ transitionDelay: `${Math.floor(i / 6) * 120}ms` }}>
            <div data-whole={keep || undefined} style={{
              transform: `scaleX(${keep || !mixed ? 1 : minimum ? 0 : WINDOW / N})`,
            }} />
          </div>
        ))}
      </div>
      <div className="kv-ledger">
        <div><b>{mixed ? "긴 줄 5개" : "유지할 5개"}</b><strong>{fmt(long)}</strong></div>
        <div><b>{minimum ? "제외한 25개" : mixed ? "짧은 줄 25개" : "줄일 25개"}</b><strong>{fmt(local)}</strong></div>
        {active >= 2 && <div><b>합계</b><strong>{fmt(long + local)}</strong></div>}
      </div>
    </div>
  );
}

export default function HybridKvTotalViz() {
  return (
    <SceneShell
      worked="cache"
      eyebrow="혼합 어텐션 · KV 캐시"
      title="30개 층 중 다섯 층은 그대로 둔다"
      description="토큰 하나의 키와 값이 한 칸을 차지한다고 가정한다. 주황색 다섯 줄은 전체 문맥을 저장한다. 파란색 줄에는 최근 토큰만 남겨 보자."
      ariaLabel="길이 32,768인 문맥에서 최근 창의 폭을 1,024로 줄일 때 30개 층의 키와 값 저장량"
      scenes={steps}
      render={active => <LayerLengths active={active} />}
    />
  );
}
