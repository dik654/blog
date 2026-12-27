import type { ShortExplainerSpec, ShortNode, ShortEdge } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * embedded/firmware-update-and-recovery의 글 머리 큰 그림. 구체물은 지금 쓰는 v1과 새로 넣는 v2 두 프로그램이다.
 * v1은 store, v2는 accent 색을 끝까지 유지한다. 숫자는 글에 있는 가상 값만 쓴다.
 *
 * 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names,
 * 장면 7 layout, 장면 8 verify, 장면 9 trial, 장면 10 power, 장면 11 source-state,
 * 장면 12 source-api, 장면 13 source-copy, 장면 14 security-policy, 장면 15 limits
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const E = (from: string, to: string, dashed = false): ShortEdge => ({ from, to, dashed });
const V1 = (label: string, role: string) => N("old", label, role, 0, 0, "store");
const V2 = (label: string, role: string) => N("new", label, role, 1, 0, "accent");

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-fw-head",
  tag: "펌웨어 교체",
  question: "새 버전이 고장 나면?",
  scenes: [
    {
      label: "출발",
      title: "v1이 센서를 읽는 장치에 v2를 넣는다",
      subtitle: "다시 켜면 무엇을 실행할까",
      diagram: { nodes: [V1("지금 v1", "센서 읽는 중"), V2("새 v2", "넣을 프로그램"), N("boot", "다시 켜기", "무엇을 실행?", 0, 1)] },
      takeaway: "**새 v2**를 넣어도 **다시 켜기** 뒤의 선택이 필요하다",
      narration: "지금 v1이 센서를 읽는 장치에 새 v2를 넣는다. 받다가 끊기거나 새 프로그램이 고장 날 수 있으니, 다시 켜기 뒤에 무엇을 실행할지 정해야 한다.",
      mentions: ["지금 v1", "새 v2", "다시 켜기"],
    },
    {
      label: "입출력",
      title: "파일과 상태를 보고 다음 버전을 고른다",
      subtitle: "고른 근거도 남긴다",
      diagram: { nodes: [V1("지금 v1", "남겨 둠"), V2("새 v2", "받은 파일"), N("boot", "다시 켜기", "무엇을 실행?", 0, 1), N("pick", "다음 버전", "근거를 기록", 1, 1)], edges: [E("boot", "pick")], highlight: ["pick"] },
      takeaway: "**다음 버전**은 받은 파일만 보고 정하지 않는다",
      narration: "입력은 지금 v1과 새 v2이고 출력은 다음 버전이다. 받았다는 기록만으로 옛 버전을 버리지 않고 고른 근거를 남긴다.",
      mentions: ["지금 v1", "새 v2", "다음 버전"],
    },
    {
      label: "센서 실패",
      title: "v2가 센서를 못 읽어 확정하지 않는다",
      subtitle: "재시작 뒤 v1로 돌아간다",
      diagram: { nodes: [V1("지금 v1", "다시 실행"), V2("새 v2", "센서 실패"), N("boot", "다시 켜기", "확정 기록 없음", 0, 1), N("pick", "다음 버전", "v1 복원", 1, 1, "store")], edges: [E("new", "boot"), E("boot", "pick")] },
      takeaway: "확정이 없으면 **다시 켜기** 뒤 v1로 돌아간다",
      narration: "이 제품은 센서 검사에 실패하면 확정하지 않고 재시작하게 설계했다고 둔다. 다시 켜기 뒤에는 확정 없는 시험 기록을 보고 v1을 복원한다.",
      mentions: ["다시 켜기"],
    },
    {
      label: "순서",
      title: "보관, 검사, 시험, 확정 순서를 밟는다",
      subtitle: "끊겨도 이어 갈 기록이 필요하다",
      diagram: { nodes: [V1("지금 v1", "다른 자리 보관"), V2("새 v2", "검사 뒤 시험"), N("trial", "시험 실행", "실제 기능", 0, 1), N("rec", "진행 기록", "어디까지 옮겼나", 1, 1)], edges: [E("new", "rec"), E("trial", "rec", true)], highlight: ["trial", "rec"] },
      takeaway: "**진행 기록**이 있어야 끊긴 복사를 잇는다",
      narration: "v1을 남긴 채 새 v2를 받아 검사하고 시험 실행한다. 조각을 옮기다 끊길 수 있으니 진행 기록을 남긴다.",
      mentions: ["새 v2", "시험 실행", "진행 기록"],
    },
    {
      label: "이유",
      title: "덮어쓰기와 성급한 확정은 돌아갈 길을 없앤다",
      subtitle: "파일 검사와 기능 검사는 다르다",
      diagram: { nodes: [V1("지금 v1", "덮지 않는다"), V2("새 v2", "서명 정상?"), N("trial", "시험 실행", "센서 읽기", 0, 1), N("rec", "진행 기록", "꺼져도 남김", 1, 1), N("two", "두 질문", "출처와 기능", 1, 2)], edges: [E("rec", "two", true)], highlight: ["two"] },
      takeaway: "**두 질문**은 서로 대신하지 못한다",
      narration: "서명이 정상인 프로그램도 센서를 못 읽을 수 있다. 출처를 묻는 검사와 기능을 묻는 시험은 두 질문이고, 교체 상태는 꺼져도 남아야 한다.",
      mentions: ["두 질문"],
    },
    {
      label: "이름",
      title: "앞의 역할에 MCUboot 이름을 붙인다",
      subtitle: "scratch를 쓰는 swap 방식",
      diagram: { nodes: [V1("주 슬롯", "v1 실행"), V2("보조 슬롯", "v2 보관"), N("loader", "부트로더", "버전을 정함", 0, 1), N("scratch", "scratch", "조각 잠깐 보관", 1, 1)], edges: [E("loader", "old"), E("scratch", "new", true)], highlight: ["loader", "scratch"] },
      takeaway: "**부트로더**가 **주 슬롯**과 **보조 슬롯**을 다룬다",
      narration: "평소 앱 자리는 주 슬롯, 새 후보 자리는 보조 슬롯이다. 부트로더가 버전을 정하고 scratch는 조각을 잠깐 맡는다.",
      mentions: ["부트로더", "주 슬롯", "보조 슬롯", "scratch"],
    },
    {
      label: "배치",
      title: "4 MiB를 부트·두 슬롯·기타로 나눈다",
      subtitle: "256+1536+1536+768=4096 KiB",
      diagram: { nodes: [V1("주 슬롯", "1536 KiB"), V2("보조 슬롯", "1536 KiB"), N("loader", "부트·복구", "256 KiB", 0, 1), N("scratch", "기타", "768 KiB", 1, 1, "muted")], marks: [{ x: 144, y: 160, text: "4 MiB = 4096 KiB (가정)" }] },
      takeaway: "두 슬롯 뒤에 **768 KiB**가 남는다",
      narration: "가상의 4 MiB 플래시에 부트·복구 256, 주 슬롯과 보조 슬롯 각 1536을 두면 기타에 768 KiB가 남는다. 교육용 가정이다.",
      mentions: ["부트·복구", "주 슬롯", "보조 슬롯", "768 KiB"],
    },
    {
      label: "검증",
      title: "다 받은 v2의 손상과 출처를 확인한다",
      subtitle: "불완전하면 v1을 계속 실행",
      diagram: { nodes: [V1("지금 v1", "계속 실행"), V2("새 v2", "다 받음"), N("hash", "길이·해시", "손상 확인", 1, 1), N("sig", "서명 검증", "출처 확인", 1, 2)], edges: [E("new", "hash"), E("hash", "sig")], highlight: ["hash", "sig"] },
      takeaway: "**길이·해시**와 **서명 검증**을 지나야 후보가 된다",
      narration: "새 v2를 다 받으면 길이·해시로 손상을, 서명 검증으로 출처를 확인한다. 실패한 후보는 쓰지 않고 지금 v1을 계속 실행한다.",
      mentions: ["새 v2", "길이·해시", "서명 검증", "지금 v1"],
    },
    {
      label: "시험",
      title: "시험한 v2가 제품 검사를 통과해야 확정한다",
      subtitle: "점프만으로는 부족하다",
      diagram: { nodes: [V1("옛 v1", "보조에 보존"), V2("새 v2", "시험 중"), N("self", "자가 검사", "센서·설정·주기", 1, 1), N("ok", "이미지 OK", "확정 기록", 1, 2, "store")], edges: [E("new", "self"), E("self", "ok")], highlight: ["self", "ok"] },
      takeaway: "**자가 검사** 통과 뒤에 **이미지 OK**를 쓴다",
      narration: "시험 swap에서 새 v2를 실행하고 옛 v1은 남긴다. 센서·설정·주기 작업의 자가 검사를 통과해야 이미지 OK를 기록한다.",
      mentions: ["새 v2", "옛 v1", "자가 검사", "이미지 OK"],
    },
    {
      label: "전원",
      title: "끊긴 자리마다 다음 부팅이 다르다",
      subtitle: "확정 뒤라면 v2가 남는다",
      diagram: { nodes: [V1("옛 v1", "복귀 후보"), V2("새 v2", "확정 전이면 물림"), N("cutA", "받는 중 끊김", "v1 유지", 0, 1, "warn"), N("cutB", "교체 중 끊김", "기록으로 재개", 1, 1, "warn")], highlight: ["cutA", "cutB"] },
      takeaway: "**받는 중 끊김**과 **교체 중 끊김**은 경로가 다르다",
      narration: "받는 중 끊김이면 v1을 그대로 두고, 교체 중 끊김이면 기록으로 이어 간다. 시험 중 확정 전에 끊기면 v1로 되돌린다.",
      mentions: ["받는 중 끊김", "교체 중 끊김"],
    },
    {
      label: "상태 표",
      title: "기록을 읽어 TEST나 REVERT를 고른다",
      subtitle: "위에서부터 비교한다",
      diagram: { nodes: [V1("주 슬롯", "완료·확정 표시"), V2("보조 슬롯", "새 요청 표시"), N("test", "TEST", "시험 교체", 1, 1), N("rev", "REVERT", "미확정 복귀", 0, 1, "store")], edges: [E("new", "test"), E("old", "rev")], highlight: ["test", "rev"] },
      takeaway: "**보조 슬롯** 요청을 먼저 보고 **REVERT**를 본다",
      narration: "보조 슬롯의 새 요청이 있으면 TEST다. 새 요청 없이 주 슬롯에 복사 완료만 있고 확인 표시가 없으면 REVERT다.",
      mentions: ["보조 슬롯", "주 슬롯", "TEST", "REVERT"],
    },
    {
      label: "호출",
      title: "시험 표시와 확정은 서로 다른 호출이다",
      subtitle: "반환값 0을 확인한다",
      diagram: { nodes: [V1("주 슬롯", "정상이면 확정"), V2("보조 슬롯", "시험 대상"), N("conf", "확정 호출", "confirmed(0)", 0, 1), N("pend", "시험 표시", "pending(0,0)", 1, 1)], edges: [E("pend", "new"), E("conf", "old")], highlight: ["pend", "conf"] },
      takeaway: "**시험 표시**는 확정이 아니고 **확정 호출**은 따로다",
      narration: "시험 표시는 보조 슬롯에 요청을 남길 뿐 복사나 검사를 하지 않는다. 제품 검사를 마친 앱이 확정 호출을 불러 주 슬롯에 확인 표시를 쓴다.",
      mentions: ["시험 표시", "확정 호출", "보조 슬롯", "주 슬롯"],
    },
    {
      label: "조각",
      title: "세 번 복사하며 조각마다 진행을 적는다",
      subtitle: "v1과 v2 조각이 사라지지 않는다",
      diagram: { nodes: [V1("주 슬롯", "v1→v2"), V2("보조 슬롯", "v2→v1"), N("scratch", "scratch", "v2 조각 보관", 1, 1), N("rec", "진행 기록", "복사마다 남김", 0, 1)], edges: [E("new", "scratch"), E("scratch", "old"), E("old", "rec", true)], highlight: ["scratch", "rec"] },
      takeaway: "**scratch**를 거쳐 조각을 잃지 않고 맞바꾼다",
      narration: "보조의 v2 조각을 scratch에 두고 주의 v1을 보조로 옮긴 뒤 v2를 주에 쓴다. 복사마다 진행 기록을 남겨 다시 켜지면 이어 간다.",
      mentions: ["scratch", "진행 기록"],
    },
    {
      label: "보안",
      title: "돌아갈 v1은 남기고 취약한 옛 버전은 막는다",
      subtitle: "올리는 시점을 확인한다",
      diagram: { nodes: [V1("옛 v1", "복귀 대상"), V2("새 v2", "고장 날 수 있음"), N("count", "보안 카운터", "낮으면 거부", 0, 1, "warn"), N("key", "공개 키", "못 바꾸게", 1, 1, "warn")], edges: [E("count", "old", true)], highlight: ["count", "key"] },
      takeaway: "**보안 카운터**가 돌아갈 v1까지 막지 않게 한다",
      narration: "허용할 버전과 보안 카운터를 정한다. 값을 올리는 시점에 따라 옛 v1로 돌아가지 못할 수 있고, 공개 키를 바꿀 수 있으면 서명 검사도 믿을 수 없다.",
      mentions: ["보안 카운터", "옛 v1", "공개 키"],
    },
    {
      label: "한계",
      title: "제품 플래시와 부팅 조건에서 직접 검증한다",
      subtitle: "보드에 내장된 기능이 아니다",
      diagram: { nodes: [V1("옛 v1", "돌아올 길"), V2("새 v2", "시험 대상"), N("cond", "제품 조건", "지우기·쓰기", 0, 1), N("test", "전원 차단 시험", "실제로 끊어 봄", 1, 1, "accent")], edges: [E("cond", "test")], highlight: ["cond", "test"] },
      takeaway: "**전원 차단 시험**은 **제품 조건**에서 해야 한다",
      narration: "RP2040 보드에 이 구조가 들어 있는 것은 아니다. 제품 조건에 맞춰 옛 v1로 돌아오는 길을 전원 차단 시험으로 확인한다.",
      mentions: ["제품 조건", "전원 차단 시험", "옛 v1"],
    },
  ],
};
