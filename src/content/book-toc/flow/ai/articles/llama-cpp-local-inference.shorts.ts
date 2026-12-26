// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 picture, 장면 5 why-mask, 장면 6 names,
// 장면 7 request-trace, 장면 8 cells-source, 장면 9 mask-source, 장면 10 streams, 장면 11 k-quant-block,
// 장면 12 integer-dot, 장면 13 layer-offload, 장면 14 boundary
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/llama-cpp-local-inference. 장 흐름(chapter:engines-and-models)의 엔진 비교 칸에서
 * 갈라지는 글이다. 따라가는 것은 작은 기기의 대화 B 하나(네 대화 가운데 하나, 설명용 가정)다.
 */
const ZOOM = { path: ["2권 추론", "엔진 비교", "llama.cpp"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const B = (role: string, tone: Tone = "accent"): ShortNode => ({ id: "req", label: "대화 B", role, x: C[0], y: R[0], tone });
const N = (id: string, label: string, role: string, col: 0 | 1, row: 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const S = (label: string, title: string, subtitle: string, nodes: ShortNode[], from: string, to: string, highlight: string[], takeaway: string, narration: string, mentions: string[]): ShortScene => ({
  label,
  title,
  subtitle,
  diagram: { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight, zoom: ZOOM },
  takeaway,
  narration,
  mentions,
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-llamacpp",
  tag: "엔진 곁가지",
  question: "한 대에 다 들어갈까?",
  scenes: [
    S("갈라짐", "6GB 한 대에 8B와 네 대화", "엔진 비교에서 갈라짐",
      [B("넷 중 하나"), N("dev", "GPU 6GB", "노트북 한 대", 1, 1, "store")], "req", "dev", ["req"],
      "**대화 B**를 포함한 넷을 **GPU 6GB**에 맞춘다",
      "대화 B는 같은 모델을 함께 쓰는 네 대화 가운데 하나다. GPU 6GB 한 대라는 조건은 설명용 가정이다.", ["대화 B", "GPU 6GB"]),
    S("상자", "token과 대화 번호가 들어간다", "나오는 것은 점수",
      [B("token·번호"), N("cpp", "llama.cpp", "서버", 0, 1, "accent"), N("out", "점수", "다음 token", 1, 2)], "cpp", "out", ["cpp"],
      "**llama.cpp**는 대화마다 다음 token **점수**를 낸다",
      "대화 B의 token과 번호를 받은 llama.cpp가 다음 token 점수를 돌려준다.", ["대화 B", "llama.cpp", "점수"]),
    S("작은 예", "16칸에 두 대화를 적는다", "11칸을 쓴다",
      [B("7칸"), N("a", "대화 A", "8칸", 1, 1, "muted"), N("arr", "배열", "16칸 중 11", 0, 2, "store")], "req", "arr", ["arr"],
      "**배열** 하나를 **대화 A**와 B가 나눠 쓴다",
      "대화 A의 앞 4칸을 대화 B가 함께 쓰고 두 대화가 한 token씩 더 만들면 배열은 11칸이 찬다. (가정)", ["대화 A", "대화 B", "배열"]),
    S("그림", "칸에는 위치와 대화 표시", "비트를 켜고 끈다",
      [B("비트 B", "base"), N("cell", "칸 하나", "위치+표시", 1, 1, "accent")], "req", "cell", ["cell"],
      "**칸 하나**는 위치와 **대화 B**의 표시를 담는다",
      "대화 B가 칸 하나를 함께 쓰려면 그 칸의 비트를 하나 더 켜면 된다.", ["대화 B", "칸 하나"]),
    S("이유", "주소 표 대신 남의 칸을 지운다", "읽을 칸이 는다",
      [B("읽기"), N("range", "앞쪽 범위", "통째로", 0, 1), N("mask", "지우기", "남의 칸 −∞", 1, 2, "accent")], "range", "mask", ["mask"],
      "**앞쪽 범위**를 다 받고 **지우기**로 고른다",
      "대화 B는 block 목록 없이 앞쪽 범위를 받고 지우기 표로 남의 칸을 뺀다.", ["대화 B", "앞쪽 범위", "지우기"]),
    S("이름", "KV cell, n_kv, KQ mask", "원문의 말",
      [B("7칸을 씀", "base"), N("nkv", "n_kv", "256칸", 0, 1, "store"), N("kq", "KQ mask", "0 또는 −∞", 1, 2, "accent")], "nkv", "kq", ["nkv", "kq"],
      "읽는 폭은 **n_kv**, 지우는 표는 **KQ mask**다",
      "대화 B의 행은 n_kv 256칸짜리 KQ mask 한 줄이다.", ["대화 B", "n_kv", "KQ mask"]),
    S("추적", "B의 새 token은 칸 10에", "0은 7칸, 지움 249칸",
      [B("위치 6"), N("c10", "칸 10", "pos 6", 0, 1, "store"), N("row", "mask 행", "0이 7칸", 1, 2, "accent")], "c10", "row", ["row"],
      "**칸 10**에 쓰고 **mask 행**에서 7칸만 남긴다",
      "대화 B의 위치 6은 칸 10에 들어가고 mask 행은 256칸 중 249칸을 지운다.", ["대화 B", "칸 10", "mask 행"]),
    S("원문", "cell은 배열 두 개다", "pos와 bitset",
      [B("비트 B", "base"), N("pos", "pos 배열", "위치", 0, 1), N("seq", "seq 배열", "256비트", 1, 1, "accent")], "req", "seq", ["pos", "seq"],
      "칸의 상태는 **pos 배열**과 **seq 배열**이 전부다",
      "대화 B의 칸은 pos 배열의 위치 값과 seq 배열의 비트로 적힌다.", ["대화 B", "pos 배열", "seq 배열"]),
    S("세 함수", "빈 칸, 폭, mask 순서", "원문의 세 함수",
      [B("decode 1"), N("f", "find_slot", "빈 칸", 0, 1), N("g", "get_n_kv", "폭 256", 1, 2, "accent")], "f", "g", ["g"],
      "**find_slot** 다음에 **get_n_kv**, 그다음이 mask다",
      "대화 B의 step은 find_slot, get_n_kv, mask 채우기 순서로 지나간다.", ["대화 B", "find_slot", "get_n_kv"]),
    S("나누기", "칸막이면 상한 4,096", "합치면 남을 막는다",
      [B("문서 6,000"), N("split", "칸막이", "각 4,096", 1, 1, "warn"), N("uni", "한 배열", "16,384칸", 0, 2, "accent")], "req", "uni", ["split", "uni"],
      "6,000은 **칸막이**엔 안 들고 **한 배열**엔 든다",
      "대화 B가 6,000 token 문서를 넣는다면 칸막이 구성에서는 실패하고 한 배열에서는 들어간다. (가정)", ["대화 B", "칸막이", "한 배열"]),
    S("가중치", "256개를 144 byte에", "8B가 약 4.52GB",
      [B("같은 모델", "base"), N("f16", "F16", "512 byte", 0, 1, "muted"), N("q4", "Q4_K", "144 byte", 1, 1, "accent")], "f16", "q4", ["q4"],
      "**Q4_K**는 **F16**의 28.1% 크기다",
      "대화 B가 쓰는 가중치 256개는 F16 512 byte에서 Q4_K 144 byte로 준다.", ["대화 B", "F16", "Q4_K"]),
    S("정수 곱", "76과 6으로 7.45를 얻는다", "배율은 끝에 한 번",
      [B("다음 token", "base"), N("dp", "dp4a", "76과 6", 0, 1, "accent"), N("y", "배율 곱", "7.45", 1, 2)], "dp", "y", ["dp"],
      "**dp4a**가 정수로 더하고 **배율 곱**은 끝에 한다",
      "대화 B의 곱셈은 dp4a로 76과 6을 얻고 배율 곱 뒤에 7.45가 된다. (가정)", ["대화 B", "dp4a", "배율 곱"]),
    S("층 배치", "뒤쪽 24층과 출력층이 GPU", "-ngl 25",
      [B("decode", "base"), N("cpu", "CPU", "층 0~7", 0, 1), N("gpu", "GPU", "층 8~31", 1, 1, "store")], "cpu", "gpu", ["cpu", "gpu"],
      "층 0~7은 **CPU**, 층 8~31은 **GPU**가 맡는다",
      "5,000MB 예산에서 대화 B의 계산은 CPU와 GPU가 층을 나눠 맡는다. (가정)", ["대화 B", "CPU", "GPU"]),
    S("경계", "대화가 늘면 비용이 드러난다", "한 대·적은 대화용",
      [B("몇 개일 때"), N("many", "수십 대화", "지운 점수 ↑", 0, 2, "warn"), N("other", "block 표", "다른 엔진", 1, 2)], "many", "other", ["many"],
      "**수십 대화**라면 **block 표** 엔진을 본다",
      "대화 B 같은 대화가 늘어 수십 대화가 되면 지운 칸의 계산이 커진다. 그때는 block 표를 쓰는 엔진의 장치가 필요하다.", ["대화 B", "수십 대화", "block 표"]),
  ],
};
