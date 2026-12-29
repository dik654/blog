import SceneShell from "./TrieSceneShell";

/**
 * 본문 대응: #prefix-set "Account와 storage의 dirty 범위를 따로 둡니다".
 * balance·nonce·code 변경 → account path만. storage slot 변경 → storage trie root를 먼저 다시 계산 → account leaf의 storage root → account path.
 * Account 삭제·storage 전체 삭제는 별도 marker와 전체 하위 트리 처리 경계. contract C는 설명용 가정.
 */
const HOT = "#d97706";
const MUTED = "#94a3b8";
const TEXT = "#64748b";
const WIPE = "#dc2626";

const SCENES = [
  {
    label: "잔액만 바뀐다",
    summary: "계정 경로에만 표시",
    note: "잔액과 논스, 코드가 달라지면 계정의 잎에 다른 값이 들어간다. 계정의 경로에 다시 계산할 곳을 표시한다. 저장 트라이는 그대로 둔다.",
  },
  {
    label: "저장 칸 하나가 바뀐다",
    summary: "저장 트라이부터 다시 계산",
    note: "계약의 저장 칸 하나가 바뀌면 그 계약의 저장 트라이에서 잎부터 저장 루트까지 다시 계산한다. 여기까지는 계정 트라이가 그대로다.",
  },
  {
    label: "storage root → account",
    summary: "slot → storage root → account → state root",
    note: "새 저장 루트는 계정의 잎에 넣는 네 필드 중 하나다. 저장 칸 한 곳의 변경이 계정을 거쳐 상태 루트까지 이어지는 이유다.",
  },
  {
    label: "저장 공간을 비운다",
    summary: "하위 경로 전체를 처리",
    note: "계정을 삭제하거나 저장 공간을 비우면 하위 경로가 통째로 사라진다. Reth는 이를 따로 표시해 하위 트리 전체를 처리한다. 그림은 계정을 두고 저장 공간만 비운 예다. 저장 루트가 달라져 계정의 잎부터 상태 루트까지 다시 계산한다.",
  },
] as const;

/** 장면마다 켜지는 부분: a = account 쪽, s = storage 쪽, f = storage root 필드, w = 전체 삭제 */
const LIT: readonly { a: boolean; s: boolean; f: boolean; w: boolean; balance: boolean }[] = [
  { a: true, s: false, f: false, w: false, balance: true },
  { a: false, s: true, f: false, w: false, balance: false },
  { a: true, s: true, f: true, w: false, balance: false },
  { a: true, s: false, f: true, w: true, balance: false },
];

function Box({ x, y, w, h, title, on, color = HOT, dashed = false }: { x: number; y: number; w: number; h: number; title: string; on: boolean; color?: string; dashed?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={on ? color : "none"} fillOpacity={on ? 0.14 : 0} stroke={on ? color : MUTED} strokeWidth={1} strokeDasharray={dashed ? "4 3" : undefined} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={on ? color : TEXT}>{title}</text>
    </g>
  );
}

function StorageNestFigure({ active }: { active: number }) {
  const lit = LIT[active];
  const fields: readonly { name: string; on: boolean }[] = [
    { name: "nonce", on: false },
    { name: "balance", on: lit.balance },
    { name: "storage root", on: lit.f },
    { name: "code hash", on: false },
  ];
  const storageColor = lit.w ? WIPE : HOT;
  const storageOn = lit.s || lit.w;
  return (
    <svg viewBox="0 0 360 262" className="mx-auto h-auto w-full max-w-[380px]" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
      <text x={84} y={14} textAnchor="middle" fontSize={11} fill={TEXT}>account trie</text>
      <text x={276} y={14} textAnchor="middle" fontSize={11} fill={TEXT}>계약 C의 저장 트라이 예</text>

      <Box x={24} y={24} w={120} h={30} title="state root" on={lit.a} />
      <path d="M84 54 L84 72" stroke={lit.a ? HOT : MUTED} strokeWidth={1} />
      <Box x={24} y={72} w={120} h={30} title="account path" on={lit.a} />
      <path d="M84 102 L84 120" stroke={lit.a ? HOT : MUTED} strokeWidth={1} />
      <rect x={14} y={120} width={140} height={124} rx={6} fill={lit.a ? HOT : "none"} fillOpacity={lit.a ? 0.06 : 0} stroke={lit.a ? HOT : MUTED} strokeWidth={1} />
      <text x={84} y={138} textAnchor="middle" fontSize={11} fontWeight={700} fill={lit.a ? HOT : TEXT}>account leaf C</text>
      {fields.map((field, index) => (
        <g key={field.name}>
          <rect x={26} y={148 + index * 23} width={116} height={19} rx={3} fill={field.on ? HOT : "none"} fillOpacity={field.on ? 0.22 : 0} stroke={field.on ? HOT : MUTED} strokeWidth={field.on ? 1.25 : 1} />
          <text x={84} y={161 + index * 23} textAnchor="middle" fontSize={10.5} fontWeight={field.on ? 700 : 400} fill={field.on ? HOT : TEXT}>{field.name}</text>
        </g>
      ))}

      <Box x={216} y={72} w={120} h={30} title="storage root" on={storageOn} color={storageColor} dashed={lit.w} />
      <path d="M276 102 L276 140" stroke={storageOn ? storageColor : MUTED} strokeWidth={1} strokeDasharray={lit.w ? "4 3" : undefined} />
      <Box x={216} y={140} w={120} h={30} title="storage path" on={storageOn} color={storageColor} dashed={lit.w} />
      <path d="M276 170 L276 208" stroke={storageOn ? storageColor : MUTED} strokeWidth={1} strokeDasharray={lit.w ? "4 3" : undefined} />
      <Box x={216} y={208} w={120} h={30} title={lit.w ? "모든 저장 칸 ×" : "slot leaf"} on={storageOn} color={storageColor} dashed={lit.w} />
      <text x={276} y={256} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={lit.w ? WIPE : "none"}>별도 표시 · 하위 트리 전체</text>

      <path d="M216 87 C184 87 176 203 142 203" fill="none" stroke={lit.f ? HOT : MUTED} strokeWidth={lit.f ? 1.25 : 1} strokeDasharray="4 3" />
      <text x={182} y={66} textAnchor="middle" fontSize={10} fill={lit.f ? HOT : TEXT}>값으로 들어감</text>
    </svg>
  );
}

export default function StorageNestViz() {
  return (
    <SceneShell
      eyebrow="storage trie ⊂ account leaf"
      title="저장 칸의 변경은 계정의 잎을 거쳐 상태 루트까지 이어진다"
      description="왼쪽은 계정 트라이다. 오른쪽은 계약 하나의 저장 트라이다. 다시 계산할 곳을 주황색으로 표시했다."
      ariaLabel="잔액 변경과 저장 칸 변경, 저장 공간 전체 삭제에 따라 다시 계산할 경로를 비교한다."
      scenes={SCENES}
      render={(active) => <StorageNestFigure active={active} />}
    />
  );
}
