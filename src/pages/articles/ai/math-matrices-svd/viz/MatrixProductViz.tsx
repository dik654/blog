import { useState } from "react";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";
import { products, type Order } from "./productSteps";
import { useProductMotion } from "./useProductMotion";
import "./matrix-product.css";

const labels = [...products.AB.cells.map(cell => cell.label), "입력 대입"];
const steps = [...products.AB.cells.map((cell, i) =>
  `AB에서는 ${cell.formula}. BA에서는 ${products.BA.cells[i].formula}.`),
  "AB는 A의 둘째 열을 두 배로 만든다. BA는 A의 둘째 행을 두 배로 만든다. (4, 2)를 넣으면 각각 (12, 12)와 (10, 16)으로 달라진다.",
];

const coordinates = (v: readonly number[]) => `(${v.join(", ")})`;

function Matrix({ side, order, active }: {
  side: "left" | "right" | "answer";
  order: Order;
  active: number;
}) {
  const { cells, left, right } = products[order];
  const cell = cells[active];
  const name = side === "answer" ? order : order[side === "left" ? 0 : 1];
  return (
    <div className="product-table" data-matrix={side}>
      <b>{name}</b>
      <div className="product-grid">
        {cells.map(({ row, col, result }, i) => {
          const selected = side === "left" ? row === cell?.row : side === "right" ? col === cell?.col : i === active;
          const number = side === "left" ? left[i] : side === "right" ? right[i] : i <= active ? result : null;
          const source = side === "left" ? (col ? "c" : "a") : side === "right" ? (row ? "d" : "b") : "answer";
          return (
            <span key={i} className="product-cell" data-selected={selected || undefined} data-pending={number === null || undefined}>
              <span data-product-value={selected ? source : undefined}>{number}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** #multiplication. 같은 A와 B로 결과 칸을 왼쪽 위부터 채운 뒤 x를 적용한다. */
export default function MatrixProductViz() {
  const [order, setOrder] = useState<Order>("AB");
  const scenes = useAnimatedScenes(labels.length, 4500, { loop: false, scenesStacked: true, pauseWithinScene: true });
  const { active } = scenes;
  const stage = useProductMotion(order + active, scenes.inProgress, scenes.reducedMotion);
  const { input, mid, output, cells } = products[order];
  const cell = cells[active];
  const path = `입력 ${coordinates(input)}. 먼저 ${order[1]} 적용 후 ${coordinates(mid)}. 다음 ${order[0]} 적용 후 ${coordinates(output)}.`;
  const read = cell
    ? `${order[0]}의 ${cell.row + 1}행과 ${order[1]}의 ${cell.col + 1}열을 곱해 더한다. ${cell.formula}. ${order}의 ${cell.label} 값은 ${cell.result}.`
    : path;

  return (
    <VizFrame
      eyebrow="행렬 곱 · 같은 입력 (4, 2)"
      title="행과 열로 한 칸씩 채운다"
      description="A는 두 입력을 섞고 B는 둘째 값만 두 배로 만든다."
      className="viz-room-for-steps product-figure sm:max-h-[min(36rem,calc(100svh-5rem))]!"
      canvasClassName="px-2 pt-1 sm:p-4"
    >
      <div data-viz-canvas id={scenes.playbackId} tabIndex={0} role="group"
        aria-label="행렬 곱의 네 칸과 입력에 따른 출력 비교" onKeyDown={scenes.onKeyDown}
        className="matrix-product focus-visible:outline-2 focus-visible:outline-ring">
        <div data-viz-live-only className="product-live">
          <div className="product-order" role="group" aria-label="두 행렬을 곱하는 순서">
            {(["AB", "BA"] as const).map(key => (
              <button key={key} type="button" aria-pressed={order === key}
                onClick={() => { scenes.setActive(active); setOrder(key); }}>
                <b>{key}</b> {key[1]} 먼저
              </button>
            ))}
          </div>
          <div className="product-stage" ref={stage} data-product-step={active} aria-hidden="true">
            <div data-viz-playback-stage className="product-board">
              <Matrix order={order} side="left" active={active} />
              <span>×</span>
              <Matrix order={order} side="right" active={active} />
              <span>=</span>
              <Matrix order={order} side="answer" active={active} />
            </div>
            <div className="product-working">
              {cell ? (
                <>
                  <div className="product-equation">
                    <b data-product-value="factor-a">{cell.a}</b>×<b data-product-value="factor-b">{cell.b}</b>
                    <span>+</span>
                    <b data-product-value="factor-c">{cell.c}</b>×<b data-product-value="factor-d">{cell.d}</b>
                    <span>=</span><b data-product-value="sum">{cell.result}</b>
                  </div>
                  <div className="product-pair">
                    <span><span className="product-prefix">{order[0]}의 </span>{cell.row + 1}행</span>
                    <i>×</i>
                    <span><span className="product-prefix">{order[1]}의 </span>{cell.col + 1}열</span>
                    <i>→</i>
                    <strong><span className="product-prefix">{order}의 </span>{cell.label}</strong>
                  </div>
                </>
              ) : (
                <div className="product-route">
                  <div><span>입력</span><b>{coordinates(input)}</b></div>
                  <div data-product-path><span>{order[1]} 적용</span><b>{coordinates(mid)}</b></div>
                  <div data-product-path><span>{order[0]} 적용</span><b>{coordinates(output)}</b></div>
                </div>
              )}
            </div>
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">{read}</p>
          <StableSceneStack className="product-notes" active={active} scenes={[
            "행과 열에서 짝끼리 곱한 뒤 더한다.",
            "첫 행은 그대로 두고 열만 바꾼다.",
            "둘째 행으로 내려와 첫 열부터 읽는다.",
            order === "AB" ? "A의 둘째 열이 두 배가 됐다. BA는?" : "A의 둘째 행이 두 배가 됐다. AB는?",
            order === "AB" ? "(12, 12)가 나왔다. BA의 출력은?" : "(10, 16)이 나왔다. AB의 출력은?",
          ].map(note => <p key={note}>{note}</p>)} />
        </div>
        <AnimatedSceneControls {...scenes} labels={labels} className="product-controls" />
        <StaticSceneList labels={labels} notes={steps} />
      </div>
    </VizFrame>
  );
}
