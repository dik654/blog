import type { ShortExplainerSpec, ShortNode, ShortScene, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: 절 머리 흐름 그림 10개(overview, black-box, why-split, names, radix-source, matching,
 * cache-accounting, paper-sglang-radixattention, kernel-and-hybrid, boundary). 숫자는 글의 값만 쓴다.
 */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone];

function sc(
  label: string,
  title: string,
  subtitle: string,
  boxes: readonly Box[],
  links: readonly (readonly [string, string])[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
): ShortScene {
  const nodes: ShortNode[] = boxes.map(([id, l, role, col, row, tone]) => ({ id, label: l, role, x: C[col], y: R[row], tone: tone ?? "base" }));
  const last = links[links.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges: links.map(([from, to]) => ({ from, to })),
      pulses: last ? [{ from: last[0], to: last[1], kind: "request" }] : [],
      highlight: [boxes[boxes.length - 1][0]],
    },
    takeaway,
    narration,
    mentions,
  };
}

const O1: Box = ["req", "새 요청", "안내문 + 질문", 0, 0, "accent"];
const O2: Box = ["find", "찾기", "같은 앞부분", 0, 1];
const O3: Box = ["keep", "지키기", "덮어쓰기 금지", 0, 2];
const O4: Box = ["tail", "뒷부분 계산", "달라진 곳부터", 1, 2, "accent"];
export const PFX_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "pfx-overview",
  tag: "앞부분 재사용",
  question: "어디서 이어 계산할까?",
  scenes: [
    sc("찾기", "남긴 기록에서 같은 앞부분을 찾는다", "기록이 남아 있는지도 확인", [O1, O2], [["req", "find"]], "**새 요청**은 **찾기**가 성공해야 계산을 건너뛴다", "새 요청 셋은 같은 안내문 뒤에 서로 다른 질문을 붙여 매번 처음부터 읽으면 같은 계산을 반복한다. 찾기는 어디까지가 같은 앞부분인지 정하고 그 기록이 아직 남아 있는지 확인한다.", ["새 요청", "찾기"]),
    sc("지키기", "쓰는 동안 다른 요청이 덮으면 안 된다", "공유 기록의 보호", [O1, O2, O3], [["req", "find"], ["find", "keep"]], "읽는 동안에는 **지키기**가 필요하다", "지키기는 새 요청이 읽는 동안 다른 요청이 그 자리를 덮어쓰지 못하게 한다.", ["지키기", "새 요청"]),
    sc("이어 계산", "달라진 뒷부분부터 계산한다", "생략한 자리 수를 센다", [O1, O2, O3, O4], [["req", "find"], ["find", "keep"], ["keep", "tail"]], "**뒷부분 계산**은 남고 앞부분 계산만 생략한다", "찾고 지킨 기록을 참고해 뒷부분 계산을 한다. 재사용한 양이 많다고 응답이 빨랐다는 뜻은 아니어서 시간은 따로 잰다.", ["뒷부분 계산"]),
  ],
};

const B1: Box = ["ids", "번호 열", "새 입력", 0, 0, "accent"];
const B2: Box = ["find", "찾는 부품", "처음부터 비교", 0, 1];
const B3: Box = ["addr", "저장 위치", "KV가 있는 곳", 0, 2, "store"];
const B4: Box = ["calc", "계산 담당", "새 뒷부분", 1, 2];
const B5: Box = ["reg", "새 기록 등록", "다음 요청용", 1, 1, "store"];
export const PFX_BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "pfx-blackbox",
  tag: "입구와 출구",
  question: "무엇이 들어가고 나올까?",
  scenes: [
    sc("비교", "처음부터 연속으로 같은 부분을 찾는다", "모델·해석 조건이 같아야 함", [B1, B2], [["ids", "find"]], "**찾는 부품**은 앞에서부터만 비교한다", "번호 열의 5를 읽었다고 기록 안의 값이 5가 되는 것은 아니다. 찾는 부품은 이전 입력과 처음부터 이어지는 같은 구간을 센다. 모델이나 요청별 추가 입력이 다르면 공유할 수 없다.", ["번호 열", "찾는 부품"]),
    sc("위치", "돌려주는 것은 값이 아니라 저장 위치다", "여러 층의 실제 값을 가리킨다", [B1, B2, B3], [["ids", "find"], ["find", "addr"]], "**저장 위치**로 실제 값을 찾아간다", "저장 위치는 여러 층이 만든 실제 계산 값이 어디에 있는지 알려 준다.", ["저장 위치"]),
    sc("계산", "계산 담당은 위치를 참고해 뒤를 만든다", "완성 답을 복사하지 않는다", [B1, B2, B3, B4], [["ids", "find"], ["find", "addr"], ["addr", "calc"]], "**계산 담당**은 답을 다시 생성한다", "계산 담당은 앞 기록을 넘겨받아 새 뒷부분을 처리한다. 완성된 답변을 복사하는 것이 아니므로 현재 질문의 답은 새로 만든다.", ["계산 담당"]),
    sc("등록", "끝나면 새 기록도 찾을 수 있게 올린다", "다음 요청의 재료", [B1, B2, B3, B4, B5], [["ids", "find"], ["find", "addr"], ["addr", "calc"], ["calc", "reg"]], "**새 기록 등록**이 다음 재사용을 만든다", "계산이 끝난 뒤 새 기록 등록을 해 두어야 다음 요청이 찾아올 수 있다.", ["새 기록 등록"]),
  ],
};

