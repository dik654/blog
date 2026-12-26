import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { flowScene } from "./sceneKit.ts";

/** 본문 대응: #case — 16노드, HBM 36,864GB, 동서 128개, DPU 16개 */
export const COUNT_FLOW: ShortExplainerSpec = {
  id: "b300-count",
  tag: "B300 128 설계",
  question: "128개는 몇 대일까?",
  scenes: [
    flowScene(
      { label: "설치 단위", title: "노드 한 대에 GPU 8개", subtitle: "가정 · 8-GPU 노드",
        takeaway: "**노드 1대**가 설치 단위다",
        narration: "(가정) B300 GPU 128개를 GPU 8개짜리 노드로 묶는다. 노드 1대가 설치 단위다.",
        mentions: ["노드 1대", "GPU 8개"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["one", "노드 1대", "GPU 8개", 1, 0, "accent"],
      ],
      ["req>one"],
      ["one"],
      "설치 단위부터 정한다",
    ),
    flowScene(
      { label: "노드 수", title: "128 나누기 8", subtitle: "올림해도 16",
        takeaway: "GPU 128개는 **연산 노드** 16대가 된다",
        narration: "128을 8로 나누면 16이므로 연산 노드는 16대다. 남는 GPU가 있다면 한 대를 더 올려 세지만 여기서는 딱 떨어진다.",
        mentions: ["연산 노드", "16대"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["one", "노드 1대", "GPU 8개", 1, 0, "base"],
        ["all", "연산 노드", "128÷8=16대", 1, 1, "accent"],
      ],
      ["req>one", "one>all"],
      ["all"],
    ),
    flowScene(
      { label: "HBM", title: "장치에 나뉜 총량", subtitle: "GPU당 288GB",
        takeaway: "**HBM 총량**은 연속 메모리 한 덩어리가 아니다",
        narration: "GPU당 288GB를 쓰면 노드당 약 2.3TB, HBM 총량은 36,864GB다. 128개 장치에 나뉜 값이다.",
        mentions: ["HBM 총량", "36,864GB"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["one", "노드 1대", "GPU 8개", 1, 0, "base"],
        ["all", "연산 노드", "128÷8=16대", 1, 1, "store"],
        ["hbm", "HBM 총량", "36,864GB", 0, 1, "accent"],
      ],
      ["req>one", "one>all", "all>hbm"],
      ["hbm"],
    ),
    flowScene(
      { label: "어댑터", title: "동서와 북남을 따로 센다", subtitle: "노드당 8개와 1개",
        takeaway: "**동서 어댑터** 128개와 북남 DPU 16개",
        narration: "노드마다 동서 통신용 ConnectX-8이 8개면 동서 어댑터는 128개다. 북남 DPU는 노드당 하나라면 16개다.",
        mentions: ["동서 어댑터", "북남 DPU", "128개", "16개"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["one", "노드 1대", "GPU 8개", 1, 0, "base"],
        ["all", "연산 노드", "128÷8=16대", 1, 1, "store"],
        ["hbm", "HBM 총량", "36,864GB", 0, 1, "base"],
        ["ew", "동서 어댑터", "128개", 0, 2, "accent"],
        ["dpu", "북남 DPU", "16개", 1, 2, "accent"],
      ],
      ["req>one", "one>all", "all>hbm", "hbm>ew", "ew>dpu"],
      ["ew", "dpu"],
    ),
    flowScene(
      { label: "남는 일", title: "펼친 수량은 아직 BOM이 아니다", subtitle: "토폴로지에 따라",
        takeaway: "스위치·케이블은 **실제 BOM**에서 다시 확정한다",
        narration: "이 셈은 기준 구성을 펼친 수량이다. 섀시·스위치·케이블을 담는 실제 BOM은 토폴로지와 포트 분할 방식에 맞춰 다시 확정한다.",
        mentions: ["실제 BOM"] },
      [
        ["req", "요청 하나", "GPU 128개", 0, 0, "base"],
        ["one", "노드 1대", "GPU 8개", 1, 0, "base"],
        ["all", "연산 노드", "128÷8=16대", 1, 1, "store"],
        ["hbm", "HBM 총량", "36,864GB", 0, 1, "base"],
        ["ew", "동서 어댑터", "128개", 0, 2, "base"],
        ["dpu", "북남 DPU", "16개", 1, 2, "base"],
        ["oem", "실제 BOM", "다시 확정", 1, 3, "accent"],
      ],
      ["req>one", "one>all", "all>hbm", "hbm>ew", "ew>dpu", "dpu>oem"],
      ["oem"],
    ),
  ],
};
