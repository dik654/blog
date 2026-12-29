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
      title="고른 잎에서 루트까지 어떤 해시가 필요할까?"
      description="파란색은 고른 잎에서 루트까지 올라가는 길이다. 주황색은 단계마다 짝을 이뤄야 하는 해시다. 잎이 8개인 이 나무에서는 어떤 잎을 골라도 해시 3개가 필요하다."
    >
      <div className="space-y-3">
        <ChoiceButtons options={LEAF_OPTIONS} value={leaf} onChange={setLeaf} ariaLabel="증명할 잎" />
        <svg viewBox={`0 0 ${W} 184`} className="mx-auto h-auto w-full max-w-[520px] text-foreground" role="img" aria-label={`잎 ${leaf}번의 포함 증명: ${proof.join(", ")}`}>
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
          <text x={6} y={178} fontSize={11} fill="currentColor" fillOpacity={0.7}>잎 = 인증서 하나의 해시</text>
        </svg>
        <p className="min-h-[3rem] text-sm leading-6 text-muted-foreground" aria-live="polite">
          {leaf}번 잎과 짝을 이루는 해시는 차례로 {proof.join(" · ")}이다. {leaf}번 잎에서 출발해 매번 왼쪽과 오른쪽의 순서를 지키며 해시를 계산한다. 결과가 미리 받은 루트와 같으면 이 잎이 포함됐음을 확인할 수 있다.
        </p>
      </div>
    </VizFrame>
  );
}
