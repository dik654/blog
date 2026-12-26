// 장면 1 overview, 2 black-box, 3 small-case, 4 inside-tree, 5 why-split, 6 names, 7 request-trace, 8 radix-source,
// 9 matching, 10 block-hash, 11 full-hit-boundary, 12 cache-accounting, 13 eviction, 14 free-queue, 15 scheduling,
// 16 schedule-source, 17 paper-sglang-radixattention, 18 attention-metadata, 19 kernel-and-hybrid, 20 fairness,
// 21 cache-pricing, 22 boundary
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/prefix-caching-radix-attention(2권 1부 3장 3.3절). 장 층(chapter:kv-memory)의 "앞부분 공유" 칸(C0·R1, 가운데 (66, 99))을 확대한 그림이다.
 * 주인공 "요청 하나"(글의 R2, 속이 빈 분홍 원)는 장 층과 같은 C0·R0에서 시작한다.
 * 왼쪽에는 R1·R2·R3의 기록 나무(공통 6칸과 끝 2칸 세 벌)를 남겨 두고, 오른쪽 위 두 칸만 절마다 바꿔 그 절이 나무에 무엇을 묻는지 보인다.
 * 숫자는 모두 글에 있는 값이며 설명용 가정을 포함한다.
 */
const ZOOM = { path: ["2권 추론", "KV 자리", "앞부분 공유"], origin: { x: 66, y: 173 } } as const;

const SLOT = {
  req: { x: C[0], y: R[0] },
  top: { x: C[1], y: R[0] },
  mid: { x: C[1], y: R[1] },
  r3: { x: C[0], y: R[1] },
  root: { x: C[0], y: R[2] },
  r1: { x: C[1], y: R[2] },
  r2: { x: C[0], y: R[3] },
} as const;

type Slot = keyof typeof SLOT;
type Box = readonly [slot: Slot, label: string, role: string, tone?: ShortTone];

function scene(
  label: string,
  title: string,
  subtitle: string,
  boxes: readonly Box[],
  links: readonly (readonly [Slot, Slot])[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = boxes.map(([slot, l, role, tone]) => ({ id: slot, label: l, role, ...SLOT[slot], tone: tone ?? "base" }));
  const edges = links.map(([from, to]) => ({ from, to }));
  const added = boxes.filter(([slot]) => slot === "top" || slot === "mid").map(([slot]) => slot);
  const last = links[links.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: last ? [{ from: last[0], to: last[1], kind: "request" as const }] : [],
      zoom: ZOOM,
      highlight: added.length ? added : [boxes[boxes.length - 1][0]],
    },
    takeaway,
    narration,
    mentions,
  };
}

