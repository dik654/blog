// 장면 1 overview, 장면 2 winding-bug, 장면 3 shape-survival, 장면 4 seed-control, 장면 5 broken-not-different, 장면 6 negative-gate
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/negative-result-3d-face-control. 26장 흐름(flow-img-adapt)의 "IC-LoRA" 칸(C0·R1, 조건 넣기)에서 갈라진다.
 * 주인공은 3D 메쉬로 얼굴형을 정하는 가정 사례 하나다.
 */
const ZOOM = { path: ["1권 이론", "고쳐 쓰기", "IC-LoRA"], origin: { x: 222, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-face-mesh",
  tag: "26장 곁가지",
  question: "형태가 전해졌을까?",
  scenes: branchSteps(
    [
      {
        label: "갈림",
        title: "조건 넣기 칸에서 갈라져 얼굴형을 넣는다",
        subtitle: "1절 · 26장의 곁가지",
        add: [
          ["site", "IC-LoRA", "조건 넣기", 0, 0, "muted"],
          ["mesh", "3D 메쉬", "가정 사례", 1, 1],
        ],
        link: [["site", "mesh"]],
        focus: ["mesh"],
        takeaway: "**3D 메쉬**의 형태가 결과에 닿는지 확인한다",
        narration: "26장의 조건 넣기(IC-LoRA) 칸에서 갈라진 곁가지다. 형태는 3D 메쉬로 정하고 모델에는 사진으로 바꾸는 일만 맡기는 가정 사례를 점검한다.",
      },
      {
        label: "법선",
        title: "면이 카메라를 향하는지 먼저 본다",
        subtitle: "2절 · 감김 순서",
        add: [["wind", "감김 순서", "법선 확인", 0, 1]],
        link: [["mesh", "wind"]],
        focus: ["wind"],
        takeaway: "**감김 순서**가 뒤집히면 앞면이 버려진다",
        narration: "렌더가 밋밋하면 진폭을 키우기 전에 감김 순서와 법선을 잰다.",
      },
      {
        label: "전달률",
        title: "형태 차이가 얼마나 남는지 비율로 잰다",
        subtitle: "3절 · η = 0.10(가정)",
        add: [["eta", "전달률 η", "출력÷입력", 0, 2]],
        link: [["wind", "eta"]],
        focus: ["eta"],
        takeaway: "**전달률 η**로 감쇠를 숫자로 적는다",
        narration: "입력의 변동 계수는 60%, 출력은 6%라고 가정한다. 전달률은 6%를 60%로 나눈 10%다.",
      },
      {
        label: "대조군",
        title: "시드만 바꾼 묶음과 견준다",
        subtitle: "4절 · 난수와 구분",
        add: [["seed", "시드 묶음", "대조군", 1, 2]],
        link: [["eta", "seed"]],
        focus: ["seed"],
        takeaway: "**시드 묶음** 범위 밖이어야 제어다",
        narration: "형태를 바꾼 차이가 시드 묶음의 변동과 비슷하면 제어라고 쓸 수 없다.",
      },
      {
        label: "검출",
        title: "낮은 유사도가 붕괴인지부터 가린다",
        subtitle: "5절 · 검출 성공률",
        add: [["detect", "검출 성공률", "붕괴 가르기", 1, 3, "warn"]],
        link: [["seed", "detect"]],
        focus: ["detect"],
        takeaway: "**검출 성공률**이 무너진 구간은 뺀다",
        narration: "이미지가 망가져도 유사도가 낮게 나올 수 있다. 이 경우를 구분하려고 검출 성공률을 유사도 옆에 적는다.",
      },
      {
        label: "기록",
        title: "점검표로 묶고 실패 경로도 남긴다",
        subtitle: "6절 · 합격 기준",
        add: [["log", "점검 기록", "실패도 보존", 0, 3, "store"]],
        link: [["detect", "log"]],
        focus: ["log"],
        takeaway: "**점검 기록**은 한 경로의 통과 여부를 말한다",
        narration: "합격 기준을 먼저 적고 점검 기록에 남긴다. 다른 경로는 같은 표를 다시 돌린다.",
      },
    ],
    ZOOM,
  ),
};
