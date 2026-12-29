import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["전체", "Route", "State ID", "Root", "State", "Metadata", "JSON", "Reorg 경계"] as const;

const NOTES = [
  "HTTP 요청 하나가 Go ServeMux의 GET route, middleware, GetStateRoot handler, state lookup, metadata 판정을 차례로 지나 JSON 응답이 된다. 이 REST 경로는 따로 등록된 gRPC server를 지나지 않는다.",
  "Service는 GET /eth/v1/beacon/states/{state_id}/root를 GetStateRoot에 바로 연결한다. 이 endpoint에는 JSON Accept와 압축 인코딩 middleware가 걸리고, 요청 수·지연·오류도 잰다.",
  "head는 node가 지금 canonical head라고 보는 대상을 이름으로 가리키는 값이다. Stater는 head·genesis·finalized·justified·slot·state root를 저마다 다른 lookup 경로로 푼다.",
  "StateRoot(head)는 HeadBlock을 읽어 block header의 state_root를 돌려준다. 이 값은 BeaconState의 SSZ HashTreeRoot이며 block root와는 다르다.",
  "Handler는 metadata를 만들려고 State(head)를 다시 호출한다. head 경로가 돌려주는 HeadState 안의 latest block header가 finalized 판정에 쓸 block root의 재료다.",
  "execution_optimistic은 head의 지금 optimistic mode를 다시 묻는다. finalized는 BeaconState의 latest block header를 hash해 얻은 block root를 FinalizationFetcher에 넘겨 계산한다.",
  "응답에는 data.root, execution_optimistic, finalized 세 field를 JSON으로 담는다. 이 endpoint의 v4.0.0 OpenAPI와 Prysm route는 SSZ 응답 없이 application/json만 정의한다.",
  "Source에서 StateRoot(head), State(head), IsOptimistic(head)는 snapshot token 하나로 묶이지 않고 따로 호출된다. 그 사이에 reorg가 나면 A의 state root와 B의 state·metadata가 섞일 수 있는지 테스트해야 한다. 실제로 재현한 결과는 아니다.",
] as const;

const RECEIPTS = [
  "HTTP GET → ServeMux → handler → lookup → metadata → JSON",
  "GET route · JSON Accept · metrics wrapper",
  "head | genesis | finalized | justified | slot | state root",
  "HeadBlock(A).state_root = state root Sₐ",
  "HeadState(A) → latest block header",
  "optimistic(state ID) · finalized(block root)",
  "{data.root, execution_optimistic, finalized}",
  "A→B reorg 사이에 head를 여러 번 해석 · 아직 재지 않은 검증 대상",
] as const;

function Cell({ label, value, detail, active, muted }: { label: string; value: string; detail: string; active?: boolean; muted?: boolean }) {
  return (
    <div className={`min-w-0 bg-background p-1.5 sm:p-2 ${active ? "ring-2 ring-inset ring-primary" : ""} ${muted ? "opacity-35" : ""}`}>
      <span className="block break-keep text-[7px] font-bold leading-3 text-muted-foreground sm:text-[9px]">{label}</span>
      <strong className={`mt-0.5 block break-keep text-[9px] leading-[0.85rem] sm:mt-1 sm:text-xs sm:leading-4 ${active ? "text-primary" : ""}`}>{value}</strong>
      <span className="mt-1 hidden break-keep text-[9px] leading-4 text-muted-foreground sm:block">{detail}</span>
    </div>
  );
}

