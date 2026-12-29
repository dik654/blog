import { layoutShortDiagram, nodeSize } from "../../../../components/viz/short-explainer-layout.ts";
import type { ShortExplainerSpec, ShortZoom } from "../../../../components/viz/short-explainer-types.ts";
import type { FlowScene } from "../types.ts";

// 위층에서 실제로 선택한 칸의 중심을 가져온다. 장면 수나 순서가 달라져도 같은 대상을 확대한다.
export function zoomFrom(
  parent: { scenes: readonly (ShortExplainerSpec["scenes"][number] & FlowScene)[] },
  target: string,
  tag: string,
): ShortZoom {
  const scene = parent.scenes.find((item) => item.target === target);
  const node = scene?.diagram.nodes.find((item) => item.id === scene.originNode);
  if (!scene || !node) throw new Error("확대할 상위 칸이 없다 " + target);
  const { w, h } = nodeSize(node);
  return {
    path: [...(scene.diagram.zoom?.path ?? []), tag],
    origin: { x: node.x + w / 2, y: node.y + h / 2 },
    sourceView: layoutShortDiagram(scene.diagram).view,
  };
}
