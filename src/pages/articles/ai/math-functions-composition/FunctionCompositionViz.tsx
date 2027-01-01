import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import "./FunctionCompositionViz.css";

const SCENES = [
  { label: "같은 입력", note: "두 줄 모두 2에서 출발한다. g는 세 배 하고 1을 더한다. f는 제곱한다." },
  { label: "g 먼저", note: "2를 세 배 하고 1을 더하면 7이다. 이 7이 다음 함수 f의 입력이다." },
  { label: "f에 7 넣기", note: "g가 만든 7을 f에 넣는다. 7을 제곱하므로 7×7=49가 된다." },
  { label: "f 먼저", note: "이번에는 2를 먼저 제곱한다. 2×2=4이므로 g에 4를 넣는다." },
  { label: "g에 4 넣기", note: "4를 세 배 하고 1을 더하면 13이다. 순서를 바꾸니 결과가 49에서 13으로 달라졌다." },
] as const;

const LABELS = SCENES.map(scene => scene.label);
const g = (x: number) => 3 * x + 1;
const f = (u: number) => u * u;

function Operation({ name, value, stage, active }: {
  name: "f" | "g";
  value: number;
  stage: number;
  active: number;
}) {
  const done = active >= stage;
  const operand = done ? value : (name === "g" ? "x" : "u");
  const result = name === "g" ? g(value) : f(value);
  const expression = name === "g" ? `3×${operand}+1` : `${operand}×${operand}`;
  return (
    <>
      <div className="compose-operation" data-current={active === stage || undefined} data-done={done || undefined}>
        <div className="compose-call">
          <span>{name}(</span><b><span>{operand}</span></b><span>)</span>
        </div>
        <span className="compose-arrow" />
        <span className="compose-expression">{expression}</span>
      </div>
      <strong className="compose-value" data-empty={!done || undefined}>
        <span>{done ? result : null}</span>
      </strong>
    </>
  );
}

// 두 줄은 같은 입력·중간값·결과 열을 쓴다. 아래쪽 계산에서도 윗줄의 값을 남긴다.
function Paths({ active }: { active: number }) {
  const input = 2;
  return (
    <div data-viz-playback-stage className="compose-paths">
      <div className="compose-head" aria-hidden="true">
        <span>입력</span><span>중간값</span><span>결과</span>
      </div>
      <div className="compose-row" role="img" aria-label={[
        "윗줄은 2에 g를 적용한 뒤 f를 적용한다.",
        active >= 1 && "g(2)는 7이다.",
        active >= 2 && "f(7)은 49다.",
      ].filter(Boolean).join(" ")}>
        <strong className="compose-value">{input}</strong>
        <Operation name="g" value={input} stage={1} active={active} />
        <Operation name="f" value={g(input)} stage={2} active={active} />
      </div>
      <div className="compose-row" role="img" aria-label={[
        "아랫줄은 2에 f를 적용한 뒤 g를 적용한다.",
        active >= 3 && "f(2)는 4다.",
        active >= 4 && "g(4)는 13이다.",
      ].filter(Boolean).join(" ")}>
        <strong className="compose-value">{input}</strong>
        <Operation name="f" value={input} stage={3} active={active} />
        <Operation name="g" value={f(input)} stage={4} active={active} />
      </div>
    </div>
  );
}

export function OtherInputs() {
  return (
    <div className="compose-examples">
      <p>같은 두 규칙에 1과 3을 넣어도 순서에 따라 값이 달라진다.</p>
      {[1, 3].map(x => (
        <div key={x}>
          <span><b>g 다음 f</b> {x} → {g(x)} → {f(g(x))}</span>
          <span><b>f 다음 g</b> {x} → {f(x)} → {g(f(x))}</span>
        </div>
      ))}
      <p>1과 3은 여러 입력 가운데 골라 본 예다. 함수는 입력 하나에 출력 하나를 정한다. 서로 다른 입력의 출력이 같아도 된다.</p>
    </div>
  );
}

export default function FunctionCompositionViz() {
  const scenes = useAnimatedScenes(LABELS.length, 4600, { loop: false, scenesStacked: true, pauseWithinScene: true });
  return (
    <VizFrame
      className="function-composition viz-room-for-steps"
      eyebrow="함수 합성"
      title="어느 함수를 먼저 쓸까?"
    >
      <div
        id={scenes.playbackId}
        data-viz-canvas
        data-viz="function-composition"
        tabIndex={0}
        role="group"
        aria-label="함수 합성 순서 애니메이션"
        onKeyDown={scenes.onKeyDown}
        className="min-w-0 outline-none focus-visible:outline focus-visible:outline-1 focus-visible:outline-primary"
      >
        <div className="compose-live" data-viz-live-only>
          <Paths active={scenes.active} />
          <div className="compose-reading" aria-live="polite" aria-atomic="true">
            <StableSceneStack
              active={scenes.active}
              scenes={SCENES.map(({ label, note }, i) => (
                <div key={label}>
                  <h4>{i + 1}/{LABELS.length} · {label}</h4>
                  <p>{note}</p>
                </div>
              ))}
            />
          </div>
        </div>
        <AnimatedSceneControls {...scenes} labels={LABELS} controlLabels={["입력", "g 먼저", "다음 f", "f 먼저", "다음 g"]} />
        <div className="static-reading-only"><Paths active={LABELS.length - 1} /></div>
        <StaticSceneList labels={LABELS} notes={SCENES.map(scene => scene.note)} />
      </div>
    </VizFrame>
  );
}
