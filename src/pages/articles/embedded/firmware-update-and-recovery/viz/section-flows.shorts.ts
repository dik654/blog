import type { ShortExplainerSpec, ShortNode, ShortEdge } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * embedded/firmware-update-and-recovery의 절 머리 흐름 그림. 절 전체를 보이는 기존 그림이 없는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 v1·v2이고, v1은 store, v2는 accent 색이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const E = (from: string, to: string, dashed = false): ShortEdge => ({ from, to, dashed });

/* 1절 overview */
const OV1 = N("v1", "지금 v1", "센서 정상", 0, 0, "store");
const OV2 = N("v2", "새 v2", "받는 중", 1, 0, "accent");
const OVB = N("dev", "장치", "센서를 읽음", 0, 1);
export const FW_OVERVIEW: ShortExplainerSpec = {
  id: "el-fw-ov",
  tag: "1절 출발",
  question: "언제 망가질 수 있나?",
  scenes: [
    { label: "넣기", title: "센서를 읽던 장치에 v2를 넣는다", subtitle: "v1은 이미 동작한다",
      diagram: { nodes: [OV1, OV2, OVB], edges: [E("v2", "v1", true)] },
      takeaway: "**새 v2**를 넣는 동안 **지금 v1**이 있다",
      narration: "센서를 읽는 장치에서 지금 v1이 돌고 있고, 여기에 새 v2를 넣으려 한다.", mentions: ["지금 v1", "새 v2"] },
    { label: "두 고장", title: "받다가 끊기거나 시작 뒤 못 읽는다", subtitle: "실패 자리가 둘이다",
      diagram: { nodes: [OV1, OV2, OVB, N("cut", "전원 끊김", "받는 도중", 1, 1, "warn"), N("fail", "센서 실패", "시작한 뒤", 1, 2, "warn")], edges: [E("v2", "cut"), E("cut", "fail", true)], highlight: ["cut", "fail"] },
      takeaway: "**전원 끊김**과 **센서 실패**는 다른 고장이다",
      narration: "파일을 받는 중의 전원 끊김과, 새 프로그램이 시작은 했는데 생기는 센서 실패는 서로 다른 고장이다.", mentions: ["전원 끊김", "센서 실패"] },
    { label: "선택", title: "다시 켜지면 실행할 것을 정해 둔다", subtitle: "남긴 기록이 근거다",
      diagram: { nodes: [OV1, OV2, OVB, N("cut", "전원 끊김", "받는 도중", 1, 1, "warn"), N("fail", "센서 실패", "시작한 뒤", 1, 2, "warn"), N("boot", "다시 켜기", "무엇을 실행?", 0, 2, "accent")], edges: [E("fail", "boot")], highlight: ["boot"] },
      takeaway: "**다시 켜기** 때의 선택을 미리 정한다",
      narration: "어느 쪽이든 다시 켜기 때 실행할 버전을 정해야 하고, 그 선택은 앞서 남긴 기록에 달려 있다.", mentions: ["다시 켜기"] },
  ],
};

/* 3절 case */
const CV1 = N("v1", "지금 v1", "센서 정상", 0, 0, "store");
const CV2 = N("v2", "새 v2", "다른 자리", 1, 0, "accent");
const CT = N("trial", "시험 실행", "v2를 한 번", 1, 1);
export const FW_CASE: ShortExplainerSpec = {
  id: "el-fw-case",
  tag: "3절 두 결과",
  question: "센서를 못 읽으면?",
  scenes: [
    { label: "시험", title: "v2를 다른 자리에 받아 검사하고 시험한다", subtitle: "4 MiB에 자리 둘 (가정)",
      diagram: { nodes: [CV1, CV2, CT], edges: [E("v2", "trial")] },
      takeaway: "**새 v2**는 **시험 실행**까지만 간다",
      narration: "지금 v1을 그대로 두고 새 v2를 다른 자리에 받아 검사한 뒤 시험 실행한다.", mentions: ["지금 v1", "새 v2", "시험 실행"] },
    { label: "실패", title: "센서를 못 읽으면 재시작하게 설계했다", subtitle: "부팅 코드가 알아채지 않는다",
      diagram: { nodes: [CV1, CV2, CT, N("fail", "센서 실패", "확정 안 함", 1, 2, "warn"), N("boot", "재시작", "v1 복원", 0, 2, "store")], edges: [E("v2", "trial"), E("trial", "fail"), E("fail", "boot")], highlight: ["fail", "boot"] },
      takeaway: "**센서 실패**면 확정 없이 **재시작**한다",
      narration: "센서 실패를 앱이 확인하면 확정하지 않고 재시작한다. 다시 켜진 장치는 확정 없는 시험 기록을 보고 v1을 복원한다.", mentions: ["센서 실패", "재시작"] },
    { label: "성공", title: "모두 통과하면 v2를 확정한다", subtitle: "뒤의 재시작에도 v2",
      diagram: { nodes: [CV1, CV2, CT, N("pass", "검사 통과", "센서·설정", 1, 2), N("keep", "확정 기록", "v2 유지", 0, 2, "accent")], edges: [E("v2", "trial"), E("trial", "pass"), E("pass", "keep")], highlight: ["pass", "keep"] },
      takeaway: "**확정 기록**이 두 결과를 가른다",
      narration: "센서 읽기와 설정·주기 작업의 검사 통과가 확인되면 확정 기록을 남긴다. 두 경우를 가르는 것은 파일 이름이 아니라 이 기록이다.", mentions: ["검사 통과", "확정 기록"] },
  ],
};

