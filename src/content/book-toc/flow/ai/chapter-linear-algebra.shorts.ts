import type { ShortScene, ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 2부 4장 ‘벡터와 행렬’ 흐름. 부 층 4장 칸(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)이고 경로는 "1권 이론 › 왜 되나 › 벡터와 행렬"이다.
 * 장면 i ↔ 본문 절: 4.1 math-vectors-inner-products, 4.2 math-matrices-svd (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 4.1은 벡터 (3, 4)의 길이 5와 가로 부분 (3, 0), 4.2는 입력 (4, 2)가 규칙을 지나 (10, 8)이 되는 계산.
 * 두 글의 예시 값은 서로 다르다. 주인공 ‘숫자 묶음’은 같은 분홍 원 점으로 이어지고 칸마다 값만 바뀐다.
 * 무대 틀: 숫자 묶음은 C0·R0, 절 상자는 시계 방향으로 굽는 같은 길(C1·R0, C1·R1)에 놓는다.
 */
const ZOOM = { path: ["1권 이론", "왜 되나", "벡터와 행렬"], origin: { x: 222, y: 99 } } as const;
const BUNDLE = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "bundle", label: "숫자 묶음", role, x: C[0], y: R[0], tone });
const VEC = (tone: ShortNode["tone"] = "muted", role = "길이와 방향"): ShortNode => ({ id: "vec", label: "벡터·내적", role, x: C[1], y: R[0], tone });
const MAT = (tone: ShortNode["tone"] = "muted", role = "여러 칸을 섞기"): ShortNode => ({ id: "mat", label: "행렬·SVD", role, x: C[1], y: R[1], tone });

export const LINEAR_ALGEBRA_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-linear-algebra",
  tag: "4장 벡터와 행렬",
  question: "벡터를 어떻게 재고 바꿀까?",
  scenes: ([
    {
      label: "숫자 묶음",
      title: "숫자 두 칸을 한 묶음으로 다룬다",
      subtitle: "묶음 하나를 재고, 섞는 규칙으로 간다",
      diagram: { nodes: [BUNDLE("두 칸"), VEC(), MAT()], zoom: ZOOM, highlight: ["bundle"] },
      takeaway: "**숫자 묶음**을 먼저 재고, 다음에 섞는다",
      narration: "2부의 두 문제는 입력 두 개를 한꺼번에 계산하려고 숫자를 묶었다. 이 장은 벡터·내적으로 숫자 묶음 하나의 길이와 방향을 재는 절과, 묶음을 섞는 규칙을 읽는 행렬·SVD 절을 차례로 지난다.",
      mentions: ["숫자 묶음", "벡터·내적", "행렬·SVD"],
    },
    {
      label: "벡터·내적",
      title: "(3, 4)의 길이는 5이고 가로 부분은 (3, 0)이다",
      subtitle: "4.1절 · 길이와 한 방향의 부분",
      diagram: {
        nodes: [BUNDLE("(3, 4)", "base"), VEC("accent", "길이 5·(3,0)"), MAT()],
        edges: [{ from: "bundle", to: "vec" }],
        pulses: [{ from: "bundle", to: "vec", kind: "request" }],
        zoom: ZOOM,
        highlight: ["vec"],
      },
      takeaway: "**벡터·내적**으로 길이 5와 가로 부분 (3, 0)을 따로 읽는다",
      narration: "숫자 묶음 (3, 4)의 길이는 3의 제곱과 4의 제곱을 더해 제곱근을 취한 5다. 가로 방향의 부분만 남기면 (3, 0)이 되고, 세로의 4는 이 계산에서 사라진다. 이 절은 길이와 한 방향의 부분이 서로 다른 질문의 답임을 보인다.",
      mentions: ["숫자 묶음", "(3, 4)", "벡터·내적", "길이 5", "(3, 0)"],
    },
    {
      label: "행렬·SVD",
      title: "(4, 2)가 규칙을 지나 (10, 8)이 된다",
      subtitle: "4.2절 · 섞는 규칙과 방향별 배율",
      diagram: {
        nodes: [BUNDLE("(4, 2)", "base"), VEC("base", "각 행과 내적"), MAT("accent", "(4,2)→(10,8)")],
        edges: [{ from: "bundle", to: "vec" }, { from: "vec", to: "mat" }],
        pulses: [{ from: "vec", to: "mat", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["mat"],
      },
      takeaway: "**행렬·SVD**는 (10, 8)로 가는 규칙을 방향별로 나눈다",
      narration: "이번에는 새 벡터 (4, 2)와 행렬의 각 행을 내적한다. 첫 출력은 첫 값의 두 배에 둘째 값을 더해 10, 둘째 출력은 첫 값에 둘째 값의 두 배를 더해 8이다. 이 규칙을 방향별 배율로 나눈 것이 SVD이고, 일부 방향을 버리면 어떤 차이가 사라지는지도 따져 본다.",
      mentions: ["(4, 2)", "(10, 8)", "행렬·SVD", "SVD"],
    },
  ] satisfies ShortScene[]).map(withBranches("linear-algebra")),
};
