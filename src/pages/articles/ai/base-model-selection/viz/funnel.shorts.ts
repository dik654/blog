import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: funnel(2절, 걸러 내는 여섯 걸음)과 final(8절, 남은 둘을 내 평가셋으로).
 * 후보 여섯은 가상이다(가·나·다·라·마·바). 숫자는 ../../base-model-selection.tsx 머리 주석의 공유 숫자(설명용 가정).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const POOL = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => N("pool", "후보", role, C[0], R[0], tone);
const LIC = (role: string): ShortNode => N("lic", "이용 조건", role, C[1], R[0], "accent");
const FIT = (role: string): ShortNode => N("fit", "장비", role, C[1], R[1], "accent");
const KO = (role: string): ShortNode => N("ko", "한국어", role, C[0], R[1], "accent");
const TPL = (role: string): ShortNode => N("tpl", "템플릿", role, C[0], R[2], "accent");
const EVAL = (role: string): ShortNode => N("eval", "내 평가셋", role, C[1], R[2], "store");
const BASE = (role: string): ShortNode => N("pick", "기준선", role, C[1], R[3], "accent");

export const BASE_MODEL_FUNNEL_SHORT: ShortExplainerSpec = {
  id: "base-model-funnel",
  tag: "2장 · 기반 모델 고르기",
  question: "후보 여섯 개 중 무엇으로 시작할까?",
  scenes: [
    {
      label: "이용 조건",
      title: "먼저 이용 조건이 내 쓰임을 허용하는지 봅니다",
      subtitle: "학습을 마치고 읽으면 늦습니다",
      diagram: {
        nodes: [POOL("6개"), LIC("6개 중 4개")],
        edges: [{ from: "pool", to: "lic" }],
        pulses: [{ from: "pool", to: "lic", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "비상업 · 업종 제한 2개 탈락", anchor: "middle", tone: "warn" }],
        highlight: ["lic"],
      },
      takeaway: "비상업과 업종 제한 둘이 **여기서** 빠집니다",
      narration: "후보 여섯 개의 이용 조건, 곧 라이선스 원문을 읽어 비상업 전용인 모델과 내 사업 형태를 막는 모델부터 뺍니다. 가상 사례에서는 둘이 빠지고 넷이 남습니다.",
      mentions: ["후보", "이용 조건"],
    },
    {
      label: "장비",
      title: "내 장비에 올라가는 크기만 남깁니다",
      subtitle: "학습과 서빙을 따로 계산합니다",
      diagram: {
        nodes: [POOL("6개"), LIC("4개"), FIT("4개 중 3개")],
        edges: [{ from: "pool", to: "lic" }, { from: "lic", to: "fit", label: "1개 탈락" }],
        pulses: [{ from: "lic", to: "fit", kind: "payload" }],
        marks: [{ x: 144, y: 216, text: "카드 24GB에 가중치가 안 들어가면 탈락", anchor: "middle", tone: "warn" }],
        highlight: ["fit"],
      },
      takeaway: "가중치 바이트 수가 **24GB**를 넘으면 빠집니다",
      narration: "매개변수 수에 숫자 하나당 바이트 수를 곱해 가중치만으로 장비 메모리를 넘는 후보를 뺍니다. 4비트로 줄여도 안 들어가는 하나가 빠져 셋이 남습니다.",
      mentions: ["장비", "24GB"],
    },
    {
      label: "한국어",
      title: "한글이 몇 토큰이 되는지 세어 봅니다",
      subtitle: "같은 문장이 모델마다 몇 배 다릅니다",
      diagram: {
        nodes: [POOL("6개"), LIC("4개"), FIT("3개"), KO("3개 중 2개")],
        edges: [{ from: "pool", to: "lic" }, { from: "lic", to: "fit" }, { from: "fit", to: "ko" }],
        pulses: [{ from: "fit", to: "ko", kind: "payload" }],
        marks: [{ x: 144, y: 216, text: "한글 1자가 2토큰 이상이면 탈락", anchor: "middle", tone: "warn" }],
        highlight: ["ko"],
      },
      takeaway: "한글 한 글자가 **2토큰** 넘게 쪼개지면 빠집니다",
      narration: "내 분야 문장을 후보의 토크나이저로 세어 한국어 지원을 따져 보면 한글이 바이트 조각으로 쪼개지는 후보가 드러납니다. 영어 위주 어휘를 쓰는 하나가 빠지고 둘이 남습니다.",
      mentions: ["한국어", "2토큰"],
    },
    {
      label: "템플릿",
      title: "남은 둘의 채팅 템플릿을 눈으로 확인합니다",
      subtitle: "대화 하나를 문자열로 찍어 봅니다",
      diagram: {
        nodes: [POOL("6개"), LIC("4개"), FIT("3개"), KO("2개"), TPL("5분 점검")],
        edges: [{ from: "ko", to: "tpl", label: "점검" }],
        pulses: [{ from: "ko", to: "tpl", kind: "request" }],
        highlight: ["tpl"],
      },
      takeaway: "시작·종료·패딩 토큰이 **무엇인지** 적어 둡니다",
      narration: "남은 두 모델에 같은 대화를 통과시켜 템플릿이 만든 문자열을 찍고, 시작·종료·패딩 토큰이 정의돼 있는지 적어 둡니다. 이 기록이 나중에 형식 오류를 막아 줍니다.",
      mentions: ["템플릿"],
    },
    {
      label: "평가셋",
      title: "남은 둘을 내 평가셋으로 풉니다",
      subtitle: "프롬프트만 쓰고 점수를 비교합니다",
      diagram: {
        nodes: [POOL("6개"), LIC("4개"), FIT("3개"), KO("2개"), TPL("5분 점검"), EVAL("100문항")],
        edges: [{ from: "tpl", to: "eval", label: "풀기" }],
        pulses: [{ from: "tpl", to: "eval", kind: "payload" }],
        highlight: ["eval"],
      },
      takeaway: "공개 순위가 아니라 **내 100문항**으로 비교합니다",
      narration: "두 후보에게 같은 프롬프트로 내 평가셋 100문항을 풀게 합니다. 공개 순위표의 점수는 모델이 그 문제를 학습했을 수 있어 참고만 합니다.",
      mentions: ["내 평가셋", "100문항"],
    },
    {
      label: "기준선",
      title: "점수가 높은 쪽이 기준선이 됩니다",
      subtitle: "학습 뒤에 이 점수를 넘어야 합니다",
      diagram: {
        nodes: [POOL("6개"), LIC("4개"), FIT("3개"), KO("2개"), TPL("5분 점검"), EVAL("100문항"), BASE("1개 선택")],
        edges: [{ from: "eval", to: "pick", label: "고르기" }],
        pulses: [{ from: "eval", to: "pick", kind: "payload" }],
        highlight: ["pick"],
      },
      takeaway: "조건으로 걸러 내고 **내 점수**로 고릅니다",
      narration: "점수가 높은 쪽을 기반 모델로 고르고 그 점수를 기준선 파일에 적습니다. 학습한 모델이 이 점수를 못 넘으면 그 학습은 쓸모가 없었던 셈입니다.",
      mentions: ["기준선"],
    },
  ],
};
