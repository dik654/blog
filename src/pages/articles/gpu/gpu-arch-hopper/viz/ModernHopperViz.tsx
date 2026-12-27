import StepViz from "@/components/ui/step-viz";

const PIPELINE_STEPS = [
  {
    label: "행렬 A와 B의 원본은 HBM에 있다",
    tabLabel: "원본 타일",
    body: "블록 하나가 계산할 A와 B의 타일을 따라간다. 아직 텐서 코어가 쓸 수 있는 가까운 공유 메모리로 옮기기 전이다.",
  },
  {
    label: "스레드 하나가 TMA에 복사를 맡긴다",
    tabLabel: "복사 요청",
    body: "텐서 맵은 차원과 주소 간격을 담고 있다. 한 스레드가 타일 좌표를 지정해 요청하면 여러 스레드가 원소마다 주소를 계산할 일이 줄어든다. 요청한 스레드도 복사가 끝날 때까지 멈춰 있을 필요가 없다.",
  },
  {
    label: "배리어가 타일 도착을 알린다",
    tabLabel: "도착 확인",
    body: "TMA가 약속한 바이트를 공유 메모리에 쓰면 배리어의 상태가 바뀐다. 계산할 쪽은 이 신호를 확인한 뒤에 타일을 읽는다.",
  },
  {
    label: "네 워프가 함께 WGMMA 명령을 낸다",
    tabLabel: "WGMMA",
    body: "스레드 128개가 함께 비동기 행렬곱을 시작한다. B는 디스크립터가 가리키는 공유 메모리에서 읽는다. A는 이 예처럼 공유 메모리에서 읽거나 레지스터에서 가져올 수 있다.",
  },
  {
    label: "결과는 네 워프의 레지스터에 나뉘어 쌓인다",
    tabLabel: "결과와 다음 타일",
    body: "지금 타일을 계산하는 동안 다른 버퍼에 다음 타일을 가져올 수 있다. 복사와 계산을 이렇게 겹칠 수 있을 때 더 긴 단계가 타일이 끝나는 간격을 정한다.",
  },
] as const;

const active = (step: number, index: number) => step === index;
const reached = (step: number, index: number) => step >= index;

function MobilePipeline({ step }: { step: number }) {
  const rows = [
    { y: 16, title: "HBM · 원본 A와 B", note: "큰 저장 공간", icon: "▦" },
    { y: 92, title: "TMA 복사", note: "스레드 하나가 비동기 복사 요청", icon: "⇣" },
    { y: 168, title: "공유 버퍼 두 벌", note: "배리어로 도착 확인", icon: "◫" },
    { y: 244, title: "WGMMA · 네 워프", note: "128개 스레드가 함께 계산", icon: "●●" },
    { y: 320, title: "레지스터에 누적", note: "D = A × B + C", icon: "▥" },
  ] as const;
  return (
    <svg className="!block sm:!hidden" viewBox="0 0 360 394" role="img" aria-label="타일 하나를 HBM에서 공유 메모리로 옮긴 뒤 WGMMA로 계산해 결과를 레지스터에 쌓는 다섯 단계">
      <defs>
        <marker id="hopper-arrow-mobile" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0 7 3.5 0 7Z" fill="var(--muted-foreground)" />
        </marker>
      </defs>
      {rows.slice(0, -1).map((row, index) => (
        <path key={row.title} d={`M180 ${row.y + 58} V${rows[index + 1].y - 8}`} fill="none" stroke={reached(step, index + 1) ? "var(--primary)" : "var(--border)"} strokeWidth="1.25" markerEnd="url(#hopper-arrow-mobile)" />
      ))}
      {rows.map((row, index) => (
        <g key={row.title} opacity={step < index ? 0.5 : 1}>
          <rect x="22" y={row.y} width="316" height="58" rx="13" fill={active(step, index) ? "var(--accent)" : "var(--card)"} stroke={active(step, index) ? "var(--primary)" : "var(--border)"} strokeWidth={active(step, index) ? 1.25 : 1} />
          <rect x="36" y={row.y + 11} width="38" height="36" rx="9" fill={reached(step, index) ? "var(--accent)" : "var(--muted)"} />
          <text x="55" y={row.y + 34} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--foreground)">{row.icon}</text>
          <text x="88" y={row.y + 24} fontSize="12" fontWeight="700" fill="var(--foreground)">{row.title}</text>
          <text x="88" y={row.y + 42} fontSize="10" fill="var(--muted-foreground)">{row.note}</text>
          <circle cx="321" cy={row.y + 29} r="10" fill={reached(step, index) ? "var(--primary)" : "var(--muted)"} />
          <text x="321" y={row.y + 33} textAnchor="middle" fontSize="10" fontWeight="800" fill={reached(step, index) ? "var(--primary-foreground)" : "var(--muted-foreground)"}>{index + 1}</text>
        </g>
      ))}
    </svg>
  );
}

