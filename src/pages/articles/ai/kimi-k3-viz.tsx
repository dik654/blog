import { NodeBox, StoryShell } from "./kimi-k3-shared";
import { useStory } from "./useKimiStory";
import { StableSceneStack } from "@/components/viz/StableSceneStack";

const arrow = <span aria-hidden className="text-center text-xl text-muted-foreground">→</span>;

/** md 미만에서는 네 칸을 세로로 쌓으면 frame이 viewport보다 길어지므로 ㄹ자 2×2로 접는다. */
function FlowArrow({ mobile, className }: { mobile: "→" | "↓" | "←"; className: string }) {
  return (
    <span aria-hidden className={`self-center text-center text-base leading-5 text-muted-foreground md:self-auto md:text-xl md:leading-7 ${className}`}>
      <span className="md:hidden">{mobile}</span>
      <span className="hidden md:inline">→</span>
    </span>
  );
}

const AXIS_NOTES = [
  "처음에는 입력 한 줄만 놓고, KDA·AttnRes·MoE는 아직 섞지 않는다.",
  "Sequence 축에서는 긴 token history를 어떤 상태로 보관할지, 언제 원문을 다시 볼지를 정한다.",
  "93층을 지날 때 직전 층만 받을 것인가, 앞선 block을 골라 읽을 것인가? Depth 축의 질문이다.",
  "Width 축은 896개 expert의 계산 폭과 배정 불균형을 다루며, 세 축을 합친 것이 K3다.",
] as const;

export function KimiAxisViz() {
  const story = useStory(4);
  const labels = ["입력", "sequence", "depth", "width"] as const;
  return (
    <StoryShell title="K3는 세 축의 병목을 따로 바꾼다" subtitle="용어를 한 장면에 다 쏟지 않고 token 흐름에 sequence·depth·width 변경을 한 축씩 붙인다." labels={labels} {...story}>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-stretch gap-x-2 gap-y-1 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:gap-3">
        <div className="col-start-1 row-start-1 grid md:col-auto md:row-auto">
          <NodeBox active title="Token stream" detail="입력 순서와 현재 residual state" />
        </div>
        <FlowArrow mobile="→" className="col-start-2 row-start-1 md:col-auto md:row-auto" />
        <div className="col-start-3 row-start-1 grid md:col-auto md:row-auto">
          <NodeBox active={story.step >= 1} tone="sequence" title="Sequence mixer" detail="KDA로 압축하고 MLA로 직접 조회" />
        </div>
        <FlowArrow mobile="↓" className="col-start-3 row-start-2 md:col-auto md:row-auto" />
        <div className="col-start-3 row-start-3 grid md:col-auto md:row-auto">
          <NodeBox active={story.step >= 2} tone="depth" title="Depth routing" detail="이전 block 중 지금 읽을 source 선택" />
        </div>
        <FlowArrow mobile="←" className="col-start-2 row-start-3 md:col-auto md:row-auto" />
        <div className="col-start-1 row-start-3 grid md:col-auto md:row-auto">
          <NodeBox active={story.step >= 3} tone="width" title="Latent MoE" detail="전문가 계산만 작은 latent width에서 수행" />
        </div>
      </div>
      <StableSceneStack
        active={story.step}
        className="mt-4 md:mt-5"
        scenes={AXIS_NOTES.map((note) => (
          <div key={note} className="border-l border-primary pl-4 text-sm leading-6 md:leading-7">
            {note}
          </div>
        ))}
      />
    </StoryShell>
  );
}

export function SequenceMixerViz() {
  const story = useStory(4);
  const labels = ["기억 유지", "오차 수정", "현재 읽기", "MLA 보강"] as const;
  return (
    <StoryShell title="고정 state가 기억을 고치고, MLA가 원문 조회를 보강한다" subtitle="KDA 한 step의 retain→correct→read를 먼저 본 다음 3:1 hybrid schedule을 짠다." labels={labels} {...story}>
      <div className="grid min-w-0 gap-3 md:grid-cols-3">
        <NodeBox active={story.step >= 0} tone="sequence" title="① Retain" detail="이전 state Sₜ₋₁를 decay α로 남김" />
        <NodeBox active={story.step >= 1} tone="sequence" title="② Correct" detail="현재 key에서 틀린 예측만 β만큼 수정" />
        <NodeBox active={story.step >= 2} tone="sequence" title="③ Read" detail="현재 query qₜ로 고정 state를 읽음" />
      </div>
      <div className={`mt-5 grid gap-2 transition-opacity duration-500 sm:grid-cols-4 ${story.step >= 3 ? "opacity-100" : "opacity-30"}`}>
        {['KDA','KDA','KDA','Gated MLA'].map((name, index) => (
          <div key={`${name}-${index}`} className={`border p-3 text-center text-xs font-black ${name === 'Gated MLA' ? 'border-blue-500/60 bg-blue-500/10' : 'border-cyan-500/50 bg-cyan-500/10'}`}>{name}</div>
        ))}
      </div>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">{[
        "α는 과거를 다 지우지 않고 이번 step까지 얼마를 남길지 정하는 비율이다.",
        "Delta는 새 value를 덧칠하지 않는다. state가 이미 예측한 값과의 오차를 고친다.",
        "qₜ가 지금 필요한 방향만 state에서 꺼내는 것이라서, 과거 token 원문이 그대로 남지는 않는다.",
        "세 KDA 뒤에서 MLA가 causal token memory를 직접 조회하며, K3는 이 block을 23번 두고 MLA 하나를 끝에 더 둔다.",
      ][story.step]}</p>
    </StoryShell>
  );
}

