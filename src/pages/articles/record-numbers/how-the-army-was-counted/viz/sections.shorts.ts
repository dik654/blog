// 절 머리 작은 그림: overview, two-numbers, what-was-counted, handoff.
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2, tone: ShortNode["tone"] = "base"): ShortNode => ({
  id, label, role, x: C[col], y: R[row], tone,
});
const record = (role: string) => box("record", "기록 한 줄", role, 0, 0, "accent");

type Link = readonly [from: string, to: string, dashed?: boolean];
function draw(nodes: readonly ShortNode[], links: readonly Link[]): ShortDiagram {
  const edges = links.map(([from, to, dashed]) => ({ from, to, dashed }));
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: [{ from: last.from, to: last.to, kind: "request" }],
    highlight: [nodes[nodes.length - 1].id],
  };
}

export const OPENING_SPEC: ShortExplainerSpec = {
  id: "hi-army-open",
  tag: "읽는 순서",
  question: "큰 수 앞에서 무엇을 물을까?",
  scenes: [
    {
      label: "크기",
      title: "먼저 170만이라는 크기가 보인다",
      subtitle: "적힌 수",
      diagram: draw([record("육군 전체"), box("size", "크기", "170만", 1, 1)], [["record", "size"]]),
      takeaway: "**170만**만 보면 누가 헤아린 결과처럼 읽힌다",
      narration: "육군 전체를 170만이라고 적었다. 크기만 보면 사람을 헤아려 얻은 결과로 받기 쉽다.",
      mentions: ["170만", "육군 전체"],
    },
    {
      label: "방법",
      title: "바로 다음 줄이 방법을 적는다",
      subtitle: "얻은 길",
      diagram: draw(
        [record("육군 전체"), box("size", "크기", "170만", 1, 1), box("how", "세는 방법", "다음 줄", 0, 1, "store")],
        [["record", "size"], ["size", "how"]],
      ),
      takeaway: "**세는 방법**이 적혀 있어 수의 안쪽을 볼 수 있다",
      narration: "이 사료는 드물게 그 수를 어떻게 얻었는지를 다음 줄에 적었다. 그 세는 방법을 따라가 본다.",
      mentions: ["세는 방법", "다음 줄"],
    },
    {
      label: "단위",
      title: "크기보다 단위를 먼저 묻는다",
      subtitle: "가져갈 질문",
      diagram: draw(
        [record("육군 전체"), box("size", "크기", "170만", 1, 1), box("how", "세는 방법", "다음 줄", 0, 1, "store"), box("unit", "단위", "무엇을 셌나", 0, 2, "accent")],
        [["record", "size"], ["size", "how"], ["how", "unit"]],
      ),
      takeaway: "사료의 숫자에서 먼저 물을 것은 **단위**다",
      narration: "방법이 있으면 물을 수 있다. 이 수는 어떤 단위로 센 것일까?",
      mentions: ["단위"],
    },
  ],
};

export const TWO_NUMBERS_SPEC: ShortExplainerSpec = {
  id: "hi-army-two",
  tag: "두 숫자",
  question: "왜 한쪽 수만 적었을까?",
  scenes: [
    {
      label: "민족별",
      title: "민족별 수는 적지 못했다",
      subtitle: "보고가 없음",
      diagram: draw([record("같은 절"), box("ethnic", "민족별 수", "보고 없음", 1, 1, "warn")], [["record", "ethnic", true]]),
      takeaway: "**보고 없음**이 빈자리의 이유로 적혔다",
      narration: "각 민족이 얼마씩 보냈는지는 아무도 보고하지 않았다고 적는다. 그래서 민족별 수가 없다.",
      mentions: ["민족별 수"],
    },
    {
      label: "전체",
      title: "전체 수는 절차에서 나온다",
      subtitle: "절차가 있음",
      diagram: draw(
        [record("같은 절"), box("ethnic", "민족별 수", "보고 없음", 1, 1, "warn"), box("total", "전체 수", "170만", 0, 1, "store")],
        [["record", "ethnic", true], ["ethnic", "total", true]],
      ),
      takeaway: "**전체 수**는 170만으로 적었다",
      narration: "육군 전체 수는 170만으로 나왔고, 어떻게 나왔는지가 이어진다.",
      mentions: ["전체 수", "170만"],
    },
    {
      label: "갈림",
      title: "숫자 옆의 말이 둘을 가른다",
      subtitle: "같은 꼴, 다른 출처",
      diagram: draw(
        [record("옆의 말"), box("ethnic", "민족별 수", "보고 없음", 1, 1, "warn"), box("total", "전체 수", "170만", 0, 1, "store"), box("how", "절차", "옆에 적힘", 0, 2)],
        [["record", "ethnic", true], ["ethnic", "total", true], ["total", "how"]],
      ),
      takeaway: "모양이 아니라 **옆의 말**이 수의 출처를 알린다",
      narration: "두 수는 같은 꼴로 적힐 수 있다. 옆의 말에 절차가 있는지를 보아야 갈린다.",
      mentions: ["옆의 말", "절차"],
    },
  ],
};

