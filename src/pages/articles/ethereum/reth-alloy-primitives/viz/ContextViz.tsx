import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "입력 고정",
  "필드 인코딩",
  "목록 완성",
  "정확히 복원",
  "해시 계산",
  "주소 선택",
] as const;

const NOTES = [
  "앨로이 1.6.1 문서의 예시다. 보내는 주소는 20바이트의 Address이고 순번은 u64 값 1이다.",
  "주소 앞에 길이가 20바이트라는 표시인 0x94를 붙인다. 순번 1은 0x01 한 바이트로 적는다.",
  "두 필드는 합쳐서 22바이트다. 짧은 RLP 목록을 나타내는 0xd6을 앞에 붙이면 전체 길이는 23바이트다.",
  "alloy-rlp 0.3.16의 decode_exact는 두 값을 읽고 남은 바이트가 0인지 확인한다. 뒤에 0x00이 붙으면 실패한다.",
  "이 23바이트를 Keccak-256에 넣고 32바이트의 B256을 받는다. SHA3-256과는 구분해 쓴다.",
  "결과의 마지막 20바이트가 새 주소다. 중간에 한 바이트라도 다르면 해시 결과와 주소도 달라질 수 있다.",
] as const;

const STEPS = [
  ["입력", "Address · nonce"],
  ["필드", "94… · 01"],
  ["RLP", "d6…01"],
  ["복원", "남은 바이트 0"],
  ["Keccak", "32바이트"],
  ["주소", "마지막 20바이트"],
] as const;

const SENDER = "b20a608c624ca5003905aa834de7156c68b2e1d0";
const RLP = `d694${SENDER}01`;
const DIGEST = "c71d864bc265f58febf32269e33c6e89e69d085897f98e92b06ebd541d1daa99";
const CREATED = "e33c6e89e69d085897f98e92b06ebd541d1daa99";

const SNAPSHOTS = [
  { kind: "Address + u64", bytes: "아직 만들지 않음", check: "폭 확인", result: "입력 의미 고정" },
  { kind: "RLP 필드 2개", bytes: `94${SENDER} · 01`, check: "20B + 1B", result: "각 필드를 표준 형식으로 씀" },
  { kind: "RLP 목록", bytes: RLP, check: "23바이트", result: "해시 함수에 넣을 값" },
  { kind: "Address + u64", bytes: RLP, check: "남은 바이트 0", result: "원래 값과 일치" },
  { kind: "B256", bytes: DIGEST, check: "Keccak-256", result: "32바이트 결과" },
  { kind: "Address", bytes: CREATED, check: "digest[12..32]", result: "계약 주소 확정" },
] as const;

export default function ContextViz() {
  const scenes = useAnimatedScenes(SCENES.length, 5600, { loop: false });
  const active = scenes.active;
  const snapshot = SNAPSHOTS[active];

  return (
    <VizFrame
      eyebrow="한 값의 이동 · 타입 → 바이트 → 해시"
      title="보내는 주소와 순번 1이 어떻게 새 계약 주소가 될까?"
      description="앨로이 1.6.1의 CREATE 예시를 순서대로 보여 준다. 재생을 누르면 시작하고 마지막 장면에서 멈춘다."
      note="입력과 결과는 앨로이 1.6.1의 address.rs에 나오는 공식 예시다. 같은 값으로 RLP 목록을 만들고 Keccak-256 결과까지 확인했다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-reth-alloy-scene={active}
        tabIndex={0}
        role="group"
        aria-label="보내는 주소와 순번을 RLP로 적고 해시 함수에 넣어 새 계약 주소를 얻는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div
          className="grid grid-cols-[minmax(0,1fr)_4.5rem] gap-px bg-border p-px"
          aria-label="고정 입력"
        >
          <div className="min-w-0 bg-background px-3 py-2.5">
            <p className="text-[9px] font-bold text-muted-foreground">보내는 주소 · 20바이트</p>
            <p className="mt-1 break-all font-mono text-[10px] font-bold leading-4 sm:text-xs">0x{SENDER}</p>
          </div>
          <div className="min-w-0 bg-background px-2 py-2.5 text-center">
            <p className="text-[9px] font-bold text-muted-foreground">nonce</p>
            <p className="mt-1 font-mono text-sm font-black">1</p>
          </div>
        </div>

        <div
          className="mt-3 grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6"
          aria-label="주소를 만드는 여섯 단계"
        >
          {STEPS.map(([label, detail], index) => {
            const passed = index < active;
            const current = index === active;
            return (
              <div
                key={label}
                className={`min-w-0 bg-background px-2 py-2.5 ${current ? "text-foreground" : "text-muted-foreground"}`}
              >
                <span className={`mb-2 block h-1 w-7 ${current ? "bg-primary" : passed ? "bg-primary/35" : "bg-border"}`} />
                <strong className="block break-keep text-xs">{label}</strong>
                <span className="mt-1 hidden break-keep text-[10px] leading-4 sm:block">{detail}</span>
              </div>
            );
          })}
        </div>

        <div
          className="mt-3 grid gap-px bg-border p-px sm:grid-cols-[7rem_minmax(0,1fr)]"
          aria-label="현재 장면의 값과 바이트"
        >
          <div className="min-w-0 bg-background px-3 py-3">
            <p className="text-[9px] font-bold text-muted-foreground">현재 타입</p>
            <p className="mt-1 break-keep text-xs font-black leading-5">{snapshot.kind}</p>
          </div>
          <div className="min-w-0 bg-background px-3 py-3">
            <p className="text-[9px] font-bold text-muted-foreground">현재 바이트</p>
            <p className="mt-1 break-all font-mono text-[10px] font-bold leading-4 sm:text-xs sm:leading-5">{snapshot.bytes}</p>
          </div>
          <div className="min-w-0 bg-background px-3 py-3">
            <p className="text-[9px] font-bold text-muted-foreground">검사</p>
            <p className="mt-1 break-keep text-xs font-black leading-5">{snapshot.check}</p>
          </div>
          <div className="min-w-0 bg-background px-3 py-3">
            <p className="text-[9px] font-bold text-muted-foreground">이 단계의 결론</p>
            <p className="mt-1 break-keep text-xs font-black leading-5">{snapshot.result}</p>
          </div>
        </div>

        <p
          data-scene-note
          className="mt-3 min-h-20 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-16 sm:pl-4 sm:text-sm sm:leading-6"
        >
          {NOTES[active]}
        </p>

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["입력", "필드", "목록", "복원", "해시", "주소"]}
          playLabel="주소 생성 과정 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