function DesktopPipeline({ step }: { step: number }) {
  const nodes = [
    { x: 24, title: "HBM", sub: "A와 B의 원본 타일" },
    { x: 184, title: "TMA", sub: "스레드 하나" },
    { x: 344, title: "공유 메모리", sub: "버퍼 두 벌" },
    { x: 504, title: "WGMMA", sub: "네 워프 · 128스레드" },
    { x: 664, title: "레지스터", sub: "누적 결과 D" },
  ] as const;
  return (
    <svg className="!hidden sm:!block" viewBox="0 0 820 306" role="img" aria-label="타일 하나를 HBM에서 공유 메모리로 옮긴 뒤 WGMMA로 계산해 결과를 레지스터에 쌓는 다섯 단계">
      <defs>
        <marker id="hopper-arrow-desktop" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0 0 8 4 0 8Z" fill="var(--muted-foreground)" />
        </marker>
      </defs>
      <rect x="153" y="30" width="170" height="218" rx="18" fill="var(--muted)" stroke="var(--primary)" strokeDasharray="5 5" opacity="0.55" />
      <text x="238" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--primary)">복사 요청과 전송</text>
      <rect x="473" y="30" width="318" height="218" rx="18" fill="var(--muted)" stroke="var(--border)" strokeDasharray="5 5" opacity="0.55" />
      <text x="632" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--muted-foreground)">도착 확인과 계산</text>
      {nodes.slice(0, -1).map((node, index) => (
        <path key={node.title} d={`M${node.x + 126} 137 H${nodes[index + 1].x - 12}`} fill="none" stroke={reached(step, index + 1) ? "var(--primary)" : "var(--border)"} strokeWidth="1.25" markerEnd="url(#hopper-arrow-desktop)" />
      ))}
      {nodes.map((node, index) => (
        <g key={node.title} opacity={step < index ? 0.46 : 1}>
          <rect x={node.x} y="85" width="126" height="104" rx="15" fill={active(step, index) ? "var(--accent)" : "var(--card)"} stroke={active(step, index) ? "var(--primary)" : "var(--border)"} strokeWidth="1.25" />
          {index === 0 && [0, 1, 2, 3].map((cell) => <rect key={cell} x={node.x + 22 + cell * 20} y="105" width="15" height="15" rx="2" fill="var(--accent)" stroke="var(--primary)" />)}
          {index === 1 && <><circle cx={node.x + 47} cy="113" r="10" fill="var(--accent)" stroke="var(--primary)"/><path d={`M${node.x + 67} 113h28`} stroke="var(--primary)" strokeWidth="1.25"/><path d={`M${node.x + 89} 108l7 5-7 5`} fill="none" stroke="var(--primary)" strokeWidth="1.25"/></>}
          {index === 2 && <><rect x={node.x + 23} y="102" width="34" height="22" rx="4" fill="var(--accent)"/><rect x={node.x + 67} y="102" width="34" height="22" rx="4" fill="var(--muted)"/><circle cx={node.x + 107} cy="113" r="5" fill={step >= 2 ? "var(--primary)" : "var(--muted)"}/></>}
          {index === 3 && [0, 1, 2, 3].map((warp) => <circle key={warp} cx={node.x + 30 + warp * 22} cy="113" r="8" fill="var(--accent)" stroke="var(--primary)"/>)}
          {index === 4 && [0, 1, 2].map((row) => [0, 1, 2].map((col) => <rect key={`${row}-${col}`} x={node.x + 36 + col * 18} y={101 + row * 10} width="14" height="7" rx="1" fill="var(--accent)" stroke="var(--primary)"/>))}
          <text x={node.x + 63} y="150" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--foreground)">{node.title}</text>
          <text x={node.x + 63} y="169" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">{node.sub}</text>
          <circle cx={node.x + 112} cy="96" r="10" fill={reached(step, index) ? "var(--primary)" : "var(--muted)"} />
          <text x={node.x + 112} y="100" textAnchor="middle" fontSize="10" fontWeight="800" fill={reached(step, index) ? "var(--primary-foreground)" : "var(--muted-foreground)"}>{index + 1}</text>
        </g>
      ))}
      <path d="M412 201v30" stroke={step >= 2 ? "var(--primary)" : "var(--border)"} strokeWidth="1.25" />
      <rect x="325" y="231" width="174" height="44" rx="11" fill="var(--background)" stroke={step >= 2 ? "var(--primary)" : "var(--border)"} />
      <text x="412" y="249" textAnchor="middle" fontSize="10" fontWeight="800" fill="var(--foreground)">트랜잭션 배리어</text>
      <text x="412" y="265" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">도착한 바이트 수와 회차 확인</text>
    </svg>
  );
}

export function HopperPipelineViz() {
  return <StepViz steps={PIPELINE_STEPS}>{(step) => <><MobilePipeline step={step} /><DesktopPipeline step={step} /></>}</StepViz>;
}

export function ClusterScopeViz() {
  const rows = [["스레드", "레지스터", "스레드별 명령"], ["블록", "공유 메모리", "블록 배리어"], ["클러스터", "DSM", "클러스터 동기화와 블록 번호"], ["그리드", "전역 메모리", "커널 사이의 경계"]] as const;
  return <figure data-viz="hopper-cluster-scope" className="not-prose my-9 rounded-xl border border-border bg-card p-5 sm:p-6"><figcaption><p className="text-xs font-semibold text-primary">스레드에서 그리드까지</p><p className="mt-1 text-base font-bold">같은 클러스터의 블록끼리 공유 메모리에 접근한다</p></figcaption><div data-viz-canvas className="mt-5 grid gap-3 sm:grid-cols-2">{rows.map(([scope,memory,sync])=><section key={scope} className="min-w-0 rounded-lg border border-border bg-background p-4"><div className="flex flex-wrap items-center justify-between gap-2"><strong className="text-sm">{scope}</strong><span className="rounded-md bg-muted px-2 py-1 text-[11px] font-semibold">{memory}</span></div><p className="mt-2 text-xs text-muted-foreground">{sync}</p></section>)}</div></figure>;
}
