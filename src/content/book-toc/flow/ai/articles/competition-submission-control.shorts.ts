// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-submission, 장면 5 why-log, 장면 6 submission-terms, 장면 7 feedback, 장면 8 paper-submission-control, 장면 9 manifest, 장면 10 boundary, 장면 11 prediction-questions
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/competition-submission-control. 2장 곁가지(더 읽기). 구체물은 외부 평가에 보내는 제출 파일이고, 점수·한도 값은 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "첫 기준선", "제출 관리"], origin: { x: 222, y: 99 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 한 대상에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "제출 파일", role: row, x: C[0], y: R[0], tone: boxes.length ? "base" : "accent" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom, highlight: [last ? last.to : "row"] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-subctl-art",
  tag: "2장 더 읽기",
  question: "무엇을 보고 골랐나?",
  scenes: [
    scene("두 횟수", "파일을 보낸 일과 모델을 바꾼 일", "1절 · 따로 기록", "네 번 전송", [["전송과 선택", "따로 센다"]], "**전송과 선택**은 다른 횟수다", "제출 파일을 고쳐 다시 보낸 일과 점수를 보고 모델을 바꾼 일은 전송과 선택으로 나눠 센다.", ["전송과 선택"], ZOOM),
    scene("잇기", "전송, 관측, 다음 선택을 차례로 잇는다", "2절 · 종료 조건", "보낸 내용", [["전송과 선택", "따로 센다"], ["기록 잇기", "전송→관측→선택"]], "**기록 잇기**가 최종 파일까지 간다", "제출 파일의 전송, 외부 결과의 관측, 바꾼 것을 기록 잇기로 연결한다.", ["기록 잇기"], ZOOM),
    scene("사례", "네 번 보내고 두 번 선택을 바꿨다", "3절 · 합 2", "후보 A와 B", [["전송과 선택", "따로 센다"], ["기록 잇기", "전송→관측→선택"], ["변경 2회", "[0,1,1,0]"]], "**변경 2회**에서 B를 동결한다", "제출 파일 네 번의 전송 표식은 [0,1,1,0]이라 변경 2회다.", ["변경 2회"], ZOOM),
    scene("연결", "파일 내용, 결과, 결정 이유를 묶는다", "4절 · 전송마다", "식별자", [["전송과 선택", "따로 센다"], ["기록 잇기", "전송→관측→선택"], ["변경 2회", "[0,1,1,0]"], ["연결 기록", "내용과 이유"]], "**연결 기록**에는 이유까지 남긴다", "제출 파일마다 내용 식별자, 후보 버전, 시각, 결과, 선택 이유를 연결 기록으로 둔다.", ["연결 기록"], ZOOM),
    scene("형식 수정", "형식 수정이라는 이름만 믿지 않는다", "5절 · ID 대응", "같은 이름", [["전송과 선택", "따로 센다"], ["기록 잇기", "전송→관측→선택"], ["변경 2회", "[0,1,1,0]"], ["연결 기록", "내용과 이유"], ["행 대응", "ID와 값"]], "**행 대응**이 같은지 본다", "제출 파일 이름이 같아도 행 대응이 바뀌면 외부 평가가 받는 값이 달라진다.", ["행 대응"], ZOOM),
    scene("이름", "전송, 관측, 동결에 이름이 붙는다", "6절 · 용어", "동결 뒤", [["전송과 선택", "따로 센다"], ["기록 잇기", "전송→관측→선택"], ["변경 2회", "[0,1,1,0]"], ["연결 기록", "내용과 이유"], ["행 대응", "ID와 값"], ["세 이름", "동결 후보"]], "**세 이름**으로 부른다", "제출 파일의 전송은 submission, 결과는 observed feedback, 고정한 후보는 frozen candidate라는 세 이름이다.", ["세 이름"], ZOOM),
    scene("합산", "0과 1을 더해 한도와 비교한다", "7절 · 0+1+1+0", "표식 넷", [["앞의 여섯", "위에서 정함"], ["표식 합산", "2≥2면 동결"]], "**표식 합산**은 운영 규칙이다", "제출 파일 네 건의 표식 합산은 2이고 한도 2와 같아 동결 조건이 참이다.", ["표식 합산"], ZOOM),
    scene("공개값", "평가자가 공개하는 숫자를 제한한다", "8절 · 알고리즘 1", "손실 0.24", [["앞의 여섯", "위에서 정함"], ["표식 합산", "2≥2면 동결"], ["Ladder", "공개값 제한"]], "**Ladder**는 충분한 개선만 공개한다", "제출 파일의 손실이 이전 공개값보다 충분히 작을 때만 Ladder가 새 값을 낸다.", ["Ladder"], ZOOM),
    scene("추적", "최종 B에서 실행과 입력을 거슬러 간다", "9절 · manifest", "최종 B", [["앞의 여섯", "위에서 정함"], ["표식 합산", "2≥2면 동결"], ["Ladder", "공개값 제한"], ["최종 목록", "파일까지 추적"]], "**최종 목록**은 파일까지 보관해야 한다", "제출 파일 B에서 run ID, 코드, 자료, 모델, 환경을 찾는 최종 목록을 남긴다.", ["최종 목록"], ZOOM),
    scene("한계", "동결과 기록이 일반화를 보장하지 않는다", "10절 · 남는 것", "평가 이력", [["앞의 여섯", "위에서 정함"], ["표식 합산", "2≥2면 동결"], ["Ladder", "공개값 제한"], ["최종 목록", "파일까지 추적"], ["보장 아님", "일반화 별개"]], "**보장 아님**을 분명히 한다", "제출 파일의 변경 수가 0이어도 평가 자료와 독립이라는 보장 아님을 기억한다.", ["보장 아님"], ZOOM),
  ],
};