/* 5절 why */
export const FW_WHY: ShortExplainerSpec = {
  id: "el-fw-why",
  tag: "5절 왜",
  question: "두 자리면 충분할까?",
  scenes: [
    { label: "덮어쓰기", title: "현재 앱을 바로 덮다 끊기면 둘 다 잃는다", subtitle: "완성본이 남지 않는다",
      diagram: { nodes: [N("over", "덮어쓰기", "v1 위에 v2", 0, 0, "warn"), N("half", "반쯤 쓴 앱", "실행 못 함", 1, 0, "warn"), N("lost", "완성본", "남지 않음", 0, 1, "muted")], edges: [E("over", "half")] },
      takeaway: "**덮어쓰기**는 **반쯤 쓴 앱**만 남길 수 있다",
      narration: "현재 앱 위에 덮어쓰기를 하다 전원이 끊기면 옛것도 새것도 아닌 반쯤 쓴 앱이 될 수 있다.", mentions: ["덮어쓰기", "반쯤 쓴 앱"] },
    { label: "검사", title: "자리를 나눠도 검사가 둘 필요하다", subtitle: "파일과 기능",
      diagram: { nodes: [N("over", "덮어쓰기", "v1 위에 v2", 0, 0, "muted"), N("half", "반쯤 쓴 앱", "실행 못 함", 1, 0, "muted"), N("file", "파일 검사", "손상·출처", 0, 1), N("func", "기능 검사", "센서 읽기", 1, 1)], highlight: ["file", "func"] },
      takeaway: "**파일 검사**는 **기능 검사**를 대신하지 못한다",
      narration: "파일 검사는 손상과 출처를 묻고 기능 검사는 센서가 읽히는지를 묻는다. 서명이 정상인 프로그램도 고장일 수 있다.", mentions: ["파일 검사", "기능 검사"] },
    { label: "기록", title: "진행과 확정 여부는 꺼져도 남아야 한다", subtitle: "메모리 내용은 사라진다",
      diagram: { nodes: [N("file", "파일 검사", "손상·출처", 0, 1), N("func", "기능 검사", "센서 읽기", 1, 1), N("ram", "작업 메모리", "꺼지면 사라짐", 0, 2, "muted"), N("keep", "남는 기록", "진행·확정", 1, 2, "store")], edges: [E("ram", "keep", true)], highlight: ["keep"] },
      takeaway: "**남는 기록**이 다음 부팅의 근거다",
      narration: "작업 메모리는 꺼지면 사라지므로 진행과 확정 여부는 남는 기록에 적는다. 그 기록의 쓰기 단위도 저장 장치에 맞춰 확인한다.", mentions: ["작업 메모리", "남는 기록"] },
  ],
};

