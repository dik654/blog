import Scene3DCanvas from "@/components/viz/Scene3DCanvas";
import SceneShell from "./SceneShell";
import { COLORS, K, addPiece, rng, type Piece } from "./gsHelpers";
import { PieceFallback } from "./gsParts";

/**
 * 본문 대응: #composite — 같은 반투명 조각 30개를 거리순으로 그릴 때와 정해 둔 순서로 그릴 때.
 * 조각은 빨강·초록·파랑 셋이 깊이 방향(z)으로 섞여 있다. three.js는 투명 물체를 중심까지의 거리로 먼 것부터 그리므로
 * "정렬 켬"은 조각 단위 정렬(실제 렌더러가 하는 일과 같은 종류)이고, "정렬 끔"은 renderOrder를 난수로 고정해 시점이 돌아도 순서가 안 바뀐다.
 * 그림을 돌려 보면 정렬 끔에서는 앞 조각이 뒤 조각 아래로 깔려 색이 틀어진다.
 */
function makePieces(fixed: boolean): Piece[] {
  const r = rng(7);
  const palette = [COLORS.red, COLORS.green, COLORS.blue];
  return Array.from({ length: 30 }, (_, i) => ({
    at: [(r() - 0.5) * 0.9, (r() - 0.5) * 0.6, (r() - 0.5) * 0.9] as [number, number, number],
    s: [0.12 + r() * 0.1, 0.12 + r() * 0.1, 0.12 + r() * 0.1] as [number, number, number],
    rotZ: r() * Math.PI,
    color: palette[i % 3],
    opacity: 0.55,
    order: fixed ? Math.floor(r() * 1000) : undefined,
  }));
}

const SCENES = [
  { label: "정렬 켬", summary: "먼 것부터", note: "카메라에서 먼 조각부터 그려 앞 조각이 위에 덮입니다. 그림을 돌려도 순서가 따라 바뀌어 색이 자연스럽습니다.", fixed: false },
  { label: "정렬 끔", summary: "순서 고정", note: "순서를 난수로 고정하면 시점에 따라 뒤 조각이 앞 조각 위로 올라옵니다. 같은 조각, 같은 투명도인데 색 섞임만 틀립니다.", fixed: true },
] as const;

export default function OrderViz() {
  return (
    <SceneShell
      eyebrow="3D · 합성 순서"
      title="반투명 조각은 그리는 순서가 곧 색입니다"
      description="두 장면을 번갈아 보며 그림을 가로로 끌어 돌려 보세요."
      note="조각 30개의 위치·크기는 난수로 만든 설명용 값이고, 학습한 장면이 아닙니다. 정렬 기준은 조각 중심까지의 거리입니다."
      ariaLabel="반투명 타원체를 거리순으로 그릴 때와 순서를 고정할 때의 색 차이를 보이는 3D 그림"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const pieces = makePieces(scene.fixed);
        return (
          <div data-viz-live-only>
            <Scene3DCanvas
              sceneKey={active}
              ariaLabel={`${scene.label}: ${scene.summary}`}
              labels={[{ text: scene.summary, at: [0, 0.6 * K, 0], tone: "accent" }]}
              azimuth={-0.4}
              elevation={0.25}
              distance={6.5}
              className="h-[210px] sm:h-[260px]"
              build={(THREE, root) => {
                pieces.forEach((p) => addPiece(THREE, root, p));
                return {};
              }}
              fallback={<PieceFallback pieces={[...pieces].sort((a, b) => (scene.fixed ? (a.order ?? 0) - (b.order ?? 0) : a.at[2] - b.at[2]))} caption={`${scene.label} · 정면에서 본 모습`} />}
            />
          </div>
        );
      }}
    />
  );
}
