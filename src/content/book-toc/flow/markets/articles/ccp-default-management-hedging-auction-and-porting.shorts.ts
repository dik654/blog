// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["5권 정산과 손실", "계약 정리", "부도 경매"], origin: { x: 66, y: 99 } },
    nodes: [
      { id: "trade", x: C[0], y: R[0], label: "거래 한 건", role: trade, tone: "accent" },
      { id: "test", x: C[1], y: R[0], label: "확인할 것", role: test, tone: "base" },
      { id: "a", x: C[0], y: R[1], label: "한쪽", role: a, tone: "base" },
      { id: "first", x: C[1], y: R[1], label: "결과", role: first, tone: "store" },
      { id: "b", x: C[0], y: R[2], label: "다른 쪽", role: b, tone: "base" },
      { id: "second", x: C[1], y: R[2], label: "결과", role: second, tone: "store" },
    ],
    edges: [{ from: "trade", to: "test" }, { from: "a", to: "first" }, { from: "b", to: "second" }],
    pulses: [
      { from: "trade", to: "test", kind: "request" },
      { from: "a", to: "first", kind: "request", delay: 0.25 },
      { from: "b", to: "second", kind: "request", delay: 0.5 },
    ],
    highlight: ["first", "second"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "fn-port",
  tag: "부도 경매",
  question: "경매 전 위험을 어떻게 줄일까?",
  scenes: [
    {
      label: "부도",
      title: "금리 민감도는 얼마나 줄까?",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: compare("회원 부도", "민감도 +80", "임시 헤지", "−60 더하기", "경매 전", "잔여 +20"),
      takeaway: "임시 헤지 뒤에도 금리가 바뀌면 손익이 달라진다.",
      narration: "손실을 누가 부담할지 정하기 전에 금리 변화로 손실이 더 커질 가능성을 줄인다.",
      mentions: ["임시 헤지"],
    },
    {
      label: "구분",
      title: "어떤 계약을 옮길까?",
      subtitle: "2.3 · 부도 경매",
      diagram: compare("회원 부도", "계정 구분", "회원 계약", "헤지와 경매", "고객 계약", "이전 검토"),
      takeaway: "경매와 별도로 고객 계약을 옮길 수 있는지 확인한다.",
      narration: "회원 한 곳의 부도가 고객과 다른 시장 참가자에게 어떻게 영향을 미치는지 살핀다.",
      mentions: ["고객 계약"],
    },
    {
      label: "금리",
      title: "5bp 불리하게 움직인다면?",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: compare("불리한 변화", "5bp", "헤지 전 +80", "손실 400", "헤지 후 +20", "손실 100"),
      takeaway: "금리 변화에 손익이 비례한다면 헤지 후 +20일 때 손실은 100이다.",
      narration: "경매를 준비하는 동안 금리가 불리하게 움직이면 손실이 얼마나 생길까?",
      mentions: ["헤지 후 +20"],
    },
    {
      label: "절차",
      title: "장부가 언제 균형을 찾을까?",
      subtitle: "2.3 · 부도 경매",
      diagram: compare("부도 선언", "지급 통제", "헤지 승인", "계약 분할", "경매 낙찰", "장부 반영"),
      takeaway: "경매 낙찰 뒤 장부에 반영한 매수와 매도 포지션이 맞는지 본다.",
      narration: "몇 시간에서 며칠 사이에 내리는 결정이 청산소 장부에 어떻게 반영되는지 살핀다.",
      mentions: ["경매 낙찰"],
    },
    {
      label: "충격",
      title: "전부 헤지하면 안전할까?",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: compare("민감도 +80", "헤지 규모", "전부 헤지", "가격 충격", "일부 헤지", "위험 잔존"),
      takeaway: "전부 헤지하려다 오히려 시장가격을 움직일 수 있다.",
      narration: "시장에서 서둘러 거래할 때 생기는 가격 충격과 경매를 기다리는 동안 남는 위험을 비교한다.",
      mentions: ["전부 헤지", "가격 충격"],
    },
    {
      label: "대상",
      title: "누가 계약을 넘겨받을까?",
      subtitle: "2.3 · 부도 경매",
      diagram: compare("회원 계약", "임시 헤지", "부도 경매", "낙찰자 인수", "고객 계약", "인수자 동의"),
      takeaway: "고객 계약을 받는 회원은 이전에 동의하고 계약을 감당할 수 있어야 한다.",
      narration: "임시 헤지와 부도 경매, 고객 포지션 이전은 각각 누구의 어떤 위험을 줄일까?",
      mentions: ["임시 헤지", "부도 경매"],
    },
    {
      label: "비용",
      title: "비용이 가장 낮은 입찰은?",
      subtitle: "2.3 · 부도 경매 (가정)",
      diagram: compare("잔여 +20", "입찰 비교", "비용 4·6·9", "같은 조건", "최저 비용 4", "손실 정산"),
      takeaway: "다른 조건이 같다면 청산소에는 최저 비용 4가 가장 유리하다.",
      narration: "경매에서 제시한 비용을 비교한 뒤 손실이 생기면 누구의 돈으로 먼저 메우는지 확인한다.",
      mentions: ["최저 비용 4"],
    },
    {
      label: "준비",
      title: "경매 전에 정할 일은?",
      subtitle: "2.3 · 부도 경매",
      diagram: compare("경매 준비", "권한 지정", "승인권자 부재", "대리인 검토", "모의 경매", "절차 시험"),
      takeaway: "승인권자 부재로 헤지가 늦어지지 않도록 대체 권한을 검토한다.",
      narration: "경매에 부칠 계약의 범위와 긴급한 결정을 승인할 사람은 미리 정해 둬야 한다.",
      mentions: ["승인권자 부재"],
    },
    {
      label: "기준",
      title: "두 원칙은 어떻게 다를까?",
      subtitle: "2.3 · 부도 경매",
      diagram: compare("국제 원칙", "적용 대상", "원칙 13", "부도 절차 시험", "원칙 14", "구분과 이전"),
      takeaway: "원칙 14는 고객 포지션과 담보를 구분하고 옮기는 절차를 다룬다.",
      narration: "낙찰자가 나와도 고객의 계약과 담보를 옮기려면 별도로 확인할 사항이 있다.",
      mentions: ["원칙 14"],
    },
    {
      label: "집중",
      title: "경매 뒤에도 위험이 남을까?",
      subtitle: "2.3 · 부도 경매",
      diagram: compare("동시 경매", "중복 참여", "증거금 납부", "자금 부족", "소수 낙찰", "위험 집중"),
      takeaway: "동시 경매에서 일부 회원이 여러 계약을 떠안으면 위험이 몰린다.",
      narration: "여러 청산소의 부도 경매가 겹치거나 소수 회원이 계약을 집중해서 넘겨받으면 어떤 일이 생길까?",
      mentions: ["동시 경매"],
    },
  ],
};
