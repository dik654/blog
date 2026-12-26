import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string, tone?: ShortNode["tone"]];

// 왼쪽에서 검사할 바이트나 선택한 토큰을 읽고, 오른쪽에서 두 경로의 상태 변화를 비교한다.
function rows(...pairs: readonly (readonly [Cell, Cell])[]): ShortDiagram {
  const nodes = pairs.flatMap((pair, row) =>
    pair.map(([label, role, tone], col) => ({
      id: "r" + row + "c" + col, label, role, tone, x: C[col], y: R[row],
    })),
  );
  const edges = pairs.map((_, row) => ({ from: "r" + row + "c0", to: "r" + row + "c1" }));
  return {
    nodes, edges,
    pulses: edges.map((edge) => ({ ...edge, kind: "request" })),
    highlight: edges.slice(-1).map((edge) => edge.to),
  };
}

const prefix: Cell = ["현재 접두사", '{"age":', "accent"];
const integer: Cell = ["정수 대기", "공백 허용"];
const space: Cell = ["공백 ␣", "0번과 1번"];
const spaceResult: Cell = ["정수 대기", "공백 통과", "store"];
const quote: Cell = ['1번 ␣"', "따옴표"];
const blocked: Cell = ["문자열 시작", "1번 탈락", "warn"];

export const TOKEN_BYTES: ShortExplainerSpec = {
  id: "grammar-token-bytes",
  tag: "문법과 토큰 표",
  question: "공백으로 시작하는 두 토큰은 어디서 갈릴까?",
  scenes: [
    {
      label: "같은 공백",
      title: "공백을 한 칸 읽어도 여전히 정수가 올 자리다",
      subtitle: "0번과 1번의 첫 바이트",
      diagram: rows([prefix, integer], [space, spaceResult]),
      takeaway: "**0번과 1번**은 모두 첫 바이트를 통과한다",
      narration: '현재 접두사 {"age": 다음에는 정수가 와야 한다. 값 앞의 공백은 허용되므로 0번과 1번 모두 공백을 읽은 뒤에도 정수 대기 상태다.',
      mentions: ["현재 접두사", "공백", "0번과 1번", "정수 대기"],
    },
    {
      label: "4와 따옴표",
      title: "둘째 바이트에서 따옴표가 나온 1번이 탈락한다",
      subtitle: "숫자로 시작하는 경로와 큰따옴표로 시작하는 경로",
      diagram: rows([space, spaceResult], [["0번 ␣4", "숫자 4까지"], ["정수 시작", "4", "store"]], [quote, blocked]),
      takeaway: "앞의 공백이 허용돼도 **문자열 시작**을 뜻하는 따옴표에서 막힌다",
      narration: "0번은 숫자 4까지 읽고 정수를 쓰기 시작한다. 1번은 두 번째 바이트가 따옴표다. 정수가 와야 할 곳에서 문자열 시작을 알리므로 1번을 통째로 뺀다.",
      mentions: ["숫자 4까지", "따옴표", "문자열 시작"],
    },
    {
      label: "2와 중괄호",
      title: "남은 2와 중괄호도 순서대로 읽는다",
      subtitle: "age 하나만 담는 객체로 가정한다",
      diagram: rows([space, spaceResult], [["0번 ␣42", "숫자 2까지"], ["정수 연장", "4 → 42"]], [quote, blocked], [["0번 ␣42}", "중괄호까지"], ["객체 완성", "0번 허용", "store"]]),
      takeaway: "0번은 네 바이트를 다 읽고 **객체 완성** 상태에 도착한다",
      narration: "0번에서 숫자 2까지 읽으면 4가 42로 바뀐다. 중괄호까지 읽으면 객체 완성이다. 이렇게 토큰 끝까지 문법을 지킨 0번을 허용한다.",
      mentions: ["숫자 2까지", "42", "중괄호까지", "객체 완성"],
    },
    {
      label: "번호 변경",
      title: "토크나이저가 바뀌면 같은 번호가 다른 바이트를 가리킬 수 있다",
      subtitle: "두 토큰의 번호가 뒤바뀌었다고 가정한다",
      diagram: rows([prefix, integer], [["예전 0번", "␣42}"], ["예전 표", "0번 허용"]], [["새 0번", '␣"'], ["새 표", "0번 탈락", "warn"]], [["새 1번", "␣42}"], ["새 표", "1번 허용", "store"]]),
      takeaway: "**예전 표**를 그대로 쓰면 새 0번의 따옴표를 잘못 허용한다",
      narration: "예전 0번은 ␣42}다. 새 0번이 공백과 따옴표로 바뀌면 예전 표는 잘못된 토큰을 허용한다. 새 표에서는 두 후보 중 ␣42}를 가리키는 새 1번만 남는다.",
      mentions: ["예전 0번", "새 0번", "예전 표", "새 표", "새 1번"],
    },
  ],
};

