import type { ShortExplainerSpec, ShortNode, ShortScene } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 흐름 그림. 본문 대응: overview, black-box, small-case, why-mask, names, request-trace,
 * cells-source, mask-source, boundary.
 * 숫자는 본문의 설명용 가정(6GB, 16칸, 네 대화)과 본문에 적은 출처 값만 쓴다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

/** 장면 하나. links는 [from, to] 쌍이고 첫 쌍에만 움직이는 점을 둔다. */
const S = (
  label: string,
  title: string,
  subtitle: string,
  nodes: ShortNode[],
  links: [string, string][],
  highlight: string[],
  takeaway: string,
  narration: string,
  mentions: string[],
): ShortScene => ({
  label,
  title,
  subtitle,
  diagram: {
    nodes,
    edges: links.map(([from, to]) => ({ from, to })),
    pulses: links.slice(0, 1).map(([from, to]) => ({ from, to, kind: "payload" as const })),
    highlight,
  },
  takeaway,
  narration,
  mentions,
});

export const LC_OVERVIEW: ShortExplainerSpec = {
  id: "lc-overview",
  tag: "작은 기기",
  question: "6GB에 어떻게 맞출까?",
  scenes: [
    S("넘침", "2 byte 가중치는 안 올라간다", "16GB 대 6GB",
      [N("w", "가중치", "16GB 넘음", 0, 0, "warn"), N("g", "GPU", "6GB", 1, 1, "store")],
      [["w", "g"]], ["w"],
      "2 byte **가중치**는 **GPU**보다 크다",
      "8B 모델의 가중치를 2 byte씩 두면 16GB가 넘어 6GB GPU에 올라가지 않는다. (가정)", ["가중치", "GPU"]),
    S("세 선택", "KV, 가중치, 층 배치를 고른다", "한 대에 맞춘다",
      [N("w", "Q4_K", "줄인 가중치", 0, 0, "accent"), N("kv", "cell 배열", "KV 기록", 0, 2, "accent"), N("ngl", "층 배치", "CPU·GPU", 1, 2, "accent")],
      [["w", "ngl"], ["kv", "ngl"]], ["w", "kv", "ngl"],
      "**cell 배열**, Q4_K, **층 배치**가 답이다",
      "llama.cpp는 cell 배열에 KV를 적고 Q4_K 블록을 그대로 곱하며 층 배치로 CPU와 GPU를 나눈다.", ["cell 배열", "Q4_K", "층 배치"]),
    S("대가", "얻는 만큼 포기하는 것이 있다", "이 글의 질문",
      [N("kv", "cell 배열", "KV 기록", 0, 2, "muted"), N("cost", "대가", "처리량 장치", 1, 3, "warn")],
      [["kv", "cost"]], ["cost"],
      "세 선택의 **대가**를 하나씩 확인한다",
      "세 선택은 처리량을 올리는 장치를 덜어 낸 결과이므로 각 선택의 대가를 따진다.", ["대가"]),
  ],
};

export const LC_BLACKBOX: ShortExplainerSpec = {
  id: "lc-blackbox",
  tag: "바깥에서 본 서버",
  question: "무엇이 들고 날까?",
  scenes: [
    S("입력", "token 목록과 대화 번호", "slot 하나가 대화 하나",
      [N("in", "token 목록", "대화 번호", 0, 0, "accent"), N("s", "서버", "llama.cpp", 1, 1)],
      [["in", "s"]], ["in"],
      "**token 목록**에 대화 번호가 붙어 온다",
      "서버는 요청마다 token 목록과 sequence id를 받는다.", ["token 목록", "서버"]),
    S("안쪽", "부품 셋이 따로 바뀐다", "KV·가중치·배치",
      [N("s", "서버", "llama.cpp", 1, 1, "muted"), N("kv", "KV 배열", "대화 기록", 0, 2, "accent"), N("w", "가중치·배치", "CPU·GPU", 1, 2, "store")],
      [["s", "kv"], ["s", "w"]], ["kv"],
      "**KV 배열**과 **가중치·배치**를 나눠 본다",
      "안에는 KV 배열, 양자화된 가중치, 층의 배치라는 세 부품이 있다. 가중치와 층의 배치는 가중치·배치 상자로 묶었다.", ["KV 배열", "가중치·배치"]),
    S("출력", "대화마다 다음 token 점수", "첫 질문은 KV",
      [N("s", "서버", "llama.cpp", 1, 1, "muted"), N("out", "점수", "대화마다", 1, 3, "accent")],
      [["s", "out"]], ["out"],
      "**점수**는 대화마다 따로 나온다",
      "네 대화의 기록이 한 배열에 섞여도 점수는 대화마다 자기 기록으로 낸다.", ["점수"]),
  ],
};

