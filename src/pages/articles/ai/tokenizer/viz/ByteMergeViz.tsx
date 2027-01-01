import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import "./byte-merge.css";

// #bpe > #byte-level-tokenization. 병합표가 달라도 ‘안’의 바이트와 표의 좌표는 같다.
const bytes = ["EC", "95", "88"] as const;
const values = bytes.map(byte => parseInt(byte, 16));
const scenes = [
  {
    label: "출발",
    joined: 0,
    note: "‘안’을 UTF-8로 쓰면 EC 95 88이다. 처음에는 한 바이트가 한 토큰이다.",
  },
  {
    label: "첫 병합",
    joined: 1,
    note: "이 예에서는 EC와 95를 먼저 합친다고 가정한다. EC95와 88이 남는다.",
  },
  {
    label: "둘째 병합",
    joined: 2,
    note: "EC95와 88을 합치면 EC9588이 된다. 이 규칙이 없으면 두 토큰이다.",
  },
  {
    label: "규칙 비교",
    joined: 2,
    note: "두 규칙이 있으면 ‘안’은 한 토큰이다. 적용할 규칙이 하나도 없으면 EC, 95, 88 세 토큰 그대로다.",
  },
] as const;
const labels = scenes.map(scene => scene.label);

// 앞에서부터 경계를 하나씩 없앤다. 각 글자와 두 경계 모두 같은 자리에 둔다.
function ByteRow({ label, joined }: { label: string; joined: number }) {
  const groups = [bytes.slice(0, joined + 1).join(""), ...bytes.slice(joined + 1)];
  return (
    <div className="byte-row" role="img" aria-label={`${label}, ${groups.length}개 토큰, ${groups.join(", ")}`}>
      <div className="byte-result">
        <strong>{label}</strong>
        <span>토큰 {groups.length}개</span>
      </div>
      <div className="byte-strip" data-joined={joined}>
        {bytes.map(byte => <b key={byte}>{byte}</b>)}
        <i className="byte-seam" />
        <i className="byte-seam" />
      </div>
    </div>
  );
}

function ByteTable() {
  const row = Math.floor(values[0] / 16);
  const column = values[0] % 16;
  return (
    <div className="byte-reference">
      <p>16 × 16 = 256칸 <span>00~FF</span></p>
      <div className="byte-table">
        <div className="byte-map" aria-hidden="true">
          <span style={{ gridRow: row + 2, gridColumn: 1 }}>{bytes[0][0]}</span>
          <span style={{ gridRow: 1, gridColumn: column + 2 }}>{bytes[0][1]}</span>
          <div className="byte-grid">
            {Array.from({ length: 256 }, (_, value) => {
              const r = Math.floor(value / 16);
              const c = value % 16;
              const guide = (r === row && c < column) || (c === column && r < row);
              return <i key={value} data-guide={guide || undefined} data-used={values.includes(value) || undefined} />;
            })}
          </div>
        </div>
        <table aria-label="16진수 바이트의 첫 자리는 행, 둘째 자리는 열">
          <thead><tr><th scope="col">행</th><th scope="col">열</th><th scope="col">값</th></tr></thead>
          <tbody>
            {bytes.map(byte => (
              <tr key={byte}><td>{byte[0]}</td><td>{byte[1]}</td><td>{byte}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ByteMergeViz() {
  const controls = useAnimatedScenes(scenes.length, 4200, { loop: false, scenesStacked: true, pauseWithinScene: true });
  const current = scenes[controls.active];

  return (
    <VizFrame
      className="byte-merge-frame viz-room-for-steps max-h-[min(36rem,calc(100svh-5rem))]!"
      eyebrow="바이트 단위 BPE"
      title="‘안’은 몇 토큰일까?"
      description="테두리 하나가 토큰 하나다. 16진수 표에서 앞자리는 행, 뒷자리는 열을 가리킨다."
      note="바이트 값 0~255를 모두 갖추면 어떤 글자도 미등록 토큰(UNK) 없이 나타낼 수 있다. 병합 순서는 학습 자료에서 이웃한 쌍이 나오는 빈도에 따라 달라진다. 드문 글자는 여러 토큰으로 남을 수 있다."
    >
      <div
        id={controls.playbackId}
        data-viz="byte-merge"
        data-viz-canvas
        tabIndex={0}
        role="group"
        aria-label="‘안’의 UTF-8 바이트 EC 95 88을 묶는 과정과 병합 규칙이 없는 경우"
        onKeyDown={controls.onKeyDown}
        className="min-w-0 outline-none focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <div className="byte-board">
          <div className="byte-example" data-viz-live-only aria-live="polite" aria-atomic="true">
            <ByteRow label={controls.active === 3 ? "두 규칙 적용" : current.label} joined={current.joined} />
            <StableSceneStack
              active={controls.active}
              scenes={scenes.map((scene, index) => index === 3
                ? <ByteRow key={scene.label} label="규칙이 없다면" joined={0} />
                : <p key={scene.label}>{scene.note}</p>
              )}
            />
          </div>
          <ByteTable />
        </div>
        <AnimatedSceneControls labels={labels} {...controls} />
        <StaticSceneList labels={labels} notes={scenes.map(scene => scene.note)} />
      </div>
    </VizFrame>
  );
}
