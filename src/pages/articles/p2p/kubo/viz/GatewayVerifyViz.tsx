import SceneShell from "./SceneShell";

/**
 * 본문 대응: #release — 일반 path gateway의 파일 body, Trustless Gateway의 raw block과 CAR stream,
 * Bob의 두 층 release gate. 고정 사례 DAG는 root A → child B·C.
 */
const SCENES = [
  { label: "일반 path gateway", summary: "HTTP 200 · 파일 bytes", note: "게이트웨이가 A와 B, C로 파일을 복원해 본문으로 보낸다. 루트 CID A는 보통 UnixFS의 루트 블록을 가리킨다. 복원한 파일 전체의 해시와 바로 비교하면 대상이 다르다. HTTP 200은 성공 응답이 왔다는 뜻이다." },
  { label: "Raw block", summary: "/ipfs/{cid} 한 block", note: "원시 응답은 블록 하나만 돌려준다. 본문의 멀티해시를 요청 CID와 대조할 수 있다. 여러 링크를 따라가거나 DAG 전체를 받을 때는 다른 형식이 필요하다." },
  { label: "CAR stream", summary: "block마다 CID 확인 + traversal", note: "경로나 UnixFS DAG 전체가 필요하면 CAR 스트림을 받는다. 블록마다 CID를 확인하고 루트 A의 링크를 따라 B와 C까지 요청한 결과가 완성됐는지 확인한다." },
  { label: "Bob의 release gate", summary: "두 층을 모두 통과해야 공개", note: "먼저 블록별 CID를 확인한다. 다음으로 A에서 B와 C까지 모두 받았는지, 크기와 코덱, 권한 정책에 맞는지 검사한다. 모두 통과할 때까지 임시 파일과 CAR를 급여 시스템에 공개하지 않는다." },
] as const;

const GREEN = "#059669";
const AMBER = "#d97706";
const BLUE = "#2563eb";
const SLATE = "#475569";
const MUTED = "#94a3b8";

function Box({ x, y, w, h, title, sub, color }: { x: number; y: number; w: number; h: number; title: string; sub?: string; color: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="none" stroke={color} strokeWidth={1} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 2 : h / 2 + 4)} textAnchor="middle" fontSize={11} fontWeight={700} fill={color}>{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontSize={9.5} fill={SLATE}>{sub}</text>}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 6;
  const p1 = `${x2 - head * Math.cos(angle - 0.45)},${y2 - head * Math.sin(angle - 0.45)}`;
  const p2 = `${x2 - head * Math.cos(angle + 0.45)},${y2 - head * Math.sin(angle + 0.45)}`;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1} />
      <polygon points={`${x2},${y2} ${p1} ${p2}`} fill={color} />
    </g>
  );
}

function Mini({ x, y, label, color }: { x: number; y: number; label: string; color: string }) {
  return (
    <g>
      <rect x={x} y={y} width={26} height={22} rx={5} fill="none" stroke={color} strokeWidth={1} />
      <text x={x + 13} y={y + 15} textAnchor="middle" fontSize={11} fontWeight={700} fill={color}>{label}</text>
    </g>
  );
}