/* 6절 names */
export const FW_NAMES: ShortExplainerSpec = {
  id: "el-fw-name",
  tag: "6절 이름",
  question: "누가 무엇을 맡나?",
  scenes: [
    { label: "두 자리", title: "평소 앱은 주 슬롯, 새 후보는 보조 슬롯", subtitle: "자리에 붙인 이름",
      diagram: { nodes: [N("a", "주 슬롯", "primary", 0, 0, "store"), N("b", "보조 슬롯", "secondary", 1, 0, "accent"), N("app", "앱 두 벌", "자리가 둘", 0, 1, "muted")] },
      takeaway: "**주 슬롯**은 실행, **보조 슬롯**은 보관",
      narration: "평소 앱이 도는 자리는 주 슬롯이고, 새 후보나 복귀할 옛 앱을 두는 자리는 보조 슬롯이다.", mentions: ["주 슬롯", "보조 슬롯"] },
    { label: "결정", title: "앱보다 먼저 도는 부트로더가 정한다", subtitle: "맞바꿈은 swap",
      diagram: { nodes: [N("a", "주 슬롯", "primary", 0, 0, "store"), N("b", "보조 슬롯", "secondary", 1, 0, "accent"), N("boot", "부트로더", "버전을 정함", 0, 1), N("swap", "swap", "내용 맞바꿈", 1, 1)], edges: [E("boot", "a"), E("swap", "b")], highlight: ["boot", "swap"] },
      takeaway: "**부트로더**가 **swap**으로 두 슬롯을 맞바꾼다",
      narration: "부트로더는 앱보다 먼저 실행돼 버전을 정하고, 두 슬롯의 내용을 맞바꾸는 일이 swap이다.", mentions: ["부트로더", "swap"] },
    { label: "표시", title: "시험은 TEST, 확정은 image OK", subtitle: "미확정이면 REVERT",
      diagram: { nodes: [N("a", "주 슬롯", "primary", 0, 0, "store"), N("b", "보조 슬롯", "secondary", 1, 0, "accent"), N("boot", "부트로더", "버전을 정함", 0, 1), N("swap", "swap", "내용 맞바꿈", 1, 1), N("test", "TEST", "한 번 시험", 0, 2), N("okrec", "image OK", "확정 기록", 1, 2, "accent")], highlight: ["test", "okrec"] },
      takeaway: "**image OK**가 없는 **TEST**는 되돌려진다",
      narration: "한 번 시험할 교체가 TEST이고 검사를 통과했다는 확정 기록이 image OK다. 확정 없는 시험 뒤에는 REVERT로 옛 앱에 돌아간다.", mentions: ["TEST", "image OK"] },
  ],
};

/* 9절 trial */
const TB = N("v2", "새 v2", "시험 중", 0, 0, "accent");
const TC = N("self", "자가 검사", "센서·설정·주기", 1, 0);
export const FW_TRIAL: ShortExplainerSpec = {
  id: "el-fw-trial",
  tag: "9절 시험",
  question: "점프하면 확정일까?",
  scenes: [
    { label: "교체", title: "후보를 시험 표시하면 부트로더가 맞바꾼다", subtitle: "v1은 다른 슬롯에 남는다",
      diagram: { nodes: [TB, N("v1", "옛 v1", "다른 슬롯", 1, 0, "store"), N("mark", "시험 표시", "유효한 후보", 0, 1)], edges: [E("mark", "v2")] },
      takeaway: "**새 v2**를 실행하고 **옛 v1**은 남긴다",
      narration: "swap 방식 시험 업데이트에서 부트로더가 새 v2를 실행하고 옛 v1은 되돌릴 수 있게 남긴다.", mentions: ["새 v2", "옛 v1"] },
    { label: "검사", title: "센서·설정·주기 작업을 앱이 확인한다", subtitle: "제품 자가 검사",
      diagram: { nodes: [TB, TC, N("v1", "옛 v1", "보관 중", 0, 1, "store"), N("ok", "image OK", "v2 확정", 1, 1, "accent")], edges: [E("v2", "self"), E("self", "ok")], highlight: ["self", "ok"] },
      takeaway: "**자가 검사**를 통과해야 **image OK**를 쓴다",
      narration: "센서 읽기, 설정 로드, 주기 작업 시작의 자가 검사를 통과하면 앱이 image OK를 기록해 v2를 확정한다.", mentions: ["자가 검사", "image OK"] },
    { label: "되돌림", title: "확정 전에 재시작하면 v1로 돌아간다", subtitle: "영구 모드에선 다르다",
      diagram: { nodes: [TB, TC, N("v1", "옛 v1", "다시 실행", 0, 2, "store"), N("miss", "확정 없음", "재시작", 0, 1, "warn")], edges: [E("v2", "miss"), E("miss", "v1")], highlight: ["miss"] },
      takeaway: "**확정 없음**이면 다음 부팅은 **옛 v1**이다",
      narration: "자가 검사에 실패하거나 확정 없음 상태로 재시작하면 다음 부팅은 옛 v1이다. 처음부터 영구로 표시하는 모드에서는 이 결과를 기대할 수 없다.", mentions: ["확정 없음", "옛 v1"] },
  ],
};

