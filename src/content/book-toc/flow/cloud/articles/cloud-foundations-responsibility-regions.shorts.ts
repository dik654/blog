import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/cloud-foundations-responsibility-regions 글 머리 큰 그림. 장 흐름의 「책임과 용량」 칸(C1·R1)을 확대한다.
 * 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need,
 * 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits.
 * 숫자는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_ch1_contract.md
 */
const ZOOM = { path: ["Cloud", "책임과 경로", "책임과 용량"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "muted"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const RES = (role: string, tone: Tone = "muted") => N("res", "실행 자원", role, C[0], R[1], tone);
const LOC = (role: string, tone: Tone = "muted") => N("loc", "위치·용량", role, C[1], R[0], tone);
const RESP = (role: string, tone: Tone = "muted", label = "책임") => N("resp", label, role, C[0], R[2], tone);
const ZONE = (role: string, tone: Tone = "muted", label = "장소 둘") => N("zone", label, role, C[1], R[1], tone);
const CUST = (role: string, tone: Tone = "muted") => N("cust", "고객", role, C[0], R[3], tone);
const FAR = (role: string, tone: Tone = "muted") => N("far", "다른 지역", role, C[1], R[2], tone);
const PROV = (role: string, tone: Tone = "muted") => N("prov", "공급자", role, C[1], R[3], tone);

const PLACE = [{ from: "req", to: "loc" }, { from: "loc", to: "zone" }, { from: "zone", to: "far" }];
const OWN = [{ from: "resp", to: "cust" }, { from: "cust", to: "prov", dashed: true, dir: "none" as const }];

const scene = (s: ShortScene): ShortScene => s;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "cl-a-foundations",
  tag: "1.2 책임과 용량",
  question: "주문은 왜 멈췄나?",
  scenes: [
    scene({
      label: "멈춤",
      title: "자원 화면은 정상인데 결제가 끝나지 않는다",
      subtitle: "화면과 사용자가 다르다",
      diagram: { nodes: [REQ("주문 결제 실패", "warn"), RES("모두 정상")], edges: [{ from: "req", to: "res" }], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**실행 자원**이 정상이어도 **요청 하나**는 실패할 수 있다",
      narration: "(가정) 점심 주문이 몰린 시각, 실행 자원은 모두 정상인데 요청 하나가 결제를 끝내지 못한다. 막은 것은 직접 설정한 접근 정책과 데이터베이스 연결 한도였다.",
      mentions: ["실행 자원", "요청 하나"],
    }),
    scene({
      label: "세 선택",
      title: "요청 앞에는 위치·용량·책임을 정해야 한다",
      subtitle: "세 선택은 서로 묶여 있다",
      diagram: { nodes: [REQ("주문 결제"), RES("모두 정상"), LOC("어디에 얼마나", "accent"), RESP("누가 맡나", "accent")], edges: [{ from: "req", to: "res" }, { from: "req", to: "loc" }], pulses: [{ from: "req", to: "loc", kind: "request" }], zoom: ZOOM, highlight: ["loc", "resp"] },
      takeaway: "**위치·용량**과 **책임**을 함께 정한다",
      narration: "어디에 얼마나 둘지와 누가 맡을지는 따로 정할 수 없다. 관리를 더 많이 맡길수록 운영 일은 줄 수 있지만 실행 방식의 제약이 생긴다. 그래서 위치·용량과 책임을 함께 본다.",
      mentions: ["위치·용량", "책임"],
    }),
    scene({
      label: "2와 6",
      title: "평소 2대, 점심에는 6대가 필요하다",
      subtitle: "한 대가 초당 50건(가정)",
      diagram: { nodes: [REQ("초당 80→260건"), RES("2대 → 6대", "accent"), LOC("용량이 변함"), RESP("누가 맡나")], edges: [{ from: "req", to: "res" }, { from: "req", to: "loc" }], pulses: [{ from: "req", to: "res", kind: "request" }], zoom: ZOOM, highlight: ["res"] },
      takeaway: "**실행 자원**은 2대와 6대 사이를 오간다",
      narration: "(가정) 한 대가 초당 50건을 처리하면 평소 80건은 2대, 점심 260건은 6대가 필요하다. 6대를 늘 켜 두면 평소에 4대가 놀 수 있어 실행 자원을 늘렸다 줄인다.",
      mentions: ["실행 자원"],
    }),
    scene({
      label: "장애 범위",
      title: "두 장소에 나누고 다른 지역에 복구본을 둔다",
      subtitle: "건물 고장과 지역 고장",
      diagram: { nodes: [REQ("주문 결제"), RES("6대"), LOC("어디에 두나"), RESP("누가 맡나"), ZONE("3대씩", "accent"), FAR("데이터 복구본", "store")], edges: PLACE, pulses: [{ from: "loc", to: "zone", kind: "request" }], zoom: ZOOM, highlight: ["zone", "far"] },
      takeaway: "**장소 둘**로 건물 고장을, **다른 지역**으로 더 큰 고장을 대비한다",
      narration: "한 건물의 전력·냉각·망 장애는 장소 둘 가운데 남은 쪽이 받을 수 있다. 지역 전체가 흔들리면 둘이 함께 멈출 수 있어 다른 지역의 복구본과 전환 시험을 따로 확인한다.",
      mentions: ["장소 둘", "다른 지역", "복구본"],
    }),
    scene({
      label: "책임선",
      title: "서비스 층이 올라가면 책임선이 옮겨 간다",
      subtitle: "사라지는 것은 아니다",
      diagram: { nodes: [REQ("주문 결제"), RES("6대"), LOC("어디에 두나"), RESP("누가 맡나", "accent"), ZONE("3대씩"), FAR("데이터 복구본"), CUST("데이터·계정", "accent"), PROV("물리 시설")], edges: [...PLACE, ...OWN], pulses: [{ from: "resp", to: "cust", kind: "request" }], zoom: ZOOM, highlight: ["cust", "prov"] },
      takeaway: "관리형이어도 **고객**에게 데이터와 계정이 남는다",
      narration: "가상 서버를 쓰면 고객이 운영체제까지 맡고, 실행 플랫폼에서는 공급자가 운영체제의 많은 부분을 맡는다. 어느 쪽이든 고객 몫의 데이터·계정 책임은 남는다.",
      mentions: ["고객", "데이터·계정", "공급자"],
    }),
    scene({
      label: "이름",
      title: "자리마다 공식 이름이 붙는다",
      subtitle: "리전·가용 영역·탄력성",
      diagram: { nodes: [REQ("주문 결제"), RES("6대"), LOC("리전·탄력성", "accent"), RESP("공유 책임 모델", "accent"), ZONE("3대씩", "accent", "가용 영역"), FAR("데이터 복구본"), CUST("데이터·계정"), PROV("물리 시설")], edges: [...PLACE, ...OWN], zoom: ZOOM, highlight: ["loc", "zone", "resp"] },
      takeaway: "**가용 영역**은 리전 안에서 장애를 분리한 장소다",
      narration: "큰 지리 단위는 리전, 그 안의 분리된 장소는 가용 영역이다. 늘리고 줄이는 능력은 탄력성, 공급자와 고객이 항목을 나눈 원칙은 공유 책임 모델이라고 한다.",
      mentions: ["가용 영역", "리전", "탄력성", "공유 책임 모델"],
    }),
    scene({
      label: "책임표",
      title: "층마다 담당자와 점검 주기를 적는다",
      subtitle: "새 서비스를 들일 때",
      diagram: { nodes: [REQ("주문 결제"), RES("피크 수 확인"), LOC("장애 시험"), RESP("담당·주기", "accent", "책임표"), ZONE("3대씩", "muted", "가용 영역"), FAR("복구 경로"), CUST("담당자 지정", "accent"), PROV("문서로 확인")], edges: [...PLACE, ...OWN], pulses: [{ from: "resp", to: "cust", kind: "payload" }], zoom: ZOOM, highlight: ["resp", "cust"] },
      takeaway: "**책임표**에 빈칸이 없게 **담당자**를 붙인다",
      narration: "데이터부터 물리 장비까지 층을 적고 공급자가 맡는 층은 공식 문서로 확인한다. 남은 층에는 담당자를 붙여 책임표를 채운 뒤, 장애 범위와 비용 상한을 함께 시험한다.",
      mentions: ["책임표", "담당자"],
    }),
    scene({
      label: "AWS",
      title: "AWS는 클라우드 자체와 클라우드 안을 나눈다",
      subtitle: "공식 문서의 선",
      diagram: { nodes: [REQ("주문 결제"), RES("가상 서버"), LOC("어디에 두나"), RESP("AWS 문서", "muted", "책임표"), ZONE("3대씩", "muted", "가용 영역"), FAR("데이터 복구본"), CUST("클라우드 안", "accent"), PROV("클라우드 자체", "accent")], edges: [...PLACE, ...OWN], zoom: ZOOM, highlight: ["cust", "prov"] },
      takeaway: "**클라우드 자체**는 공급자, **클라우드 안**은 고객이 맡는다",
      narration: "AWS는 데이터센터와 하드웨어 같은 클라우드 자체의 보안을 맡는다. 클라우드 안의 데이터, 권한, 설정은 고객 몫이고, 가상 서버라면 운영체제 패치도 고객이 한다.",
      mentions: ["클라우드 자체", "클라우드 안", "AWS"],
    }),
    scene({
      label: "Azure",
      title: "Azure에서도 PaaS면 운영체제가 넘어간다",
      subtitle: "이름보다 층을 본다",
      diagram: { nodes: [REQ("주문 결제"), RES("IaaS → PaaS"), LOC("어디에 두나"), RESP("Azure 문서", "muted", "책임표"), ZONE("3대씩", "muted", "가용 영역"), FAR("데이터 복구본"), CUST("데이터·계정", "accent"), PROV("PaaS면 OS", "accent")], edges: [...PLACE, ...OWN], pulses: [{ from: "cust", to: "prov", kind: "payload" }], zoom: ZOOM, highlight: ["prov"] },
      takeaway: "운영체제는 옮겨 가도 **데이터·계정**은 남는다",
      narration: "Microsoft의 책임표에서 IaaS의 운영체제는 고객이, PaaS의 운영체제는 Microsoft가 맡는다. 데이터·계정과 접근 관리는 서비스 유형과 상관없이 고객에게 남는다.",
      mentions: ["데이터·계정", "PaaS"],
    }),
    scene({
      label: "한계",
      title: "클라우드라는 이유만으로 버티지는 않는다",
      subtitle: "설계와 시험이 있어야 한다",
      diagram: { nodes: [REQ("또 실패 가능", "warn"), RES("1대뿐이면 멈춤", "warn"), LOC("비용도 요구"), RESP("담당·주기", "muted", "책임표"), ZONE("설계해야 분산", "muted", "가용 영역"), FAR("전환 시험"), CUST("데이터·계정"), PROV("물리 시설")], edges: [...PLACE, ...OWN], zoom: ZOOM, highlight: ["res"] },
      takeaway: "**실행 자원**이 한 대면 고장 한 번에 멈춘다",
      narration: "실행 자원을 한 곳에 한 대만 두면 클라우드에서도 고장 한 번에 멈춘다. 상태를 로컬 디스크에만 두거나 데이터베이스 한계를 넘어도 실패하고, 사용량 과금이 늘 싼 것도 아니다.",
      mentions: ["실행 자원"],
    }),
  ],
};
