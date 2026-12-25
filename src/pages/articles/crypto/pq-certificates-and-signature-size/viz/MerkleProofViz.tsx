import { useState } from "react";
import ChoiceButtons from "@/components/viz/ChoiceButtons";
import VizFrame from "@/components/viz/VizFrame";

/**
 * 본문 대응: mtc(포함 증명). 잎 8개 나무에서 고른 잎의 증명 = 올라가는 길의 형제 해시 셋(log₂ 8 = 3).
 * 본문의 5번 잎 예: 4번 잎, 6·7번 묶음, 0~3번 묶음.
 */
const W = 320;
const BLUE = "#2563eb";
const AMBER = "#d97706";
const LEAVES = 8;
const LEVEL_Y = [150, 104, 58, 16];
const BOX_W = 32;
const BOX_H = 22;

const LEAF_OPTIONS = Array.from({ length: LEAVES }, (_, i) => ({ value: i, label: `${i}번` }));

function nodeX(level: number, j: number): number {
  const span = 2 ** level;
  const first = j * span;
  return 22 + ((first + (span - 1) / 2) * (W - 44)) / (LEAVES - 1);
}
function nodeLabel(level: number, j: number): string {
  const span = 2 ** level;
  if (level === 3) return "루트";
  return span === 1 ? `${j}` : `${j * span}~${(j + 1) * span - 1}`;
}

export default function MerkleProofViz() {
  const [leaf, setLeaf] = useState<number>(5);
  const onPath = (level: number, j: number) => Math.floor(leaf / 2 ** level) === j;
  const isProof = (level: number, j: number) => level < 3 && (Math.floor(leaf / 2 ** level) ^ 1) === j;
  const proof = [0, 1, 2].map((level) => nodeLabel(level, Math.floor(leaf / 2 ** level) ^ 1));

  return (
    <VizFrame
      eyebrow="포함 증명"
      title="잎 하나가 나무에 있다는 증거는 올라가는 길의 형제 해시들입니다"
      description="파랑이 고른 잎에서 루트까지의 길이고, 주황이 증명으로 보내는 형제 해시입니다. 잎을 바꿔 보면 증명은 언제나 3개입니다."
    >
      <div className="space-y-3">
        <ChoiceButtons options={LEAF_OPTIONS} value={leaf} onChange={setLeaf} ariaLabel="증명할 잎" />
        <svg viewBox={`0 0 ${W} 176`} className="mx-auto h-auto w-full max-w-[520px] text-foreground" role="img" aria-label={`잎 ${leaf}번의 포함 증명: ${proof.join(", ")}`}>
          {[0, 1, 2].flatMap((level) =>
            Array.from({ length: LEAVES / 2 ** level }, (_, j) => {
              const parentJ = Math.floor(j / 2);
              const hot = onPath(level, j);
              return (
                <line key={`${level}-${j}`} x1={nodeX(level, j)} y1={LEVEL_Y[level] - BOX_H / 2} x2={nodeX(level + 1, parentJ)} y2={LEVEL_Y[level + 1] + BOX_H / 2} stroke={hot ? BLUE : "currentColor"} strokeOpacity={hot ? 1 : 0.3} strokeWidth={1.25} />
              );
            }),
          )}
          {[0, 1, 2, 3].flatMap((level) =>
            Array.from({ length: LEAVES / 2 ** level }, (_, j) => {
              const x = nodeX(level, j);
              const y = LEVEL_Y[level];
              const hot = onPath(level, j);
              const proofNode = isProof(level, j);
              const color = proofNode ? AMBER : hot ? BLUE : "currentColor";
              return (
                <g key={`n${level}-${j}`}>
                  <rect x={x - BOX_W / 2} y={y - BOX_H / 2} width={BOX_W} height={BOX_H} rx={4} fill={proofNode ? AMBER : hot ? BLUE : "none"} fillOpacity={proofNode || hot ? 0.18 : 0} stroke={color} strokeOpacity={hot || proofNode ? 1 : 0.4} strokeWidth={1.25} />
                  <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={hot || proofNode ? 700 : 400} fill="currentColor">{nodeLabel(level, j)}</text>
                </g>
              );
            }),
          )}
          <text x={6} y={172} fontSize={11} fill="currentColor" fillOpacity={0.7}>잎 = 인증서 하나의 해시</text>
        </svg>
        <p className="min-h-[3rem] text-sm leading-6 text-muted-foreground" aria-live="polite">
          {leaf}번 잎의 증명은 {proof.join(" · ")} 해시 셋입니다. 이것을 {leaf}번 잎에서부터 차례로 이어 해시해 루트와 같으면 나무 안에 있는 것입니다.
        </p>
      </div>
    </VizFrame>
  );
}
