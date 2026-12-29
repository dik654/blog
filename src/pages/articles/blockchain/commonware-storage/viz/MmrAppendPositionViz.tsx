import SceneShell from "./StorageSceneShell";

/**
 * 본문 대응: #proof-layout — location은 leaf 삽입 순서, position은 모든 node의 post-order index.
 * Append할 때 높이가 같은 마지막 두 peak를 합치며 번호를 붙이면 post-order가 되고,
 * 11 leaves에서 peak는 position 14·17·18, node는 2×11−3 = 19개입니다(본문 식과 같음).
 */
interface MmrNode {
  position: number;
  height: number;
  first: number;
  last: number;
  children: readonly number[];
}

function buildMmr(leafCount: number): MmrNode[] {
  const nodes: MmrNode[] = [];
  const peaks: number[] = [];
  for (let leaf = 0; leaf < leafCount; leaf += 1) {
    nodes.push({ position: nodes.length, height: 0, first: leaf, last: leaf, children: [] });
    peaks.push(nodes.length - 1);
    while (peaks.length >= 2 && nodes[peaks[peaks.length - 1]].height === nodes[peaks[peaks.length - 2]].height) {
      const right = peaks.pop() as number;
      const left = peaks.pop() as number;
      nodes.push({
        position: nodes.length,
        height: nodes[left].height + 1,
        first: nodes[left].first,
        last: nodes[right].last,
        children: [left, right],
      });
      peaks.push(nodes.length - 1);
    }
  }
  return nodes;
}

const LEAVES = 11;
const NODES = buildMmr(LEAVES);
/** leaf N개를 넣었을 때 생긴 node 수 = 2N − popcount(N) */
const nodeCount = (leafCount: number) => 2 * leafCount - leafCount.toString(2).split("").filter((bit) => bit === "1").length;
/** 그 시점의 peak = 아직 부모가 없는 node */
const peaksAt = (leafCount: number) => {
  const count = nodeCount(leafCount);
  const shown = NODES.slice(0, count);
  const hasParent = new Set(shown.flatMap((node) => node.children));
  return shown.filter((node) => !hasParent.has(node.position)).map((node) => node.position);
};

const W = 360;
const LEFT = 22;
const STEP = (W - 2 * LEFT) / (LEAVES - 1);
const LEAF_Y = 176;
const LEVEL = 40;
const R = 11;
const nx = (node: MmrNode) => LEFT + ((node.first + node.last) / 2) * STEP;
const ny = (node: MmrNode) => LEAF_Y - node.height * LEVEL;

const STEPS = [2, 3, 4, 8, 10, 11] as const;

const SCENES = STEPS.map((leafCount, index) => {
  const peaks = peaksAt(leafCount);
  return {
    leafCount,
    previous: index === 0 ? 0 : nodeCount(STEPS[index - 1]),
    label: `잎 ${leafCount}개`,
    summary: `${leafCount} = ${leafCount.toString(2)}₂ · peak ${peaks.length} · node ${nodeCount(leafCount)}`,
    note: [
      "L0에 번호 0, L1에 번호 1을 붙인다. 두 자식 바로 뒤에서 부모가 번호 2를 받는다. 자식부터 부모 순서로 번호를 매기는 방식을 후위 순회(post-order)라고 한다.",
      "L2는 번호 3을 받는다. 짝이 없으므로 혼자 꼭대기가 된다. 꼭대기는 2와 3 두 개다. 앞의 번호 0·1·2는 그대로다.",
      "L3에 번호 4를 붙인다. L2와 L3의 부모가 5를 받고, 이제 높이가 같은 2와 5의 부모가 6을 받는다. 꼭대기는 6 하나로 줄었다. 앞의 번호 0~5는 그대로다.",
      "같은 규칙으로 L4~L7을 붙이면 번호 7~14가 새로 생긴다. 잎 8개를 모두 포함하는 트리의 꼭대기는 14다. 앞의 번호 0~6은 이번에도 그대로다.",
      "L8·L9에 번호 15·16을 붙이면 두 잎의 부모가 17을 받는다. 높이가 다른 14와 17은 합쳐지지 않으므로 꼭대기가 둘이다.",
      "L10이 번호 18을 받으면 꼭대기는 14·17·18 세 개다. 전체 노드는 19개다. 아래 식에서도 꼭대기 3개와 노드 19개를 얻는다.",
    ][index],
  };
});

export default function MmrAppendPositionViz() {
  return (
    <SceneShell
      eyebrow="잎을 붙이는 순서대로 번호 매기기"
      title="새 잎에 번호를 붙여도 앞의 번호는 바뀌지 않는다"
      description="원 안의 숫자는 노드 번호(position), 아래 L 번호는 잎을 붙인 순서(location)다. 부모가 없는 노드가 각 이진 트리의 꼭대기(peak)다. 꼭대기는 이중 테두리로, 직전 장면 뒤에 추가한 노드는 파란 원으로 표시한다."
      ariaLabel="MMR에서 잎이 2, 3, 4, 8, 10, 11개가 될 때 노드 번호와 꼭대기 변화를 보여 주는 여섯 장면"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const count = nodeCount(scene.leafCount);
        const peaks = new Set(peaksAt(scene.leafCount));
        const shown = NODES.slice(0, count);
        return (
          <svg viewBox={`0 0 ${W} 214`} className="mx-auto h-auto w-full max-w-[600px]" role="img" aria-label={`${scene.label}: ${scene.summary}`}>
            {shown.flatMap((node) =>
              node.children.map((child) => (
                <line key={`${node.position}-${child}`} x1={nx(node)} y1={ny(node)} x2={nx(NODES[child])} y2={ny(NODES[child])} stroke="#94a3b8" strokeWidth={1} />
              )),
            )}
            {NODES.filter((node) => node.height === 0).map((node) => (
              <text key={`loc-${node.first}`} x={nx(node)} y={LEAF_Y + R + 15} textAnchor="middle" fontSize={10} fill={node.first < scene.leafCount ? "#64748b" : "#cbd5e1"}>L{node.first}</text>
            ))}
            {NODES.map((node) => {
              const visible = node.position < count;
              const fresh = visible && node.position >= scene.previous;
              const peak = peaks.has(node.position);
              if (!visible) {
                return <circle key={node.position} cx={nx(node)} cy={ny(node)} r={R} fill="none" stroke="#e2e8f0" strokeWidth={1} strokeDasharray="2 2" />;
              }
              return (
                <g key={node.position}>
                  <circle cx={nx(node)} cy={ny(node)} r={R} fill={fresh ? "#2563eb" : "#ffffff"} stroke={peak ? "#0f172a" : "#94a3b8"} strokeWidth={peak ? 1.25 : 1} />
                  {peak && <circle cx={nx(node)} cy={ny(node)} r={R + 3} fill="none" stroke="#0f172a" strokeWidth={1} />}
                  <text x={nx(node)} y={ny(node) + 3.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={fresh ? "#ffffff" : "#334155"}>{node.position}</text>
                </g>
              );
            })}
          </svg>
        );
      }}
    />
  );
}
