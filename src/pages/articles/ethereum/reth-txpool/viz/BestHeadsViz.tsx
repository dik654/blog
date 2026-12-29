import SceneShell from "./TxpoolSceneShell";

/**
 * 본문 대응: #ordering — BestTransactions iterator는 sender별 independent head만 후보에 넣고, nonce N을 내보낸 뒤 N+1을 해제한다.
 * Payload builder가 sender의 head를 invalid로 표시하면 그 descendants도 건너뛴다.
 * 전제(가정): base fee가 내려가 T7이 Pending이 됨, effective tip은 T7 > T4.
 */
type ChipState = "candidate" | "locked" | "yielded" | "skipped" | "invalid" | "waiting";
interface Frame {
  t7: ChipState;
  t8: ChipState;
  t4: ChipState;
  out: readonly string[];
}

const FRAMES: readonly Frame[] = [
  { t7: "candidate", t8: "locked", t4: "candidate", out: [] },
  { t7: "yielded", t8: "locked", t4: "waiting", out: ["T7"] },
  { t7: "yielded", t8: "candidate", t4: "candidate", out: ["T7"] },
  { t7: "invalid", t8: "skipped", t4: "candidate", out: ["T7 ✗"] },
];

const SCENES = [
  {
    label: "사람마다 첫 거래만 비교",
    summary: "후보는 Alice의 T7과 Bob의 T4",
    note: "보낸 사람마다 지금 실행할 수 있는 첫 거래만 후보에 둔다. T8은 Alice의 순번 8이라 T7 다음 차례다.",
  },
  {
    label: "실제 팁이 큰 쪽부터 선택",
    summary: "T7의 팁 > T4의 팁",
    note: "CoinbaseTipOrdering은 기본 수수료를 빼고 블록 생산자에게 돌아가는 가스당 팁을 비교한다. 여기서는 기본 수수료가 40 gwei보다 낮고 T7의 팁이 더 크다고 가정한다. T7부터 내보낸다.",
  },
  {
    label: "T8을 후보에 추가",
    summary: "후보는 Alice의 T8과 Bob의 T4",
    note: "7번을 내보낸 뒤에야 같은 사람이 보낸 8번인 T8이 후보가 된다. 이때 Bob의 T4와 비교한다. 팁이 높아도 순번을 건너뛸 수 없다.",
  },
  {
    label: "T7을 거절하면?",
    summary: "T8도 건너뛰고 T4는 계속",
    note: "두 번째 장면 뒤 블록을 구성하는 쪽에서 가스 한도나 실행 결과, 자체 정책을 확인하고 T7을 유효하지 않다고 표시했다고 하자. T8도 건너뛴다. 대기열의 추천만으로 블록에 들어가는 것은 아니다.",
  },
] as const;

const STYLE: Record<ChipState, { box: string; tag: string }> = {
  candidate: { box: "border-primary bg-primary/10 text-foreground", tag: "후보" },
  locked: { box: "border-dashed border-border text-muted-foreground", tag: "잠김" },
  yielded: { box: "border-border text-muted-foreground", tag: "내보냄" },
  skipped: { box: "border-dashed border-red-500/70 text-muted-foreground line-through", tag: "건너뜀" },
  invalid: { box: "border-red-500/70 bg-red-500/10 text-foreground", tag: "invalid" },
  waiting: { box: "border-border text-foreground", tag: "후보 · 대기" },
};

function Chip({ name, nonce, state }: { name: string; nonce: string; state: ChipState }) {
  const style = STYLE[state];
  return (
    <div className={`min-w-0 rounded-md border px-2 py-2 text-center ${style.box}`}>
      <strong className="block font-mono text-sm">{name}</strong>
      <span className="block text-[11px]">{nonce}</span>
      <span className="block text-[11px] font-bold">{style.tag}</span>
    </div>
  );
}

function BestHeadsFigure({ active }: { active: number }) {
  const frame = FRAMES[active];
  return (
    <div className="grid min-w-0 gap-4 text-xs leading-5 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div className="space-y-2">
        <p className="font-semibold text-muted-foreground">보낸 사람별 순서</p>
        <div className="grid grid-cols-[3.5rem_minmax(0,1fr)_1rem_minmax(0,1fr)] items-center gap-2">
          <span className="font-semibold">Alice</span>
          <Chip name="T7" nonce="nonce 7" state={frame.t7} />
          <span className="text-center text-muted-foreground">→</span>
          <Chip name="T8" nonce="nonce 8" state={frame.t8} />
        </div>
        <div className="grid grid-cols-[3.5rem_minmax(0,1fr)_1rem_minmax(0,1fr)] items-center gap-2">
          <span className="font-semibold">Bob</span>
          <Chip name="T4" nonce="nonce 4" state={frame.t4} />
          <span />
          <span />
        </div>
      </div>
      <div className="space-y-2">
        <p className="font-semibold text-muted-foreground">후보를 받은 순서</p>
        <ol className="grid min-h-[4.5rem] grid-cols-3 gap-2 sm:grid-cols-1">
          {[0, 1, 2].map((slot) => {
            const item: string | undefined = frame.out[slot];
            const bad = item?.includes("✗") ?? false;
            return (
              <li key={slot} className={`rounded-md border px-2 py-1.5 text-center font-mono ${item ? (bad ? "border-red-500/70 text-foreground" : "border-primary text-foreground") : "border-dashed border-border text-muted-foreground"}`}>
                {item ? `${slot + 1}. ${item}` : `${slot + 1}. —`}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export default function BestHeadsViz() {
  return (
    <SceneShell
      eyebrow="BestTransactions iterator"
      title="사람마다 맨 앞 거래 하나씩만 비교한다"
      description="기본 수수료가 내려가 T7도 실행할 수 있다고 하자. T7과 T4의 팁 순서는 설명을 위한 예다."
      ariaLabel="각 발신자의 앞 거래부터 비교하고 다음 순번을 후보로 올린다. 앞 거래가 거절되면 뒤에 딸린 거래도 건너뛴다."
      scenes={SCENES}
      render={(active) => <BestHeadsFigure active={active} />}
    />
  );
}
