import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/text-unicode-encoding의 절 머리 그림 8개: 5·7·9·11·17·19·20·21절. 나머지 절은 기존 그림을 h2 바로 아래에 둔다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 간다. 값은 모두 본문에 있는 것이다.
 */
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
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string, textOnly?: readonly string[]];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration, textOnly]) => {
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
        highlight: (nodes.length > before ? nodes.slice(before) : nodes.slice(-1)).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return { label, title, subtitle, diagram, takeaway, narration, mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))), ...(textOnly ? { textOnly: [...textOnly] } : {}) };
    }),
  };
}

export const WHY: ShortExplainerSpec = { id: "ux-head-why", ...head("세 가지 칸", "길이 하나면 왜 부족할까?", [
  ["저장 칸", "전송할 양"],
  ["문자 번호", "어느 번호"],
  ["화면 묶음", "움직일 경계"],
], [
  [3, "작업", "작업마다 필요한 경계가 다르다", "5절 · 저장·번호·화면", "**저장 칸**과 **화면 묶음**은 다른 경계다", "네트워크는 저장 칸을, 문자 처리 함수는 문자 번호를, 편집기는 화면 묶음을 알아야 한다. 길이 하나로는 셋을 대신할 수 없다."],
  [3, "가", "가 하나는 번호 하나지만 저장 칸은 여럿이다", "5절 · 여러 칸", "**문자 번호** 하나가 여러 **저장 칸**이 된다", "한 칸에 담는 값의 수는 전체 문자 번호에 못 미친다. 그래서 가 하나를 저장 칸 여러 개로 표현한다."],
  [3, "묶음", "여러 번호가 화면에서 한 묶음이 된다", "5절 · e와 악센트", "**화면 묶음**은 번호 여럿을 묶는다", "이번 악센트는 앞의 e에 붙어 한 묶음이 된다. 화면 묶음을 파일 한 칸으로 보면 경계가 깨진다."],
]) };

export const NAMES: ShortExplainerSpec = { id: "ux-head-names", ...head("다섯 이름", "칸마다 어떤 이름이 붙을까?", [
  ["bit·byte", "저장 8 bit"],
  ["코드 포인트", "U+ 번호"],
  ["자소군", "화면 묶음"],
  ["UTF-8·16", "저장 방식"],
  ["정규화", "대표 표현"],
], [
  [3, "번호", "저장 칸, 번호, 화면 묶음을 나눠 부른다", "7절 · 세 이름", "**코드 포인트**는 번호, **자소군**은 묶음이다", "8 bit 묶음이 byte, Unicode의 U+ 번호가 코드 포인트, 화면에서 함께 움직이는 묶음이 확장 자소군이다."],
  [4, "방식", "번호를 저장 칸으로 적는 방식이 UTF다", "7절 · UTF-8과 UTF-16", "**UTF-8·16**은 번호를 칸으로 적는다", "UTF-8 단위는 8 bit, UTF-16 단위는 16 bit다. 같은 코드 포인트도 방식에 따라 차지하는 칸 수가 다르다."],
  [5, "정규화", "같게 볼 차이를 접는 규칙이 정규화다", "7절 · 대표 표현", "**정규화**는 무엇을 접을지 고르는 일이다", "정한 동등성에 따라 문자열을 대표 표현으로 바꾼다. 원문의 어떤 차이를 접을지 골라야 한다."],
]) };

export const CODE_POINTS: ShortExplainerSpec = { id: "ux-head-codes", ...head("번호와 묶음", "다섯 번호는 몇 묶음일까?", [
  ["A e ◌́ 가 😀", "번호 5개"],
  ["자소군", "4묶음"],
  ["UTF-16", "6단위"],
  ["UTF-8", "11 byte"],
], [
  [3, "원문", "번호 5개가 화면 4묶음, 저장 6칸이 된다", "9절 · 원문 Ae\u0301가😀", "**자소군**은 4개, **UTF-16**은 6단위다", "원문은 번호 5개다. e와 악센트가 한 자소군이라 4묶음이고, 😀가 UTF-16에서 두 단위라 6단위다."],
  [4, "파일", "같은 글의 UTF-8은 11 byte다", "9절 · 저장 값", "**UTF-8**로는 11 byte다", "A와 e는 1 byte, 악센트 2, 가 3, 😀 4 byte로 합치면 11 byte다."],
  [4, "가족", "가족 그림은 번호 7개가 한 묶음이다", "9절 · 고정 규칙", "**자소군** 하나에 번호 여럿이 든다", "네 사람과 연결 표시 셋의 번호 7개는 UTF-16 11단위, UTF-8 25 byte이지만 자소군은 1개다."],
]) };

export const NORMALIZATION: ShortExplainerSpec = { id: "ux-head-nfc", ...head("네 형식", "합치기와 풀기는 무엇을 바꿀까?", [
  ["원문", "11 byte"],
  ["NFC", "10 byte"],
  ["NFD", "14 byte"],
  ["NFKC·D", "① → 1"],
], [
  [3, "합치기", "NFC는 10 byte, NFD는 14 byte가 된다", "11절 · 두 방향", "**NFC**는 합치고 **NFD**는 푼다", "NFC는 e와 악센트를 é로 합쳐 11 byte가 10 byte가 된다. NFD는 가까지 두 자모로 풀어 14 byte가 된다."],
  [3, "번호", "번호 수는 4개, 6개로 바뀌고 묶음은 4개", "11절 · 길이의 차이", "**NFC**와 **NFD** 모두 자소군은 4개다", "번호는 NFC 4개, NFD 6개이고 화면 묶음은 둘 다 4개다."],
  [4, "호환", "K 형식은 ①을 1로 접는다", "11절 · 호환 분해", "**NFKC·D**는 ①과 1의 차이를 지운다", "NFC·NFD는 ①을 남기고 NFKC·D는 1로 바꾼다. 검색에는 쓸 만해도 원문 복원에는 차이가 필요할 수 있다."],
]) };

