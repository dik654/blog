import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview → nfc(토큰 수) → clean·serving(같은 상자를 양쪽에) → morph(검색 색인에만 형태소 분석).
 * 사례: 글자 "한"과 문장 "근저당권설정등기를 말소하였다". 토큰 수 39 대 111은 영어 위주 바이트 BPE 토크나이저 파일(GPT-2, tokenizers 0.23.3)로 직접 센 값이다.
 */
const TXT: ShortNode = { id: "txt", label: "글자 한", role: "눈으로는 하나", x: C[0], y: R[0], tone: "base" };
const FORMS = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "forms", label: "저장 모양", role, x: C[1], y: R[0], tone });
const TOK = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "tok", label: "토크나이저", role: "토큰으로 쪼갬", x: C[1], y: R[2], tone });
const CNT = (role: string, tone: ShortNode["tone"] = "warn"): ShortNode => ({ id: "cnt", label: "토큰 수", role, x: C[1], y: R[3], tone });
const NFC = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "nfc", label: "NFC 상자", role: "한 모양으로 통일", x: C[1], y: R[1], tone });
const SERVE: ShortNode = { id: "serve", label: "서빙 입력", role: "사용자가 보낸 글", x: C[0], y: R[1], tone: "accent" };
const MORPH: ShortNode = { id: "morph", label: "형태소 분석", role: "검색 색인 전용", x: C[0], y: R[2], tone: "accent" };
const INDEX: ShortNode = { id: "index", label: "어휘 색인", role: "낱말로 찾는 검색", x: C[0], y: R[3], tone: "store" };

export const NORMALIZE_SHORT: ShortExplainerSpec = {
  id: "korean-normalize",
  tag: "한국어 정규화",
  question: "눈으로 같은 한국어 글은 왜 컴퓨터에서 다르게 보일까, 그리고 어디서 맞춰야 할까?",
  scenes: [
    {
      label: "한 글자",
      title: "화면에는 글자 한이 하나로 보인다",
      subtitle: "그런데 저장은 두 가지다",
      diagram: { nodes: [TXT, FORMS("아직 안 정함", "muted"), TOK("muted")], highlight: ["txt"] },
      takeaway: "**글자 한**은 눈으로는 언제나 하나입니다",
      narration: "화면의 글자 한은 어느 파일에서 왔든 똑같이 하나로 보입니다. 하지만 저장 모양은 두 가지일 수 있고, 그 모양이 토크나이저로 들어갑니다.",
      mentions: ["글자 한", "저장 모양", "토크나이저"],
    },
    {
      label: "두 모양",
      title: "완성형은 1칸, 조합형은 3칸(자모 셋)으로 저장된다",
      subtitle: "3바이트 대 9바이트",
      diagram: {
        nodes: [TXT, FORMS("1칸 또는 3칸"), TOK("muted")],
        edges: [{ from: "txt", to: "forms", label: "저장" }],
        pulses: [{ from: "txt", to: "forms", kind: "payload" }],
        highlight: ["forms"],
      },
      takeaway: "**저장 모양**이 1칸일 수도 3칸일 수도 있습니다",
      narration: "같은 글자 한이 완성형으로는 코드 1칸이고 조합형으로는 자모 3칸입니다. 눈으로는 구별할 수 없지만 컴퓨터는 서로 다른 글로 읽습니다.",
      mentions: ["저장 모양", "글자 한"],
    },
    {
      label: "토큰 수",
      title: "토크나이저에 넣으면 토큰 수가 다르게 나온다",
      subtitle: "39개 대 111개",
      diagram: {
        nodes: [TXT, FORMS("1칸 또는 3칸", "muted"), TOK("accent"), CNT("39개 대 111개")],
        edges: [{ from: "forms", to: "tok", label: "넣음" }, { from: "tok", to: "cnt" }],
        pulses: [{ from: "forms", to: "tok", kind: "payload" }],
        highlight: ["tok", "cnt"],
      },
      takeaway: "**토큰 수**가 같은 문장에서 세 배 가까이 달라집니다",
      narration: "영어 위주의 바이트 토크나이저에 같은 문장을 완성형과 조합형으로 넣으면 토큰이 39개와 111개로 나옵니다. 토크나이저에 정규화가 내장된 모델은 이 차이가 없습니다.",
      mentions: ["토크나이저", "토큰 수"],
    },
    {
      label: "NFC",
      title: "앞에 NFC 상자를 끼우면 두 모양이 같아진다",
      subtitle: "학습 자료를 만들 때 맨 먼저 지난다",
      diagram: {
        nodes: [TXT, FORMS("1칸 또는 3칸", "muted"), NFC(), TOK(), CNT("둘 다 39개", "store")],
        edges: [{ from: "forms", to: "nfc", label: "통과" }, { from: "nfc", to: "tok" }, { from: "tok", to: "cnt", dir: "none" }],
        pulses: [{ from: "forms", to: "nfc", kind: "payload" }],
        highlight: ["nfc"],
      },
      takeaway: "**NFC 상자**를 지나면 두 모양이 같은 글이 됩니다",
      narration: "저장 모양이 무엇이든 NFC 상자를 먼저 지나게 하면 완성형으로 통일되어 토크나이저가 보는 글이 같아집니다.",
      mentions: ["NFC 상자", "저장 모양", "토크나이저"],
    },
    {
      label: "서빙에도",
      title: "서빙에 들어오는 글도 같은 상자를 지난다",
      subtitle: "한쪽에만 걸면 그것이 분포 차이가 된다",
      diagram: {
        nodes: [TXT, FORMS("1칸 또는 3칸", "muted"), NFC("muted"), TOK("muted"), CNT("둘 다 39개", "muted"), SERVE],
        edges: [{ from: "serve", to: "nfc" }],
        pulses: [{ from: "serve", to: "nfc", kind: "request" }],
        highlight: ["serve"],
      },
      takeaway: "**서빙 입력**도 같은 NFC 상자를 지납니다",
      narration: "학습 자료에 건 처리는 사용자가 보낸 글에도 똑같이 걸어야 합니다. 한쪽에만 걸면 학습 때 못 본 모양의 글이 서빙에서 들어옵니다.",
      mentions: ["서빙 입력", "NFC 상자"],
    },
    {
      label: "검색만",
      title: "형태소 분석은 낱말로 찾는 검색 색인에만 붙인다",
      subtitle: "모델 입력에는 붙이지 않는다",
      diagram: {
        nodes: [NFC("muted"), TOK("muted"), MORPH, INDEX],
        edges: [{ from: "nfc", to: "morph" }, { from: "morph", to: "index" }],
        pulses: [{ from: "nfc", to: "morph", kind: "payload" }],
        highlight: ["morph", "index"],
      },
      takeaway: "**형태소 분석**은 어휘 색인 쪽 길에만 둡니다",
      narration: "NFC 상자를 나온 글 가운데 낱말로 찾는 검색에 쓸 것만 형태소 분석을 거쳐 어휘 색인에 들어갑니다. 모델에 넣는 입력은 분석하지 않고 그대로 토크나이저로 갑니다.",
      mentions: ["형태소 분석", "어휘 색인", "토크나이저"],
    },
  ],
};
