// 장면 1 overview, 2 black-box, 3 case, 4 parts, 5 why-parts, 6 names, 7 trace, 8 pow, 9 pos, 10 comparison
import {
  SHORT_COL as C,
  SHORT_ROW as R,
  type ShortDiagram,
  type ShortExplainerSpec,
  type ShortNode,
  type ShortTone,
} from "../../../../../components/viz/short-explainer-types.ts";

type Pair = readonly [label: string, role: string];
type Cell = readonly [column: 0 | 1, row: 0 | 1 | 2, text: Pair, tone?: ShortTone];

// 분홍 원은 한 판단이 다음 판단으로 이어지는 방향을 가리킨다.
// 나란한 두 경우는 각각 아래로 읽는다. 한쪽의 결과가 다른 쪽의 입력이 되지 않는다.
function draw(cells: readonly Cell[], links: readonly (readonly [number, number])[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([col, row, [label, role], tone], i) => ({
    id: "p" + i, x: C[col], y: R[row], label, role, tone,
  }));
  const edges = links.map(([from, to]) => ({ from: nodes[from].id, to: nodes[to].id }));
  return {
    zoom: { path: ["1장 복제", "참여 기준"], origin: { x: 66, y: 99 } },
    nodes,
    edges,
    highlight: nodes.filter((node) => node.tone === "store").map((node) => node.id),
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: Math.floor(i / 2) * 0.24 })),
  };
}

function inOrder(a: Pair, b: Pair, c: Pair, d: Pair, e: Pair, f: Pair): ShortDiagram {
  return draw([
    [0, 0, a, "accent"], [1, 0, b], [1, 1, c], [0, 1, d], [0, 2, e], [1, 2, f, "store"],
  ], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]]);
}

