import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: weeks(10절 주차 표)와 handoff(9절). 숫자와 회사는 모두 지어낸 예제(다온부품유통)의 가정입니다.
 * 왼쪽 열은 사람, 오른쪽 열은 그 사람이 만들거나 가리키는 것입니다.
 */
const ENG = (tone?: ShortNode["tone"]): ShortNode => ({ id: "eng", label: "엔지니어", role: "현장에 붙음", x: C[0], y: R[0], tone });
const ACC: ShortNode = { id: "acc", label: "계정 발급", role: "3주차 수요일", x: C[1], y: R[0] };
const USER: ShortNode = { id: "user", label: "구매 담당", role: "옆자리 사흘", x: C[0], y: R[1] };
const XLS: ShortNode = { id: "xls", label: "엑셀 파일", role: "면담에 없던 것", x: C[1], y: R[1], tone: "store" };
const CHECK: ShortNode = { id: "check", label: "버릴 검증", role: "일치율 91%", x: C[0], y: R[2] };
const SLICE: ShortNode = { id: "slice", label: "얇은 조각", role: "품번으로 이음", x: C[1], y: R[2] };
const PILOT: ShortNode = { id: "pilot", label: "시범 운영", role: "제안만 먼저", x: C[0], y: R[3] };
const HAND = (tone?: ShortNode["tone"]): ShortNode => ({ id: "hand", label: "내부 담당", role: "규칙을 직접 수정", x: C[1], y: R[3], tone });

