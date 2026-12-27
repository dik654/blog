import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "./record-path.ts";

// 3장 정복과 시민권 · global-history/conquest-disease-silver-and-oceanic-exchange → global-history/revolutions-citizenship-and-industrial-empires
const draw = recordPath([
  ["은의 행선지", "포토시 은"],
  ["시민의 명부", "투표 자격"],
], { path: ["역사", "2권 세계사", "정복과 시민권"], origin: { x: 222, y: 25 } });

export const HISTORY_CHAPTER_CITIZENS_SHORT: ShortExplainerSpec = {
  id: "hist-c-citizens",
  tag: "3장 정복과 시민권",
  question: "은을 캐고 세금을 낸 사람은 어떤 권리를 가졌을까?",
  scenes: [
    {
      label: "출발",
      title: "은의 행선지에서 빠진 사람들",
      subtitle: "3장 정복과 시민권 (가정)",
      diagram: draw(0, "포토시의 은", ["광산", "은 100단위"], ["결제 장부", "노동은 어디에"]),
      takeaway: "**결제 장부**에서 광산 노동의 조건까지 읽을 수 있을까?",
      narration: "(가정) 포토시 광산에서 나온 은 100단위의 행선지를 적는다. 결제 장부를 따라갈수록 은이 간 곳과 강제로 일한 사람이 남은 곳이 멀어진다.",
      mentions: ["광산", "은 100단위", "결제 장부"],
    },
    {
      label: "은의 행선지",
      title: "유럽 장부에 잡힌 은이 다시 바다를 건넌다",
      subtitle: "3.1 · 은의 행선지 (가정)",
      diagram: draw(1, "아시아 몫 40", ["안데스 광산", "정련한 은 100"], ["유럽에서", "60 중 40 이동"]),
      takeaway: "**안데스** 광산의 노동과 아시아의 결제를 함께 본다",
      narration: "(가정) 안데스에서 정련한 은 100 가운데 15는 현지에 남고 25는 세금과 운송, 손실로 빠진다. 유럽에서 장부에 올린 60 중 40이 아시아 시장으로 이어진다.",
      mentions: ["안데스", "정련한 은 100", "60 중 40"],
    },
    {
      label: "시민의 명부",
      title: "권리를 선언한 뒤 누가 투표했을까",
      subtitle: "3.2 · 시민의 명부 (가정)",
      diagram: draw(2, "투표한 30명", ["주민 100명", "권리 선언"], ["참여 조건", "투표 30명"]),
      takeaway: "**주민 100명**을 명부와 대조하면 배제된 사람이 보인다",
      narration: "(가정) 한 공화국의 주민 100명 가운데 재산과 성별, 신분 조건을 통과한 30명만 투표한다. 40명은 세금과 노동 의무를 지면서도 표가 없고, 나머지 30명은 노예나 식민지 신민 등으로 분류된다.",
      mentions: ["주민 100명", "30명"],
    },
  ],
};