const L1: Box = ["root", "공통 6칸", "R3가 사용", 0, 1, "accent"];
const L2: Box = ["r3", "R3 끝 2", "사용 중", 0, 2, "accent"];
const L3: Box = ["r1", "R1 끝 2", "요청 끝남", 1, 1];
const L4: Box = ["r2", "R2 끝 2", "요청 끝남", 1, 2];
const L5: Box = ["need", "5칸 요구", "4칸뿐", 1, 3, "warn"];
export const PFX_LIFETIME_SHORT: ShortExplainerSpec = {
  id: "pfx-lifetime",
  tag: "함께 쓰는 기록",
  question: "언제 지워도 안전할까?",
  scenes: [
    sc("사용 중", "R3가 공통 6칸을 읽고 있다", "R1이 끝나도 지우지 못한다", [L1, L2], [["root", "r3"]], "**공통 6칸**의 수명은 요청 하나의 끝과 다르다", "R3가 공통 6칸과 R3 끝 2를 쓰고 있다. R1이 끝났다고 공통 부분을 지우면 R3의 다음 계산이 틀어진다.", ["공통 6칸", "R3 끝 2"]),
    sc("끝난 끝", "끝난 요청만의 끝은 돌려줄 수 있다", "뒤의 두 자리씩", [L1, L2, L3, L4], [["root", "r3"], ["root", "r1"]], "**R1 끝 2**와 R2 끝 2는 읽는 사람이 없다", "R1 끝 2와 R2 끝 2에는 사용 중인 요청이 없어 공통 부분을 남긴 채 지울 수 있다.", ["R1 끝 2", "R2 끝 2"]),
    sc("부족", "5칸을 달라고 해도 4칸이 전부다", "보호한 자리는 내주지 않는다", [L1, L2, L3, L4, L5], [["root", "r3"], ["root", "r1"], ["r2", "need"]], "**5칸 요구**는 부족하다고 알려야 한다", "5칸 요구에 돌려줄 수 있는 것은 끝 두 벌의 네 칸뿐이다. 수량을 맞추려고 사용 중인 자리를 내주면 안 된다. (가정)", ["5칸 요구"]),
  ],
};

