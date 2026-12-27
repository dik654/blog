// 장면 1 overview, 2 black-box, 3 small-case, 4 why-two, 5 names,
// 장면 6 trace, 7 source, 8 operations, 9 limits (prediction-questions 절은 장면 없이 절 머리 그림만 둔다)
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/iac-cloud-cost. 장 흐름의 "IaC와 비용" 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 장 그림과 같은 변경 하나(C0·R0)이고, 상태 장부(C1·R0)와 청구서(C0·R2)가 같은 자리에 남은 채 절마다 바뀐다.
 * 숫자는 모두 글에 있는 값이며 10TB·관문 세 개는 글의 가정이다.
 * 계약: .ops-logs/flow_cloud_devops-change_contract.md
 */
const ZOOM = { path: ["Cloud", "바꾸고 배포", "IaC와 비용"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string) => N("req", "변경 하나", role, 0, 0, "accent");
const LED = (role: string, tone: Tone = "store", label = "상태 장부") => N("led", label, role, 1, 0, tone);
const BILL = (role: string, tone: Tone = "base") => N("bill", "청구서", role, 0, 2, tone);
const SRC = (role: string, tone: Tone = "base", label = "사설망 서버") => N("src", label, role, 1, 1, tone);
const NAT = (role: string, tone: Tone = "base", label = "NAT 관문") => N("nat", label, role, 1, 2, tone);
const DST = (role: string, tone: Tone = "base", label = "객체 저장소") => N("dst", label, role, 1, 3, tone);
const AUX = (label: string, role: string, row: 1 | 3, tone: Tone = "accent") => N(row === 1 ? "aux" : "aux2", label, role, 0, row, tone);

const PATH: readonly ShortEdge[] = [
  { from: "req", to: "led" },
  { from: "led", to: "src" },
  { from: "src", to: "nat" },
  { from: "nat", to: "dst" },
  { from: "nat", to: "bill" },
];
const send = (from: string, to: string, delay = 0) => ({ from, to, kind: "payload" as const, delay });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-iac-cost",
  tag: "바꾸고 배포 · IaC와 비용",
  question: "장부는 왜 어긋날까?",
  scenes: [
    {
      label: "사고",
      title: "장부를 잃은 도구가 DB를 지웠다",
      subtitle: "1절 · 2026년 2월의 공개 글",
      diagram: {
        nodes: [REQ("새 컴퓨터에서"), LED("옛 노트북에", "warn"), N("db", "운영 DB", "함께 지워짐", 1, 1, "warn")],
        edges: [{ from: "req", to: "led", dashed: true }, { from: "led", to: "db" }],
        pulses: [ask("led", "db")],
        zoom: ZOOM,
        highlight: ["led", "db"],
      },
      takeaway: "**상태 장부**가 틀리면 **운영 DB**도 지워진다",
      narration: "새 컴퓨터에서 변경 하나를 적용하는데 상태 장부는 옛 노트북에 있었다. 옛 장부로 덮어쓴 뒤 삭제가 돌아 운영 DB가 지워졌다(경험담).",
      mentions: ["새 컴퓨터", "변경 하나", "상태 장부", "옛 노트북", "운영 DB"],
    },
    {
      label: "다섯 칸",
      title: "코드 한 줄이 청구서 한 줄이 된다",
      subtitle: "2절 · 다섯 칸과 두 시차",
      diagram: {
        nodes: [REQ("코드로 적음"), LED("도구가 비교"), SRC("생성·삭제", "base", "바꾸는 요청"), NAT("돌아가는 것", "base", "서버·장비"), BILL("몇 시간 뒤", "warn")],
        edges: [{ from: "req", to: "led" }, { from: "led", to: "src" }, { from: "src", to: "nat" }, { from: "nat", to: "bill" }],
        pulses: [ask("led", "src"), ask("src", "nat"), send("nat", "bill", 0.5)],
        zoom: ZOOM,
        highlight: ["bill"],
      },
      takeaway: "**청구서**는 **몇 시간 뒤**에야 온다",
      narration: "코드로 적음에서 시작해 도구가 비교하고 바꾸는 요청을 보낸다. 서버·장비의 사용량은 몇 시간 뒤에 청구서가 된다.",
      mentions: ["코드로 적음", "도구가 비교", "바꾸는 요청", "서버·장비", "청구서", "몇 시간 뒤"],
    },
    {
      label: "백업",
      title: "보내는 요금 0인 백업에도 돈이 든다",
      subtitle: "3절 · 10TB와 관문 세 개",
      diagram: {
        nodes: [REQ("10TB 백업"), LED("그대로"), SRC("매달 10TB"), NAT("GB마다 받음", "warn"), DST("같은 리전"), BILL("$733.37", "accent")],
        edges: [...PATH],
        pulses: [send("src", "nat"), send("nat", "dst", 0.5)],
        zoom: ZOOM,
        highlight: ["nat", "bill"],
      },
      takeaway: "**NAT 관문**은 같은 리전이어도 **GB마다 받음**",
      narration: "서울에서 매달 10TB를 같은 리전 객체 저장소에 백업하면 NAT 관문이 GB마다 받음이라 청구서는 $733.37이 된다. 관문 세 개는 가정이다.",
      mentions: ["10TB", "같은 리전", "객체 저장소", "NAT 관문", "GB마다 받음", "청구서", "$733.37"],
    },
    {
      label: "장치",
      title: "잠금은 꺼져 있고 알림은 늦다",
      subtitle: "4절 · 보호 장치",
      diagram: {
        nodes: [REQ("동시에 apply"), LED("덮어써짐", "warn"), SRC("매달 10TB"), NAT("GB마다 받음"), DST("같은 리전"), BILL("알림이 늦음", "warn"), AUX("상태 잠금", "기본 꺼짐", 1, "warn")],
        edges: [...PATH, { from: "aux", to: "req", dashed: true, dir: "none" }],
        zoom: ZOOM,
        highlight: ["aux", "bill"],
      },
      takeaway: "**상태 잠금**은 **기본 꺼짐**, 청구 알림은 늦다",
      narration: "동시에 apply하면 상태 장부가 덮어써짐 상태가 된다. 상태 잠금은 기본 꺼짐이라 직접 켜고, 청구서 쪽은 알림이 늦음을 전제로 둔다.",
      mentions: ["동시에 apply", "덮어써짐", "상태 잠금", "기본 꺼짐", "알림이 늦음"],
    },
    {
      label: "이름",
      title: "장부와 관문에 표준 이름이 있다",
      subtitle: "5절 · 이름과 기본값",
      diagram: {
        nodes: [REQ("Terraform"), LED("원격 백엔드", "store", "state 파일"), SRC("라우팅 표"), NAT("처리 요금", "base", "NAT"), DST("S3", "base", "객체 저장소"), BILL("AWS Budgets"), AUX("엔드포인트", "직행 길", 3, "accent")],
        edges: [...PATH, { from: "aux2", to: "dst", dashed: true }],
        zoom: ZOOM,
        highlight: ["led", "aux2"],
      },
      takeaway: "**state 파일**과 **엔드포인트**가 두 장치의 이름이다",
      narration: "Terraform의 장부는 state 파일이고 원격 백엔드에 둔다. 관문은 NAT, 직행 길은 게이트웨이 엔드포인트이며 알림은 AWS Budgets다.",
      mentions: ["Terraform", "state 파일", "원격 백엔드", "NAT", "직행 길", "엔드포인트", "AWS Budgets"],
    },
    {
      label: "송신",
      title: "인터넷으로 가면 리전마다 다르다",
      subtitle: "6절 · 같은 10TB",
      diagram: {
        nodes: [REQ("10TB 송신"), LED("그대로"), SRC("매달 10TB"), NAT("GB마다 받음"), DST("10TB 송신", "base", "인터넷"), BILL("서울 $2,011", "accent"), AUX("버지니아", "$1,472", 3, "base"), AUX("국내 공공", "1,607,440원", 1, "base")],
        edges: [...PATH],
        pulses: [send("nat", "dst")],
        zoom: ZOOM,
        highlight: ["bill", "aux", "aux2"],
      },
      takeaway: "**국내 공공**·**버지니아**·서울의 청구액이 다 다르다",
      narration: "같은 10TB 송신이 서울 $2,011, 버지니아 $1,472, 국내 공공 리전 1,607,440원(VAT 별도)이다. 단가는 반올림해 적었다.",
      mentions: ["10TB 송신", "서울 $2,011", "버지니아", "$1,472", "국내 공공", "1,607,440원"],
    },
    {
      label: "원문",
      title: "원문이 기본값과 시점을 정한다",
      subtitle: "7절 · 문서와 요금표",
      diagram: {
        nodes: [REQ("원문 확인"), LED("평문 비밀", "warn", "state 파일"), BILL("하루 3번", "warn"), AUX("도구 문서", "잠금·비밀", 1), SRC("2026-05-01", "accent", "정부 문서"), NAT("56·60원", "accent", "요금표")],
        edges: [{ from: "aux", to: "req", dashed: true, dir: "none" }, { from: "src", to: "led", dashed: true, dir: "none" }, { from: "nat", to: "bill" }],
        zoom: ZOOM,
        highlight: ["aux", "src", "nat"],
      },
      takeaway: "**도구 문서**·**요금표**·**정부 문서**를 직접 본다",
      narration: "도구 문서는 잠금·비밀을, 요금표는 관문의 시간·GB 단가 56·60원을, 정부 문서는 2026-05-01 시행을 적는다. 청구 갱신은 하루 3번까지다.",
      mentions: ["도구 문서", "잠금·비밀", "요금표", "56·60원", "정부 문서", "2026-05-01", "하루 3번"],
    },
    {
      label: "운영",
      title: "켤 것은 켜고 눈은 앞에 둔다",
      subtitle: "8절 · 설정과 점검",
      diagram: {
        nodes: [REQ("plan부터"), LED("잠금 켜기", "store"), SRC("매달 10TB"), NAT("지표 감시"), DST("같은 리전"), BILL("보조 알림", "muted"), AUX("이벤트 탐지", "먼저 잡기", 1), AUX("엔드포인트", "직행 길", 3)],
        edges: [...PATH, { from: "aux2", to: "dst", dashed: true }],
        pulses: [send("src", "nat"), send("aux2", "dst", 0.5)],
        zoom: ZOOM,
        highlight: ["aux", "led", "aux2"],
      },
      takeaway: "**잠금 켜기**, **직행 길**, **이벤트 탐지**가 할 일이다",
      narration: "plan부터 읽고 적용한다. 상태 장부에 잠금 켜기, 백업에는 직행 길, 보조 알림인 청구서 앞에는 이벤트 탐지를 둔다.",
      mentions: ["plan부터", "잠금 켜기", "직행 길", "보조 알림", "이벤트 탐지"],
    },
    {
      label: "경계",
      title: "단가와 제도는 날짜가 붙는다",
      subtitle: "9절 · 바뀌는 것",
      diagram: {
        nodes: [REQ("다시 셈하기"), LED("그대로"), SRC("2027 하반기", "warn", "단일 검증"), NAT("2026-12-11", "warn", "공개 단가"), BILL("할인·약정", "base")],
        edges: [{ from: "nat", to: "bill", dashed: true }],
        zoom: ZOOM,
        highlight: ["nat", "src"],
      },
      takeaway: "**공개 단가**와 **단일 검증** 시점은 바뀔 수 있다",
      narration: "공개 단가는 2026-12-11 값이라 할인·약정까지 넣어 다시 셈하기가 필요하다. 단일 검증은 2027 하반기 예정이고 기준일은 미확정이다.",
      mentions: ["공개 단가", "2026-12-11", "할인·약정", "다시 셈하기", "단일 검증", "2027 하반기"],
    },
  ],
};
