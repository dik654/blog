// 장면 1 overview, 장면 2 seed-null, 장면 3 blend-regression, 장면 4 distillation-bottleneck, 장면 5 bank-capacity, 장면 6 diversity-gate
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../../../../pages/articles/ai/shared/branchShortSteps.ts";

/**
 * 곁가지 글 머리 큰 그림: ai/generative-identity-diversity. 26장 흐름(flow-img-adapt)의 "IC-LoRA" 칸(C0·R1, 조건 넣기)에서 갈라진다.
 * 주인공은 서로 다른 얼굴 100개가 필요하다는 가정 사례 하나다.
 */
const ZOOM = { path: ["1권 이론", "고쳐 쓰기", "IC-LoRA"], origin: { x: 222, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gen-diverse",
  tag: "26장 곁가지",
  question: "서로 다르게 만들려면?",
  scenes: branchSteps(
    [
      {
        label: "갈림",
        title: "조건 넣기 칸에서 갈라져 인물 수를 늘린다",
        subtitle: "1절 · 26장의 곁가지",
        add: [
          ["site", "IC-LoRA", "조건 넣기", 0, 0, "muted"],
          ["req", "인물 100명", "가정 사례", 1, 1],
        ],
        link: [["site", "req"]],
        focus: ["req"],
        takeaway: "**인물 100명**을 얻으려면 무엇을 바꿀까",
        narration: "26장의 조건 넣기(IC-LoRA) 칸에서 갈라진 곁가지다. 서로 다른 캐릭터 얼굴이 100개 필요한 가정 사례를 두고 답을 가리는 실험 설계를 세운다.",
      },
      {
        label: "시드",
        title: "시드만 바꾸면 인물이 바뀌는지 잰다",
        subtitle: "2절 · 바닥과 천장",
        add: [["seed", "시드", "하나만 바꿈", 0, 1]],
        link: [["req", "seed"]],
        focus: ["seed"],
        takeaway: "**시드** 묶음을 바닥·천장 사이에서 읽는다",
        narration: "두 얼굴의 유사도가 높을수록 차이는 작다. 시드만 바꾼 묶음에서 인물 간 차이가 같은 시드의 재현 오차에 가까운지, 서로 다른 사람을 모은 묶음에 가까운지 본다.",
      },
      {
        label: "섞기",
        title: "조건을 섞으면 가운데로 모일 수 있다",
        subtitle: "3절 · 길이 계산",
        add: [["mix", "조건 섞기", "중간 점", 0, 2, "warn"]],
        link: [["seed", "mix"]],
        focus: ["mix"],
        takeaway: "**조건 섞기**는 평균 쪽으로 끌릴 수 있다",
        narration: "조건 섞기는 새 인물 대신 분포 중심에 가까운 모양을 줄 수 있다. 모델마다 재야 한다.",
      },
      {
        label: "원인",
        title: "어휘 탓인지 가중치 탓인지 가른다",
        subtitle: "4절 · 양방향 고정",
        add: [["weight", "가중치", "문장과 교차", 1, 2]],
        link: [["mix", "weight"]],
        focus: ["weight"],
        takeaway: "**가중치**와 문장을 번갈아 고정한다",
        narration: "문장을 고정하고 가중치를 바꾸고, 가중치를 고정하고 문장을 바꿔 원인을 가른다.",
      },
      {
        label: "뱅크",
        title: "참조 뱅크는 크기만큼만 인물을 준다",
        subtitle: "5절 · 43.4명(가정)",
        add: [["bank", "참조 뱅크", "얼굴 K개", 1, 3, "store"]],
        link: [["weight", "bank"]],
        focus: ["bank"],
        takeaway: "**참조 뱅크** 크기가 인물 수의 상한이다",
        narration: "참조 뱅크의 50명을 같은 확률로, 중복을 허용해 100번 뽑는다고 가정하자. 서로 다른 인물 수의 기댓값은 약 43.4명이다.",
      },
      {
        label: "판정",
        title: "쌍 수가 적으면 결론이 흔들린다",
        subtitle: "6절 · 구간과 기준",
        add: [["gate", "통과 기준", "실험 전 고정", 0, 3]],
        link: [["bank", "gate"]],
        focus: ["gate"],
        takeaway: "**통과 기준**은 쌍 수·구간과 함께 먼저 정한다",
        narration: "통과 기준을 실험 전에 적는다. 15쌍으로는 판단이 서지 않는다.",
      },
    ],
    ZOOM,
  ),
};
