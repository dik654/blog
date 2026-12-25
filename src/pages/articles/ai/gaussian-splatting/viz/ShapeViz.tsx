import Scene3DCanvas, { type Scene3DLabel } from "@/components/viz/Scene3DCanvas";
import SceneShell from "./SceneShell";
import { COLORS, K, addPiece, addPolyline, type Piece } from "./gsHelpers";
import { PieceFallback } from "./gsParts";

/**
 * 본문 대응: #shape — 같은 한 조각이 크기 3개·회전으로 공, 원반, 막대가 되고, 벽 하나(1.2m × 0.6m)를 덮는 조각 수가 달라진다.
 * 벽 덮기 계산(설명용 가정): 조각 하나가 ±1σ로 가로 2σx × 세로 2σy를 덮는다고 본다.
 *   납작한 조각 σ=(0.30, 0.10): 0.6m × 0.2m → 가로 1.2/0.6 = 2, 세로 0.6/0.2 = 3, 합 6개.
 *   공 σ=0.06: 0.12m × 0.12m → 가로 1.2/0.12 = 10, 세로 0.6/0.12 = 5, 합 50개.
 */
interface Scene {
  label: string;
  summary: string;
  note: string;
  pieces: readonly Piece[];
  wall?: boolean;
}

const wallPieces = (flat: boolean): Piece[] => {
  const out: Piece[] = [];
  if (flat) {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) out.push({ at: [-0.3 + i * 0.6, -0.2 + j * 0.2, 0], s: [0.3, 0.1, 0.02], color: COLORS.blue, opacity: 0.5 });
  } else {
    for (let i = 0; i < 10; i++) for (let j = 0; j < 5; j++) out.push({ at: [-0.54 + i * 0.12, -0.24 + j * 0.12, 0], s: [0.06, 0.06, 0.06], color: COLORS.amber, opacity: 0.5 });
  }
  return out;
};

const SCENES: readonly Scene[] = [
  { label: "공", summary: "s = (0.30, 0.30, 0.30)", note: "세 퍼짐이 같으면 공입니다. 어느 쪽에서 봐도 같은 모양이라 방향을 따로 적을 필요가 없습니다.", pieces: [{ at: [0, 0, 0], s: [0.3, 0.3, 0.3], color: COLORS.blue }] },
  { label: "원반", summary: "s = (0.30, 0.10, 0.02)", note: "한 축만 아주 얇게 하면 벽 한 조각 같은 원반이 됩니다. 크기 숫자 세 개만 바꾼 것입니다.", pieces: [{ at: [0, 0, 0], s: [0.3, 0.1, 0.02], color: COLORS.blue }] },
  { label: "막대", summary: "s = (0.30, 0.04, 0.04)", note: "두 축을 얇게 하면 전선이나 난간 같은 막대입니다. 한 모양으로 점, 선, 면을 모두 흉내 냅니다.", pieces: [{ at: [0, 0, 0], s: [0.3, 0.04, 0.04], color: COLORS.green }] },
  { label: "돌리기", summary: "회전 q: 40도", note: "같은 원반을 회전 숫자 4개로 돌렸습니다. 크기는 그대로이고 방향만 바뀝니다.", pieces: [{ at: [0, 0, 0], s: [0.3, 0.1, 0.02], rotZ: 0.7, color: COLORS.blue }] },
  { label: "공 50개", summary: "벽 1.2m × 0.6m", note: "공 모양 조각(σ=0.06m)은 한 개가 0.12m 네모를 덮으니 10 × 5 = 50개가 듭니다.", pieces: wallPieces(false), wall: true },
  { label: "원반 6개", summary: "벽 1.2m × 0.6m", note: "원반 모양 조각(σ=0.30, 0.10)은 한 개가 0.6m × 0.2m를 덮으니 2 × 3 = 6개로 같은 벽이 덮입니다.", pieces: wallPieces(true), wall: true },
];

function labelsFor(scene: Scene): readonly Scene3DLabel[] {
  return scene.wall ? [{ text: scene.pieces.length + "개", at: [0, 0.5 * K, 0], tone: "accent" }] : [{ text: scene.summary, at: [0, -0.5 * K, 0], tone: "accent" }];
}

export default function ShapeViz() {
  return (
    <SceneShell
      eyebrow="3D · 조각 한 개"
      title="크기 3개와 회전 4개만 바꿔도 점, 선, 면이 됩니다"
      description="글자 아래 장면을 눌러 바꾸고, 그림을 가로로 끌면 돌아갑니다."
      note="조각의 값과 벽 크기는 설명용 가정이고 학습한 결과가 아닙니다. 타원체의 반지름이 1 퍼짐(σ)입니다."
      ariaLabel="반투명 타원체의 크기와 회전을 바꾸고 벽을 덮는 조각 수를 비교하는 3D 그림"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div data-viz-live-only>
            <Scene3DCanvas
              sceneKey={active}
              ariaLabel={`${scene.label}: ${scene.summary}`}
              labels={labelsFor(scene)}
              azimuth={-0.5}
              elevation={0.3}
              distance={scene.wall ? 4.4 : 4.2}
              className="h-[230px] sm:h-[270px]"
              build={(THREE, root) => {
                scene.pieces.forEach((p) => addPiece(THREE, root, p));
                if (scene.wall) {
                  const w = 0.6 * K;
                  const h = 0.3 * K;
                  addPolyline(THREE, root, [[-w, -h, 0], [w, -h, 0], [w, h, 0], [-w, h, 0], [-w, -h, 0]], COLORS.gray);
                }
                return {};
              }}
              fallback={<PieceFallback pieces={scene.pieces} caption={`${scene.label} · ${scene.summary}`} />}
            />
          </div>
        );
      }}
    />
  );
}
