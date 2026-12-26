import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { flowScene } from "./sceneKit.ts";

/** 본문 대응: #picture — 학습·추론·혼합에 따른 망 선택 */
export const TRAFFIC_FLOW: ShortExplainerSpec = {
  id: "b300-traffic",
  tag: "B300 128 설계",
  question: "어느 망이 먼저인가?",
  scenes: [
    flowScene(
      { label: "학습", title: "한 작업이 16노드에 걸치면", subtitle: "집단 통신이 잦다",
        takeaway: "**학습 작업** 하나라면 동서 망이 먼저다",
        narration: "학습 작업 하나가 16노드에 걸치면 노드 사이 집단 통신이 자주 일어난다. 그래서 동서 망의 지연·처리량·무손실 동작을 우선한다.",
        mentions: ["학습 작업", "동서 망"] },
      [
        ["req", "요청 하나", "16노드 사용", 0, 0, "base"],
        ["train", "학습 작업", "하나가 16대", 1, 0, "accent"],
        ["ew", "동서 망", "지연·처리량", 1, 1, "accent"],
      ],
      ["req>train", "train>ew"],
      ["train", "ew"],
    ),
    flowScene(
      { label: "추론", title: "독립 복제본만 놓으면", subtitle: "촘촘한 통신이 준다",
        takeaway: "**추론 복제본**이라면 북남·저장이 커진다",
        narration: "서로 독립인 추론 복제본만 올리면 모든 노드가 촘촘하게 통신할 필요가 줄고, 북남·저장 경로가 더 중요해질 수 있다.",
        mentions: ["추론 복제본", "북남·저장"] },
      [
        ["req", "요청 하나", "16노드 사용", 0, 0, "base"],
        ["train", "학습 작업", "하나가 16대", 1, 0, "base"],
        ["ew", "동서 망", "지연·처리량", 1, 1, "store"],
        ["infer", "추론 복제본", "서로 독립", 0, 1, "accent"],
        ["ns", "북남·저장", "요청·저장", 0, 2, "accent"],
      ],
      ["req>train", "train>ew", "req>infer", "infer>ns"],
      ["infer", "ns"],
    ),
    flowScene(
      { label: "혼합", title: "한 망을 함께 쓸까 나눌까", subtitle: "둘을 섞어 쓸 때",
        takeaway: "**혼합 운영**은 공유와 분리를 정해야 한다",
        narration: "혼합 운영에서는 망 하나를 모든 트래픽이 함께 쓸지, 계산·저장·관리 경로를 나눌지 정해야 한다.",
        mentions: ["혼합 운영"] },
      [
        ["req", "요청 하나", "16노드 사용", 0, 0, "base"],
        ["train", "학습 작업", "하나가 16대", 1, 0, "base"],
        ["ew", "동서 망", "지연·처리량", 1, 1, "store"],
        ["infer", "추론 복제본", "서로 독립", 0, 1, "base"],
        ["ns", "북남·저장", "요청·저장", 0, 2, "store"],
        ["mix", "혼합 운영", "공유냐 분리냐", 1, 2, "accent"],
      ],
      ["req>train", "train>ew", "ew>mix", "req>infer", "infer>ns", "ns>mix"],
      ["mix"],
    ),
    flowScene(
      { label: "분리의 값", title: "나누면 덜 번지고 더 든다", subtitle: "장애·혼잡과 장비 수",
        takeaway: "**분리의 값**은 늘어나는 장비와 운영 대상이다",
        narration: "경로를 나누면 장애와 혼잡이 번지는 범위는 준다. 분리의 값은 늘어나는 스위치·광모듈·운영 대상이다.",
        mentions: ["분리의 값"] },
      [
        ["req", "요청 하나", "16노드 사용", 0, 0, "base"],
        ["train", "학습 작업", "하나가 16대", 1, 0, "base"],
        ["ew", "동서 망", "지연·처리량", 1, 1, "store"],
        ["infer", "추론 복제본", "서로 독립", 0, 1, "base"],
        ["ns", "북남·저장", "요청·저장", 0, 2, "store"],
        ["mix", "혼합 운영", "공유냐 분리냐", 1, 2, "base"],
        ["cost", "분리의 값", "장비·운영 증가", 1, 3, "accent"],
      ],
      ["req>train", "train>ew", "ew>mix", "req>infer", "infer>ns", "ns>mix", "mix>cost"],
      ["cost"],
    ),
  ],
};
