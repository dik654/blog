import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 6부 27장 ‘비전: 합성곱에서 시각 언어 모델까지’ 흐름. 6부(필요할 때 읽는 주제)는 순서 없는 부라 장을 계열 칸으로 묶고, 27장은 계열 `시각·공간` 칸 C0·R2에 28장과 함께 들어간다.
 * zoom.origin이 그 칸 가운데(66, 173)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 비전"이다.
 * 장면 i ↔ 본문 글: 27.1 cnn, 27.2 cnn-receptive-fields, 27.3 resnet, 27.4 vision-task-spatial-contracts, 27.5 vision-language-model-architecture (맨 앞 장면은 도입, target null). 더 읽기 글 네 편은 제외했다.
 * 숫자는 글에 있는 값만 썼다: 27.1은 2×2 patch [[1,2],[3,4]]와 kernel [[1,0],[0,−1]]의 출력 −3, 27.2는 3×3 층 세 개의 3→5→7, 27.3은 x=5, F(x)=−1, y=4, 27.4는 숫자 없이 출력 축(class·box·pixel), 27.5는 224×224 → 256개 patch → 256×1024 → 256×5120.
 * 주인공 ‘이미지 격자’는 칸마다 값이 달라지는 분홍 원 점이다. 작은 숫자 격자(27.1) → 쌓인 feature(27.2~27.3) → 답의 단위가 정해진 feature(27.4) → LLM이 읽는 visual token(27.5)으로 이어진다.
 * 무대 틀: 상자 6개를 시계 방향 한 길로 모두 처음부터 놓는다(이미지 격자 C0·R0 → 합성곱 C1·R0 → 수용 영역 C1·R1 → 잔차 연결 C0·R1 → 출력 좌표 C0·R2 → 시각 언어 C1·R2). 장면은 도입 1 + 글 5 = 6개로 한도 9 안이다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "비전"], origin: { x: 66, y: 173 } } as const;

const SLOTS = [
  { id: "grid", label: "이미지 격자", x: C[0], y: R[0] },
  { id: "cnn", label: "합성곱", x: C[1], y: R[0] },
  { id: "rf", label: "수용 영역", x: C[1], y: R[1] },
  { id: "res", label: "잔차 연결", x: C[0], y: R[1] },
  { id: "task", label: "출력 좌표", x: C[0], y: R[2] },
  { id: "vlm", label: "시각 언어", x: C[1], y: R[2] },
] as const;

const ROLES = ["작은 창을 민다", "한 칸이 보는 범위", "입력을 더해 보존", "답의 단위 정하기", "이미지를 토큰으로"];