export const LC_CASE: ShortExplainerSpec = {
  id: "lc-case",
  tag: "16칸 예",
  question: "두 대화를 어떻게 적나?",
  scenes: [
    S("A", "A가 칸 0~6에 7 token을 쓴다", "위치 0~6",
      [N("a", "대화 A", "7 token", 0, 0, "accent"), N("c", "칸 0~6", "위치 0~6", 1, 1, "store")],
      [["a", "c"]], ["c"],
      "**대화 A**의 기록이 **칸 0~6**에 들어간다",
      "대화 A는 system prompt 4 token과 질문 3 token을 차례로 적는다. (가정)", ["대화 A", "칸 0~6"]),
    S("B", "B는 앞 4칸을 함께 쓴다", "뒤 2칸은 7·8",
      [N("a", "대화 A", "7 token", 0, 0, "muted"), N("b", "대화 B", "공유 4", 1, 0, "accent"), N("c78", "칸 7·8", "위치 4·5", 1, 2, "store")],
      [["b", "c78"]], ["b", "c78"],
      "**대화 B**의 새 2 token은 **칸 7·8**에 간다",
      "대화 B는 칸 0~3에 표시만 더하고 자기 뒷부분을 칸 7·8에 위치 4·5로 적는다.", ["대화 B", "칸 7·8"]),
    S("한 token씩", "B의 칸은 끊겨 있다", "11칸 중 B는 7칸",
      [N("b", "대화 B", "7칸", 1, 0, "accent"), N("mine", "B의 칸", "0~3,7,8,10", 0, 2, "store"), N("other", "A의 칸", "4,5,6,9", 1, 3, "muted")],
      [["b", "mine"]], ["mine"],
      "B는 **B의 칸**만 읽고 **A의 칸**은 뺀다",
      "A는 칸 9, B는 칸 10에 한 token씩 더 쓴다. B의 칸은 배열 안에서 연속이 아니고 A의 칸이 섞이면 안 된다.", ["B의 칸", "A의 칸"]),
  ],
};

export const LC_WHY: ShortExplainerSpec = {
  id: "lc-why",
  tag: "표 대 지우기",
  question: "주소 표 없이 될까?",
  scenes: [
    S("vLLM", "block 목록을 따라 읽는다", "자기 block만",
      [N("v", "vLLM", "block 목록", 0, 0), N("own", "자기 block", "만 읽음", 1, 1, "store")],
      [["v", "own"]], ["own"],
      "**vLLM**은 **자기 block**만 읽는다",
      "vLLM은 대화마다 block 번호 목록을 들고 자기 block만 읽는다.", ["vLLM", "자기 block"]),
    S("llama.cpp", "범위를 넘기고 남의 칸을 지운다", "목록이 없다",
      [N("l", "llama.cpp", "범위+지움", 0, 2, "accent"), N("r", "앞쪽 범위", "통째", 1, 0, "store")],
      [["l", "r"]], ["l"],
      "**llama.cpp**는 **앞쪽 범위**를 통째로 넘긴다",
      "llama.cpp는 앞쪽 칸을 한 범위로 넘기고 다른 대화의 칸을 지우는 표를 함께 넘긴다.", ["llama.cpp", "앞쪽 범위"]),
    S("대가", "읽는 칸이 늘고 선점이 없다", "빈칸이 없으면 실패",
      [N("l", "llama.cpp", "범위+지움", 0, 2, "muted"), N("w", "낭비", "남의 칸", 0, 3, "warn"), N("f", "실패 1", "선점 없음", 1, 3, "warn")],
      [["l", "w"], ["l", "f"]], ["w", "f"],
      "대가는 **낭비**와 **실패 1**이다",
      "대화가 늘수록 낭비가 커지고, 빈칸을 못 찾으면 decode가 실패 1을 돌려줄 뿐 남의 칸을 빼앗지 않는다.", ["낭비", "실패 1"]),
  ],
};

