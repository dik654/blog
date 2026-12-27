import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 같은 길에 상자를 하나씩 더해 간다. 값은 모두 본문에 있는 것이다. */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const OVERVIEW_HEAD: ShortExplainerSpec = { id: "sc-head-over", ...head("전송과 선택", "횟수 하나로 세면 무엇을 잃을까?", [
  ["제출 파일", "외부 평가"],
  ["파일 전송", "네 번"],
  ["선택 변경", "두 번"],
  ["관측 기록", "전부 남김"],
  ["재현 경로", "마지막 파일"],
], [
  [3, "두 횟수", "보낸 횟수와 바꾼 횟수는 다르다", "1절 · 따로 센다", "**선택 변경**은 전송과 다른 횟수다", "파일 전송은 네 번이지만 새 점수를 보고 모델을 바꾼 선택 변경은 두 번이다."],
  [4, "관측", "돌아온 결과는 모두 남긴다", "1절 · 운영 기록", "**관측 기록**은 선택을 안 바꿔도 남긴다", "무엇을 보고 골랐는지 알려면 변경 한도와 함께 실제 관측 기록을 남겨야 한다."],
  [5, "재현", "마지막 파일을 다시 만들 길도 남긴다", "1절 · 최종 파일", "**재현 경로**까지 보관한다", "운영상 변경 한도, 관측 기록, 마지막 파일의 재현 경로를 함께 남긴다."],
]) };

export const BLACKBOX_HEAD: ShortExplainerSpec = { id: "sc-head-black", ...head("네 기록", "전송에서 동결까지 무엇이 남을까?", [
  ["후보", "보낼 파일"],
  ["전송 기록", "파일과 식별자"],
  ["관측 기록", "외부 결과"],
  ["선택 기록", "바꾼 것"],
  ["동결", "후보 고정"],
], [
  [3, "전송·관측", "파일을 보내면 기록이 두 번 생긴다", "2절 · 보내고 받기", "**관측 기록**은 결과가 올 때 생긴다", "파일을 보내면 전송 기록이, 외부 결과가 오면 관측 기록이 생긴다."],
  [4, "선택", "결과를 보고 무엇을 바꿨는지 잇는다", "2절 · 다음 선택", "**선택 기록**이 결과와 다음 후보를 잇는다", "그 결과를 보고 무엇을 바꿨는지를 선택 기록으로 다음 선택에 연결한다."],
  [5, "종료", "한도에 닿으면 후보를 고정한다", "2절 · 종료 조건", "**동결** 뒤에는 최종 파일까지의 관계를 보관한다", "미리 정한 종료 조건에 도달하면 동결하고 최종 파일까지의 관계를 남긴다."],
]) };

export const INSIDE_HEAD: ShortExplainerSpec = { id: "sc-head-inside", ...head("전송 한 건", "한 전송에 무엇을 붙여야 할까?", [
  ["제출 파일", "전송 한 건"],
  ["내용 식별자", "후보 버전·시각"],
  ["점수·오류", "그 전송에"],
  ["선택 이유", "다음 결정"],
  ["내용 비교", "이름만 안 봄", "warn"],
], [
  [3, "붙이기", "식별자를 붙이고 돌아온 결과를 건다", "4절 · 전송마다", "**점수·오류**는 해당 전송에 연결한다", "각 전송에 내용 식별자, 후보 버전, 전송 시각을 붙이고 돌아온 점수·오류를 연결한다."],
  [4, "이유", "A와 B의 결정 이유가 모두 필요하다", "4절 · 두 기록", "**선택 이유**에는 시험과 종료가 다 있다", "A의 결과가 B를 시험하게 한 선택 이유와 B의 결과가 종료를 만든 선택 이유가 모두 필요하다."],
  [5, "재전송", "같은 이름이어도 내용이 다를 수 있다", "4절 · 비교", "**내용 비교**는 행 ID의 연결까지 본다", "재전송인지 확인할 때는 이름만 보지 말고 내용 비교, 곧 내용과 행 ID의 연결을 견준다."],
]) };

