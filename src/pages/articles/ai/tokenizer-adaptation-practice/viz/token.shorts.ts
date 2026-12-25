import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: count(2절, 세어 보기)와 add·init(5~6절, 새 토큰은 빈 행).
 * 토큰 수는 2026-12-25에 tokenizers 0.23.3으로 각 저장소의 tokenizer.json을 직접 센 값이다(낱말 "근저당권설정등기" 8자: GPT-2 23, Qwen3-8B 8, KLUE-RoBERTa 5).
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const WORD = N("word", "낱말", "근저당권설정등기", C[0], R[0], "store");
const GPT = (tone: ShortNode["tone"] = "accent") => N("gpt", "영어 위주 어휘", "23토큰", C[1], R[0], tone);
const QW = (tone: ShortNode["tone"] = "accent") => N("qw", "다국어 어휘", "8토큰", C[0], R[1], tone);
const KO = (tone: ShortNode["tone"] = "accent") => N("ko", "한국어 어휘", "5토큰", C[1], R[1], tone);
const TAB = (tone: ShortNode["tone"] = "store") => N("tab", "임베딩 표", "줄 = 토큰", C[0], R[2], tone);
const NEW = (tone: ShortNode["tone"] = "warn") => N("new", "새 토큰 줄", "맨 아래 빈 줄", C[1], R[2], tone);
const INIT = N("init", "평균으로 채움", "이 줄만 학습", C[1], R[3], "accent");

export const TOKEN_ROW_SHORT: ShortExplainerSpec = {
  id: "tokenizer-token-row",
  tag: "토크나이저 · 세어 보기와 더하기",
  question: "내 분야 낱말은 몇 토큰이고, 새 토큰을 더하면 무엇이 생길까?",
  scenes: [
    {
      label: "영어 위주",
      title: "영어 위주 어휘는 한글 한 글자를 바이트로 쪼갭니다",
      subtitle: "여덟 글자가 스물세 조각이 됩니다",
      diagram: {
        nodes: [WORD, GPT()],
        edges: [{ from: "word", to: "gpt" }],
        pulses: [{ from: "word", to: "gpt", kind: "payload" }],
        marks: [{ x: 144, y: 118, text: "글자당 3조각 안팎", anchor: "middle", tone: "warn" }],
        highlight: ["gpt"],
      },
      takeaway: "같은 낱말이 **23토큰**으로 늘어납니다",
      narration: "근저당권설정등기는 여덟 글자인데 영어 위주 어휘에서는 스물세 토큰이 됩니다. 한글 한 글자가 바이트 조각 둘이나 셋으로 갈라지기 때문입니다.",
      mentions: ["낱말", "영어 위주 어휘", "23토큰"],
    },
    {
      label: "다국어",
      title: "다국어 어휘는 글자 하나에 토큰 하나쯤입니다",
      subtitle: "용어를 통째로 알지는 못합니다",
      diagram: {
        nodes: [WORD, GPT("base"), QW()],
        edges: [{ from: "word", to: "gpt" }, { from: "word", to: "qw", label: "8자 = 8" }],
        pulses: [{ from: "word", to: "qw", kind: "payload" }],
        highlight: ["qw"],
      },
      takeaway: "글자 수와 토큰 수가 **거의 같습니다**",
      narration: "다국어 어휘에서는 같은 낱말이 8토큰입니다. 한글 한 글자가 한 토큰으로 있으니 비용은 줄지만 용어 하나를 한 덩어리로 알지는 못합니다.",
      mentions: ["다국어 어휘", "8토큰"],
    },
    {
      label: "한국어",
      title: "한국어를 많이 본 어휘는 낱말 조각이 한 칸입니다",
      subtitle: "근저당이 한 토큰으로 나옵니다",
      diagram: {
        nodes: [WORD, GPT("base"), QW("base"), KO()],
        edges: [{ from: "word", to: "qw" }, { from: "gpt", to: "ko", dir: "none", label: "비교" }],
        pulses: [{ from: "gpt", to: "ko", kind: "payload" }],
        highlight: ["ko"],
      },
      takeaway: "자주 나오는 조각은 **한 칸**이 됩니다",
      narration: "한국어 어휘로는 근저당, 권, 설, 정, 등기의 5토큰이 됩니다. 어휘가 한국어 글을 많이 보았다는 뜻이고, 같은 칸 수로 더 긴 문서를 넣을 수 있습니다.",
      mentions: ["한국어 어휘", "5토큰"],
    },
    {
      label: "임베딩 표",
      title: "토큰 하나마다 임베딩 표의 줄 하나가 있습니다",
      subtitle: "번호가 곧 줄 번호입니다",
      diagram: {
        nodes: [WORD, GPT("base"), QW("base"), KO("base"), TAB("accent")],
        edges: [{ from: "qw", to: "tab", label: "id로 조회" }],
        pulses: [{ from: "qw", to: "tab", kind: "request" }],
        highlight: ["tab"],
      },
      takeaway: "토큰 번호가 **표의 줄 번호**입니다",
      narration: "모델은 토큰 번호로 임베딩 표의 같은 번호 줄을 읽어 옵니다. 표에서 줄 = 토큰이라서 토큰마다 학습으로 얻은 벡터가 한 줄씩 있습니다.",
      mentions: ["임베딩 표", "줄 = 토큰"],
    },
    {
      label: "새 토큰",
      title: "토큰을 하나 더하면 표 맨 아래에 빈 줄이 생깁니다",
      subtitle: "그 줄은 아직 아무것도 배우지 않았습니다",
      diagram: {
        nodes: [WORD, GPT("base"), QW("base"), KO("base"), TAB("base"), NEW()],
        edges: [{ from: "tab", to: "new", label: "더함" }],
        pulses: [{ from: "tab", to: "new", kind: "request" }],
        highlight: ["new"],
      },
      takeaway: "새 토큰은 **빈 줄**에서 시작합니다",
      narration: "어휘에 토큰을 더하면 번호가 하나 늘고 새 토큰 줄이 표의 맨 아래 빈 줄로 생깁니다. 이 줄에는 사전학습으로 얻은 값이 없습니다.",
      mentions: ["새 토큰 줄", "맨 아래 빈 줄"],
    },
    {
      label: "채우기",
      title: "빈 줄은 기존 줄의 평균으로 채우고 그 줄만 학습합니다",
      subtitle: "얼린 모델에서는 이 줄도 얼어 있으면 안 됩니다",
      diagram: {
        nodes: [WORD, GPT("base"), QW("base"), KO("base"), TAB("base"), NEW("base"), INIT],
        edges: [{ from: "new", to: "init" }],
        pulses: [{ from: "new", to: "init", kind: "payload" }],
        highlight: ["init"],
      },
      takeaway: "채우고 **학습시킬 자료**가 있을 때만 더합니다",
      narration: "새 줄은 기존 줄의 평균으로 채움이 무난한 출발이고, 어댑터만 학습하는 설정에서도 이 줄만 학습하도록 대상에 따로 넣어야 합니다. 자료가 없으면 빈 줄로 남습니다.",
      mentions: ["평균으로 채움", "이 줄만 학습"],
    },
  ],
};