/* 12절 source-api */
export const FW_API: ShortExplainerSpec = {
  id: "el-fw-api",
  tag: "12절 호출",
  question: "0은 무엇일까?",
  scenes: [
    { label: "인자", title: "pending(0, 0)은 묶음 0을 시험으로 표시", subtitle: "v2의 2가 아니다",
      diagram: { nodes: [N("pend", "pending(0,0)", "묶음 0, 시험", 0, 0, "accent"), N("sec", "보조 슬롯", "v2가 있음", 1, 0), N("num", "첫 0", "묶음 번호", 0, 1, "muted")], edges: [E("pend", "sec")] },
      takeaway: "**pending(0,0)**은 **보조 슬롯**을 연다",
      narration: "pending(0,0)의 첫 0은 이미지 묶음 번호, 둘째 0은 시험하겠다는 뜻이다. 이 호출은 보조 슬롯에 요청을 남긴다.", mentions: ["pending(0,0)", "보조 슬롯"] },
    { label: "기록", title: "magic과 TEST를 쓰고 image OK는 안 쓴다", subtitle: "반환값 0을 확인",
      diagram: { nodes: [N("pend", "pending(0,0)", "묶음 0, 시험", 0, 0, "muted"), N("sec", "보조 슬롯", "v2가 있음", 1, 0), N("magic", "magic·TEST", "기록함", 1, 1, "store"), N("ret", "반환값 0", "요청 성공", 0, 1)], edges: [E("sec", "magic"), E("magic", "ret")], highlight: ["magic", "ret"] },
      takeaway: "**반환값 0**이어야 **magic·TEST** 요청이 남는다",
      narration: "새 요청에서는 magic·TEST를 기록한다. 반환값 0이 요청 성공이고, 복사나 센서 검사는 이 호출이 하지 않는다.", mentions: ["magic·TEST", "반환값 0"] },
    { label: "확정", title: "검사 뒤 confirmed(0)이 주 슬롯을 확정", subtitle: "실패하면 성공이 아니다",
      diagram: { nodes: [N("conf", "confirmed(0)", "검사 뒤", 0, 0, "accent"), N("sec", "주 슬롯", "v2 실행", 1, 0), N("magic", "image OK", "기록", 1, 1, "store")], edges: [E("conf", "sec"), E("sec", "magic")], highlight: ["conf", "sec", "magic"] },
      takeaway: "**confirmed(0)**은 **주 슬롯**에 **image OK**를 쓴다",
      narration: "정상 v2가 제품 검사를 마치고 confirmed(0)를 부르면 주 슬롯에 image OK를 쓴다. 쓰기에 실패하면 제품 정책대로 처리한다.", mentions: ["confirmed(0)", "주 슬롯", "image OK"] },
  ],
};

