import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 3부 10장 ‘블록의 부품’ 흐름. 3부 그림에서 이 장은 둘째 줄 첫 칸이 아니라 장 순서대로 C1·R1이고(9장 C1·R0, 11장 C0·R1), zoom.origin은 그 상자 가운데(222, 99)이다.
 * 경로는 부 제목 기준 "1권 이론 › 트랜스포머 › 블록의 부품"이다(부 그림 칸 이름은 9장 담당이 정한다).
 * 장면 i ↔ 본문 절: 10.1 yarn-rope-extension, 10.2 gated-activations, 10.3 hyper-connections-residual-streams (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 10.1은 L=4096·L′=32768·s=8, 10.2는 (2,−3)과 (0.731059,−0.268941)을 곱한 (1.462117,0.806824), 10.3은 n=4일 때 16MiB가 64MiB.
 * 주인공 ‘토큰 벡터’는 앞 장의 어텐션 블록에 들어온 토큰 하나의 숫자 묶음이다. 이 장에서는 위치를 얻고(10.1), 게이트를 지나고(10.2), 층 사이 통로를 흐른다(10.3).
 * 무대 틀은 네 칸이다. 입력에서 해당 장면에 쓰는 부품으로 화살표를 잇는다.
 * 장면은 도입 1 + 글 3 = 4개이고, 세 부품에 각각 어떤 입력이 들어가는지 보여 준다.
 */
const ZOOM = { path: ["1권 이론", "트랜스포머", "블록의 부품"], origin: { x: 222, y: 99 } } as const;

const SLOTS = [
  { id: "token", label: "토큰 벡터", x: C[0], y: R[0] },
  { id: "rope", label: "위치 확장", x: C[1], y: R[0] },
  { id: "gate", label: "게이트 활성화", x: C[1], y: R[1] },
  { id: "residual", label: "잔차 통로", x: C[0], y: R[1] },
] as const;

const ROLES = ["회전으로 위치 넣기", "값과 조절값 곱하기", "통로를 n개로"];

/** index번째 칸을 켠다(0이면 도입). 켜진 칸과 토큰 벡터의 role을 바꾼다. */
function scene(index: number, tokenRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: tokenRole, tone: "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  const edges = index ? [{ from: SLOTS[0].id, to: SLOTS[index].id }] : [];
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const BLOCK_PARTS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-block-parts",
  tag: "10장 부품",
  question: "블록은 위치·값·신호를 어떻게 다룰까?",
  scenes: [
    {
      label: "토큰 벡터",
      title: "블록 하나는 위치, 게이트, 잔차라는 세 부품으로 토큰 벡터를 다룬다",
      subtitle: "장의 흐름: 위치 확장에서 잔차 통로까지",
      diagram: scene(0, "블록 입력"),
      takeaway: "세 부품이 **토큰 벡터**에 하는 일을 각각 살펴본다",
      narration: "앞 장에서 어텐션과 트랜스포머 블록의 뼈대를 보았다. 이 장은 그 블록 안의 부품을 하나씩 열어 본다. 순서를 모르는 어텐션에 위치를 넣는 회전 방식과 그 길이를 늘리는 방법, 값에 조절값을 곱해 걸러 내는 게이트 활성화, 층과 층 사이에 신호가 지나는 잔차 통로를 차례로 따라간다.",
      mentions: ["위치", "잔차"],
    },
    {
      label: "위치 확장",
      title: "학습 길이 4096에서 목표 길이 32768까지 문맥을 8배 늘린다",
      subtitle: "10.1절 · 회전으로 넣은 위치를 긴 문맥으로 늘리기",
      diagram: scene(1, "위치 m의 벡터", "4096에서 32768"),
      takeaway: "**위치 확장**은 회전을 더 긴 길이에서도 쓸 수 있게 고친다",
      narration: "어텐션은 순서를 모르므로 위치를 계산 안에 넣어야 한다. RoPE는 질의와 키의 좌표 쌍을 위치에 비례한 각도로 돌려 상대 위치를 넣는다. 학습에서 본 최대 길이 4096을 32768로 밀면 배율 s=8이고, 저주파 차원이 낯선 위상으로 밀려난다. PI와 NTK-aware를 거쳐 YaRN은 주파수 대역마다 늘리는 정도를 달리하고 어텐션 크기를 보정한다.",
      mentions: ["위치 확장", "32768"],
    },
    {
      label: "게이트 활성화",
      title: "(2, −3)에 조절값을 칸별로 곱하면 약 (1.462117, 0.806824)가 된다",
      subtitle: "10.2절 · 값을 만들고 조절값을 따로 만들어 곱하기",
      diagram: scene(2, "입력 (1, −1)", "곱 (1.46, 0.81)"),
      takeaway: "**게이트 활성화**는 값과 조절값을 두 경로로 만들어 곱한다",
      narration: "입력 (1, −1)에서 한 계산은 보낼 내용 (2, −3)을, 다른 계산은 조절값을 만든다. 소수 여섯째 자리까지 표시한 조절값은 (0.731059, −0.268941)이다. 반올림하기 전의 값으로 같은 위치끼리 곱하면 약 (1.462117, 0.806824)이고, 두 음수가 곱해진 둘째 칸은 양수가 된다. GELU와 SiLU는 각 칸의 값에 적용하는 함수다. SwiGLU에서는 두 행렬로 나눈 경로 중 하나에 SiLU를 적용한 뒤 두 경로의 값을 곱한다. 경로가 늘면 계산량도 함께 비교해야 한다.",
      mentions: ["게이트 활성화", "곱"],
    },
    {
      label: "잔차 통로",
      title: "통로를 n=4개로 늘리면 층마다 16MiB가 64MiB로 커진다",
      subtitle: "10.3절 · 잔차 stream을 여러 갈래로 나누어 옮기기",
      diagram: scene(3, "앞 층의 출력 h", "n=4, 64MiB"),
      takeaway: "**잔차 통로**를 여러 갈래로 늘리면 읽고 섞고 쓰는 단계가 생긴다",
      narration: "표준 잔차 연결은 층의 출력을 하나의 통로에 더한다. Hyper-connection은 n개 통로의 값을 모아 층에 넣고, 층의 출력을 나눠 쓴 값에 기존 통로끼리 섞은 값을 더한다. 통로 하나가 16MiB라면 n=4에서 층마다 64MiB가 든다. 여러 층에서 섞는 동안 신호가 커질 수 있어 mHC는 섞는 행렬의 원소를 0 이상으로 두고 각 행과 열의 합을 1로 맞춘다.",
      mentions: ["잔차 통로", "64MiB"],
    },
  ],
};
