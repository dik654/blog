// 장면 1 overview, 장면 2 case, 장면 3 duty, 장면 4 request, 장면 5 parent, 장면 6 assembly, 장면 7 root, 장면 8 sign-publish, 장면 9 failure
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, column: 0 | 1, row: 0 | 1 | 2 | 3, from?: number];

// 첫 상자는 장 흐름 그림에서 이어받은 "제안할 차례"다. 모든 장면에서 같은 자리와 색을 지킨다.
function view(value: string, boxes: readonly Box[]): ShortDiagram {
  const all: Box[] = [["제안할 차례", value, 0, 0], ...boxes];
  const nodes: ShortNode[] = all.map(([label, role, column, row], i) => ({
    id: "n" + i, label, role, x: C[column], y: R[row], tone: i === 0 ? "accent" : "base",
  }));
  const edges = all.flatMap(([, , , , from], i) => (from === undefined ? [] : [{ from: "n" + from, to: "n" + i }]));
  return {
    zoom: { path: ["4권 합의 노드", "2부 제안과 표", "3장 검증자 업무"], origin: { x: 222, y: 99 } },
    nodes, edges,
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.18 })),
    highlight: ["n" + (all.length - 1)],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc130",
  tag: "블록 제안",
  question: "블록 하나는 누가 만들까?",
  scenes: [
    {
      label: "전체",
      title: "두 프로그램이 블록 하나를 완성한다",
      subtitle: "제안할 차례 → 조립한 블록",
      diagram: view("slot 353", [["조립한 블록", "Beacon node", 1, 0, 0], ["서명한 블록", "검증자 client", 1, 1, 1]]),
      takeaway: "**조립한 블록**에 검증자가 서명해 보낸다",
      narration: "제안할 차례가 오면 Beacon node가 재료를 모아 블록을 조립하고, 키를 가진 검증자 client가 서명한다.",
      mentions: ["제안할 차례", "Beacon node", "검증자 client"],
    },
    {
      label: "예제",
      title: "slot 353 하나를 끝까지 따라간다",
      subtitle: "설명용 값",
      diagram: view("slot 353", [["validator 17", "제안자 가정", 1, 0, 0], ["P352", "직전 블록", 0, 1, 0], ["L353", "실행 자료", 1, 1, 0]]),
      takeaway: "**validator 17**이 P352 위에 블록을 만든다",
      narration: "validator 17이 제안자이고, P352가 parent이며, 자체 실행 자료 L353이 선택된다고 가정한다.",
      mentions: ["validator 17", "P352", "L353"],
    },
    {
      label: "차례",
      title: "제안자는 미리 정해 둔 표에서 읽는다",
      subtitle: "353 mod 32 = 1",
      diagram: view("slot 353", [["lookahead[1]", "state의 표", 1, 0, 0], ["validator 17", "제안자", 1, 1, 1]]),
      takeaway: "**lookahead[1]**에 적힌 번호가 제안자다",
      narration: "Fulu state의 lookahead[1]을 읽어 validator 17을 얻는다. 요청할 때 다시 추첨하지 않는다.",
      mentions: ["lookahead[1]", "validator 17"],
    },
    {
      label: "요청",
      title: "무작위 값에 서명하고 후보를 부탁한다",
      subtitle: "RANDAO 서명 → 블록 요청",
      diagram: view("slot 353", [["RANDAO 값", "epoch 11 서명", 1, 0, 0], ["블록 요청", "v3 GET", 1, 1, 1], ["미서명 후보", "돌려받음", 0, 1, 2]]),
      takeaway: "**미서명 후보**에는 제안자 서명이 아직 없다",
      narration: "validator 17의 키로 만든 RANDAO 값을 블록 요청에 실어 보내면 미서명 후보가 돌아온다.",
      textOnly: ["validator 17"], // 서명 키의 주인을 말할 뿐이고 이 장면의 주인공은 요청이다
      mentions: ["RANDAO 값", "블록 요청", "미서명 후보"],
    },
    {
      label: "parent",
      title: "어느 블록 위에 지을지 정한다",
      subtitle: "준비 확인 → parent → state",
      diagram: view("slot 353", [["준비 확인", "동기화·실행", 1, 0, 0], ["P352", "parent", 1, 1, 1], ["State", "slot 353까지", 0, 1, 2]]),
      takeaway: "**P352**의 State가 조립의 출발점이다",
      narration: "Beacon node는 준비 확인을 통과한 뒤 P352를 고르고, 그 State를 slot 353까지 전진시킨다.",
      textOnly: ["Beacon node"], // 1장면에서 그린 주체를 주어로만 다시 부른다
      mentions: ["준비 확인", "P352", "State"],
    },
    {
      label: "조립",
      title: "두 갈래 재료가 한 body에 모인다",
      subtitle: "합의 재료 + 실행 자료",
      diagram: view("slot 353", [["합의 재료", "투표·탈퇴 등", 1, 0, 0], ["L353", "실행 자료", 0, 1, 0], ["블록 body", "Fulu 형식", 1, 1, 1]]),
      takeaway: "**블록 body**에 두 갈래 재료가 들어간다",
      narration: "pool에서 모은 합의 재료를 채우는 동안 실행 자료 L353을 고르고, 둘을 블록 body에 담는다.",
      mentions: ["합의 재료", "L353", "블록 body"],
    },
    {
      label: "root",
      title: "후보를 먼저 적용해 결과를 요약한다",
      subtitle: "state 전이 → state_root",
      diagram: view("slot 353", [["미서명 후보", "body 채움", 1, 0, 0], ["State 전이", "후보를 적용", 1, 1, 1], ["state_root", "결과 요약", 0, 1, 2]]),
      takeaway: "**state_root**까지 채워야 서명할 블록이 된다",
      narration: "미서명 후보를 State 전이에 넣고, 나온 상태의 요약값을 state_root에 적는다.",
      mentions: ["미서명 후보", "State 전이", "state_root"],
    },
    {
      label: "전파",
      title: "서명하고 기록을 확인한 뒤 보낸다",
      subtitle: "서명 → 확인 → 제출",
      diagram: view("slot 353", [["블록 서명", "validator 17", 1, 0, 0], ["보호 기록", "충돌 확인", 1, 1, 1], ["전파", "블록·sidecar", 0, 1, 2]]),
      takeaway: "**보호 기록** 확인은 서명 뒤, 제출 앞이다",
      narration: "블록 서명을 만든 다음 local 보호 기록을 확인하고, 통과한 블록만 제출해 전파한다.",
      mentions: ["블록 서명", "보호 기록", "전파"],
    },
    {
      label: "멈춤",
      title: "멈춘 자리마다 남는 것이 다르다",
      subtitle: "서명 전 · 제출 전 · 제출 뒤",
      diagram: view("slot 353", [["동기화 중", "후보 거절", 1, 0, 0], ["check 실패", "제출 중단", 1, 1, 1], ["제출 성공", "finality 아님", 0, 1, 2]]),
      takeaway: "**제출 성공**이 finality는 아니다",
      narration: "동기화 중이면 후보를 주지 않고, check 실패면 제출을 멈춘다. 제출 성공 뒤의 채택과 finality는 따로 확인한다.",
      mentions: ["동기화 중", "check 실패", "제출 성공", "finality"],
    },
    {
      label: "근거",
      title: "규칙과 코드를 나눠 본다",
      subtitle: "spec beta.4 · Prysm v7.3.1",
      diagram: view("slot 353", [["spec beta.4", "제안 규칙", 1, 0, 0], ["Prysm v7.3.1", "조립 코드", 1, 1, 0]]),
      takeaway: "**spec beta.4**의 규칙을 **Prysm v7.3.1**이 실행한다.",
      narration: "spec beta.4는 제안 규칙이고 Prysm v7.3.1은 조립 코드다.",
      mentions: ["spec beta.4", "Prysm v7.3.1"],
    },
    {
      label: "확인",
      title: "root를 받으면 확정일까?",
      subtitle: "block root · finality",
      diagram: view("slot 353", [["block root", "제출 식별", 1, 0, 0], ["finality", "뒤 단계", 1, 1, 1]]),
      takeaway: "**block root**는 **finality**가 아니다.",
      narration: "block root는 제출을 가리키고 finality는 뒤 단계에서 정한다.",
      mentions: ["block root", "finality"],
    },
  ],
};
