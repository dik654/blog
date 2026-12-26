// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-provenance, 장면 5 why-identity, 장면 6 tracking-terms, 장면 7 spec-attempt, 장면 8 artifact-reference, 장면 9 paper-mlflow-lifecycle, 장면 10 provenance-receipt, 장면 11 boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/experiment-tracking. 장 층의 '실행 기록' 칸을 확대한다. 구체물은 실행 A1·A2가 읽는 자료 D1의 한 행이다. */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "첫 기준선", "실행 기록"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 자료 한 행에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: boxes.length ? "base" : "accent" }];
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
  id: "flow-tracking",
  tag: "실행 기록",
  question: "점수를 되짚을 수 있나?",
  scenes: [
    scene("출발", "점수만으로는 되돌아갈 수 없다", "1절 · 거슬러 가기", "D1의 한 행", [["점수 0.50", "근거 없음"]], "**점수 0.50**의 근거를 되찾아야 한다", "자료 한 행을 읽어 나온 점수 0.50만 남으면 어떤 자료와 설정에서 나왔는지 알 수 없다.", ["점수 0.50"], ZOOM),
    scene("화살표", "조건과 실행과 결과를 잇는다", "2절 · 연결", "입력 자료", [["점수 0.50", "근거 없음"], ["연결 화살표", "조건→실행→결과"]], "**연결 화살표**를 뒤로 걷는다", "조건을 고정하고 실행마다 식별자를 만든 뒤 입력과 출력 파일을 연결 화살표로 잇는다.", ["연결 화살표"], ZOOM),
    scene("사례", "A1은 실패하고 A2가 성공한다", "3절 · 덮어쓰지 않기", "D1을 두 번", [["점수 0.50", "근거 없음"], ["연결 화살표", "조건→실행→결과"], ["A1과 A2", "[0.2,0.8]"]], "**A1과 A2**를 모두 남긴다", "실패한 A1과 성공한 A2를 모두 두고, A2의 예측 [0.2,0.8]과 그 평균 0.50을 파일 내용과 함께 기록한다.", ["A1과 A2"], ZOOM),
    scene("구분", "조건 하나에 실행이 여럿이다", "4절 · 조건과 실행", "같은 D1", [["점수 0.50", "근거 없음"], ["연결 화살표", "조건→실행→결과"], ["A1과 A2", "[0.2,0.8]"], ["조건과 실행", "S1과 두 사건"]], "**조건과 실행**은 다른 대상이다", "S1은 고정 묶음이고 A1과 A2는 사건이다. 조건과 실행을 같은 것으로 덮어쓰지 않는다.", ["조건과 실행"], ZOOM),
    scene("내용", "평균이 같아도 내용은 다르다", "5절 · 0.2와 0.1", "첫 행의 값", [["점수 0.50", "근거 없음"], ["연결 화살표", "조건→실행→결과"], ["A1과 A2", "[0.2,0.8]"], ["조건과 실행", "S1과 두 사건"], ["내용 확인", "digest 비교"]], "**내용 확인**은 평균이 해 주지 않는다", "두 배열은 길이와 평균이 같아도 첫 행이 0.2와 0.1로 다르다. 내용 확인에는 digest가 필요하다.", ["내용 확인"], ZOOM),
    scene("이름", "spec, attempt, artifact라고 부른다", "6절 · 이름 붙이기", "artifact 속 한 행", [["점수 0.50", "근거 없음"], ["연결 화살표", "조건→실행→결과"], ["A1과 A2", "[0.2,0.8]"], ["조건과 실행", "S1과 두 사건"], ["내용 확인", "digest 비교"], ["세 가지 이름", "spec·attempt"]], "**세 가지 이름**으로 대상을 가른다", "고정한 조건, 실행 한 번, 보존한 파일에 spec, attempt, artifact라는 세 가지 이름을 붙인다.", ["세 가지 이름"], ZOOM),
    scene("ID", "같은 좌표도 u를 새로 받는다", "7절 · seed 2·retry 0", "같은 seed 2", [["앞의 여섯", "위에서 정함"], ["고유 ID u", "실행마다 새로"]], "**고유 ID u**가 실패 기록을 지킨다", "seed 2·retry 0·worker 7은 다시 쓰일 수 있어서 실행마다 고유 ID u를 발급한다.", ["고유 ID u"], ZOOM),
    scene("digest", "9바이트가 바뀌면 hash가 달라진다", "8절 · SHA-256", "9바이트 파일", [["앞의 여섯", "위에서 정함"], ["고유 ID u", "실행마다 새로"], ["SHA-256 비교", "3a86… vs 79cd…"]], "**SHA-256 비교**가 바뀐 내용을 잡는다", "[0.2,0.8]과 [0.1,0.9]는 9바이트이지만 SHA-256 비교 결과가 3a865fbc…와 79cd929e…로 다르다.", ["SHA-256 비교"], ZOOM),
    scene("도구", "run_id를 실행에 맞춘다", "9절 · MLflow", "run에 기록", [["앞의 여섯", "위에서 정함"], ["고유 ID u", "실행마다 새로"], ["SHA-256 비교", "3a86… vs 79cd…"], ["MLflow run_id", "A1·A2 분리"]], "**MLflow run_id**는 실행마다 따로다", "공식 문서의 MLflow run_id는 실행마다 따로 발급하며, 채점자를 바꾼 점수는 같은 자로 읽지 않는다.", ["MLflow run_id"], ZOOM),
    scene("실패", "실패 기록도 선택의 근거다", "10절 · 종료 코드", "멈춘 A1", [["앞의 여섯", "위에서 정함"], ["고유 ID u", "실행마다 새로"], ["SHA-256 비교", "3a86… vs 79cd…"], ["MLflow run_id", "A1·A2 분리"], ["실패 흔적", "오류와 비용"]], "**실패 흔적**을 지우지 않는다", "A1의 종료 코드와 오류 출력 같은 실패 흔적을 남겨야 복구 비용이 사라지지 않는다.", ["실패 흔적"], ZOOM),
    scene("한계", "기록이 있어도 재생이 안 될 수 있다", "11절 · 보존과 환경", "지워질 파일", [["앞의 여섯", "위에서 정함"], ["고유 ID u", "실행마다 새로"], ["SHA-256 비교", "3a86… vs 79cd…"], ["MLflow run_id", "A1·A2 분리"], ["실패 흔적", "오류와 비용"], ["보존과 환경", "재현 보장 아님"]], "**보존과 환경**까지 있어야 다시 돌린다", "파일이 지워지거나 환경이 사라지면 재생할 수 없다. 보존과 환경이 갖춰져도 같은 값이 보장되지는 않는다.", ["보존과 환경"], ZOOM),
  ],
};
