import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 6부 28장 ‘사진에서 3D 장면으로’ 흐름. 부 층 `시각·공간` 칸(C0·R2)의 확대다: zoom.origin이 그 상자 가운데(66, 173)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 사진에서 3D 장면으로"이다.
 * 장면 i ↔ 본문 글: 28.1 scene-3d-big-picture, 28.2 camera-geometry-triangulation, 28.3 nerf-volume-rendering, 28.4 gaussian-splatting, 28.5 feedforward-3d-reconstruction (맨 앞 장면은 도입, target null).
 * 숫자는 글에 있는 값만 썼다: 사진 120장(설명용 가정), 28.2는 시차 40px → 5m(f=1000px, 간격 0.2m), 28.3은 표본 네 개로 광선 하나의 색, 28.4는 조각 하나 59개 숫자와 134 FPS(논문 보고값), 28.5는 픽셀 (740, 320) → 점 (0.5, −0.2, 5.0)과 0.2초(논문 보고값).
 * 주인공 ‘사진 120장’은 방을 한 바퀴 돌며 찍은 사진 묶음을 담은 분홍 원 점이다. 깊이가 빠진 사진에서 시작해 카메라 자리와 깊이를 되찾고(28.2), 함수(28.3)나 조각(28.4)으로 저장되거나 한 번의 순전파로 3D 점이 된다(28.5).
 * 카메라 위치를 아는 사진은 NeRF와 가우시안 예에 각각 쓴다. 마지막 예는 사진 몇 장의 픽셀에서 바로 점을 예측한다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "사진에서 3D 장면으로"], origin: { x: 66, y: 173 } } as const;

const SLOTS = [
  { id: "photos", label: "사진 120장", x: C[0], y: R[0] },
  { id: "map", label: "저장 방식 지도", x: C[1], y: R[0] },
  { id: "camera", label: "카메라·깊이", x: C[1], y: R[1] },
  { id: "nerf", label: "NeRF", x: C[0], y: R[1] },
  { id: "splat", label: "가우시안", x: C[0], y: R[2] },
  { id: "feed", label: "한 번에 예측", x: C[1], y: R[2] },
] as const;

const ROLES = ["네 번의 일", "깊이 되찾기", "함수로 저장", "조각으로 저장"];