export const COUNTED_SPEC: ShortExplainerSpec = {
  id: "hi-army-count",
  tag: "센 대상",
  question: "사람을 하나씩 셌을까?",
  scenes: [
    {
      label: "첫 1만",
      title: "처음 1만 명은 절차 밖에서 온다",
      subtitle: "눈금 만들기",
      diagram: draw([record("첫 무리"), box("unit", "1만 명", "눈금 하나", 1, 1, "store")], [["record", "unit"]]),
      takeaway: "**눈금 하나**를 만든 1만의 센 방법은 안 적혔다",
      narration: "처음 1만 명이 선 자리가 눈금 하나가 된다. 그 1만 명을 무엇으로 셌는지는 적혀 있지 않다.",
      mentions: ["1만 명", "눈금 하나"],
    },
    {
      label: "채움",
      title: "그 뒤로는 담을 채워 가며 센다",
      subtitle: "눈금 쓰기",
      diagram: draw(
        [record("첫 무리"), box("unit", "1만 명", "눈금 하나", 1, 1, "store"), box("count", "1만 단위", "170개 분량", 0, 1)],
        [["record", "unit"], ["unit", "count"]],
      ),
      takeaway: "**1만 단위**로 재면 큰 수도 셀 수 있다",
      narration: "담을 채우는 식으로 셌다고 적혀 있다. 170만은 1만 단위 170개 분량이다(이 글의 계산).",
      mentions: ["1만 단위", "170개 분량"],
    },
    {
      label: "끝자리",
      title: "눈금보다 작은 차이는 담기지 않는다",
      subtitle: "끝 네 자리",
      diagram: draw(
        [record("첫 무리"), box("unit", "1만 명", "눈금 하나", 1, 1, "store"), box("count", "1만 단위", "170개 분량", 0, 1), box("zero", "끝 네 자리", "정보 없음", 0, 2, "muted")],
        [["record", "unit"], ["unit", "count"], ["count", "zero"]],
      ),
      takeaway: "**끝 네 자리**의 0은 딱 그만큼이라는 뜻이 아니다",
      narration: "170만의 끝 네 자리는 그 자리에 정보 없음을 뜻한다.",
      mentions: ["끝 네 자리", "정보 없음"],
    },
  ],
};

export const HANDOFF_SPEC: ShortExplainerSpec = {
  id: "hi-army-next",
  tag: "다음 질문",
  question: "모든 숫자가 잰 값일까?",
  scenes: [
    {
      label: "잰 수",
      title: "이 글의 수는 얼마나 있는지를 쟀다",
      subtitle: "측정한 숫자",
      diagram: draw([record("170만"), box("measure", "잰 수", "얼마나 있나", 1, 1, "store")], [["record", "measure"]]),
      takeaway: "**잰 수**에는 맞고 틀림을 물을 수 있다",
      narration: "170만은 얼마나 있는지를 재려고 적은 잰 수다.",
      mentions: ["170만", "잰 수"],
    },
    {
      label: "정한 수",
      title: "어떤 수는 할 일을 정한다",
      subtitle: "명령하는 숫자",
      diagram: draw(
        [record("170만"), box("measure", "잰 수", "얼마나 있나", 1, 1, "store"), box("order", "정한 수", "몇 곱절로 갚음", 0, 1)],
        [["record", "measure"], ["record", "order", true]],
      ),
      takeaway: "**정한 수**는 세어서 얻은 값이 아니다",
      narration: "몇 곱절로 갚으라는 식으로 적은 정한 수도 있다.",
      mentions: ["정한 수"],
    },
    {
      label: "섞으면",
      title: "둘을 섞으면 무엇이 잘못될까",
      subtitle: "다음 글",
      diagram: draw(
        [record("170만"), box("measure", "잰 수", "얼마나 있나", 1, 1, "store"), box("order", "정한 수", "몇 곱절로 갚음", 0, 1), box("mix", "섞어 읽기", "다음 질문", 0, 2, "warn")],
        [["record", "measure"], ["record", "order", true], ["order", "mix"]],
      ),
      takeaway: "**섞어 읽기** 전에 숫자가 하는 일을 가린다",
      narration: "잰 수와 정한 수를 섞어 읽기 시작하면 무엇이 잘못되는지가 다음 글의 질문이다.",
      mentions: ["섞어 읽기", "잰 수", "정한 수"],
    },
  ],
};