export const TERMS_HEAD: ShortExplainerSpec = { id: "sc-head-terms", ...head("세 이름", "방금 본 것들을 무엇이라 부를까?", [
  ["제출 과정", "본 것들"],
  ["submission", "파일 보내기"],
  ["observed", "돌아온 결과"],
  ["frozen", "고정한 후보"],
  ["manifest", "버전과 관계"],
], [
  [3, "오고 감", "보내는 일과 돌아온 것에 이름이 있다", "6절 · feedback", "**observed**는 점수·순위·오류다", "보내는 사건은 submission, 돌아온 점수·순위·오류는 observed feedback이다."],
  [4, "고정", "더 바꾸지 않기로 한 후보", "6절 · candidate", "**frozen** candidate가 동결한 후보다", "더 바꾸지 않기로 정한 후보가 frozen candidate다."],
  [5, "목록", "실행부터 파일까지를 묶은 목록", "6절 · final", "**manifest**는 파일 보관이 함께여야 한다", "선택한 실행부터 최종 파일까지의 버전과 관계를 묶은 것이 final manifest다."],
]) };

export const BOUNDARY_HEAD: ShortExplainerSpec = { id: "sc-head-bound", ...head("보장의 범위", "기록하면 일반화가 보장될까?", [
  ["최종 보고", "남는 물음"],
  ["한도 2회", "운영 선택"],
  ["사후 3회", "이유를 남김", "warn"],
  ["관측의 영향", "유지·중단에도", "warn"],
  ["최종 평가", "안 쓴 자료"],
], [
  [3, "한도", "한도를 늘렸다면 그 사실을 남긴다", "10절 · 종료 규칙", "**사후 3회**는 원래 규칙을 지킨 것이 아니다", "한도 2회는 이 작업의 운영 선택이라, 사후 3회로 늘렸다면 변경 이유를 남긴다."],
  [4, "영향", "점수는 유지·중단 판단에도 닿는다", "10절 · 변경 수 0", "**관측의 영향**은 변경 수 0에도 있다", "관측한 점수는 후보를 유지하거나 멈추는 판단에도 영향을 줄 수 있으니 관측의 영향이 0이라는 증거는 없다."],
  [5, "평가", "선택에 쓰지 않은 평가가 필요하다", "10절 · 이력", "**최종 평가**와 전체 관측 이력이 필요하다", "선택에 쓰지 않은 최종 평가와 전체 관측 이력이 필요하고, hash가 나쁜 선택을 고쳐 주지는 않는다."],
]) };

export const REVIEW_HEAD: ShortExplainerSpec = { id: "sc-head-review", ...head("복습", "동결한 것과 파일이 같은가?", [
  ["최종 B", "세 물음"],
  ["표식 합", "[0,1,1,0]"],
  ["한도 2", "동결 여부"],
  ["행 대응", "형식 수정"],
  ["관측 기록", "후보 유지"],
], [
  [3, "동결", "표식을 더해 한도에 댄다", "11절 · 첫 물음", "**한도 2**에 대어 동결을 정한다", "표식 합을 내고 한도 2에 대어 동결 여부를 답해 본다."],
  [4, "대응", "이름이 형식 수정이어도 대응을 본다", "11절 · 둘째 물음", "**행 대응**이 바뀌면 무변경이 아닐 수 있다", "형식 수정이라는 이름으로 행 대응을 바꿨을 때 무변경으로 세도 되는지 따져 본다."],
  [5, "관측", "유지했어도 왜 기록할까", "11절 · 셋째 물음", "**관측 기록**이 남아야 하는 까닭을 답한다", "같은 후보를 유지했어도 외부 점수의 관측 기록이 필요한 이유를 답해 본다."],
]) };
