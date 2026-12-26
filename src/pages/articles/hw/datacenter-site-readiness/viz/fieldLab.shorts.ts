import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { fieldLabScenes } from "../../fieldLabHead.ts";

/** 본문 대응: 현장 드릴 절(#field-lab) 머리 그림. 값은 그 절의 확인 원장과 예시 출력에서 가져왔다(실측 아님). */
export const SITE_LAB_SHORT: ShortExplainerSpec = {
  id: "site-lab",
  tag: "현장 드릴",
  question: "반입해도 될까?",
  scenes: fieldLabScenes({
    boxes: {
      items: ["네 조건", "서명할 사람"],
      command: ["도면 묶음", "판과 계측"],
      normal: ["revision C", "서명 yes"],
      failure: ["SLD는 B", "하중 미승인"],
      action: ["반입 중지", "닫힐 때까지"],
    },
    scenes: [
      { label: "명령", title: "켜기 전에는 문서와 계측으로 검수한다", subtitle: "sha256sum과 현장 계측", takeaway: "**네 조건**을 **도면 묶음**의 판으로 확인한다", narration: "하중, 전기, 냉각, 동선의 네 조건을 누가 서명할지 정하고, 도면 묶음의 hash와 현장 계측값을 남긴다.", mentions: ["네 조건", "도면 묶음"] },
      { label: "정상", title: "도면 판과 승인이 모두 맞는다", subtitle: "A/B feed 분리 확인", takeaway: "**revision C**에 **서명 yes**면 반입한다", narration: "도면이 revision C로 기록되고 A/B feed가 분리되며 구조와 냉각의 서명 yes면 장비를 반입한다.", mentions: ["revision C", "서명 yes"] },
      { label: "실패", title: "도면 판이 어긋나고 항목이 남았다", subtitle: "누수 시험도 대기", takeaway: "**SLD는 B**인데 rack 도면은 C다", narration: "rack elevation은 C인데 SLD는 B이고 이동 하중 경로는 하중 미승인, CDU 누수 시험은 대기다.", mentions: ["SLD는 B", "하중 미승인"] },
      { label: "조치", title: "설치팀 재량으로 밀고 나가지 않는다", subtitle: "energization도 함께 멈춤", takeaway: "열린 항목이 닫힐 때까지 **반입 중지**다", narration: "판 불일치와 대기 중인 hold point가 닫힐 때까지 반입 중지와 energization 중지를 유지한다.", mentions: ["반입 중지", "닫힐 때까지"] },
    ],
  }),
};