const N1: Box = ["pre", "prefix", "앞 6이 같음", 0, 0, "accent"];
const N2: Box = ["cache", "prefix cache", "K·V 다시 씀", 0, 1, "store"];
const N3: Box = ["tree", "radix tree", "길이 갈라짐", 0, 2];
const N4: Box = ["node", "분기 지점", "위치·자식", 1, 2];
export const PFX_NAMES_SHORT: ShortExplainerSpec = {
  id: "pfx-names",
  tag: "이름 붙이기",
  question: "각 부분은 뭐라 부를까?",
  scenes: [
    sc("기능", "남은 K·V를 다시 쓰면 prefix cache다", "한 자리 크기는 모델마다 다름", [N1, N2], [["pre", "cache"]], "**prefix cache**는 기록 재사용 기능이다", "R1과 R2의 앞 6이 같고 이 공통 앞부분이 prefix다. 이전 계산에서 남은 K·V를 보관해 같은 앞부분에 다시 쓰는 것이 prefix cache다. 한 자리의 실제 KV 크기는 모델에 따라 다르다.", ["prefix", "prefix cache"]),
    sc("구조", "같은 길을 가다 갈라지는 구조", "연결 하나에 여러 번호", [N1, N2, N3], [["pre", "cache"], ["cache", "tree"]], "**radix tree**는 긴 공통 구간을 한꺼번에 담는다", "여러 입력이 공통 구간까지 같은 길을 따라가다 갈라지는 구조가 radix tree다. 연결 하나에 여러 입력 번호를 담는다.", ["radix tree"]),
    sc("분기", "갈라지는 곳에 위치와 자식을 둔다", "찾은 길이와 생략 길이는 별개", [N1, N2, N3, N4], [["pre", "cache"], ["cache", "tree"], ["tree", "node"]], "**분기 지점**에 위치 목록과 자식 경로가 있다", "분기 지점에는 구간의 위치 목록과 자식 경로를 둔다. 저장 묶음이나 모델 조건이 붙으면 찾은 길이와 실제 생략 길이가 달라질 수 있다.", ["분기 지점"]),
  ],
};

const S1: Box = ["req", "R2 8자리", "요청의 번호", 0, 0, "accent"];
const S2: Box = ["match", "match", "key를 비교", 0, 1];
const S3: Box = ["split", "split", "6에서 가름", 0, 2];
const S4: Box = ["head", "앞 6", "새 node", 1, 1, "store"];
const S5: Box = ["rest", "뒤 2", "기존 자식", 1, 2, "store"];
export const PFX_SOURCE_SHORT: ShortExplainerSpec = {
  id: "pfx-source",
  tag: "SGLang 원문",
  question: "원문은 어디서 나눌까?",
  scenes: [
    sc("비교", "자식의 key와 요청을 비교한다", "637~661행", [S1, S2], [["req", "match"]], "**match**가 일치 길이를 센다", "고정한 radix_cache.py에 R2 8자리를 넣는다. _match_prefix_helper의 match 과정은 자식 key와 요청을 비교한다. 일치가 기존 구간보다 짧으면 분기한다.", ["R2 8자리", "match"]),
    sc("분기", "일치 6이 구간 8보다 짧다", "_split_node 호출", [S1, S2, S3], [["req", "match"], ["match", "split"]], "**split**이 구간을 6 자리에서 가른다", "일치 길이가 기존 구간보다 짧으므로 split을 부른다.", ["split"]),
    sc("결과", "앞 6은 새 node, 뒤 2는 기존 자식", "663~686행 · index만", [S1, S2, S3, S4, S5], [["req", "match"], ["match", "split"], ["split", "rest"]], "**앞 6**과 **뒤 2**의 위치 index만 나뉜다", "앞 6은 새 node에, 뒤 2는 기존 자식에 남는다. value는 KV tensor가 아니라 위치 index 목록이라 모든 층의 K·V를 복사하지 않는다.", ["앞 6", "뒤 2"]),
  ],
};

const M1: Box = ["same", "번호 열", "6개 일치", 0, 0, "accent"];
const M2: Box = ["space", "재사용 영역", "key·salt", 0, 1];
const M3: Box = ["p1", "page 크기 1", "hit 6", 0, 2, "store"];
const M4: Box = ["p4", "page 크기 4", "hit 4", 1, 2, "warn"];
export const PFX_MATCH_SHORT: ShortExplainerSpec = {
  id: "pfx-match",
  tag: "조회 조건",
  question: "6이 같으면 hit 6일까?",
  scenes: [
    sc("영역", "namespace가 다르면 다른 경로다", "extra_key·cache_salt", [M1, M2], [["same", "space"]], "**재사용 영역**이 다르면 다른 child key로 찾는다", "번호 열의 앞 6개가 같아도 아직 hit이 6이라고 정할 수는 없다. RadixKey는 extra_key와 cache_salt도 구별한다. 재사용 영역이 다르면 같은 번호여도 다른 경로에서 찾는다.", ["번호 열", "재사용 영역"]),
    sc("page 1", "page 크기 1이면 6을 그대로 쓴다", "넓게 비교한 뒤 좁힘", [M1, M2, M3], [["same", "space"], ["space", "p1"]], "**page 크기 1**에서는 hit이 6이다", "원문은 구간을 넓혀 비교한 뒤 좁혀 첫 차이를 찾는다. page 크기 1이면 결과 6을 그대로 쓴다.", ["page 크기 1"]),
    sc("page 4", "page 크기 4면 6을 4로 내린다", "radix도 page를 따름", [M1, M2, M3, M4], [["same", "space"], ["space", "p1"], ["p1", "p4"]], "**page 크기 4**에서는 4만 쓴다", "page 크기 4로 바꾸면 같은 6을 배수인 4로 내린다. 보통 token과 EAGLE의 bigram 모드도 구별되어 이 계산을 모든 draft 모델에 옮기지 않는다.", ["page 크기 4"]),
  ],
};