export const LC_NAMES: ShortExplainerSpec = {
  id: "lc-names",
  tag: "이름 붙이기",
  question: "칸의 이름은 무엇일까?",
  scenes: [
    S("cell", "칸은 KV cell이다", "pos와 비트 묶음",
      [N("c", "KV cell", "pos·비트", 0, 0, "accent"), N("s", "sequence", "대화 하나", 1, 1)],
      [["s", "c"]], ["c"],
      "**KV cell**은 **sequence** 비트를 가진다",
      "KV cell에는 token 위치 pos와 sequence마다 하나씩인 비트 256개가 있다.", ["KV cell", "sequence"]),
    S("폭", "n_kv는 읽는 범위의 칸 수", "256의 배수로 올림",
      [N("c", "KV cell", "pos·비트", 0, 0, "muted"), N("n", "n_kv", "11→256", 0, 2, "store")],
      [["c", "n"]], ["n"],
      "마지막 cell이 10번이면 **n_kv**는 256이다",
      "n_kv는 사용 중 가장 뒤 cell 번호에 1을 더해 256의 배수로 올린 값이다.", ["n_kv"]),
    S("지움", "KQ mask는 0과 −∞의 행", "query마다 한 줄",
      [N("n", "n_kv", "256칸", 0, 2, "muted"), N("m", "KQ mask", "0 · −∞", 1, 0, "accent")],
      [["n", "m"]], ["m"],
      "**KQ mask**의 −∞ 칸은 가중치가 0이 된다",
      "KQ mask는 남길 칸에 0, 지울 칸에 −∞를 적어 softmax 뒤 지운 칸의 V가 빠지게 한다.", ["KQ mask"]),
  ],
};

export const LC_TRACE: ShortExplainerSpec = {
  id: "lc-trace",
  tag: "B의 한 step",
  question: "B는 어디에 쓰고 읽나?",
  scenes: [
    S("자리", "head가 빈 cell 10을 찾는다", "A가 9를 썼다",
      [N("h", "head", "10", 0, 0), N("c", "cell 10", "pos 6·B", 1, 1, "accent")],
      [["h", "c"]], ["c"],
      "**head** 자리의 **cell 10**이 B의 것이 된다",
      "head는 직전에 쓴 칸 다음을 가리키므로 B는 cell 10에 위치 6을 적고 B 비트를 켠다.", ["head", "cell 10"]),
    S("폭", "n_kv는 256", "cell 0~255를 넘긴다",
      [N("c", "cell 10", "pos 6·B", 1, 1, "muted"), N("n", "n_kv 256", "K·V 범위", 0, 2, "store")],
      [["c", "n"]], ["n"],
      "사용 중 마지막이 10이라 **n_kv 256**이 된다",
      "11을 256으로 올려 n_kv 256이고 K와 V는 cell 0~255를 그대로 넘긴다.", ["n_kv 256"]),
    S("mask", "256칸 중 7칸만 남는다", "249칸은 지운다",
      [N("n", "n_kv 256", "K·V 범위", 0, 2, "muted"), N("z", "남는 칸", "7칸 0", 0, 3, "accent"), N("x", "지운 칸", "249칸 −∞", 1, 3, "warn")],
      [["n", "z"], ["n", "x"]], ["z", "x"],
      "**남는 칸**은 7개, **지운 칸**은 249개다",
      "빈 cell, B 비트가 없는 cell, pos가 6보다 큰 cell은 −∞가 되어 남는 칸은 0~3, 7, 8, 10이고 지운 칸은 249개다.", ["남는 칸", "지운 칸"]),
  ],
};

export const LC_CELLS: ShortExplainerSpec = {
  id: "lc-cells",
  tag: "원문의 cell",
  question: "cell은 어떻게 생겼나?",
  scenes: [
    S("배열", "객체 대신 나란한 배열", "pos와 seq",
      [N("p", "pos[i]", "위치", 0, 0, "accent"), N("s", "seq[i]", "256비트", 1, 2, "accent")],
      [["p", "s"]], ["p", "s"],
      "**pos[i]**와 **seq[i]**가 cell i의 전부다",
      "llama-kv-cells.h는 cell 객체 대신 pos[i]와 seq[i] 같은 같은 길이의 배열을 둔다.", ["pos[i]", "seq[i]"]),
    S("비트", "공유와 반환은 비트 연산", "seq_add와 seq_rm",
      [N("s", "seq[i]", "256비트", 1, 2, "muted"), N("add", "seq_add", "비트 켬", 0, 0), N("rm", "seq_rm", "비트 끔", 0, 2)],
      [["add", "s"], ["rm", "s"]], ["add", "rm"],
      "**seq_add**는 켜고 **seq_rm**은 끈다",
      "seq_add는 비트를 하나 더 켜고 seq_rm은 비트를 끈 뒤 남은 비트가 없으면 pos를 −1로 돌린다.", ["seq_add", "seq_rm"]),
    S("tensor", "값은 층마다 tensor 하나", "[폭, cell, stream]",
      [N("s", "seq[i]", "256비트", 1, 2, "muted"), N("kv", "K·V tensor", "층마다", 0, 3, "store")],
      [["s", "kv"]], ["kv"],
      "cell 번호는 **K·V tensor**의 둘째 축 위치다",
      "K와 V 값은 층마다 [층 폭, cell 수, stream 수] 모양의 K·V tensor에 있다.", ["K·V tensor"]),
  ],
};

