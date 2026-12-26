import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: contract(파일 제출 → 상태 확인 → 결과 → 마감). 문서 값은 2026-12-24 확인분(본문 표와 같다). */

const APP: ShortNode = { id: "app", label: "호출 앱", role: "일을 맡김", x: C[0], y: R[0] };
const API = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "api", label: "배치 API", role, x: C[1], y: R[0], tone });
const BOX = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });
const PRICE = BOX("price", "가격", "표준의 50%", C[0], R[2], "accent");
const RESULT = BOX("result", "결과 파일", "custom_id", C[1], R[1], "store");

export const BATCH_CONTRACT_SHORT: ShortExplainerSpec = {
  id: "batch-contract",
  tag: "배치 API의 약속",
  question: "반값의 대가는 무엇일까?",
  scenes: [
    {
      label: "제출",
      title: "요청을 한꺼번에 내고 값을 깎는다",
      subtitle: "두 공급자 문서 모두 50%",
      diagram: {
        nodes: [APP, API("묶음 접수"), PRICE],
        edges: [{ from: "app", to: "api", label: "파일" }],
        pulses: [{ from: "app", to: "api", kind: "payload" }],
        highlight: ["price"],
      },
      takeaway: "**배치 API**의 가격은 표준의 50%다",
      narration: "호출 앱이 요청 묶음을 배치 API에 낸다. 값은 표준의 50%이고 응답은 바로 돌아오지 않는다.",
      mentions: ["호출 앱", "배치 API", "표준의 50%"],
    },
    {
      label: "확인",
      title: "나중에 상태를 확인한다",
      subtitle: "완료 창은 24시간",
      diagram: {
        nodes: [APP, API("24시간 창", "accent"), PRICE],
        edges: [{ from: "app", to: "api", dir: "both" }],
        pulses: [{ from: "app", to: "api", kind: "request" }],
        highlight: ["api"],
      },
      takeaway: "시간을 내놓는 대신 **24시간 창**을 받는다",
      narration: "호출 앱은 상태를 물어보며 기다린다. 약속은 24시간 창이고, Anthropic 문서의 '대부분 1시간 안'은 보장이 아니다.",
      mentions: ["호출 앱", "24시간 창"],
    },
    {
      label: "결과",
      title: "결과는 순서가 다를 수 있다",
      subtitle: "건별로 성공과 오류",
      diagram: {
        nodes: [APP, API("24시간 창", "muted"), PRICE, RESULT],
        edges: [{ from: "api", to: "result" }],
        pulses: [{ from: "api", to: "result", kind: "payload" }],
        highlight: ["result"],
      },
      takeaway: "**custom_id**로 요청과 결과를 짝짓는다",
      narration: "끝난 건은 결과 파일에 담긴다. OpenAI 문서에 따르면 줄 순서가 입력과 다를 수 있어 custom_id로 맞춘다. 한 건의 실패가 묶음 전체의 실패는 아니다.",
      mentions: ["결과 파일", "custom_id"],
    },
    {
      label: "창 넘김",
      title: "창을 넘긴 건의 처리는 공급자마다 다르다",
      subtitle: "expired 또는 오류 파일",
      diagram: {
        nodes: [APP, API("24시간 창", "warn"), PRICE, RESULT, BOX("late", "남은 요청", "만료", C[0], R[1], "warn")],
        edges: [{ from: "api", to: "result" }, { from: "api", to: "late" }],
        pulses: [{ from: "api", to: "late", kind: "payload" }],
        highlight: ["late"],
      },
      takeaway: "**남은 요청**은 만료된다",
      narration: "Anthropic은 남은 요청을 expired로 두고 청구하지 않는다. OpenAI는 끝난 응답은 남겨 그만큼 청구하고 나머지는 오류 파일에 적는다.",
      mentions: ["남은 요청"],
    },
  ],
};