const A1: Box = ["all", "입력 24칸", "8칸 × 3", 0, 0, "accent"];
const A2: Box = ["hit1", "radix hit 12", "0+6+6", 0, 1];
const A3: Box = ["save1", "저장 12칸", "50%", 0, 2, "store"];
const A4: Box = ["hit4", "B=4 hit 8", "0+4+4", 1, 1];
const A5: Box = ["save4", "저장 16칸", "약 33.33%", 1, 2, "store"];
export const PFX_ACCOUNT_SHORT: ShortExplainerSpec = {
  id: "pfx-account",
  tag: "비율과 저장량",
  question: "무엇을 따로 셀까?",
  scenes: [
    sc("분모", "분모는 전체 입력 24자리다", "처음 요청도 포함", [A1, A2], [["all", "hit1"]], "**입력 24칸** 전체를 분모로 둔다", "세 요청의 입력 24칸을 모두 분모에 넣는다. 처음의 계산을 빼면 비율이 더 높게 보인다.", ["입력 24칸"]),
    sc("radix", "page 크기 1의 hit 합은 12다", "저장은 12자리", [A1, A2, A3], [["all", "hit1"], ["hit1", "save1"]], "**radix hit 12**는 50%이고 저장은 12칸이다", "radix hit 12를 24로 나누면 50%다. 저장 12칸은 서로 다른 위치를 한 번씩 센 값이다.", ["radix hit 12", "저장 12칸"]),
    sc("B=4", "B=4의 hit 합은 8이다", "저장은 16자리", [A1, A2, A3, A4, A5], [["all", "hit1"], ["hit1", "save1"], ["hit4", "save4"]], "**B=4 hit 8**은 약 33.33%, 저장은 16칸이다", "B=4 hit 8을 24로 나누면 약 33.33%이고 저장 16칸이 필요하다. 두 값은 실제 시간 절감률이 아니다.", ["B=4 hit 8", "저장 16칸"]),
  ],
};

const T1: Box = ["all", "요청 전부", "미리 안다", 0, 0, "accent"];
const T2: Box = ["dfs", "깊이 우선", "한 경로씩", 0, 1];
const T3: Box = ["once", "구간 합 12", "한 번씩 계산", 0, 2, "store"];
const T4: Box = ["cap", "hit 상한", "50%", 1, 2, "accent"];
export const PFX_BOUND_SHORT: ShortExplainerSpec = {
  id: "pfx-bound",
  tag: "논문의 상한",
  question: "hit은 어디까지 갈까?",
  scenes: [
    sc("순서", "한 하위 경로를 끝내고 옮겨 간다", "offline 순서", [T1, T2], [["all", "dfs"]], "**깊이 우선**은 남은 기록을 바로 읽는다", "Theorem 3.1은 요청 전부를 미리 알고 cache가 가장 긴 요청을 담는다고 둔다. 깊이 우선으로 한 하위 경로를 마친 뒤 다른 경로로 간다.", ["요청 전부", "깊이 우선"]),
    sc("최소", "서로 다른 구간은 12자리다", "6+2+2+2", [T1, T2, T3], [["all", "dfs"], ["dfs", "once"]], "**구간 합 12**는 반드시 계산해야 한다", "공통 6과 끝 2 세 벌을 한 번씩 센 구간 합 12가 최소 계산량이다.", ["구간 합 12"]),
    sc("상한", "전체 24에서 12를 빼면 50%다", "online 최적성은 아님", [T1, T2, T3, T4], [["all", "dfs"], ["dfs", "once"], ["once", "cap"]], "이 모형의 **hit 상한**은 50%다", "hit 상한은 1−12/24=50%다. 요청과 생성 길이를 모르는 online 환경의 지연 최적성을 증명한 것은 아니다.", ["hit 상한"]),
  ],
};