function Scene({ active }: { active: number }) {
  if (active === 0) {
    return (
      <>
        <Mini x={20} y={40} label="A" color={MUTED} />
        <Mini x={52} y={40} label="B" color={MUTED} />
        <Mini x={84} y={40} label="C" color={MUTED} />
        <text x={66} y={80} textAnchor="middle" fontSize={9.5} fill={SLATE}>gateway가 풀어 합침</text>
        <Arrow x1={116} y1={51} x2={150} y2={51} color={SLATE} />
        <Box x={154} y={28} w={100} h={46} title="파일 bytes" sub="HTTP 200 body" color={SLATE} />
        <Box x={20} y={106} w={130} h={46} title="hash(파일 bytes)" color={AMBER} />
        <Box x={210} y={106} w={130} h={46} title="root CID A" sub="UnixFS root block" color={BLUE} />
        <text x={180} y={133} textAnchor="middle" fontSize={14} fontWeight={700} fill={AMBER}>≠</text>
        <text x={180} y={182} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={AMBER}>비교 대상이 다름 · 이 방식으로는 검증 불가</text>
      </>
    );
  }
  if (active === 1) {
    return (
      <>
        <Box x={20} y={30} w={120} h={46} title="GET /ipfs/{A}" sub="raw block 요청" color={SLATE} />
        <Arrow x1={140} y1={53} x2={186} y2={53} color={SLATE} />
        <Mini x={192} y={42} label="A" color={GREEN} />
        <text x={250} y={57} fontSize={10} fill={SLATE}>block 하나</text>
        <Box x={20} y={106} w={130} h={46} title="hash(body)" color={GREEN} />
        <Box x={210} y={106} w={130} h={46} title="CID A의 multihash" color={GREEN} />
        <text x={180} y={134} textAnchor="middle" fontSize={14} fontWeight={700} fill={GREEN}>=</text>
        <text x={180} y={182} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={GREEN}>직접 비교 가능 · 단, path·DAG 전체에는 안 씀</text>
      </>
    );
  }
  if (active === 2) {
    return (
      <>
        <Box x={20} y={30} w={96} h={46} title="CAR stream" sub="block 여러 개" color={SLATE} />
        <Arrow x1={116} y1={53} x2={146} y2={53} color={SLATE} />
        {(["A", "B", "C"] as const).map((label, index) => (
          <g key={label}>
            <Mini x={152 + index * 62} y={42} label={label} color={GREEN} />
            <text x={152 + index * 62 + 32} y={57} fontSize={11} fontWeight={700} fill={GREEN}>✓</text>
          </g>
        ))}
        <text x={246} y={88} textAnchor="middle" fontSize={9.5} fill={SLATE}>block마다 hash = 자기 CID</text>
        <Mini x={167} y={112} label="A" color={BLUE} />
        <Arrow x1={193} y1={118} x2={232} y2={108} color={BLUE} />
        <Arrow x1={193} y1={129} x2={232} y2={140} color={BLUE} />
        <Mini x={236} y={96} label="B" color={BLUE} />
        <Mini x={236} y={130} label="C" color={BLUE} />
        <text x={20} y={128} fontSize={10.5} fontWeight={700} fill={BLUE}>root A에서</text>
        <text x={20} y={142} fontSize={10.5} fontWeight={700} fill={BLUE}>link를 따라 확인</text>
        <text x={180} y={182} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={GREEN}>block 검증 + 요청한 root·path 결과 검증</text>
      </>
    );
  }
  return (
    <>
      <Box x={14} y={50} w={74} h={52} title="수신" sub="A·B·C" color={SLATE} />
      <Arrow x1={88} y1={76} x2={104} y2={76} color={SLATE} />
      <Box x={106} y={44} w={74} h={64} title="1층" sub="block별 CID" color={GREEN} />
      <Arrow x1={180} y1={76} x2={196} y2={76} color={SLATE} />
      <Box x={198} y={44} w={74} h={64} title="2층" sub="traversal·정책" color={GREEN} />
      <Arrow x1={272} y1={76} x2={288} y2={76} color={SLATE} />
      <Box x={290} y={50} w={58} h={52} title="공개" sub="payroll" color={BLUE} />
      <text x={235} y={124} textAnchor="middle" fontSize={9.5} fill={SLATE}>A→B,C 완성 · size · codec · authorization</text>
      <rect x={14} y={142} width={334} height={30} rx={8} fill="none" stroke={AMBER} strokeWidth={1} strokeDasharray="4 3" />
      <text x={181} y={161} textAnchor="middle" fontSize={10.5} fill={AMBER}>통과 전 임시 파일·CAR는 공개하지 않음</text>
    </>
  );
}

export default function GatewayVerifyViz() {
  return (
    <SceneShell
      eyebrow="Gateway 응답 검증"
      title="HTTP 응답의 어떤 바이트를 CID와 대조할까?"
      description="예시의 루트 A는 자식 B와 C를 가리킨다. 검증 가능한 게이트웨이 응답에는 원시 블록과 CAR가 있다. CAR는 여러 블록을 한 스트림에 담는 형식이다."
      ariaLabel="일반 gateway 응답, raw block, CAR stream, 두 층 release gate의 검증 방식 비교"
      scenes={SCENES}
      render={(active) => (
        <svg viewBox="0 0 360 196" className="mx-auto h-auto w-full max-w-[560px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
          <Scene active={active} />
        </svg>
      )}
    />
  );
}
