import SceneShell from "./SceneShell";

/**
 * 본문 대응: #mconnection ExplainedFormula — 두 pending channel의 R/p 비교.
 * consensus R=2000·p=10 → 200, mempool R=600·p=5 → 120 → mempool 선택.
 * mempool이 400 bytes 전송 → R=1000 → 200(같아짐). 0.8 감쇠 → 1600/10=160, 800/5=160.
 */
const SCALE = 220;

const SCENES = [
  {
    label: "비율 비교",
    summary: "200 대 120 → mempool",
    consensus: 2000,
    mempool: 600,
    pick: "mempool",
    note: "합의 채널(consensus)은 우선순위가 10으로 더 높지만 최근 전송량 R도 2,000으로 많다. 합의 채널은 2000/10=200, 거래 채널(mempool)은 600/5=120이다. 이번에는 값이 120으로 작은 거래 채널에서 패킷을 보낸다.",
  },
  {
    label: "보낸 만큼 증가",
    summary: "600 + 400 = 1000 → 200",
    consensus: 2000,
    mempool: 1000,
    pick: "tie",
    note: "거래 채널에서 400바이트를 더 보내면 R은 1,000이 된다. 1000/5=200으로 합의 채널과 값이 같다. 이때는 채널 목록을 앞에서부터 훑어 보낼 자료가 있는 두 후보 중 먼저 만난 쪽을 고른다.",
  },
  {
    label: "주기적 감쇠",
    summary: "×0.8 → 160 대 160",
    consensus: 1600,
    mempool: 800,
    pick: "tie",
    note: "updateStats는 모든 R을 0.8배로 줄인다. 합의 채널은 2000→1600, 거래 채널은 1000→800으로 바뀌어 두 비율 모두 160이 된다. 예전 전송량의 영향은 작아져도 상대적인 가중치는 그대로다. 비율로 정할 수 있는 것은 차례까지다. 대역폭이나 지연 시간은 보장하지 않는다.",
  },
] as const;

function Row({ name, r, p, chosen, tie }: { name: string; r: number; p: number; chosen: boolean; tie: boolean }) {
  const ratio = r / p;
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-3 text-xs sm:grid-cols-[7rem_minmax(0,1fr)] sm:text-sm">
      <div className="min-w-0">
        <span className={`block font-bold ${chosen ? "text-primary" : ""}`}>{name}</span>
        <span className="block font-mono text-muted-foreground">p = {p}</span>
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <div className="h-4 min-w-0 flex-1 rounded-sm bg-muted/40">
            <div
              className="h-full rounded-sm transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${(ratio / SCALE) * 100}%`, backgroundColor: chosen ? "#2563eb" : "#94a3b8" }}
            />
          </div>
          <span className="w-12 shrink-0 text-right font-mono font-bold">{ratio}</span>
        </div>
        <span className="mt-1 block font-mono text-muted-foreground">
          R {r.toLocaleString("en-US")} ÷ p {p} = {ratio}
          {chosen && !tie ? " · 선택" : ""}
          {tie ? " · 동률" : ""}
        </span>
      </div>
    </div>
  );
}

export default function ChannelSchedulerViz() {
  return (
    <SceneShell
      eyebrow="Channel 선택"
      title="우선순위가 10인 합의 채널이 5인 거래 채널에 차례를 내주는 이유"
      description="R은 채널이 프레임에 쓴 바이트 수를 쌓아 두되 주기적으로 줄인 최근 전송량이다. p는 ChannelDescriptor의 우선순위다. 본문의 예에서 R/p를 막대 길이로 그렸다. 더 짧은 쪽이 다음 패킷을 보낸다."
      ariaLabel="consensus와 mempool channel의 R 나누기 p 비교와 전송, 감쇠 뒤의 변화"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const tie = scene.pick === "tie";
        return (
          <div className="space-y-4">
            <Row name="consensus" r={scene.consensus} p={10} chosen={false} tie={tie} />
            <Row name="mempool 0x30" r={scene.mempool} p={5} chosen={scene.pick === "mempool"} tie={tie} />
            <p className="text-xs text-muted-foreground">막대 끝 = R/p · 축 0–{SCALE}</p>
          </div>
        );
      }}
    />
  );
}