type Column = readonly [Pair, Pair, Pair];
function compare(left: Column, right: Column): ShortDiagram {
  return draw([
    [0, 0, left[0], "accent"], [1, 0, right[0], "accent"],
    [0, 1, left[1]], [1, 1, right[1]],
    [0, 2, left[2], "store"], [1, 2, right[2], "store"],
  ], [[0, 2], [1, 3], [2, 4], [3, 5]]);
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-vote-share",
  tag: "참여 기준",
  question: "따를 기록을 정할 때 사람 수만 세면 될까?",
  scenes: [
    {
      label: "순서",
      title: "네 사람이 두 송금을 서로 다른 순서로 받았다",
      subtitle: "누가 승인했는지와 먼저 처리할 거래",
      diagram: inOrder(
        ["참여 요청", "A·B·C·D"], ["참여 기준", "결정에 쓸 무게"],
        ["두 송금", "같은 돈을 씀"], ["서명 확인", "둘 다 본인"],
        ["도착 순서", "사람마다 다름"], ["합의할 일", "처리 순서"],
      ),
      takeaway: "**서명 확인**만으로는 어느 송금을 먼저 처리할지 정할 수 없다.",
      narration: "A·B·C·D의 참여 요청을 받고 결정에 쓸 무게를 정한다. 두 송금에 모두 본인이 서명했어도 같은 돈을 두 번 쓸 수는 없다. 도착 순서가 다르면 무엇을 함께 정해야 할까?",
      mentions: ["참여 요청", "A·B·C·D", "결정에 쓸 무게", "두 송금", "서명 확인", "도착 순서"],
    },
    {
      label: "판단",
      title: "무엇을 확인한 뒤 기록을 고를까?",
      subtitle: "제안하는 사람부터 확정하는 시점까지",
      diagram: inOrder(
        ["네 사람", "자원은 다름"], ["제안 기회", "무엇을 셀까?"],
        ["후보 X", "송금을 담음"], ["내용 검사", "서명과 잔액"],
        ["지금 따를 기록", "유효한 것 중 하나"], ["확정 근거", "더 확인할 것"],
      ),
      takeaway: "**지금 따를 기록**을 골라도 어디까지 확정할지는 따로 판단한다.",
      narration: "먼저 네 사람에게 제안 기회를 어떻게 나눌지 정한다. 후보 X는 내용 검사를 통과해야 다른 기록과 비교할 수 있다. 그 뒤에는 확정 근거가 충분한지 살핀다.",
      mentions: ["네 사람", "제안 기회", "후보 X", "내용 검사", "지금 따를 기록", "확정 근거"],
    },
    {
      label: "두 가지 100",
      title: "자원 100과 잔액 100은 따로 센다",
      subtitle: "설명용 가정 · 송금 수수료 생략",
      diagram: compare(
        [["자원 합계", "100"], ["네 사람의 몫", "10·20·30·40"], ["A의 비율", "10/100 = 10%"]],
        [["보내기 전", "잔액 100"], ["X의 송금액", "10"], ["보낸 뒤", "100 − 10 = 90"]],
      ),
      takeaway: "**A의 비율**은 자원에서 구하고, 송금 뒤 잔액은 보낸 금액을 빼서 구한다.",
      narration: "왼쪽의 자원 합계는 100이다. A부터 D까지 차례로 10, 20, 30, 40을 갖는다. 오른쪽의 100은 보내기 전 잔액이다. X의 송금액 10을 빼면 90이 남는다.",
      mentions: ["자원 합계", "A의 비율", "보내기 전", "X의 송금액"],
    },
    {
      label: "검사",
      title: "D가 제안해도 잔액은 같은 식으로 검사한다",
      subtitle: "D의 몫 40 · 잔액 100에서 10을 송금",
      diagram: compare(
        [["X에 적힌 값", "D가 제안한 90"], ["다시 계산", "100 − 10 = 90"], ["일치", "다음 판단으로"]],
        [["다른 계산값", "D가 제안한 120"], ["같은 뺄셈", "100 − 10 = 90"], ["불일치", "비교에서 제외"]],
      ),
      takeaway: "D가 40을 가졌어도 계산 결과와 **불일치**하는 잔액 120은 인정하지 않는다.",
      narration: "송금액을 빼서 다시 계산하면 90이다. X에 적힌 값과 일치하므로 다음 판단으로 넘어간다. 같은 뺄셈에서 120은 나올 수 없다.",
      mentions: ["다시 계산", "X에 적힌 값", "불일치"],
    },
    {
      label: "이름과 몫",
      title: "이름을 세면 100 대 3, 자원을 세면 10 대 90이다",
      subtitle: "A와 나머지 세 사람을 나눠 비교",
      diagram: compare(
        [["A 혼자", "이름 100개"], ["A의 자원", "합계 10"], ["한 사람의 몫", "10%"]],
        [["B·C·D", "이름 3개"], ["세 사람의 자원", "20 + 30 + 40"], ["세 사람의 몫", "90%"]],
      ),
      takeaway: "이름을 100개 써도 **A의 자원**은 여전히 10이다.",
      narration: "A 혼자 이름을 100개 쓰고 B·C·D는 하나씩 쓴다. 이름 수와 달리 세 사람의 자원은 20과 30과 40을 더한 90이다.",
      mentions: ["A 혼자", "B·C·D", "A의 자원", "세 사람의 자원"],
    },
    {
      label: "기준",
      title: "10이라는 몫은 두 방식에서 무엇을 뜻할까?",
      subtitle: "같은 비율로 놓은 두 자원은 단위가 다르다",
      diagram: compare(
        [["작업 증명", "PoW"], ["계산 능력", "A가 10%"], ["계산한 몫", "전체 중 10%"]],
        [["지분 증명", "PoS"], ["맡긴 지분", "A가 10%"], ["표의 무게", "전체 중 10%"]],
      ),
      takeaway: "**작업 증명**은 계산 능력을, **지분 증명**은 맡긴 지분을 기준으로 A의 몫을 구한다.",
      narration: "같은 수를 놓고 단위를 구분한다. PoW에서는 계산 능력을 비교한다. PoS에서는 맡긴 지분에 따라 제안자로 뽑힐 확률과 표의 무게가 달라진다.",
      mentions: ["작업 증명", "지분 증명", "계산 능력", "맡긴 지분", "표의 무게"],
    },
    {
      label: "한 송금",
      title: "X를 검사한 뒤에 두 방식이 갈린다",
      subtitle: "X와 Y가 모두 유효하다고 가정",
      diagram: compare(
        [["PoW의 X", "잔액 90 확인"], ["두 후보", "X와 Y"], ["누적 작업량", "각각 더해 비교"]],
        [["PoS의 X", "잔액 90 확인"], ["같은 대상", "A·B·D가 지지"], ["지지한 지분", "10+20+40=70"]],
      ),
      takeaway: "두 방식 모두 잔액 90을 확인한 뒤에 **누적 작업량**이나 지지한 지분을 살핀다.",
      narration: "왼쪽은 X와 Y에 쌓인 작업량을 각각 더한다. 오른쪽은 같은 시점에 같은 대상을 지지한 A·B·D의 표를 한 번씩만 센다. 합은 70이다.",
      mentions: ["누적 작업량", "같은 대상", "A·B·D", "지지한 지분"],
    },
    {
      label: "계산 몫",
      title: "이름이 늘어도 A가 맡은 계산은 같다",
      subtitle: "전체 계산 능력을 100으로 둔 예",
      diagram: compare(
        [["이름 하나", "A"], ["A의 계산 능력", "100 중 10"], ["처음 비율", "10%"]],
        [["이름 100개", "모두 A"], ["나눈 몫의 합", "100 중 10"], ["나눈 뒤 비율", "10%"]],
      ),
      takeaway: "**이름 하나**를 쓸 때도, 이름 100개를 쓸 때도 A의 계산 능력은 전체의 10%다.",
      narration: "처음에는 A의 계산 능력 10을 이름 하나에 모았다. 같은 자원을 여러 이름으로 나눠도 나눈 몫의 합은 10이다. 전체가 100이면 비율은 그대로다.",
      mentions: ["이름 하나", "이름 100개", "A의 계산 능력", "나눈 몫의 합"],
    },
    {
      label: "세 표",
      title: "세 명씩 투표해도 지분 합은 70과 60으로 갈린다",
      subtitle: "전체 지분 100 중 2/3 이상인지 비교",
      diagram: compare(
        [["A·B·D", "10 + 20 + 40"], ["합계 70", "70 × 3 = 210"], ["기준 충족", "210 ≥ 200"]],
        [["A·B·C", "10 + 20 + 30"], ["합계 60", "60 × 3 = 180"], ["기준 미달", "180 < 200"]],
      ),
      takeaway: "두 경우 중 **합계 70**만 기준을 채운다. 최종 확정 조건은 더 확인해야 한다.",
      narration: "같은 시점과 대상을 가리키는 유효한 표라고 하자. 지분 합에 3을 곱해 전체 지분 100의 2배인 200과 비교한다. A·B·D는 210이고 A·B·C는 180이다.",
      mentions: ["합계 70", "A·B·D", "A·B·C"],
    },
    {
      label: "확정",
      title: "순서가 정해진 뒤 어디까지 확정했을까?",
      subtitle: "같은 송금과 같은 조건에서 비교",
      diagram: compare(
        [["PoW", "잔액 90 확인"], ["현재 가지", "누적 작업량"], ["추가 작업", "바뀔 위험 감소"]],
        [["PoS", "잔액 90 확인"], ["현재 선택", "지분 투표 규칙"], ["기록 지점", "확정 조건 확인"]],
      ),
      takeaway: "**현재 선택**이 바뀌는 일과 이미 확정한 기록이 서로 충돌하는 일은 다르다.",
      narration: "같은 송금의 잔액을 확인하고 각 방식에서 현재 가지를 고른다. PoW에서는 추가 작업이 얼마나 쌓였는지 본다. 이 예의 PoS에서는 기록 지점 사이의 표가 확정 조건을 충족하는지 확인한다.",
      mentions: ["현재 선택", "현재 가지", "추가 작업", "기록 지점"],
    },
  ],
};