export const LC_MASK: ShortExplainerSpec = {
  id: "lc-mask",
  tag: "원문 세 함수",
  question: "step은 어떤 순서일까?",
  scenes: [
    S("자리", "find_slot이 빈 cell을 찾는다", "head부터",
      [N("q", "새 token", "B의 것", 0, 0, "accent"), N("f", "find_slot", "빈 cell", 1, 1)],
      [["q", "f"]], ["f"],
      "**find_slot**은 head부터 빈 cell을 찾는다",
      "새 token의 자리를 find_slot이 고르고, 한 바퀴를 돌아도 없으면 빈 결과를 돌려준다.", ["새 token", "find_slot"]),
    S("폭", "get_n_kv가 폭을 올린다", "최소 256",
      [N("f", "find_slot", "빈 cell", 1, 1, "muted"), N("g", "get_n_kv", "256 단위", 0, 2, "store")],
      [["f", "g"]], ["g"],
      "**get_n_kv**는 256 배수로 올린다",
      "get_n_kv는 마지막 cell 번호 + 1을 256의 배수로 올려 그래프 모양을 고정한다.", ["get_n_kv"]),
    S("mask", "cell마다 0 또는 −∞", "세 가지를 묻는다",
      [N("g", "get_n_kv", "256 단위", 0, 2, "muted"), N("m", "mask 쓰기", "0 · −∞", 1, 3, "accent")],
      [["g", "m"]], ["m"],
      "**mask 쓰기**가 빈칸, 비트, 위치를 차례로 본다",
      "mask 쓰기 함수는 빈칸인지, 비트가 없는지, 위치가 뒤인지 물어 하나라도 맞으면 −∞를 쓴다.", ["mask 쓰기"]),
  ],
};

export const LC_EDGE: ShortExplainerSpec = {
  id: "lc-edge",
  tag: "맞는 자리",
  question: "언제 다른 걸 볼까?",
  scenes: [
    S("맞음", "대화가 몇 개면 충분하다", "단순한 배열",
      [N("few", "적은 대화", "기기 한 대", 0, 0, "accent"), N("arr", "cell 배열", "mask", 1, 1, "store")],
      [["few", "arr"]], ["few"],
      "**적은 대화**에는 **cell 배열**로 충분하다",
      "대화가 몇 개일 때는 cell 배열과 mask가 단순하고 충분하다.", ["적은 대화", "cell 배열"]),
    S("넘침", "수십 개면 낭비가 커진다", "선점도 없다",
      [N("many", "수십 대화", "낭비 ↑", 0, 0, "warn"), N("tab", "block 표", "다른 엔진", 1, 2)],
      [["many", "tab"]], ["many"],
      "**수십 대화**에는 **block 표** 엔진의 장치가 있다",
      "대화가 늘어 수십 대화가 되면 지운 점수가 비례해 늘어 block 표를 쓰는 엔진이 그 비용을 줄인다.", ["수십 대화", "block 표"]),
    S("따로", "품질과 재현성은 따로 본다", "크기가 품질은 아니다",
      [N("q", "Q4_K", "4.5비트", 0, 0), N("chk", "따로 확인", "정확도", 1, 3, "warn")],
      [["q", "chk"]], ["chk"],
      "**Q4_K**의 정확도는 **따로 확인**해야 한다",
      "Q4_K의 4.5비트는 크기만 정하므로 정확도는 모델과 작업마다 따로 확인해야 한다.", ["Q4_K", "따로 확인"]),
  ],
};
