import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { QUANTUM_READINGS } from "../../quantum.ts";
import { trace } from "../isms-aml/trace.ts";
import { QUANTUM_OVERVIEW } from "./quantum.shorts.ts";
import { zoomFrom } from "./zoom.ts";

export const CIRCUITS_VOLUME = {
  id: "quantum-circuits", tag: "1권 회로", question: "한 번 읽고 무엇을 알까?",
  scenes: trace("한 번 측정", "결과는 1", {
    title: "기록지에서 한 줄을 골라 읽는다", subtitle: "다음에도 같은 값이 나올까?",
    compare: ["기록한 두 항목", "준비한 수", "큐비트 하나", "고른 줄의 값", "1"],
    takeaway: "**한 번 측정**하면 그때 나온 값을 알 수 있다.",
    narration: "0과 1이 모두 나올 수 있게 준비한 큐비트를 한 번 읽었다. 펼쳐 본 한 줄에는 1이 적혀 있다. 다른 때에는 어떤 값이 나왔을까?",
    mentions: ["한 번 측정"],
  }, [
    {
      target: "outcomes", node: ["측정 기록", "한 번의 값", "여러 번의 값"],
      title: "매번 새로 준비하고 한 줄씩 채운다", subtitle: "앞서 본 네 번의 기록을 모은다",
      compare: ["기록 순서의 예", "앞 두 번", "0, 1", "뒤 두 번", "0, 0"],
      takeaway: "**측정 기록**에는 같은 조건을 몇 번 되풀이했는지도 남긴다.",
      narration: "처음 본 화면에 1이 남은 때는 네 번 중 두 번째였다. 각 줄에 큐비트를 준비한 방법과 그때 나온 값을 함께 적으면 같은 조건에서 얻은 기록을 모을 수 있다.",
      mentions: ["측정 기록"],
    },
    {
      target: null, node: ["한 쌍", "두 큐비트", "두 값의 관계"],
      title: "두 값을 한 줄에 적으면 무엇이 보일까?", subtitle: "두 큐비트를 같이 잰 별도의 예",
      compare: ["같은 차례에 나온 쌍", "첫 줄", "0과 0", "둘째 줄", "1과 1"],
      takeaway: "함께 잰 **한 쌍**을 한 줄에 적으면 두 값이 같은지 보인다.",
      narration: "이번에는 큐비트 두 개를 한 쌍으로 준비한다. 첫 줄에는 0과 0, 다음 줄에는 1과 1을 적었다. 어느 차례에 함께 잰 값인지 알면 줄마다 두 값을 대조할 수 있다.",
      mentions: ["한 쌍"],
    },
  ], zoomFrom(QUANTUM_OVERVIEW, "circuits", "1권 회로")),
} satisfies ShortExplainerSpec;

export const OUTCOMES_PART = {
  id: "quantum-outcomes", tag: "1부 측정 기록", question: "값을 어떻게 짝지을까?",
  scenes: trace("기록지", "조건과 값", {
    title: "기록지의 한 줄을 펼친다", subtitle: "준비한 것과 읽은 값을 구분한다",
    compare: ["한 줄에 적을 내용", "준비", "큐비트 하나", "기록", "숫자 하나"],
    takeaway: "**기록지**를 읽을 때는 한 번에 몇 개를 쟀는지부터 본다.",
    narration: "큐비트 하나를 재면 한 번에 값 하나를 적는다. 두 큐비트를 함께 쟀다면 같은 줄에 두 값을 나란히 둔다.",
    mentions: ["기록지"],
  }, [
    {
      target: "measurement", node: ["측정", "큐비트 준비", "두 값의 관계"],
      title: "한 줄에서 두 값이 같은지 확인한다", subtitle: "두 큐비트를 같은 방향으로 잰 예",
      compare: ["같은 줄에 적힌 값", "왼쪽", "1", "오른쪽", "1"],
      takeaway: "왼쪽과 오른쪽을 같은 차례에 재야 **두 값의 관계**를 읽을 수 있다.",
      narration: "왼쪽 결과가 1인 줄에 오른쪽 결과도 1이라고 적혔다. 한쪽 기록만 갖고 있을 때는 알 수 없던 두 값의 관계가 보인다.",
      mentions: ["두 값의 관계"],
    },
    {
      target: "circuit-index", node: ["회로 편 목차", "1장 다음", "2.1~2.3절"],
      title: "다음 세 글은 2장에서 찾는다", subtitle: "1권의 나머지 글을 순서대로 연다",
      compare: ["2장의 범위", "첫 글", "2.1절", "마지막 글", "2.3절"],
      takeaway: "**회로 편 목차**에는 2.1절부터 2.3절까지 세 글이 있다.",
      narration: "1장을 다 읽었다면 2.1절에서 이어 간다. 이미 보던 글이 있으면 해당 절 번호를 고른다.",
      mentions: ["회로 편 목차"],
    },
  ], zoomFrom(CIRCUITS_VOLUME, "outcomes", "1부 측정 기록")),
} satisfies ShortExplainerSpec;