export const FIELD_WEEKS_SHORT: ShortExplainerSpec = {
  id: "field-twelve-weeks",
  tag: "현장 프로젝트 · 12주",
  question: "12주 동안 엔지니어는 무엇을 남기고, 언제 빠질까?",
  scenes: [
    {
      label: "접근",
      title: "계정 신청은 첫날 넣습니다",
      subtitle: "발급은 3주차 수요일이었습니다(가정)",
      diagram: {
        nodes: [ENG(), ACC],
        edges: [{ from: "eng", to: "acc", label: "신청" }],
        pulses: [{ from: "eng", to: "acc", kind: "request" }],
        marks: [{ x: 144, y: 118, text: "기다리는 동안은 받은 표본", anchor: "middle" }],
        highlight: ["acc"],
      },
      takeaway: "접근은 **첫날** 신청하고 표본으로 먼저 움직입니다",
      narration: "엔지니어는 첫날 읽기 계정을 신청합니다. 계정 발급은 3주차 수요일이었고, 그 전에는 담당자가 내려받아 준 표본으로 일했습니다.",
      mentions: ["계정 발급", "엔지니어"],
    },
    {
      label: "첫 방문",
      title: "구매 담당자 옆에 앉아 아침 작업을 봅니다",
      subtitle: "면담에 나오지 않던 엑셀 파일이 열립니다",
      diagram: {
        nodes: [ENG(), ACC, USER, XLS],
        edges: [
          { from: "eng", to: "acc", dir: "none" },
          { from: "eng", to: "user", label: "관찰", labelSide: "flip" },
          { from: "user", to: "xls", label: "엶" },
        ],
        pulses: [{ from: "user", to: "xls", kind: "payload" }],
        highlight: ["user", "xls"],
      },
      takeaway: "요청서에 없던 **엑셀 파일**이 옆자리에서 나옵니다",
      narration: "사흘 동안 구매 담당자 옆에 앉으면 담당자가 공유 폴더의 엑셀 파일을 여는 모습이 보입니다. 공급사 조건이 거기에만 있었습니다.",
      mentions: ["구매 담당", "엑셀 파일"],
    },
    {
      label: "첫 연결",
      title: "계정이 열린 날 실데이터를 처음 잇습니다",
      subtitle: "품번을 맞추니 0%가 91%가 됩니다",
      diagram: {
        nodes: [ENG(), ACC, USER, XLS, CHECK, SLICE],
        edges: [
          { from: "eng", to: "acc", dir: "none" },
          { from: "eng", to: "user", dir: "none" },
          { from: "user", to: "xls", dir: "none" },
          { from: "check", to: "slice", label: "이음" },
        ],
        pulses: [{ from: "check", to: "slice", kind: "payload" }],
        highlight: ["check", "slice"],
      },
      takeaway: "얇은 조각 하나를 먼저 **끝까지** 잇습니다",
      narration: "품번을 정규화하는 버릴 검증을 먼저 세우자 일치율 91%가 나왔고, 맞지 않는 행은 담당자가 고칠 목록으로 보냅니다. 그 뒤에 얇은 조각 하나를 끝까지 잇습니다.",
      mentions: ["버릴 검증", "얇은 조각", "일치율 91%"],
    },
    {
      label: "시범",
      title: "시범 운영은 제안만 하는 것부터 시작합니다",
      subtitle: "예외 유형 셋을 풀고 나서입니다",
      diagram: {
        nodes: [ENG(), ACC, USER, XLS, CHECK, SLICE, PILOT],
        edges: [
          { from: "eng", to: "acc", dir: "none" },
          { from: "eng", to: "user", dir: "none" },
          { from: "user", to: "xls", dir: "none" },
          { from: "check", to: "slice", dir: "none" },
          { from: "check", to: "pilot", label: "예외 셋", labelSide: "flip" },
        ],
        pulses: [{ from: "check", to: "pilot", kind: "payload" }],
        highlight: ["pilot"],
      },
      takeaway: "담당자가 **직접 확인**할 수 있을 때까지 제안만 합니다",
      narration: "시범 운영 첫 주에는 예외 셋을 푼 뒤 추천마다 근거 표를 붙여 제안만 합니다. 발주 버튼은 담당자가 누릅니다.",
      mentions: ["시범 운영", "예외 셋"],
    },
    {
      label: "인계",
      title: "마지막 주에 내부 담당이 규칙을 직접 고칩니다",
      subtitle: "엔지니어는 옆에서 보기만 합니다",
      diagram: {
        nodes: [ENG(), ACC, USER, XLS, CHECK, SLICE, PILOT, HAND()],
        edges: [
          { from: "eng", to: "acc", dir: "none" },
          { from: "eng", to: "user", dir: "none" },
          { from: "user", to: "xls", dir: "none" },
          { from: "check", to: "slice", dir: "none" },
          { from: "check", to: "pilot", dir: "none" },
          { from: "pilot", to: "hand", label: "넘김" },
        ],
        pulses: [{ from: "pilot", to: "hand", kind: "payload" }],
        highlight: ["hand"],
      },
      takeaway: "규칙은 **내부 담당**이 고치고 확인합니다",
      narration: "인계 주간에 거래를 끊은 공급사가 생겼고, 내부 담당이 금지 규칙을 직접 수정해 정답 사례를 다시 돌렸습니다.",
      mentions: ["내부 담당", "직접 수정"],
    },
    {
      label: "빠짐",
      title: "엔지니어가 없어도 같은 일이 돌아갑니다",
      subtitle: "그래야 12주가 끝난 것입니다",
      diagram: {
        nodes: [ENG("muted"), ACC, USER, XLS, CHECK, SLICE, PILOT, HAND("accent")],
        edges: [
          { from: "eng", to: "acc", dir: "none" },
          { from: "eng", to: "user", dir: "none" },
          { from: "user", to: "xls", dir: "none" },
          { from: "check", to: "slice", dir: "none" },
          { from: "check", to: "pilot", dir: "none" },
          { from: "pilot", to: "hand", dir: "none" },
        ],
        highlight: ["hand"],
      },
      takeaway: "끝은 **엔지니어 없이** 변경까지 되는 날입니다",
      narration: "엔지니어 상자는 흐려지고 선을 잡는 쪽이 내부 담당이 됩니다. 연장이 아니라 이 상태가 12주의 끝입니다.",
      mentions: ["엔지니어", "내부 담당"],
    },
  ],
};