/** index번째 칸을 켠다(0이면 도입). activeRole은 켜진 칸의 role, photosRole은 사진 묶음의 role이다. */
function scene(index: number, photosRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: photosRole, tone: "base" };
    if (slot.id === "camera" && index >= 3) {
      const role = index === 5 ? "픽셀 (740, 320)" : index === 4 ? "카메라 위치" : "광선 하나";
      return { ...slot, role, tone: "base" };
    }
    return { ...slot, role: i === index && activeRole ? activeRole : i === 5 ? "순전파 한 번" : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  const edges = index >= 3
    ? [{ from: "photos", to: "camera" }, { from: "camera", to: SLOTS[index].id }]
    : index ? [{ from: "photos", to: SLOTS[index].id }] : [];
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const SCENE_3D_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-scene",
  tag: "28장 3D 장면",
  question: "사진이 어떻게 3D가 될까?",
  scenes: [
    {
      label: "사진 120장",
      title: "방을 돌며 찍은 사진 120장에는 깊이가 없다",
      subtitle: "장의 흐름: 큰 그림에서 한 번에 예측까지",
      diagram: scene(0, "깊이가 없음"),
      takeaway: "**사진 120장**에서 3D 장면까지가 이 장의 길이다",
      narration: "방을 한 바퀴 돌며 찍은 사진 120장은 설명용 가정이다. 사진에는 색과 픽셀 자리뿐이고 카메라에서 점까지의 거리가 빠져 있다. 이 장은 그 거리를 되찾는 원리를 먼저 보고, 되찾은 장면을 함수로 저장하는 방법과 조각으로 저장하는 방법, 한 번의 계산으로 내는 방법을 차례로 비교한다.",
      mentions: ["사진 120장"],
    },
    {
      label: "저장 방식 지도",
      title: "사진이 3D 장면이 되기까지 네 번의 일과 여섯 저장 방식을 그린다",
      subtitle: "28.1절 · 장 전체의 지도",
      diagram: scene(1, "120장", "네 번의 일"),
      takeaway: "**저장 방식 지도**는 한 번의 업로드 뒤에 네 가지 일이 있음을 보인다",
      narration: "사진을 올리면 카메라 자리 찾기, 장면 채우기, 저장하기, 다시 그리기가 차례로 일어난다. 같은 방을 저장하는 방식은 여섯 종류이고 세대가 바뀔 때마다 무엇을 학습하는지가 달라졌다. 찍지 않은 곳을 비워 두는 복원과 지어내는 생성의 경계도 여기서 긋는다.",
      mentions: ["저장 방식 지도"],
    },
    {
      label: "카메라·깊이",
      title: "시차 40px는 깊이 5m로 되돌아온다",
      subtitle: "28.2절 · 투영과 삼각측량",
      diagram: scene(2, "사진 두 장", "시차에서 깊이"),
      takeaway: "**카메라·깊이** 글은 투영으로 사라진 거리를 삼각측량으로 되찾는다",
      narration: "카메라는 3차원 점을 Z로 나눠 픽셀로 보내므로 거리가 결과에서 빠진다. 같은 점을 다른 자리에서 한 장 더 찍으면 시차가 생긴다. 초점 거리 1000px, 카메라 간격 0.2m일 때 시차 40px는 깊이 5m에 해당한다. 사진만으로는 장면의 실제 크기를 알 수 없다는 한계도 함께 짚는다.",
      mentions: ["카메라·깊이"],
    },
    {
      label: "NeRF",
      title: "장면을 함수로 저장하고 광선 하나를 표본 네 개로 읽는다",
      subtitle: "28.3절 · 볼륨 렌더링",
      diagram: scene(3, "같은 방의 사진", "표본 네 개"),
      takeaway: "**NeRF**는 위치와 방향을 넣으면 밀도와 색이 나오는 함수로 장면을 저장한다",
      narration: "삼각형 표면에 고정된 색 하나만 입히면 반투명한 물체나 각도에 따라 달라지는 광택을 그리기 어렵다. NeRF는 위치와 보는 방향을 받아 밀도와 색을 내는 함수를 저장한다. 광선 위의 표본 네 개로 한 픽셀의 색과 깊이를 구하고, 그린 사진과 찍은 사진을 비교해 함수를 고친다.",
      mentions: ["NeRF"],
    },
    {
      label: "가우시안",
      title: "조각 하나는 59개 숫자이고 화면에 던져 붙인다",
      subtitle: "28.4절 · 가우시안 스플래팅",
      diagram: scene(4, "같은 방의 사진", "조각당 숫자 59개"),
      takeaway: "**가우시안** 방식은 반투명한 타원체를 던져 붙여 실시간으로 그린다",
      narration: "장면을 반투명한 타원체의 목록으로 저장한다. 한 조각의 위치, 크기, 회전, 투명도, 색 계수를 적는 데 숫자 59개가 든다. 이 타원체를 화면에 투영해 그린다. 논문의 Mip-NeRF 360 평가표에서 3만 스텝 학습한 모델의 속도는 134 FPS다. 저장 용량이 크고 사진이 부족한 곳은 잘못 그릴 수 있다.",
      mentions: ["가우시안"],
    },
    {
      label: "한 번에 예측",
      title: "픽셀 (740, 320)이 점 (0.5, −0.2, 5.0)으로 한 번에 나온다",
      subtitle: "28.5절 · 순전파와 추가 조정",
      diagram: scene(5, "사진 몇 장", "점 지도"),
      takeaway: "**한 번에 예측**은 장면마다 최적화하던 일을 학습 때 미리 해 둔다",
      narration: "사진 세 장에서 공통점을 찾기 어려운 경우를 생각해 보자. 미리 학습한 트랜스포머는 사진 몇 장을 함께 받아 카메라 정보와 각 픽셀의 3D 좌표를 예측한다. 본문 표에서 VGGT가 한 번 순전파하는 데 걸린 시간은 약 0.2초다. 이 결과를 초깃값으로 삼아 번들 조정까지 하면 약 1.8초가 걸린다.",
      mentions: ["한 번에 예측"],
    },
  ],
};