const readings = QUANTUM_READINGS.measurement;

export const MEASUREMENT_CHAPTER = {
  id: "quantum-measurement", tag: "1장 측정", question: "회로에 따라 값이 달라질까?",
  scenes: trace("큐비트 준비", "같은 조건", {
    title: "큐비트를 새로 준비할 때마다 한 번씩 잰다", subtitle: "네 줄짜리 기록지를 놓는다",
    compare: ["각 줄의 두 항목", "준비한 상태", "같은 조건", "읽은 숫자", "0 또는 1"],
    takeaway: "**큐비트 준비** 방법은 그대로 두고 매번 나온 숫자를 적는다.",
    narration: "0과 1이 모두 나올 수 있는 상태를 생각해 보자. 매번 같은 방법으로 준비한 큐비트를 한 번씩 재고, 네 차례의 값을 순서대로 적는다.",
    mentions: ["큐비트 준비"],
  }, [
    {
      target: "quantum/" + readings[0], node: ["한 큐비트", "큐비트 준비", "측정 결과"],
      title: "네 번 읽으니 둘째 줄에만 1이 나왔다", subtitle: "앞에서 본 네 줄을 다시 읽는다",
      compare: ["기록에 나온 횟수", "읽은 값 0", "세 번", "읽은 값 1", "한 번"],
      takeaway: "네 번의 **측정 결과**에서 0은 세 번, 1은 한 번 나왔다.",
      narration: "기록지를 보니 두 번째 줄에만 1이 있다. 이 횟수는 이번에 관측한 기록이다. 다음 네 번에도 같은 횟수가 나온다는 뜻은 아니다.",
      mentions: ["측정 결과"],
    },
    {
      target: "quantum/" + readings[1], node: ["게이트", "측정 결과", "회로 비교"],
      title: "측정하기 전에 거친 회로를 함께 본다", subtitle: "준비는 같고 읽기 전 과정이 다르다",
      compare: ["읽기 직전의 차이", "첫 회로", "바로 측정", "둘째 회로", "게이트 뒤 측정"],
      takeaway: "**회로 비교**를 하려면 측정 전에 어떤 게이트를 거쳤는지 표시한다.",
      narration: "같은 방법으로 큐비트를 준비했다. 한쪽에서는 바로 읽고, 다른 쪽에서는 상태를 바꾸는 게이트를 거친 뒤 읽었다. 두 회로의 측정 기록을 따로 모은다.",
      mentions: ["회로 비교", "게이트"],
    },
    {
      target: "quantum/" + readings[2], node: ["얽힘", "회로 비교", "두 값의 관계"],
      title: "각자 잰 값을 같은 차례끼리 맞춘다", subtitle: "서로 얽힌 한 쌍을 함께 잰 별도 예",
      compare: ["같은 방향으로 잰 쌍", "첫 번째 쌍", "0과 0", "두 번째 쌍", "1과 1"],
      takeaway: "한쪽 기록만으로는 보이지 않던 **두 값의 관계**가 한 줄에 드러난다.",
      narration: "이번에는 두 큐비트를 함께 준비하고 같은 방향으로 잰다. 이 예에서 첫 번째 쌍은 둘 다 0, 두 번째 쌍은 둘 다 1이었다. 한쪽 값과 두 값의 관계는 서로 다른 관찰이다.",
      mentions: ["두 값의 관계"],
    },
  ], zoomFrom(OUTCOMES_PART, "measurement", "1장 측정")),
} satisfies ShortExplainerSpec;