/* 14절 security-policy */
export const FW_POLICY: ShortExplainerSpec = {
  id: "el-fw-sec",
  tag: "14절 정책",
  question: "옛 버전을 막을까?",
  scenes: [
    { label: "두 복귀", title: "검토한 v1 복귀와 강제 설치는 다르다", subtitle: "허용 버전을 정한다",
      diagram: { nodes: [N("back", "검토한 v1", "허용할 복귀", 0, 0, "store"), N("atk", "취약한 옛것", "강제 설치", 1, 0, "warn"), N("bad", "고장 난 v2", "되돌릴 이유", 0, 1, "muted")] },
      takeaway: "**검토한 v1**과 **취약한 옛것**을 가른다",
      narration: "고장 난 v2에서 검토한 v1로 돌아가는 것과, 공격자가 취약한 옛것을 설치하는 것은 다른 일이다.", mentions: ["검토한 v1", "취약한 옛것"] },
    { label: "카운터", title: "올리는 시점이 복귀를 막을 수 있다", subtitle: "구현을 확인한다",
      diagram: { nodes: [N("back", "검토한 v1", "허용할 복귀", 0, 0, "store"), N("atk", "취약한 옛것", "강제 설치", 1, 0, "warn"), N("cnt", "보안 카운터", "낮으면 거부", 0, 1, "accent")], edges: [E("cnt", "back", true)], highlight: ["cnt"] },
      takeaway: "**보안 카운터**를 올리는 시점이 복귀를 막을 수 있다",
      narration: "보안 카운터를 언제 올리는지는 MCUboot 설정과 저장 구현에 달려 있다. 시험 시작 때 올리면 된다고 모든 제품에 말할 수는 없다.", mentions: ["보안 카운터"] },
    { label: "신뢰", title: "키와 부트로더를 못 바꾸게 지킨다", subtitle: "위협을 정해 둔다",
      diagram: { nodes: [N("back", "검토한 v1", "허용할 복귀", 0, 0, "muted"), N("atk", "취약한 옛것", "강제 설치", 1, 0, "muted"), N("cnt", "보안 카운터", "낮으면 거부", 0, 1, "muted"), N("key", "공개 키", "신뢰의 뿌리", 0, 2), N("boot", "부트로더", "바뀌면 안 됨", 1, 2)], edges: [E("key", "boot")], highlight: ["key", "boot"] },
      takeaway: "**공개 키**와 **부트로더**가 바뀌면 서명도 무력하다",
      narration: "공격자가 공개 키와 부트로더를 바꿀 수 있으면 서명 검사를 더해도 믿을 수 없다. 외부 플래시와 물리 접근의 위협을 정해 지켜야 한다.", mentions: ["공개 키", "부트로더"] },
  ],
};

/* 15절 limits */
export const FW_LIMITS: ShortExplainerSpec = {
  id: "el-fw-lim",
  tag: "15절 한계",
  question: "어디까지 믿을까?",
  scenes: [
    { label: "플래시", title: "용량과 지우기 단위를 제품에서 본다", subtitle: "보드 내장이 아니다",
      diagram: { nodes: [N("plan", "이 설계", "가정한 사례", 0, 0, "accent"), N("flash", "플래시 조건", "지우기·쓰기", 1, 0), N("rom", "부트 ROM", "이 기능 없음", 0, 1, "muted")], edges: [E("plan", "flash")] },
      takeaway: "**이 설계**는 **플래시 조건**에 맞춰야 한다",
      narration: "이 설계를 RP2040 보드의 내장 기능으로 볼 수는 없다. 용량과 지우기 단위, 쓰기 중 코드 실행 제약 같은 플래시 조건을 확인한다.", mentions: ["이 설계", "플래시 조건"] },
    { label: "이식", title: "부트로더와 키 관리를 직접 갖춘다", subtitle: "확정 기록의 내구성도",
      diagram: { nodes: [N("plan", "이 설계", "가정한 사례", 0, 0, "accent"), N("flash", "플래시 조건", "지우기·쓰기", 1, 0), N("rom", "부트 ROM", "이 기능 없음", 0, 1, "muted"), N("port", "부트로더 이식", "키 신뢰 경로", 1, 1)], edges: [E("plan", "flash"), E("flash", "port")], highlight: ["port"] },
      takeaway: "**부트로더 이식**과 키 관리를 검증한다",
      narration: "부트로더 이식, 공개 키 신뢰 경로, 서명 키 관리, 확정 기록의 내구성을 제품 조건에 맞춰 검증해야 한다.", mentions: ["부트로더 이식"] },
    { label: "정책", title: "옛 버전 위험과 복귀 필요를 함께 정한다", subtitle: "한쪽만 볼 수 없다",
      diagram: { nodes: [N("plan", "이 설계", "가정한 사례", 0, 0, "accent"), N("flash", "플래시 조건", "지우기·쓰기", 1, 0), N("rom", "부트 ROM", "이 기능 없음", 0, 1, "muted"), N("port", "부트로더 이식", "키 신뢰 경로", 1, 1), N("rule", "버전 정책", "위험과 복귀", 0, 2, "warn")], edges: [E("port", "rule")], highlight: ["rule"] },
      takeaway: "**버전 정책**은 위험과 복귀를 함께 담는다",
      narration: "오래된 버전의 보안상 위험과, 고장 난 v2에서 v1로 돌아갈 필요를 함께 버전 정책에 담는다.", mentions: ["버전 정책"] },
  ],
};