const open: Cell = ["요청 A", "2번 ␣4"];
const closed: Cell = ["요청 B", "0번 ␣42}"];
const mask: Cell = ["같은 마스크", "[1, 0, 1, 0]", "store"];

export const MATCHER_ACCEPT: ShortExplainerSpec = {
  id: "grammar-token-accept",
  tag: "선택과 상태 갱신",
  question: "한 묶음에서 처리한 두 요청 중 어느 쪽을 끝낼 수 있을까?",
  scenes: [
    {
      label: "같은 후보",
      title: "두 요청 모두 0번과 2번을 고를 수 있다",
      subtitle: "같은 문법과 같은 접두사로 시작한다",
      diagram: rows([prefix, mask], [["요청 A", "0번 또는 2번"], ["아직 미정", "정수 대기"]], [["요청 B", "0번 또는 2번"], ["아직 미정", "정수 대기"]]),
      takeaway: "가능한 토큰을 검사해도 두 요청은 그대로 **정수 대기** 상태다",
      narration: "요청 A와 요청 B는 같은 마스크를 쓴다. 두 요청 모두 0번 또는 2번을 뽑을 수 있다. 어느 쪽을 고를지 정하기 전까지 각 요청은 정수 대기 상태에 머문다.",
      mentions: ["요청 A", "요청 B", "같은 마스크", "0번 또는 2번", "정수 대기"],
    },
    {
      label: "다른 선택",
      title: "A는 4까지만 쓰고 B는 42를 쓴 뒤 중괄호까지 닫는다",
      subtitle: "각 요청에서 실제로 뽑은 토큰만 붙인다",
      diagram: rows([prefix, mask], [open, ["숫자 입력 중", '{"age": 4', "accent"]], [closed, ["객체 완성", '{"age": 42}', "store"]]),
      takeaway: "**요청 A**는 중괄호가 열려 있고 **요청 B**는 닫혀 있다",
      narration: "요청 A가 2번 ␣4를 고르면 숫자 입력 중이다. 요청 B는 0번 ␣42}를 골라 객체 완성 상태로 넘어간다. 이제 두 요청이 이어 쓸 수 있는 내용이 다르다.",
      mentions: ["요청 A", "요청 B", "2번 ␣4", "0번 ␣42}", "객체 완성"],
    },
    {
      label: "종료 여부",
      title: "다음 마스크에서 B만 종료 토큰을 허용한다",
      subtitle: "네 후보 외에 종료 토큰도 있는 경우",
      diagram: rows([["끝내는 조건", "객체 완성"], ["종료 토큰", "EOS"]], [open, ["종료 금지", "중괄호 필요", "warn"]], [closed, ["종료 허용", "이미 닫힘", "store"]]),
      takeaway: "**종료 토큰**을 허용할지는 각 요청의 문법 상태로 정한다",
      narration: "요청 A를 지금 끝내면 중괄호가 하나 모자란다. 요청 B는 이미 닫혔으므로 종료 토큰 EOS를 뽑아도 된다. 다음 마스크에서 이 차이를 반영한다.",
      mentions: ["요청 A", "요청 B", "종료 토큰", "EOS"],
    },
    {
      label: "빈 후보",
      title: "점수 1등만 먼저 남기면 두 요청 모두 처음부터 막힌다",
      subtitle: "토큰을 고르기 전으로 돌아가 순서를 바꾼 예",
      diagram: rows([prefix, mask], [["점수 1등", "3번 true"], ["마스크 적용", "후보 없음", "warn"]], [["마스크 먼저", "0번과 2번"], ["남은 1등", "0번 ␣42}", "store"]]),
      takeaway: "**후보 없음**을 정상 종료로 처리하면 객체가 덜 닫힌 채로 끝날 수 있다",
      narration: "점수 1등인 3번 true만 남기면 정수 자리에 쓸 후보가 없다. 처음부터 마스크를 적용하면 0번과 2번이 남고 그중 1등은 0번이다.",
      mentions: ["점수 1등", "3번 true", "0번과 2번"],
    },
  ],
};