const K1: Box = ["len", "공유 길이", "4 또는 2496", 0, 0, "accent"];
const K2: Box = ["gate1", "길이 검사", "256 이상?", 0, 1];
const K3: Box = ["gate2", "요청 수 검사", "8개 이상?", 0, 2];
const K4: Box = ["off", "cascade 꺼짐", "3개는 탈락", 1, 2, "warn"];
const K5: Box = ["group", "group 합의", "2496→2080", 1, 1, "store"];
export const PFX_CASCADE_SHORT: ShortExplainerSpec = {
  id: "pfx-cascade",
  tag: "backend와 group",
  question: "공유하면 자동으로 빠를까?",
  scenes: [
    sc("첫 검사", "256보다 짧으면 false다", "flash_attn.py 1537~1561행", [K1, K2], [["len", "gate1"]], "4는 **길이 검사**에서 떨어진다", "작은 R의 공유 길이는 4, 큰 사례는 2496이다. 길이 검사는 공통 길이가 256보다 작으면 false를 돌려준다. 작은 R의 4가 여기서 걸린다.", ["공유 길이", "길이 검사"]),
    sc("둘째 검사", "요청이 8개 미만이어도 false다", "2496·요청 3개", [K1, K2, K3, K4], [["len", "gate1"], ["gate1", "gate2"], ["gate2", "off"]], "2496이어도 3개면 **cascade 꺼짐**이다", "요청 수 검사는 8개 미만이면 false라 큰 사례의 3개는 cascade 꺼짐이다. attention 변형과 context parallel 조건, 비용 휴리스틱도 남는다.", ["요청 수 검사", "cascade 꺼짐"]),
    sc("group", "층마다 다른 기록은 길이를 맞춰야 한다", "window 1024 · block 130 없음", [K1, K2, K3, K4, K5], [["len", "gate1"], ["gate1", "gate2"], ["gate2", "off"]], "**group 합의**로 모두 2080까지 줄인다", "window group에 block 130이 없으면 2080으로 물러난다. group 합의에 따라 full group도 2496에서 2080으로 줄인다. (가정)", ["group 합의"]),
  ],
};

const V1: Box = ["ids", "같은 번호", "token ID", 0, 0, "accent"];
const V2: Box = ["cond", "같은 조건", "모델·영역", 0, 1];
const V3: Box = ["live", "남은 위치", "실행까지 유효", 0, 2, "store"];
const V4: Box = ["audit", "비용 확인", "시간·공정성", 1, 2, "warn"];
export const PFX_VALID_SHORT: ShortExplainerSpec = {
  id: "pfx-valid",
  tag: "재사용의 조건",
  question: "언제 같은 KV일까?",
  scenes: [
    sc("조건", "해석 조건까지 같아야 한다", "replica별 local hit도 구분", [V1, V2], [["ids", "cond"]], "**같은 조건**이어야 같은 KV다", "같은 번호가 와도 모델·adapter·추가 입력·재사용 영역이 다르면 같은 KV가 아니므로 같은 조건을 확인해야 한다. 다른 replica의 예상 cache와 실제 local hit도 구분한다.", ["같은 번호", "같은 조건"]),
    sc("유효", "찾은 위치는 실행 때까지 남아야 한다", "정확성 확인", [V1, V2, V3], [["ids", "cond"], ["cond", "live"]], "**남은 위치**여야 읽을 수 있다", "찾아 둔 위치가 실제 실행 때까지 남은 위치여야 한다. 정확성은 입력·hit 길이·저장 주소·잠금·반환량을 이어서 확인한다.", ["남은 위치"]),
    sc("비용", "hit 비율만으로 좋아졌다 말하지 않는다", "검색·복사·대기 시간", [V1, V2, V3, V4], [["ids", "cond"], ["cond", "live"], ["live", "audit"]], "**비용 확인**에는 대기와 복사도 넣는다", "비용 확인은 검색 시간과 재계산·복사·대기 시간을 더한다. 재사용률이 높아져도 응답 지연과 공정성이 좋아졌다고 결론내리지 않는다.", ["비용 확인"]),
  ],
};
