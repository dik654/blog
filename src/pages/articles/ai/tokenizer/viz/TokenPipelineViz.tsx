import { useState } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import "./token-pipeline.css";

const source = "Ａ각!";
const normalized = source.normalize("NFKC");
// 이 예에서만 정규화한 문자마다 경계를 둔다. 각 번호는 예시 어휘표에서 찾는다.
const vocabulary: Record<string, number> = { A: 10, 각: 20, "!": 30 };
const pieces = Array.from(normalized, (text) => ({ text, id: vocabulary[text] }));
const bos = 1;
const eos = 2;
const stages = [
  { label: "원문", rule: "입력한 문자열을 그대로 읽는다.", value: source },
  { label: "정규화", rule: "NFKC로 전각 Ａ를 A로 바꾼다.", value: normalized },
  { label: "경계", rule: "이 예에서는 영문자와 한글 사이, 느낌표 앞에서 나눈다.", value: pieces.map(p => `[${p.text}]`).join(" ") },
  { label: "번호 찾기", rule: "어휘표에서 세 조각의 토큰 번호를 찾는다.", value: pieces.map(p => `${p.text}:${p.id}`).join(" · ") },
  { label: "완성", rule: "맨 앞에 시작 번호 1(BOS), 맨 뒤에 끝 번호 2(EOS)를 붙인다.", value: `[${[bos, ...pieces.map(p => p.id), eos].join(", ")}]` },
] as const;
const labels = stages.map(stage => stage.label);
// 처음에는 표 전체를 보여 준다. 재생을 시작한 뒤에는 직접 단계를 옮겨도 다음 답을 가린다.
const prompts = ["", "Ａ는 어떻게 바뀔까?", "어디서 나눌까?", "몇 번일까?", "양 끝에는?"];

// 각 조각의 글자와 번호는 같은 칸에 계속 둔다. 경계를 벌린 뒤 글자를 위로 올려
// 번호를 놓고, 세 번호 사이의 간격만 좁혀 양 끝의 특수 토큰이 들어올 자리를 만든다.
function TokenStrip({ step, playing }: { step: number; playing: boolean }) {
  return (
    <div className="token-strip" aria-hidden="true" data-step={step} data-playing={playing || undefined}>
      <div className="token-strip-track">
        <span className="token-end"><small>BOS</small><b>{bos}</b></span>
        {pieces.map(({ text, id }, index) => (
          <span className="token-piece" key={text}>
            <span className="token-letter">
              {index === 0 ? <><span>{source[0]}</span><span>{text}</span></> : text}
            </span>
            <b>{id}</b>
          </span>
        ))}
        <span className="token-end"><small>EOS</small><b>{eos}</b></span>
      </div>
    </div>
  );
}

export default function TokenPipelineViz() {
  const controls = useAnimatedScenes(stages.length, 4200, { loop: false, scenesStacked: true, pauseWithinScene: true });

  const [guided, setGuided] = useState(false);
  if (controls.inProgress && !guided) setGuided(true);

  return (
    <VizFrame
      className="token-pipeline-frame viz-room-for-steps max-sm:max-h-[min(29rem,calc(100svh-5rem))]! sm:max-h-[min(36rem,calc(100svh-5rem))]!"
      eyebrow="하나의 입력을 끝까지 추적"
      title="‘Ａ각!’ → 토큰 번호 다섯 개"
      description="세 조각의 번호를 찾은 뒤 시작 번호와 끝 번호를 어느 자리에 붙일까?"
      note="번호와 규칙은 예시다. 배포할 때는 토크나이저와 모델 체크포인트의 버전을 함께 고정한다."
    >
      <div
        id={controls.playbackId}
        data-viz="token-pipeline"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="입력 ‘Ａ각!’을 토큰 번호로 바꾸는 다섯 단계"
        onKeyDown={controls.onKeyDown}
        onFocus={(event) => {
          // Tab으로 조작부에 들어가면 브라우저가 버튼만 화면 중앙에 놓기도 한다.
          // 그림 전체가 들어갈 때만 입력과 조작부를 함께 보여 준다.
          if (!event.target.matches("[data-viz-mobile-controls] button:focus-visible")) return;
          const canvas = event.currentTarget.parentElement?.getBoundingClientRect();
          const bar = document.querySelector("[data-site-header]")?.getBoundingClientRect().bottom ?? 0;
          if (!canvas || canvas.height > window.innerHeight - bar) return;
          if (canvas.top < bar || canvas.bottom > window.innerHeight) {
            window.scrollBy({ top: (canvas.top + canvas.bottom - bar - window.innerHeight) / 2, behavior: "instant" });
          }
        }}
        className="min-w-0 outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className="token-process" data-viz-live-only>
          <TokenStrip step={controls.active} playing={controls.inProgress} />
          <div data-pipeline-stages>
            {stages.map((stage, index) => {
              const selected = index === controls.active;
              const pending = guided && index > controls.active;
              const detail = pending ? prompts[index] : stage.value;
              const Value = selected ? "output" : "span";
              return (
                <button
                  type="button"
                  key={stage.label}
                  onClick={() => controls.setActive(index)}
                  aria-label={`${index + 1}단계 ${stage.label}, ${detail}`}
                  data-pending={pending || undefined}
                  aria-pressed={selected}
                >
                  <span>{index + 1}</span>
                  <strong>{stage.label}</strong>
                  <Value>{detail}</Value>
                </button>
              );
            })}
          </div>
          <StableSceneStack
            active={controls.active}
            className="token-explanation"
            scenes={stages.map((stage, index) => (
              <p key={stage.label} data-pipeline-rule={index === controls.active ? "" : undefined}>
                {stage.rule}
              </p>
            ))}
          />
        </div>
        <AnimatedSceneControls labels={labels} {...controls} playLabel="과정 재생" />
        <StaticSceneList labels={labels} notes={stages.map(stage => `${stage.value} — ${stage.rule}`)} />
      </div>
    </VizFrame>
  );
}