export function DepthRoutingViz() {
  const story = useStory(4);
  const labels = ["직전 층", "source 저장", "weight 계산", "block 제한"] as const;
  return (
    <StoryShell title="Residual depth를 한 줄에서 선택 가능한 source graph로 바꾼다" subtitle="Token attention이 아니다. 층 깊이 사이에서 어떤 representation을 다음 input으로 쓸지 고른다." labels={labels} {...story}>
      <div className="grid min-w-0 gap-4 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-2">
          {['embedding','block 1','block 2','current block'].map((name, index) => (
            <div key={name} className={`border px-4 py-3 text-sm transition-all duration-500 ${index <= story.step ? 'border-violet-500/50 bg-violet-500/10 opacity-100' : 'border-border opacity-30'}`}>
              <span className="font-black">{name}</span><span className="float-right font-mono text-xs">source {index}</span>
            </div>
          ))}
        </div>
        <div className="flex min-h-48 items-center justify-center border border-border p-5">
          <div className="w-full max-w-sm space-y-3 text-center">
            <div className="border border-primary/60 bg-primary/10 p-4 font-black">현재 layer의 pseudo-query</div>
            <div className="text-xl">↓</div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {[0.5,0.3,0.2].map((weight) => <div key={weight} className="border border-violet-500/50 p-3 font-mono">{weight}</div>)}
            </div>
            <p className="text-xs leading-5 text-muted-foreground">source key와 견줘 얻은 weight로 value를 섞은 것이 다음 layer input이다.</p>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-7 text-muted-foreground">{[
        "표준 residual에서는 직전 state가 기본 통로다.",
        "Full AttnRes는 embedding과 모든 이전 layer를 source로 저장할 수 있다.",
        "현재 layer가 pseudo-query를 내면 source key score를 softmax해 value를 가중합한다.",
        "K3는 최대 12층씩 block으로 묶기 때문에, 93개 layer source 대신 8개 block source와 embedding만 오래 들고 있다.",
      ][story.step]}</p>
    </StoryShell>
  );
}

export function LatentMoeViz() {
  const story = useStory(4);
  const labels = ["폭 축소", "expert 선택", "안정화", "폭 복원"] as const;
  return (
    <StoryShell title="전문가 계산 폭을 줄이고, 선택·활성값·부하를 따로 안정화한다" subtitle="LatentMoE를 한 단어로 외우지 말고 down projection부터 output 합성까지 따라가 보자." labels={labels} {...story}>
      <div className="grid min-w-0 items-center gap-3 md:grid-cols-[1fr_auto_0.7fr_auto_1.2fr_auto_0.7fr_auto_1fr]">
        <NodeBox active title="x · 7,168" detail="full-width residual" />{arrow}
        <NodeBox active={story.step >= 0} tone="width" title="3,584" detail="Wdown latent" />{arrow}
        <div className={`grid grid-cols-4 gap-1 transition-opacity ${story.step >= 1 ? 'opacity-100' : 'opacity-30'}`}>
          {Array.from({length:8},(_,i)=><div key={i} className={`border p-2 text-center text-[10px] ${i < 3 ? 'border-amber-500 bg-amber-500/15 font-black' : 'border-border'}`}>E{i+1}</div>)}
        </div>{arrow}
        <NodeBox active={story.step >= 2} tone="width" title="RMSNorm" detail="selected output scale" />{arrow}
        <NodeBox active={story.step >= 3} title="y · 7,168" detail="Wup + shared experts" />
      </div>
      <p className="mt-5 text-sm leading-7 text-muted-foreground">{[
        "Wdown은 routed expert가 처리할 feature 폭을 7,168에서 3,584로 줄인다. shared expert는 full width에 남는다.",
        "Router는 896개 중 16개를 고른다. Quantile bias가 다음 batch의 dispatch를 고르는 데 쓰이는 반면 mixture weight는 raw score에서 계산한다.",
        "SiTU-GLU가 gate와 value branch를 각각 부드럽게 cap하면, RMSNorm이 선택된 expert 합의 scale을 정리한다.",
        "Wup이 latent output을 7,168로 되돌리고 full-width shared expert 결과와 합친다. 그러니 compute가 정확히 절반이라는 뜻은 아니다.",
      ][story.step]}</p>
    </StoryShell>
  );
}
