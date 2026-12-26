import VizFrame from "@/components/viz/VizFrame";
import { RecurrentSceneControls } from "./RecurrentVizControls";
import { useRecurrentScenes } from "./useRecurrentScenes";

const SCENES = [
  { label: "역방향 합산", note: "같은 W를 세 시점에 썼다. 각각 기울기에 2, −1, 3을 보탰다고 가정하면 한 번 갱신할 때 쓸 기울기는 ∂L/∂W=4다." },
  { label: "야코비안 배율", note: "이전 상태로 기울기를 한 칸 전달할 때마다 0.5를 곱한다고 하자. 열 번 거치면 원래 크기의 약 0.00098만 남는다." },
  { label: "detach 경계", note: "h₁₂₈은 다음 구간으로 넘긴다. detach를 적용하면 이전 구간의 계산으로 돌아가는 미분 경로가 끊긴다." },
] as const;

export default function BPTTLearningFlowViz() {
  const scenes = useRecurrentScenes(SCENES.length);
  return <VizFrame eyebrow="거꾸로 읽는 시간축" title="상태는 앞으로, 기울기는 뒤로 흐른다" description="같은 가중치에 더할 기여분, 야코비안을 곱할 때의 배율, 구간 사이에 값을 넘길 때 미분이 멈추는 곳을 차례로 본다." note="클리핑은 너무 큰 기울기를 줄인다. 멀리서 온 작은 기울기를 키우는 기능은 없다.">
    <div id={scenes.playbackId} data-viz-canvas tabIndex={0} role="group" aria-label="세 시점의 기울기 합과 절단 경계" onKeyDown={scenes.onKeyDown} className="overflow-hidden outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary">
      <SceneIndex active={scenes.active} />
      <div className="grid min-h-72 place-items-center border border-primary bg-primary/[.05] px-3 py-5">
        {scenes.active === 0 ? <GradientSum /> : null}
        {scenes.active === 1 ? <JacobianScale /> : null}
        {scenes.active === 2 ? <DetachBoundary /> : null}
        <p aria-live="polite" className="mt-5 max-w-2xl text-center text-xs leading-5 text-muted-foreground">{SCENES[scenes.active].note}</p>
      </div>
      <ol className="sr-only">{SCENES.map((scene, index) => <li key={scene.label}>{index + 1}. {scene.label}: {scene.note}</li>)}</ol>
      <RecurrentSceneControls {...scenes} labels={SCENES.map((scene) => scene.label)} />
    </div>
  </VizFrame>;
}

function SceneIndex({ active }: { active: number }) {
  return <div className="mb-3 grid grid-cols-3 gap-px bg-border p-px">{SCENES.map((scene, index) => <div key={scene.label} className={`bg-background px-1 py-2 text-center ${index === active ? "text-primary" : "text-muted-foreground"}`}><span className="font-mono text-[9px]">0{index + 1}</span><strong className="mt-1 block break-keep text-[10px]">{scene.label}</strong></div>)}</div>;
}

function GradientSum() {
  return <div className="w-full max-w-2xl"><div className="grid grid-cols-3 gap-px bg-border p-px text-center">{["t₁ · +2", "t₂ · −1", "t₃ · +3"].map((value) => <div key={value} className="bg-background px-2 py-5 font-mono text-sm font-bold">{value}</div>)}</div><p className="mt-5 border-l-2 border-primary pl-4 font-mono text-sm font-bold">∂L/∂W = 2 − 1 + 3 = <span className="text-primary">4</span></p></div>;
}

function JacobianScale() {
  const values = [["0.5¹", ".5"], ["0.5²", ".25"], ["0.5⁵", "0.03125"], ["0.5¹⁰", "≈0.00098"]] as const;
  return <div className="grid w-full grid-cols-2 gap-px bg-border p-px sm:grid-cols-4">{values.map(([power, value]) => <div key={power} className="bg-background px-2 py-5 text-center"><p className="font-mono text-sm font-bold">{power}</p><p className="mt-2 font-mono text-xs text-primary">{value}</p></div>)}</div>;
}

function DetachBoundary() {
  return <div className="grid w-full gap-3 sm:grid-cols-[1fr_auto_1fr]"><div className="border border-border bg-background p-5 text-center"><p className="font-bold">구간 A</p><p className="mt-2 font-mono text-xs">h₀ … h₁₂₈</p></div><div className="flex flex-col items-center justify-center"><span className="text-primary">상태 전달</span><span className="my-2 h-8 border-l border-dashed border-rose-500"/><span className="text-xs text-rose-600">미분 중단</span></div><div className="border border-border bg-background p-5 text-center"><p className="font-bold">구간 B</p><p className="mt-2 font-mono text-xs">detach(h₁₂₈) …</p></div></div>;
}
