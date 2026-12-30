import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림. 각 spec은 같은 이름의 절(#overview 등) 문단 앞에서 그 절의 흐름을 먼저 보인다.
 * 숫자와 조건은 모두 그 절(과 글의 다른 절)에 있는 값이다. #picture·#need는 기존 Viz가 절 머리를 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* #overview */
const ov = {
  req: (role: string) => N("req", "요청 하나", role, 0, 0, "accent"),
  app: (role: string, tone: Tone = "base") => N("app", "서버", role, 1, 0, tone),
};
export const CNET_SYMPTOM_SHORT: ShortExplainerSpec = {
  id: "cnet-symptom",
  tag: "1절 증상",
  question: "왜 시간 초과가 생길까?",
  scenes: [
    {
      label: "증상",
      title: "서버가 정상이고 443 규칙도 보이는데 시간이 초과된다",
      subtitle: "5초 뒤(가정)",
      diagram: { nodes: [ov.req("5초 timeout"), ov.app("상태 정상", "store"), N("rule", "443 규칙", "열려 보임", 0, 1)], edges: [go("req", "app", { dashed: true })], highlight: ["req"] },
      takeaway: "**서버** 상태가 정상이어도 **요청 하나**는 실패할 수 있다",
      narration: "(가정) shop.example의 서버는 정상이고 443 규칙도 보인다. 그런데 요청 하나는 5초 뒤 timeout이 난다.",
      mentions: ["서버", "443", "요청 하나"],
    },
    {
      label: "단서",
      title: "클라이언트마다 주소가 다르고 상태 검사가 실패한다",
      subtitle: "단서 둘",
      diagram: {
        nodes: [ov.req("5초 timeout"), ov.app("상태 정상", "store"), N("rule", "443 규칙", "열려 보임", 0, 1), N("addr", "받은 주소", "공개·사설 섞임", 1, 1, "warn"), N("check", "상태 검사", "실패", 1, 2, "warn")],
        edges: [go("req", "app", { dashed: true }), go("check", "addr", { dir: "none", dashed: true })],
        highlight: ["addr", "check"],
      },
      takeaway: "**받은 주소**와 **상태 검사**에도 이상이 있다",
      narration: "어떤 client는 공개 주소를, 다른 client는 사설 주소를 받았고 backend의 상태 검사도 실패하고 있다.",
      mentions: ["상태 검사", "주소"],
    },
    {
      label: "순서",
      title: "이름부터 응답까지 한 관문씩 따라간다",
      subtitle: "같은 요청으로",
      diagram: {
        nodes: [ov.req("첫 실패 찾기"), N("app", "이름", "주소로 바꿈", 1, 0, "accent"), N("rule", "길 선택", "다음 목적지", 0, 1), N("addr", "통과 허용", "포트·출발지", 1, 1), N("check", "앞문 대상", "상태 검사", 1, 2), N("back", "응답 길", "돌아오는 경로", 0, 2)],
        edges: [go("req", "app"), go("app", "addr"), go("addr", "rule"), go("rule", "back"), go("back", "check")],
        pulses: [ask("req", "app")],
        highlight: ["app", "back"],
      },
      takeaway: "**이름**에서 **응답 길**까지 첫 실패를 찾는다",
      narration: "네트워크 문제라는 말로는 고칠 설정을 못 정한다. 이름, 길 선택, 통과 허용, 앞문 대상, 응답 길을 같은 요청으로 따라간다.",
      mentions: ["이름", "길 선택", "통과 허용", "응답 길"],
    },
  ],
};


/* #black-box */
export const CNET_GATES_SHORT: ShortExplainerSpec = {
  id: "cnet-gates",
  tag: "2절 네 관문",
  question: "무엇이 요청을 막을까?",
  scenes: [
    {
      label: "이름",
      title: "이름을 입력하면 먼저 주소를 찾는다",
      subtitle: "첫 관문",
      diagram: { nodes: [N("user", "사용자", "이름 입력", 0, 0, "accent"), N("name", "이름 찾기", "주소 돌려줌", 1, 0), N("addr", "IP 주소", "패킷 목적지", 1, 1, "store")], edges: [go("user", "name"), go("name", "addr")], pulses: [ask("user", "name")], highlight: ["name", "addr"] },
      takeaway: "**이름 찾기**가 패킷의 목적지 주소를 정한다",
      narration: "사용자가 이름을 입력하면 이름 찾기가 먼저 그 이름의 IP 주소를 돌려준다.",
      mentions: ["이름 찾기", "IP 주소"],
    },
    {
      label: "길·문",
      title: "길을 고른 뒤 문지기가 포트와 출발지를 본다",
      subtitle: "둘째·셋째",
      diagram: { nodes: [N("user", "사용자", "이름 입력", 0, 0, "accent"), N("name", "이름 찾기", "주소 돌려줌", 1, 0), N("addr", "IP 주소", "패킷 목적지", 1, 1, "store"), N("path", "길 고르기", "가장 잘 맞음", 0, 1), N("gate", "문지기", "포트·출발지", 0, 2)], edges: [go("user", "name"), go("name", "addr"), go("addr", "path"), go("path", "gate")], pulses: [ask("addr", "path")], highlight: ["path", "gate"] },
      takeaway: "**길 고르기** 다음에 **문지기**가 검사한다",
      narration: "목적지 주소와 가장 잘 맞는 길을 고르고, 경계마다 문지기가 포트와 출발지를 검사한다.",
      mentions: ["길", "문지기", "포트", "출발지"],
    },
    {
      label: "앞문",
      title: "앞문은 살아 있는 실행 자원에 요청을 나눈다",
      subtitle: "넷째",
      diagram: { nodes: [N("user", "사용자", "이름 입력", 0, 0, "accent"), N("name", "이름 찾기", "주소 돌려줌", 1, 0), N("addr", "IP 주소", "패킷 목적지", 1, 1, "store"), N("path", "길 고르기", "가장 잘 맞음", 0, 1), N("gate", "문지기", "포트·출발지", 0, 2), N("front", "앞문", "요청 나눔", 1, 2), N("back", "실행 자원", "살아 있는 곳", 1, 3, "store")], edges: [go("user", "name"), go("name", "addr"), go("addr", "path"), go("path", "gate"), go("gate", "front"), go("front", "back")], pulses: [ask("front", "back")], highlight: ["front", "back"] },
      takeaway: "**앞문**이 **실행 자원** 가운데 살아 있는 곳으로 보낸다",
      narration: "마지막으로 앞문이 살아 있는 실행 자원을 골라 요청을 나눠 보낸다.",
      mentions: ["앞문", "실행 자원"],
    },
    {
      label: "출구",
      title: "밖으로 나가는 길과 들어오는 길은 다르다",
      subtitle: "방향",
      diagram: { nodes: [N("user", "사용자", "이름 입력", 0, 0, "accent"), N("name", "이름 찾기", "주소 돌려줌", 1, 0), N("addr", "IP 주소", "패킷 목적지", 1, 1, "store"), N("path", "길 고르기", "가장 잘 맞음", 0, 1), N("gate", "문지기", "포트·출발지", 0, 2), N("front", "앞문", "요청 나눔", 1, 2), N("back", "실행 자원", "살아 있는 곳", 1, 3, "store"), N("out", "바깥", "업데이트", 0, 3, "accent")], edges: [go("user", "name"), go("name", "addr"), go("addr", "path"), go("path", "gate"), go("gate", "front"), go("front", "back"), go("back", "out")], pulses: [ask("back", "out")], highlight: ["out"] },
      takeaway: "**바깥**으로 나갈 수 있어도 직접 들어올 수 있는 것은 아니다",
      narration: "사설 자원이 업데이트를 받으러 바깥으로 나가는 길은, 외부 사용자가 안으로 들어오는 길과 별개다. 나갈 수 있다고 인터넷에서 직접 들어올 수 있는 것은 아니다.",
      mentions: ["바깥", "업데이트"],
    },
  ],
};

/* #case */
export const CNET_SPLIT_SHORT: ShortExplainerSpec = {
  id: "cnet-split",
  tag: "3절 주소 나누기",
  question: "256개를 어떻게 나눌까?",
  scenes: [
    {
      label: "256개",
      title: "/24는 앞 24비트를 고정하고 8비트를 쓴다",
      subtitle: "설명용 가정",
      diagram: { nodes: [N("net", "10.0.0.0/24", "주소 256개", 0, 0, "accent"), N("fixed", "앞 24비트", "고정", 1, 0, "muted"), N("bits", "남은 8비트", "2⁸ = 256개", 1, 1)], edges: [go("net", "fixed"), go("fixed", "bits")], highlight: ["bits"] },
      takeaway: "**10.0.0.0/24**는 **256개** 주소다",
      narration: "(가정) 10.0.0.0/24는 10.0.0.0부터 10.0.0.255까지 256개 주소를 가진 망이다. 앞 24비트를 고정하고 남은 8비트를 쓴다.",
      mentions: ["10.0.0.0/24", "256개", "남은 8비트"],
    },
    {
      label: "두 구역",
      title: "앞 128개는 앞문, 뒤 128개는 앱과 DB",
      subtitle: "128 + 128",
      diagram: { nodes: [N("net", "10.0.0.0/24", "주소 256개", 0, 0, "accent"), N("fixed", "앞 24비트", "고정", 1, 0, "muted"), N("bits", "남은 8비트", "2⁸ = 256개", 1, 1), N("front", "앞 128개", "앞문·중계", 0, 2, "accent"), N("back", "뒤 128개", "앱·DB", 1, 2, "store")], edges: [go("net", "fixed"), go("fixed", "bits"), go("bits", "back")], highlight: ["front", "back"] },
      takeaway: "**앞 128개**는 외부 요청, **뒤 128개**는 앱과 데이터다",
      narration: "앞의 128개는 외부 요청을 받는 앞문과 중계 장치에, 뒤의 128개는 애플리케이션과 데이터베이스에 쓴다.",
      mentions: ["앞 128개", "뒤 128개"],
    },
    {
      label: "차단",
      title: "외부 사용자는 뒤 구역으로 직접 못 들어온다",
      subtitle: "앞문을 거친다",
      diagram: { nodes: [N("net", "10.0.0.0/24", "주소 256개", 0, 0, "accent"), N("fixed", "앞 24비트", "고정", 1, 0, "muted"), N("bits", "남은 8비트", "2⁸ = 256개", 1, 1), N("front", "앞 128개", "앞문·중계", 0, 2, "accent"), N("back", "뒤 128개", "앱·DB", 1, 2, "store"), N("user", "외부 사용자", "앞문으로만", 0, 3)], edges: [go("net", "fixed"), go("fixed", "bits"), go("bits", "back"), go("front", "back"), go("user", "front")], pulses: [ask("user", "front")], highlight: ["user"] },
      takeaway: "**외부 사용자**는 앞 구역을 거쳐야 한다",
      narration: "외부 사용자가 뒤쪽 주소로 직접 들어오지 못하게 한다.",
      mentions: ["외부 사용자"],
    },
    {
      label: "단서",
      title: "공개 여부는 이름이 아니라 조합이 정한다",
      subtitle: "실제로는 여유도 따짐",
      diagram: { nodes: [N("net", "10.0.0.0/24", "주소 256개", 0, 0, "accent"), N("fixed", "앞 24비트", "고정", 1, 0, "muted"), N("bits", "남은 8비트", "2⁸ = 256개", 1, 1), N("front", "앞 128개", "앞문·중계", 0, 2, "accent"), N("back", "뒤 128개", "앱·DB", 1, 2, "store"), N("user", "외부 사용자", "앞문으로만", 0, 3), N("open", "공개 여부", "경로·IP·규칙", 1, 3, "accent")], edges: [go("net", "fixed"), go("fixed", "bits"), go("bits", "back"), go("front", "back"), go("user", "front")], highlight: ["open"] },
      takeaway: "**경로·공인 주소·허용 규칙**이 **공개 여부**를 정한다",
      narration: "주소 수는 설명용 가정이고 실제로는 예약 주소와 확장 여유를 따져야 한다. 공개 여부는 자원 이름이 아니라 경로, 공인 주소(IP), 허용 규칙의 조합이 정한다.",
      mentions: ["공개 여부", "경로", "IP", "규칙"],
    },
  ],
};

/* #names */
export const CNET_NAMES_SHORT: ShortExplainerSpec = {
  id: "cnet-names",
  tag: "6절 이름",
  question: "역할에 어떤 이름이 붙나?",
  scenes: [
    {
      label: "공간",
      title: "격리된 주소 공간과 그 안의 구획",
      subtitle: "AWS·Azure",
      diagram: { nodes: [N("net", "VPC·VNet", "격리된 공간", 0, 0, "accent"), N("range", "주소 범위", "10.0.0.0/24", 1, 0, "muted"), N("sub", "서브넷", "주소 구획", 1, 1)], edges: [go("net", "range"), go("range", "sub")], highlight: ["net", "sub"] },
      takeaway: "**VPC·VNet** 안을 **서브넷**으로 나눈다",
      narration: "격리된 가상 주소 공간은 AWS에서 VPC, Azure에서 VNet이고 그 안의 구획이 서브넷이다.",
      mentions: ["VPC", "VNet", "서브넷"],
    },
    {
      label: "길·이름",
      title: "경로표는 다음 목적지, DNS는 이름을 맡는다",
      subtitle: "두 이름",
      diagram: { nodes: [N("net", "VPC·VNet", "격리된 공간", 0, 0, "accent"), N("range", "주소 범위", "10.0.0.0/24", 1, 0, "muted"), N("sub", "서브넷", "주소 구획", 1, 1), N("route", "경로표", "Route Table", 0, 1), N("dns", "DNS", "이름→주소", 0, 2)], edges: [go("net", "range"), go("range", "sub"), go("sub", "route"), go("route", "dns")], highlight: ["route", "dns"] },
      takeaway: "**경로표**는 길, **DNS**는 이름을 주소로 바꾼다",
      narration: "다음 목적지를 고르는 규칙이 경로표(Route Table)이고, 이름을 주소로 바꾸는 체계가 DNS다.",
      mentions: ["경로표", "DNS", "Route Table"],
    },
    {
      label: "앞문",
      title: "앞문은 부하 분산 장치라 부른다",
      subtitle: "Load Balancer",
      diagram: { nodes: [N("net", "VPC·VNet", "격리된 공간", 0, 0, "accent"), N("range", "주소 범위", "10.0.0.0/24", 1, 0, "muted"), N("sub", "서브넷", "주소 구획", 1, 1), N("route", "경로표", "Route Table", 0, 1), N("dns", "DNS", "이름→주소", 0, 2), N("front", "부하 분산", "Load Balancer", 1, 2), N("run", "실행 자원", "여러 대", 1, 3, "store")], edges: [go("net", "range"), go("range", "sub"), go("sub", "route"), go("route", "dns"), go("front", "run")], pulses: [ask("front", "run")], highlight: ["front", "run"] },
      takeaway: "**부하 분산** 장치가 여러 **실행 자원**에 요청을 나눈다",
      narration: "여러 실행 자원으로 요청을 나누는 앞문이 부하 분산 장치(Load Balancer)다.",
      mentions: ["부하 분산", "실행 자원", "Load Balancer"],
    },
    {
      label: "규칙",
      title: "SG·NSG는 상태를 기억하고 NACL은 따로 본다",
      subtitle: "세 규칙",
      diagram: { nodes: [N("net", "VPC·VNet", "격리된 공간", 0, 0), N("nacl", "NACL", "양방향 따로", 1, 0, "warn"), N("sub", "서브넷", "주소 구획", 1, 1), N("route", "경로표", "Route Table", 0, 1), N("dns", "DNS", "이름→주소", 0, 2), N("front", "부하 분산", "Load Balancer", 1, 2), N("run", "실행 자원", "여러 대", 1, 3, "store"), N("sg", "SG·NSG", "상태 기억", 0, 3, "accent")], edges: [go("sub", "route"), go("route", "dns"), go("front", "run")], highlight: ["sg", "nacl"] },
      takeaway: "**SG·NSG**는 상태를 기억하고 **NACL**은 양방향을 따로 본다",
      narration: "AWS의 Security Group(SG)은 연결 상태를 기억하고 Network ACL(NACL)은 서브넷 경계에서 양방향 규칙을 따로 본다. Azure의 NSG는 상태를 기억하는 규칙이다.",
      mentions: ["SG", "NACL", "NSG"],
    },
  ],
};

/* #mechanism */
export const CNET_TRACE_SHORT: ShortExplainerSpec = {
  id: "cnet-trace",
  tag: "7절 추적",
  question: "첫 막힌 곳은 어디인가?",
  scenes: [
    {
      label: "DNS",
      title: "DNS가 기대한 공개 앞문 주소를 주는가",
      subtitle: "① 바깥부터",
      diagram: { nodes: [N("req", "443 요청", "브라우저", 0, 0, "accent"), N("dns", "DNS", "① 주소 확인", 1, 0), N("front", "공개 앞문", "기대한 주소", 1, 1)], edges: [go("req", "dns"), go("dns", "front")], pulses: [ask("req", "dns")], highlight: ["dns"] },
      takeaway: "**DNS** 응답부터 확인한다",
      narration: "먼저 DNS가 기대한 공개 앞문의 주소를 돌려주는지 본다.",
      mentions: ["DNS", "공개 앞문"],
    },
    {
      label: "앞문",
      title: "앞문까지 오는 길과 443, 그리고 상태 검사",
      subtitle: "② ③",
      diagram: { nodes: [N("req", "443 요청", "브라우저", 0, 0, "accent"), N("dns", "DNS", "① 주소 확인", 1, 0), N("front", "공개 앞문", "기대한 주소", 1, 1), N("path", "경로·443", "② 오는 길", 0, 1), N("check", "상태 검사", "③ 앱 정상?", 0, 2)], edges: [go("req", "dns"), go("dns", "front"), go("path", "front"), go("path", "check")], pulses: [ask("path", "front")], highlight: ["path", "check"] },
      takeaway: "**경로·443**을 본 뒤 **상태 검사**를 본다",
      narration: "앞문까지 오는 경로와 443 허용(경로·443)을 보고, 앞문의 상태 검사가 앱을 정상으로 보는지 확인한다.",
      mentions: ["경로", "443", "상태 검사"],
    },
    {
      label: "안쪽",
      title: "앱에서 DB로 가는 사설 주소와 포트를 본다",
      subtitle: "④ 안쪽",
      diagram: { nodes: [N("req", "443 요청", "브라우저", 0, 0, "accent"), N("dns", "DNS", "① 주소 확인", 1, 0), N("front", "공개 앞문", "기대한 주소", 1, 1), N("path", "경로·443", "② 오는 길", 0, 1), N("check", "상태 검사", "③ 앱 정상?", 0, 2), N("db", "앱→DB", "④ 사설 포트", 1, 2)], edges: [go("req", "dns"), go("dns", "front"), go("path", "front"), go("path", "check"), go("check", "db")], pulses: [ask("check", "db")], highlight: ["db"] },
      takeaway: "**앱→DB** 구간은 사설 주소와 포트를 본다",
      narration: "그다음 앱→DB 구간, 곧 애플리케이션에서 데이터베이스로 가는 사설 주소와 포트를 확인한다.",
      mentions: ["앱→DB", "사설"],
    },
    {
      label: "응답",
      title: "응답 경로까지 보고 첫 실패에서 멈춘다",
      subtitle: "⑤",
      diagram: { nodes: [N("req", "443 요청", "브라우저", 0, 0, "accent"), N("dns", "DNS", "① 주소 확인", 1, 0), N("front", "공개 앞문", "기대한 주소", 1, 1), N("path", "경로·443", "② 오는 길", 0, 1), N("check", "상태 검사", "③ 앱 정상?", 0, 2), N("db", "앱→DB", "④ 사설 포트", 1, 2), N("back", "응답 경로", "⑤ 돌아오나", 1, 3, "accent")], edges: [go("req", "dns"), go("dns", "front"), go("path", "front"), go("path", "check"), go("check", "db"), go("db", "back")], pulses: [ask("db", "back")], highlight: ["back"] },
      takeaway: "모두 열지 않고 **첫 실패** 관문만 고친다",
      narration: "응답 경로를 확인하고, 모든 규칙을 한꺼번에 열지 않고 처음 실패한 관문을 찾는다.",
      mentions: ["응답 경로"],
    },
  ],
};

/* #source */
export const CNET_AWS_SHORT: ShortExplainerSpec = {
  id: "cnet-aws",
  tag: "8절 AWS",
  question: "AWS 경로와 두 층은?",
  scenes: [
    {
      label: "경로표",
      title: "VPC 경로표가 목적지에 맞는 다음 대상을 고른다",
      subtitle: "길",
      diagram: { nodes: [N("pkt", "패킷", "목적지 주소", 0, 0, "accent"), N("route", "VPC 경로표", "다음 대상 고름", 1, 0), N("target", "다음 대상", "고른 결과", 1, 1, "store")], edges: [go("pkt", "route"), go("route", "target")], pulses: [ask("pkt", "route")], highlight: ["route"] },
      takeaway: "**VPC 경로표**가 다음 대상을 고른다",
      narration: "AWS VPC의 경로표는 목적지 주소에 맞는 다음 대상을 고른다.",
      mentions: ["VPC 경로표", "다음 대상"],
    },
    {
      label: "두 층",
      title: "SG는 인터페이스, NACL은 서브넷 경계",
      subtitle: "허용",
      diagram: { nodes: [N("pkt", "패킷", "목적지 주소", 0, 0, "accent"), N("route", "VPC 경로표", "다음 대상 고름", 1, 0), N("target", "다음 대상", "고른 결과", 1, 1, "store"), N("sg", "SG", "연결 기억", 0, 1, "accent"), N("nacl", "NACL", "양방향 평가", 0, 2, "accent")], edges: [go("pkt", "route"), go("route", "target"), go("sg", "nacl")], highlight: ["sg", "nacl"] },
      takeaway: "**SG**는 기억하고 **NACL**은 각각 평가한다",
      narration: "Security Group(SG)은 인스턴스나 네트워크 인터페이스 경계에서 연결 상태를 기억하고, Network ACL(NACL)은 서브넷 경계에서 들어오고 나가는 규칙을 각각 평가한다.",
      mentions: ["SG", "NACL"],
    },
    {
      label: "출구",
      title: "NAT Gateway는 나가는 길일 뿐 입구가 아니다",
      subtitle: "사설 서브넷",
      diagram: { nodes: [N("pkt", "패킷", "목적지 주소", 0, 0, "accent"), N("route", "VPC 경로표", "다음 대상 고름", 1, 0), N("target", "다음 대상", "고른 결과", 1, 1, "store"), N("sg", "SG", "연결 기억", 0, 1, "accent"), N("nacl", "NACL", "양방향 평가", 0, 2, "accent"), N("nat", "NAT Gateway", "나가기만", 1, 2, "accent"), N("net", "인터넷", "먼저 연결 ✕", 1, 3, "warn")], edges: [go("pkt", "route"), go("route", "target"), go("sg", "nacl"), go("target", "nat"), go("nat", "net")], pulses: [ask("target", "nat")], highlight: ["nat"] },
      takeaway: "**NAT Gateway**가 있어도 **인터넷**에서 먼저 연결할 입구는 없다",
      narration: "사설 서브넷의 자원이 인터넷으로 나가야 하면 NAT Gateway 같은 중계를 둘 수 있다. 인터넷에서 먼저 연결할 공개 입구가 생기는 것은 아니다.",
      mentions: ["NAT Gateway", "인터넷"],
    },
  ],
};

/* #comparison */
export const CNET_AZURE_SHORT: ShortExplainerSpec = {
  id: "cnet-azure",
  tag: "9절 Azure",
  question: "Azure에서는 무엇을 볼까?",
  scenes: [
    {
      label: "규칙",
      title: "NSG는 서브넷과 인터페이스에 걸릴 수 있다",
      subtitle: "겹치는 규칙",
      diagram: { nodes: [N("sub", "서브넷 NSG", "규칙", 0, 0), N("nic", "NIC NSG", "인터페이스", 1, 0), N("rules", "유효 규칙", "계산된 값", 0, 1, "accent")], edges: [go("sub", "rules"), go("nic", "rules")], highlight: ["rules"] },
      takeaway: "겹칠 때는 계산된 **유효 규칙**을 본다",
      narration: "서브넷과 네트워크 인터페이스(NIC)에 NSG 규칙이 함께 걸릴 수 있으므로, 인터페이스에 실제로 계산된 유효 규칙(유효 보안 규칙)을 본다.",
      mentions: ["NSG", "유효 규칙"],
    },
    {
      label: "경로",
      title: "시스템 경로와 사용자 경로를 합쳐 본다",
      subtitle: "유효 경로",
      diagram: { nodes: [N("sub", "서브넷 NSG", "규칙", 0, 0), N("nic", "NIC NSG", "인터페이스", 1, 0), N("rules", "유효 규칙", "계산된 값", 0, 1, "accent"), N("routes", "경로 합치기", "시스템+사용자", 1, 1), N("eff", "유효 경로", "합친 결과", 1, 2, "accent")], edges: [go("sub", "rules"), go("nic", "rules"), go("routes", "eff")], highlight: ["routes", "eff"] },
      takeaway: "**유효 경로**는 시스템 경로와 사용자 정의 경로의 합이다",
      narration: "사용자 정의 경로와 시스템 경로가 합쳐진 유효 경로도 함께 확인한다.",
      mentions: ["유효 경로"],
    },
    {
      label: "DNS",
      title: "사설 끝점은 사설 DNS와 짝이 맞아야 한다",
      subtitle: "PaaS 접속",
      diagram: { nodes: [N("sub", "서브넷 NSG", "규칙", 0, 0), N("nic", "NIC NSG", "인터페이스", 1, 0), N("rules", "유효 규칙", "계산된 값", 0, 1, "accent"), N("routes", "경로 합치기", "시스템+사용자", 1, 1), N("eff", "유효 경로", "합친 결과", 1, 2, "accent"), N("dns", "사설 DNS", "공개 주소 ✕", 0, 2, "accent"), N("pe", "사설 끝점", "사설 주소", 0, 3, "store")], edges: [go("sub", "rules"), go("nic", "rules"), go("routes", "eff"), go("dns", "pe")], pulses: [ask("dns", "pe")], highlight: ["dns", "pe"] },
      takeaway: "이름이 **공개 주소**면 의도한 사설 경로를 안 쓴다",
      narration: "PaaS 자원을 사설 끝점(Private Endpoint)으로 연결할 때는 사설 DNS 대응이 중요하다. 이름이 여전히 공개 주소를 가리키면 그 길을 쓰지 않는다. 이 대응이 일부 망에만 있으면 client마다 주소가 달라질 수 있다.",
      mentions: ["사설 끝점", "사설 DNS", "공개 주소"],
    },
  ],
};

/* #limits */
export const CNET_LIMITS_SHORT: ShortExplainerSpec = {
  id: "cnet-limits",
  tag: "10절 한계",
  question: "접속되면 끝일까?",
  scenes: [
    {
      label: "전부 개방",
      title: "0.0.0.0/0에 모든 포트를 열면 문제는 사라진다",
      subtitle: "대신 위험",
      diagram: { nodes: [N("open", "0.0.0.0/0", "모든 포트", 0, 0, "warn"), N("risk", "공격면", "커진다", 1, 0, "warn"), N("works", "접속 문제", "사라질 수 있음", 1, 1)], edges: [go("open", "risk"), go("risk", "works")], highlight: ["open", "risk"] },
      takeaway: "**0.0.0.0/0** 개방은 접속을 살려도 **공격면**을 키운다",
      narration: "0.0.0.0/0에서 모든 포트를 열면 접속 문제는 사라질 수 있지만 공격면이 커진다.",
      mentions: ["0.0.0.0/0", "공격면"],
    },
    {
      label: "원복",
      title: "잠시 넓힌 규칙은 원복 시각과 담당자를 남긴다",
      subtitle: "다시 좁히기",
      diagram: { nodes: [N("open", "0.0.0.0/0", "모든 포트", 0, 0, "warn"), N("risk", "공격면", "커진다", 1, 0, "warn"), N("works", "접속 문제", "사라질 수 있음", 1, 1), N("note", "원복 기록", "시각·담당자", 0, 1, "accent"), N("min", "최소 규칙", "출발지·포트", 0, 2, "store")], edges: [go("open", "risk"), go("risk", "works"), go("open", "note"), go("note", "min")], highlight: ["note", "min"] },
      takeaway: "**원복 기록**을 남기고 **최소 규칙**으로 좁힌다",
      narration: "진단하느라 잠시 넓힌 규칙도 원복 기록(원복 시각과 담당자)을 남기고 최소한의 출발지와 포트만 여는 최소 규칙으로 다시 좁힌다.",
      mentions: ["원복 기록", "최소 규칙"],
    },
    {
      label: "성능",
      title: "연결돼도 지연·손실은 별도 문제다",
      subtitle: "측정",
      diagram: { nodes: [N("open", "0.0.0.0/0", "모든 포트", 0, 0, "warn"), N("risk", "공격면", "커진다", 1, 0, "warn"), N("works", "접속 문제", "사라질 수 있음", 1, 1), N("note", "원복 기록", "시각·담당자", 0, 1, "accent"), N("min", "최소 규칙", "출발지·포트", 0, 2, "store"), N("perf", "지연·손실", "처리량·간격", 1, 2, "accent"), N("log", "로그·지표", "병목 측정", 1, 3, "store")], edges: [go("open", "risk"), go("risk", "works"), go("open", "note"), go("note", "min"), go("perf", "log")], highlight: ["perf", "log"] },
      takeaway: "**로그·지표**로 병목을 측정한다",
      narration: "지연, 처리량, 패킷 손실과 앞문의 상태 검사 간격이 요구 조건을 만족하는지는 별도로 흐름 로그와 지표를 보고 잰다.",
      mentions: ["지연", "손실", "지표"],
    },
  ],
};