export const VALIDATION: ShortExplainerSpec = { id: "ux-head-valid", ...head("성공과 유효", "byte가 나오면 유효한 걸까?", [
  ["U+D800", "surrogate"],
  ["encode", "ED A0 80"],
  ["유효 검사", "거짓"],
  ["iterate", "−3 거부"],
], [
  [3, "부호화", "encoder는 U+D800에도 세 byte를 돌려준다", "17절 · 양수 반환", "**encode**는 성공해도 **유효 검사**는 거짓이다", "encode_char는 U+D800에 ED A0 80을 돌려주지만 유효 검사 codepoint_valid는 거짓이다."],
  [4, "해독", "decoder는 그 byte를 −3으로 거부한다", "17절 · 다시 읽기", "**iterate**는 그 byte를 거부한다", "같은 C 원문의 iterate는 이 세 byte를 −3으로 거부한다."],
  [4, "길이", "길이 계약은 NULLTERM에 따라 갈린다", "17절 · 문자열 안의 0", "**iterate**처럼 길이 처리도 따로 확인한다", "A, 0, B를 길이 3으로 넣으면 세 byte가 남지만 NULLTERM을 켜면 A만 나온다."],
]) };

export const APPLICATIONS: ShortExplainerSpec = { id: "ux-head-apps", ...head("모델 번호", "11 byte가 11 토큰일까?", [
  ["UTF-8 byte", "11개"],
  ["정규화·분할", "조각 결합"],
  ["모델 번호", "tokenizer"],
  ["실측", "토큰 수"],
], [
  [3, "번호", "byte 열은 tokenizer 규칙을 거쳐 번호가 된다", "19절 · 다음 글로", "**모델 번호**는 규칙을 거친 결과다", "UTF-8 byte 열이 정규화·분할, 조각 결합, 예약 토큰을 거쳐 모델 번호가 된다. 11 byte가 11 토큰은 아니다."],
  [4, "실측", "토큰 수는 실제로 넣어 봐야 안다", "19절 · 관측", "**실측**이 비율을 대신한다", "가가 몇 토큰인지는 그 모델의 tokenizer에 같은 문자열을 넣어 실측해야 한다."],
  [4, "버전", "전처리를 바꾸면 위치와 분포도 바뀐다", "19절 · 함께 고정", "**실측** 때는 버전을 함께 고정한다", "모델·tokenizer·정규화 버전을 고정하고 토큰 수, 처리 실패 비율, 원문 span 대응을 나눠 확인한다."],
]) };

export const LIMITS: ShortExplainerSpec = { id: "ux-head-limits", ...head("다시 확인", "버전이 바뀌면 무엇을 볼까?", [
  ["원문", "그대로 저장"],
  ["비교용 키", "정규형·버전"],
  ["충돌 확인", "합쳐지나"],
  ["위치 대응", "유지되나"],
], [
  [3, "기록", "원문과 비교 키를 나눠 저장한다", "20절 · 기록할 것", "**비교용 키**에는 버전을 남긴다", "원문은 그대로 두고 비교용 키에 정규화 형식, 구현·데이터 버전, 정책 버전을 함께 남긴다."],
  [4, "변경", "정책을 바꾸면 충돌과 대응을 확인한다", "20절 · 확인할 것", "**위치 대응**까지 다시 본다", "새 키가 서로 다르던 원문을 합치는지와 저장한 위치 대응이 유지되는지 확인한다."],
  [4, "범위", "고른 사례만 확인했다", "20절 · 말할 수 있는 범위", "**원문**과 **비교용 키**의 사례를 넘겨 말하지 않는다", "Unicode 18 문서, 17 데이터의 C 구현, 16을 보고한 Node 관찰을 구별했고, 충돌 확인과 위치 대응의 전수 검사는 하지 않았다."],
]) };

export const REVIEW: ShortExplainerSpec = { id: "ux-head-review", ...head("예측", "다음 결과를 맞힐 수 있을까?", [
  ["NFD", "byte 수"],
  ["NFC 범위", "[3,4)"],
  ["encoder", "U+D800"],
  ["decoder", "성공할까"],
], [
  [3, "문제", "NFD의 byte 수와 NFC 뒤의 범위를 예측한다", "21절 · 두 문제", "**NFD**의 길이와 **NFC 범위**를 적어 본다", "NFD로 바꾸면 byte 수는? NFC 뒤 원문의 [3,4)를 그대로 쓰면 가일까? 먼저 적어 본다."],
  [4, "해독", "encoder가 낸 byte를 decoder에 넣으면", "21절 · 셋째 문제", "**decoder**의 결과를 예측한다", "encoder가 U+D800에 길이 3을 돌려줬다. 그 byte를 decoder에 넣으면 성공할까?"],
  [4, "확인", "답은 11·12·17절에 있다", "21절 · 근거 찾기", "**decoder** 문제는 17절에서 확인한다", "예측을 적은 뒤 11절, 12절, 17절에서 값을 확인한다. encoder와 decoder의 계약은 다르다."],
]) };