const req = (role: string): Box => ["req", "요청 하나", role, "accent"];
const tree = (root: string, r1: string, r2: string, tone: ShortTone = "store"): Box[] => [
  ["root", "공통 6칸", root, tone],
  ["r1", "R1 끝", r1, tone],
  ["r2", "R2 끝", r2, tone],
];
const tree3 = (root: string, r1: string, r2: string, r3: string, tone: ShortTone = "store"): Box[] => [
  ...tree(root, r1, r2, tone),
  ["r3", "R3 끝", r3, tone],
];
const TREE: readonly (readonly [Slot, Slot])[] = [["root", "r1"], ["root", "r2"]];
const TREE3: readonly (readonly [Slot, Slot])[] = [["root", "r3"], ["root", "r1"], ["root", "r2"]];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-prefix",
  tag: "3.3 앞부분 공유",
  question: "앞부분을 어떻게 다시 쓸까?",
  scenes: [
    scene("같은 앞", "같은 안내문을 세 번 읽을 필요가 있을까", "1절 · 남은 기록부터",
      [req("질문만 다름"), ["root", "R1 기록", "읽은 계산", "store"]], [],
      "**요청 하나**는 남은 기록 뒤에서 이어 계산할 수 있다",
      "같은 안내문 뒤에 다른 질문을 붙인 요청 하나가 다시 온다. 앞서 만든 R1 기록이 남아 있다면 앞부분은 그것을 쓰고 달라진 뒷부분부터 계산한다. 다만 기록이 남아 있는지, 쓰는 동안 덮이지 않는지를 확인해야 한다.",
      ["요청 하나", "R1 기록"]),
    scene("입출력", "번호로 찾고, 찾은 것은 저장 위치로 받는다", "2절 · 번호와 계산 기록",
      [req("번호 열"), ["top", "찾는 부품", "처음부터 비교"], ["mid", "저장 위치", "KV가 있는 곳"], ["root", "R1 기록", "읽은 계산", "store"]],
      [["req", "top"], ["top", "mid"]],
      "입력 번호는 열쇠이고, **저장 위치**가 실제 기록을 가리킨다",
      "찾는 부품은 요청 하나의 번호 열을 이전 입력과 처음부터 비교해 연속으로 같은 구간의 저장 위치를 돌려준다. 번호가 5라고 기록 안의 값이 5인 것은 아니다. 모델과 추가 입력 같은 해석 조건도 같아야 한다.",
      ["요청 하나", "찾는 부품", "저장 위치"]),
    scene("여덟 칸", "R2는 R1과 앞 여섯 자리가 같다", "3절 · 작은 사례(가정)",
      [req("R2 8자리"), ["mid", "앞 6 일치", "가져와 쓴다", "accent"], ["root", "R1 기록", "1~8 8자리", "store"], ["r2", "R2 끝", "9·10 계산"]],
      [["root", "r2"]],
      "**앞 6 일치**만큼 재사용하고 두 자리만 새로 계산한다",
      "R1은 [1,2,3,4,5,6,7,8], 요청 하나인 R2는 [1,2,3,4,5,6,9,10]이다. 일곱째에서 갈리므로 앞 6 일치 구간은 가져오고 9·10은 새로 계산한다. 첫 번호가 다르면 뒤가 같아도 재사용은 0이다. 처음부터 이어져야 하기 때문이다.",
      ["앞 6 일치", "요청 하나"]),
    scene("나누기", "8+8=16자리 대신 6+2+2=10자리", "4절 · 구간 나누기",
      [req("R2 8자리"), ...tree("1~6 한 벌", "7·8", "9·10")], TREE,
      "**공통 6칸**은 한 벌만 두고 서로 다른 끝만 따로 둔다",
      "R1의 여덟 자리 구간을 공통 6칸과 R1 끝으로 나누고, 거기서 R2 끝으로 가는 길을 더한다. 저장은 10자리이고 R3까지 넣으면 12자리이다. 나누는 것은 위치를 적은 목록이며 계산 값 전체를 복사하지 않는다.",
      ["공통 6칸", "R1 끝", "R2 끝"]),
    scene("수명", "R3가 쓰는 8칸은 R1이 끝나도 지우지 못한다", "5절 · 함께 쓰는 기록의 수명",
      [req("R2 8자리"), ...tree3("R3도 읽음", "7·8", "9·10", "11·12 사용")], TREE3,
      "**R3 끝**과 공통 6칸이 사용 중이면 4칸만 돌려줄 수 있다",
      "요청이 끝난 것과 기록이 쓸모없어진 것은 다르다. R3 끝과 공통 6칸이 사용 중이면 R1 끝과 R2 끝의 네 자리만 반환할 수 있다. 다섯 자리를 요구하면 부족하다고 알려야 한다. (가정)",
      ["R3 끝", "공통 6칸", "R1 끝", "R2 끝"]),
    scene("이름", "공통 앞부분은 prefix, 갈라지는 구조는 radix tree", "6절 · 이름 붙이기",
      [req("R2 8자리"), ["top", "radix tree", "갈라지는 길"], ["mid", "prefix", "공통 앞부분"], ...tree3("prefix 6", "7·8", "9·10", "11·12")], TREE3,
      "**radix tree**는 긴 공통 구간을 연결 하나로 나타낸다",
      "입력의 공통 앞부분을 prefix, 그 기록을 다시 쓰는 기능을 prefix cache라고 한다. radix tree는 여러 입력이 같은 길을 가다가 달라지는 곳에서 갈라지는 구조다. 비교한 길이와 실제로 생략할 길이는 조건에 따라 다를 수 있다.",
      ["radix tree", "prefix"]),
    scene("추적", "R2는 6을 찾고 보호한 뒤 9·10을 계산한다", "7절 · 요청 하나의 순서",
      [req("찾고 잠근다"), ["top", "위치 목록", "앞 6의 자리"], ["mid", "사용 잠금", "경로 보호"], ...tree3("적중 6", "7·8", "새로 등록", "11·12")], TREE3,
      "**사용 잠금**을 건 뒤 새 위치를 확보해 계산한다",
      "적중 길이 6을 찾으면 앞 6의 위치 목록을 돌려준다. 쓰는 동안 사용 잠금으로 경로를 보호하고 9·10의 새 위치를 확보한다. 계산이 끝나면 그 두 자리를 새 가지에 등록해 다음 요청 하나가 찾을 수 있게 한다.",
      ["사용 잠금", "위치 목록", "요청 하나"]),
    scene("원문", "match가 길이를 세고 split이 구간을 가른다", "8절 · SGLang 원문",
      [req("hit 6"), ["top", "match 함수", "637~661행"], ["mid", "split 함수", "663~686행"], ...tree3("index 6", "index 2", "index 2", "index 2")], TREE3,
      "원문에서 나누는 값은 KV가 아니라 **위치 index** 목록이다",
      "match 함수는 자식의 key를 요청과 비교하다가 일치가 기존 구간보다 짧으면 split 함수를 부른다. 앞 6과 뒤 2의 위치 index만 나눈다. CPU에서 골라 실행하면 hit은 0·6·6, 저장 구간 합은 12다. GPU 서버의 성능 결과는 아니다.",
      ["match 함수", "split 함수", "index"]),
    scene("조건", "page_size=4로 두면 같은 6이 4로 내려간다", "9절 · 페이지와 재사용 영역",
      [req("같은 영역?"), ["top", "page_size=4", "6 → 4", "warn"], ["mid", "재사용 영역", "key·salt"], ...tree3("비교는 6", "7·8", "9·10", "11·12")], TREE3,
      "radix여도 **page_size=4**이면 4까지만 쓴다",
      "요청 하나는 먼저 재사용 영역이 같아야 한다. token ID가 같아도 extra_key나 cache_salt가 다르면 다른 경로다. 일치 길이는 page_size의 배수로 내리는 경로가 있어 page_size=4이면 6이 4가 된다.",
      ["page_size=4", "재사용 영역", "요청 하나"]),
    scene("블록", "B=4에서는 R2가 첫 block 4자리만 재사용한다", "10절 · block 단위 hash",
      [req("B=4 (가정)"), ["top", "첫 block", "1~4 hit"], ["mid", "둘째 block", "키가 다름", "warn"], ...tree3("1~6", "7·8", "9·10", "11·12", "muted")], [["req", "top"], ["top", "mid"]],
      "**둘째 block**은 5·6이 같아도 통째로 다시 계산한다",
      "block 키에는 앞 block의 hash, 현재 token, 추가 키가 들어간다. R2의 첫 block은 R1과 같지만 둘째 block [5,6,9,10]은 다르다. 그래서 요청 하나는 4만 hit한다. 세 요청의 저장량은 16자리다.",
      ["첫 block", "둘째 block", "요청 하나"]),
    scene("마지막", "8칸이 다 남아 있어도 재사용 상한은 7이다", "11절 · 마지막 위치",
      [req("R1이 다시"), ["top", "상한 7", "8 − 1"], ["mid", "block 내림", "7 → 4", "warn"], ...tree3("저장됨", "저장됨", "9·10", "11·12", "muted")], [["req", "top"], ["top", "mid"]],
      "출력 점수를 새로 구하려면 **상한 7**에서 멈춘다",
      "여덟 자리 전체가 저장된 입력이 다시 와도 다음 출력의 점수를 구해야 하면 마지막 위치를 남긴다. 상한 7은 page 크기 1에서는 그대로 쓰지만, B=4에서는 block 내림으로 4가 된다. (가정)",
      ["상한 7", "block 내림"]),
    scene("장부", "같은 세 요청이 50%도 되고 약 33.33%도 된다", "12절 · 비율과 저장량",
      [req("입력 24칸"), ["top", "radix 방식", "12/24=50%"], ["mid", "B=4 방식", "8/24≈33%"], ...tree3("저장 6", "2", "2", "2")], TREE3,
      "재사용 비율과 보관 자리 수는 **따로** 센다",
      "radix 방식은 0+6+6=12를 24로 나눠 50%, 저장은 12자리다. B=4 방식은 0+4+4=8로 약 33.33%, 저장은 16자리다. 큰 사례에서는 차이가 약 0.102564 percentage points로 줄어드니 작은 값 하나로 일반화할 수 없다.",
      ["radix 방식", "B=4 방식"]),
    scene("반환", "보호 8칸을 빼면 5칸 요구에 4칸만 돌려준다", "13절 · 잠금과 반환",
      [req("5칸 필요"), ["top", "보호 8칸", "지울 수 없음"], ["mid", "반환 4칸", "1칸 부족", "warn"], ...tree3("잠김", "후보", "후보", "잠김")], TREE3,
      "**보호 8칸**은 수량이 모자라도 내주지 않는다",
      "R3 경로를 잠그면 공통 6칸과 R3 끝이 보호 8칸이 된다. 남은 끝 두 벌을 지우면 반환 4칸이 전부라 5칸 요구는 채우지 못한다. 잠금이 0일 때는 3칸 요구에 4칸을 돌려준다. (가정)",
      ["보호 8칸", "반환 4칸", "공통 6칸", "R3 끝"]),
    scene("대기 줄", "vLLM은 tree 대신 참조 수로 후보를 고른다", "14절 · free queue",
      [req("종료: [5,9]"), ["top", "참조 수", "0이 됐나"], ["mid", "free queue", "다시 쓸 후보"], ...tree3("참조 남음", "7·8", "9·10", "11·12", "muted")], [["req", "top"], ["top", "mid"]],
      "**참조 수**가 0이 된 block만 **free queue**에 선다",
      "요청이 끝나면 block 목록을 역순으로 넘긴다. R2의 [5,9]에서는 9를 먼저 다룬다. 참조 수가 0이 된 block만 free queue 후보가 되고, 현재 원문은 hash 없는 block을 앞에, 있는 block을 뒤에 둔다.",
      ["참조 수", "free queue"]),
    scene("순서", "같은 여섯 요청도 순서에 따라 hit이 0과 24다", "15절 · 실행 순서(가정)",
      [req("X·Y 두 계열"), ["top", "교대 실행", "hit 0/48", "warn"], ["mid", "묶어 실행", "hit 24/48", "accent"], ...tree3("한 계열만", "7·8", "9·10", "11·12", "muted")], [["req", "top"], ["top", "mid"]],
      "**묶어 실행**해야 남은 앞부분을 다음 요청이 읽는다",
      "8자리만 담는 공간에서 X와 Y를 번갈아 처리하는 교대 실행은 앞 기록을 매번 밀어낸다. 같은 계열을 이어 처리하는 묶어 실행은 24/48=50%다. 실행하고 등록한 뒤 다시 찾아야 hit이 6으로 바뀐다.",
      ["교대 실행", "묶어 실행"]),
    scene("LPM", "긴 hit이 먼저지만 예외 두 가지가 있다", "16절 · 현재 정렬 코드",
      [req("대기열에 섬"), ["top", "LPM 정렬", "긴 hit 먼저"], ["mid", "대기 129", "FCFS 전환", "warn"], ...tree3("hit 6", "7·8", "9·10", "11·12", "muted")], [["req", "top"], ["top", "mid"]],
      "**LPM 정렬**은 임시 지연과 대기 수에 따라 바뀐다",
      "LPM 정렬은 맞은 길이가 긴 요청을 앞세우지만 임시 지연된 요청은 뒤로 미룬다. 대기 129개가 되면 LPM과 HRRN의 활성 정책이 FCFS로 바뀐다. 길이 6이 항상 0보다 앞서는 것은 아니다.",
      ["LPM 정렬", "대기 129"]),
    scene("상한", "24자리 중 12자리는 반드시 계산한다", "17절 · 논문의 offline 정리",
      [req("미리 안다면"), ["top", "구간 합 12", "6+2+2+2"], ["mid", "hit 상한", "1−12/24=50%"], ...tree3("한 번만", "한 번만", "한 번만", "한 번만")], TREE3,
      "요청을 미리 알 때의 **hit 상한**은 50%다",
      "모든 요청을 알고 가장 긴 요청이 cache에 담기면 깊이 우선 순서로 각 구간을 한 번씩만 계산할 수 있다. 구간 합 12가 최소 계산량이라 hit 상한은 50%다. 온라인 지연의 최적성까지 증명한 것은 아니다.",
      ["hit 상한", "구간 합 12"]),
    scene("주소", "찾은 block 5와 새 block 9를 kernel에 넘긴다", "18절 · attention metadata",
      [req("앞 4 hit"), ["top", "block table", "[5, 9]"], ["mid", "새 slot", "36~39"], ...tree3("block 5", "7·8", "block 9", "11·12", "muted")], [["req", "top"], ["top", "mid"]],
      "**block table**로 읽고 새 slot에 쓴다",
      "B=4의 R2는 앞 4를 재사용하고 새 4를 계산한다. block table이 [5,9]이면 새 위치 4~7의 새 slot은 [36,37,38,39]이고 위치 6은 9×4+2=38이다. query는 causal 조건으로 자신의 뒤를 보지 않는다. (가정)",
      ["block table", "새 slot"]),
    scene("지원 조건", "같은 앞부분이 있어도 cascade는 꺼질 수 있다", "19절 · backend와 group",
      [req("조건 검사"), ["top", "cascade", "꺼짐", "warn"], ["mid", "group 합의", "2496→2080"], ...tree3("4 < 256", "7·8", "9·10", "11·12", "muted")], [["req", "top"], ["top", "mid"]],
      "공유 길이 말고 **group 합의** 여부도 본다",
      "공통 길이가 256보다 작거나 요청이 8개 미만이면 고정 선택 함수는 cascade를 끈다. 층마다 다른 기록을 두면 group 합의가 필요하다. window 쪽에 block 130이 없으면 full group의 2496도 2080으로 줄인다. (가정)",
      ["cascade", "group 합의"]),
    scene("공정성", "hit 요청 8개 뒤에 3000자리 요청이 남는다", "20절 · 재사용 우선의 대가",
      [req("새 100씩"), ["top", "hit 8개", "새 800"], ["mid", "3000 요청", "남은 2400", "warn"], ...tree3("hit 2500", "7·8", "9·10", "11·12", "muted")], [["req", "top"], ["top", "mid"]],
      "chunk가 없으면 **3000 요청**은 2400에 못 들어간다",
      "새 prefill 상한 3200에서 hit 8개가 먼저 뽑히면 800을 쓰고 2400이 남아 3000 요청이 기다린다. FCFS로 먼저 받으면 다른 6개가 밀린다. chunked prefill이면 같은 결론을 그대로 적용하지 않는다. (가정)",
      ["hit 8개", "3000 요청"]),
    scene("가격", "계산은 18%로 줄고 가격은 29%로 줄어든다", "21절 · cache 읽기 단가(가정)",
      [req("요청 10개"), ["top", "새 계산", "18%"], ["mid", "입력 가격", "29%", "accent"], ...tree3("앞 2,000", "꼬리 200", "꼬리 200", "꼬리 200", "muted")], [["req", "top"], ["top", "mid"]],
      "읽기도 0은 아니라서 **입력 가격**이 계산 비율보다 덜 준다",
      "앞 2,000 token이 같고 꼬리 200이 다른 요청 10개의 새 계산 위치는 4,000으로 18%다. 쓰기 1.25배와 읽기 0.1배를 적용한 입력 가격은 29%다. 입력 token만 센 값이다.",
      ["새 계산", "입력 가격"]),
    scene("경계", "번호가 같아도 조건과 유효함을 함께 본다", "22절 · 확인할 것",
      [req("한 건을 점검"), ["top", "같은 조건", "모델·adapter"], ["mid", "유효한 위치", "실행까지 남음"], ...tree3("검산 대상", "7·8", "9·10", "11·12")], TREE3,
      "**같은 조건**과 **유효한 위치**를 모두 확인해야 재사용이다",
      "token ID가 같아도 모델·adapter·추가 입력·쓰는 영역이 다르면 같은 KV가 아니다. 같은 조건에서 찾은 위치도 실행 때까지 유효한 위치여야 한다. hit 비율만으로 지연과 공정성이 좋아졌다고 말하지 않는다.",
      ["같은 조건", "유효한 위치"]),
  ],
};