/** index번째 칸을 켠다(0이면 도입). activeRole은 켜진 칸의 role과 이미지 격자의 role을 바꾼다. */
function scene(index: number, gridRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: gridRole, tone: "base" };
    if (index === 5 && slot.id === "rf") return { ...slot, role: "14×14씩 256개", tone: "base" };
    if (index === 5 && slot.id === "task") return { ...slot, role: "256×1024", tone: "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  // 픽셀을 패치로 나누고, 패치별 표현을 언어 모델의 입력으로 옮긴다.
  const edges = index === 5
    ? [{ from: "grid", to: "rf" }, { from: "task", to: "vlm" }]
    : SLOTS.slice(1, index + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const VISION_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-vision",
  tag: "27장 비전",
  question: "이미지를 어떻게 읽을까?",
  scenes: [
    {
      label: "이미지 격자",
      title: "이미지 격자 읽기가 언어 모델 입력까지 이어진다",
      subtitle: "장의 흐름: 합성곱에서 시각 언어 모델까지",
      diagram: scene(0, "입력"),
      takeaway: "**이미지 격자**를 창으로 읽고 쌓아 토큰으로 넘긴다",
      narration: "이 장은 이미지를 위치가 있는 숫자 격자로 읽는 합성곱에서 시작한다. 층을 쌓으면 한 칸이 보는 범위가 넓어지고, 잔차 연결이 깊은 층의 학습을 받쳐 준다. 그 위에서 분류·탐지·분할 같은 과제가 출력 좌표를 정하고, 마지막에는 이미지가 언어 모델이 읽는 토큰이 된다.",
      mentions: ["이미지 격자", "합성곱"],
    },
    {
      label: "합성곱",
      title: "patch [[1,2],[3,4]]에 kernel을 곱해 더하면 −3이다",
      subtitle: "27.1절 · 작은 창 하나를 이미지 위에서 반복하기",
      diagram: scene(1, "3×3 격자", "첫 출력 −3"),
      takeaway: "**합성곱**은 같은 kernel을 여러 위치에 재사용해 feature map을 만든다",
      narration: "3×3 입력에서 2×2 patch [[1,2],[3,4]]를 잡고 같은 자리끼리 kernel [[1,0],[0,−1]]과 곱해 더하면 1−4=−3이 첫 출력이다. 같은 kernel을 창의 시작 위치마다 옮기면 출력 격자가 된다. 가중치 수는 해상도와 상관없이 같고, 출력 크기는 kernel과 stride, padding이 정한다.",
      mentions: ["합성곱", "−3"],
    },
    {
      label: "수용 영역",
      title: "3×3 층 셋이면 이론상 범위가 3, 5, 7로 넓어진다",
      subtitle: "27.2절 · 위쪽 한 칸이 읽는 입력의 범위",
      diagram: scene(2, "쌓인 feature", "3→5→7"),
      takeaway: "**수용 영역**은 층마다 stride와 kernel 폭을 누적해 센다",
      narration: "층을 쌓으면 위쪽 feature 한 칸이 원본의 더 넓은 범위와 연결된다. stride 1인 3×3 층 세 개는 한 축에서 3→5→7칸으로 넓어진다. 이것은 계산 그래프로 이어진 이론상 범위이고, 실제로 출력을 크게 바꾸는 범위는 gradient나 perturbation으로 따로 재야 한다. dilation은 tap 사이 간격을 벌려 범위만 넓힌다.",
      mentions: ["수용 영역", "3→5→7"],
    },
    {
      label: "잔차 연결",
      title: "x=5에 residual F(x)=−1을 더해 y=4를 만든다",
      subtitle: "27.3절 · 입력을 보존하는 경로",
      diagram: scene(3, "5에서 4로", "x=5 → y=4"),
      takeaway: "**잔차 연결**은 입력을 그대로 더해 두 경로로 기울기를 보낸다",
      narration: "깊은 plain CNN은 test 오차뿐 아니라 학습 오차도 나빠진다. ResNet은 전체 mapping 대신 입력에서 필요한 변화 F(x)만 배우게 한다. x=5에 F(x)=−1을 더하면 y=4이고, F가 0이면 block은 그대로 입력을 내보낸다. 역전파에서는 shortcut의 항과 residual branch의 항이 더해져 흐른다.",
      mentions: ["잔차 연결", "y=4"],
    },
    {
      label: "출력 좌표",
      title: "답의 단위는 분류는 이미지, 탐지는 box, 분할은 pixel",
      subtitle: "27.4절 · 답의 단위가 보존할 공간 축을 정한다",
      diagram: scene(4, "feature 텐서", "답의 단위"),
      takeaway: "**출력 좌표**를 먼저 정해야 backbone이 남길 해상도가 정해진다",
      narration: "같은 feature 텐서가 과제에 따라 다른 모양의 답이 된다. 분류는 공간 축을 모아 class score 하나만 남기고, 탐지는 물체 후보마다 class와 box 좌표를 붙이고, 분할은 출력 격자를 유지해 pixel마다 class를 낸다. 지나치게 줄인 downsampling이 지운 작은 물체와 경계는 head가 되살리지 못하므로, 분류 정확도 하나로 다른 과제를 판정하지 않는다.",
      mentions: ["출력 좌표", "feature 텐서"],
    },
    {
      label: "시각 언어",
      title: "224×224 이미지가 256×5120 visual token이 된다",
      subtitle: "27.5절 · 이미지 격자를 언어 모델의 입력 공간으로 옮기기",
      diagram: scene(5, "224×224×3", "256×5120"),
      takeaway: "**시각 언어** 모델은 이미지를 토큰 열로 만든다",
      narration: "224×224 이미지를 14×14 크기의 패치로 나누면 16×16=256개이고, vision encoder가 각각을 1024차원 표현으로 바꿔 256×1024를 만든다. projector가 마지막 차원만 LLM hidden 크기 5120으로 옮겨 256×5120 visual token이 되고, 질문의 text token 앞에 이어 붙인다. 연결 부품과 삽입 위치는 모델마다 다르고, 답을 생성하는 경로는 후보를 검색하는 경로와 구분한다.",
      mentions: ["시각 언어", "256×5120"],
    },
  ].map(withBranches("vision")),
};