function Flow({ active }: { active: number }) {
  const reorg = active === 7;
  return (
    <div aria-label="Beacon API state root 요청이 route와 조회 함수를 거쳐 JSON이 되는 과정">
      <div className="grid grid-cols-3 gap-px bg-border p-px">
        <Cell label="CLIENT" value="GET …/states/head/root" detail="Accept: application/json" active={active === 0 || active === 1} />
        <Cell label="GO SERVEMUX" value="GET route match" detail="REST route를 바로 등록" active={active === 1} />
        <Cell label="MIDDLEWARE" value="Accept · Encoding · Metrics" detail="요청 수·지연·오류" active={active === 1} />
      </div>

      <div className="mt-px grid grid-cols-[0.75fr_1.25fr] gap-px bg-border p-px">
        <Cell label="PATH VALUE" value="state_id = head" detail="지금 보는 대상의 이름" active={active === 2 || reorg} />
        <Cell label="GETSTATEROOT HANDLER" value="Root → State → metadata → JSON" detail="어디서든 오류면 바로 반환" active={active === 0 || active === 6} />
      </div>

      <div className="mt-px grid grid-cols-3 gap-px bg-border p-px">
        <Cell label="STATE ROOT LOOKUP" value={reorg ? "HeadBlock A → Sₐ" : "HeadBlock A → Sₐ"} detail="block header의 state_root" active={active === 3 || reorg} />
        <Cell label="STATE LOOKUP" value={reorg ? "HeadState B" : "HeadState A"} detail="BeaconState 객체" active={active === 4 || reorg} />
        <Cell label="OPTIMISTIC LOOKUP" value={reorg ? "current head B" : "current head A"} detail="head mode를 다시 확인" active={active === 5 || reorg} />
      </div>

      <div className="mt-px grid grid-cols-3 gap-px bg-border p-px">
        <Cell label="STATE ROOT" value={reorg ? "Sₐ" : "Sₐ"} detail="BeaconState HashTreeRoot" active={active === 3 || active === 6 || reorg} />
        <Cell label="BLOCK ROOT" value={reorg ? "Bᵦ from state B" : "Bₐ from state A"} detail="latest header HashTreeRoot" active={active === 5 || reorg} />
        <Cell label="FINALITY" value={reorg ? "IsFinalized(Bᵦ)" : "IsFinalized(Bₐ)"} detail="state root가 아니라 block root 기준" active={active === 5 || reorg} />
      </div>

      <div className="mt-px grid grid-cols-3 gap-px bg-border p-px">
        <Cell label="data.root" value={reorg ? "Sₐ" : "Sₐ"} detail="0x로 시작하는 root" active={active === 6 || reorg} />
        <Cell label="execution_optimistic" value="false" detail="설명용 정상 응답" active={active === 6 || active === 5 || reorg} />
        <Cell label="finalized" value="false" detail={reorg ? "Bᵦ 기준" : "Bₐ 기준"} active={active === 6 || active === 5 || reorg} />
      </div>
    </div>
  );
}

export default function PrysmBeaconAPIFlowViz() {
  const scenes = useAnimatedScenes(SCENES.length, 15000, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="개념 경로 · Prysm v7.3.1"
      title="state-root 응답의 조회 경로"
      description="GET /eth/v1/beacon/states/head/root 요청을 JSON 응답까지 따라간다."
      note="A·B와 줄여 적은 root는 설명용이다. 호출 순서와 응답 field는 Prysm v7.3.1 commit 96d418cd와 Beacon APIs v4.0.0에서 확인했다."
      canvasClassName="p-1.5 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-prysm-beacon-api-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Beacon API state root 요청의 여덟 장면"
        onKeyDown={scenes.onKeyDown}
        className="scroll-mt-20 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div data-viz-scene-stage>
          <div className="overflow-x-auto" aria-label="Beacon API 요청의 여덟 장면">
            <div className="grid min-w-[352px] grid-cols-8 gap-px bg-border p-px lg:min-w-0">
              {SCENES.map((scene, index) => (
                <button
                  type="button"
                  key={scene}
                  aria-pressed={index === active}
                  onClick={() => scenes.setActive(index)}
                  className={`min-h-11 min-w-11 bg-background px-0.5 py-1 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:min-w-0 lg:py-2 ${index === active ? "text-primary" : index < active ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span className="block font-mono text-[8px] font-black">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 hidden break-keep text-[8px] leading-3 lg:block">{scene}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-2 sm:mt-3"><Flow active={active} /></div>

          <div className="mt-2 grid min-h-[4.75rem] grid-cols-[0.5fr_1.5fr] gap-px bg-border p-px sm:mt-3 sm:min-h-[5rem] sm:grid-cols-[0.62fr_1.38fr]">
            <div className="min-w-0 bg-background p-2 sm:p-3">
              <span className="text-[9px] font-bold text-muted-foreground">현재 장면</span>
              <strong className="mt-1 block break-keep text-xs leading-5 sm:text-sm">{SCENES[active]}</strong>
            </div>
            <div className="min-w-0 bg-background p-2 sm:p-3">
              <span className="text-[9px] font-bold text-muted-foreground">확인한 경계</span>
              <strong className="mt-1 block break-keep text-[9px] leading-4 text-primary sm:text-sm sm:leading-5">{RECEIPTS[active]}</strong>
            </div>
          </div>

          <p data-scene-note className="mt-2 min-h-[5.5rem] border-l-2 border-primary/50 pl-2.5 text-[10px] leading-4 text-muted-foreground sm:mt-3 sm:min-h-[4.5rem] sm:pl-4 sm:text-sm sm:leading-6">{NOTES[active]}</p>
        </div>
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={SCENES} playLabel="재생" className="mt-0 sm:mt-4" compact />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
