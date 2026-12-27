// 장면 1 overview, 2 black-box, 3 rule-order, 4 stateful, 5 session-table,
// 장면 6 asymmetric, 7 nat, 8 triage, 9 ha, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/firewall-policy-nat-ha. 장 흐름 "패킷의 길"의 방화벽 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 요청 하나(C0·R0)다. 왼쪽 칸은 방화벽이 패킷에 하는 일과 서버, 오른쪽 칸은 그때 쓰는 표와 다른 장비다.
 * 숫자(443, 51000 ↔ 443, 432,000초, 10.0.0.5:8443, 64,512개, 3.609초)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_packet-finds-path_contract.md
 */
const ZOOM = { path: ["Cloud", "패킷의 길", "방화벽"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, 0, 0, tone);
const RULES = (role: string, tone: Tone = "base") => N("rules", "규칙표", role, 1, 0, tone);
const POL = (role: string, tone: Tone = "base") => N("pol", "통과 판단", role, 0, 1, tone);
const SES = (role: string, tone: Tone = "store") => N("ses", "세션 표", role, 1, 1, tone);
const NAT = (role: string, tone: Tone = "base") => N("nat", "주소 변환", role, 0, 2, tone);
const FB = (role: string, tone: Tone = "warn") => N("fb", "방화벽 B", role, 1, 2, tone);
const SRV = (role: string, tone: Tone = "base") => N("srv", "안쪽 서버", role, 0, 3, tone);
const SPARE = (role: string, tone: Tone = "base") => N("spare", "대기 장비", role, 1, 3, tone);

const IN: ShortEdge = { from: "req", to: "pol" };
const LOOK: ShortEdge = { from: "rules", to: "pol" };
const MEMO: ShortEdge = { from: "pol", to: "ses" };
const CHANGE: ShortEdge = { from: "pol", to: "nat" };
const DELIVER: ShortEdge = { from: "nat", to: "srv" };
const OTHER: ShortEdge = { from: "srv", to: "fb", dashed: true };
const COPY: ShortEdge = { from: "ses", to: "spare", dashed: true };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-fw-allow",
  tag: "방화벽 글",
  question: "443을 열었는데 왜 안 될까?",
  scenes: [
    {
      label: "증상",
      title: "허용했다는데 접속은 계속 돈다",
      subtitle: "1절 · 허용은 한 칸",
      diagram: {
        nodes: [REQ("443 접속"), POL("443 허용")],
        edges: [IN],
        pulses: [ask("req", "pol")],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**443 허용**은 요청이 지나는 칸 하나를 통과했다는 뜻이다",
      narration: "요청 하나가 443 접속을 시도한다. 통과 판단에 443 허용이 있어도 뒤의 칸에서 막히면 브라우저는 계속 돈다.",
      mentions: ["요청 하나", "443 접속", "통과 판단", "443 허용"],
    },
    {
      label: "세 가지 일",
      title: "한 장비가 세 가지 일을 따로 한다",
      subtitle: "2절 · 판단, 기억, 변환",
      diagram: {
        nodes: [REQ("443 접속"), POL("보낼지 판단"), SES("연결 기억", "accent"), NAT("주소 고치기", "accent")],
        edges: [IN, MEMO, CHANGE],
        pulses: [ask("pol", "ses"), { ...ask("pol", "nat"), delay: 0.5 }],
        zoom: ZOOM,
        highlight: ["ses", "nat"],
      },
      takeaway: "**통과 판단**, **세션 표**, **주소 변환**은 서로를 대신하지 않는다",
      narration: "방화벽은 보낼지 판단하는 통과 판단, 연결 기억을 맡은 세션 표, 주소 고치기를 하는 주소 변환을 따로 둔다.",
      mentions: ["통과 판단", "세션 표", "주소 변환", "연결 기억", "주소 고치기"],
    },
    {
      label: "규칙 순서",
      title: "처음 맞은 줄에서 판단이 끝난다",
      subtitle: "3절 · 규칙 읽는 순서",
      diagram: {
        nodes: [REQ("443 접속"), POL("처음 맞은 줄", "accent"), SES("연결 기억"), NAT("주소 고치기"), RULES("위에서 아래로", "accent")],
        edges: [IN, MEMO, CHANGE, LOOK],
        pulses: [ask("rules", "pol")],
        zoom: ZOOM,
        highlight: ["rules", "pol"],
      },
      takeaway: "**규칙표**는 위에서 아래로 읽고 **처음 맞은 줄**에서 멈춘다",
      narration: "대부분의 방화벽은 규칙표를 위에서 아래로 맞춰 보고 처음 맞은 줄에서 끝낸다. 넓은 허용이 위에 있으면 아래의 좁은 거부는 읽히지 않는다.",
      mentions: ["규칙표", "위에서 아래로", "처음 맞은 줄"],
    },
    {
      label: "응답",
      title: "응답은 규칙 없이 기억을 보고 나간다",
      subtitle: "4절 · 상태 추적",
      diagram: {
        nodes: [REQ("443 접속"), POL("연결을 연다"), SES("51000↔443", "accent"), NAT("주소 고치기"), RULES("여는 방향만"), SRV("응답을 보냄", "accent")],
        edges: [IN, { ...MEMO, dir: "both" }, CHANGE, LOOK, DELIVER],
        pulses: [{ from: "srv", to: "nat", kind: "payload" }, { from: "nat", to: "pol", kind: "payload", delay: 0.5 }],
        zoom: ZOOM,
        highlight: ["ses", "srv"],
      },
      takeaway: "**세션 표**의 한 줄이 **안쪽 서버**의 응답을 통과시킨다",
      narration: "허용한 연결은 세션 표에 51000↔443 짝으로 남는다. 안쪽 서버의 응답은 나가는 규칙 없이 이 줄과 맞아 통과한다.",
      mentions: ["세션 표", "51000↔443", "안쪽 서버"],
    },
    {
      label: "표의 한계",
      title: "표의 줄은 시간이 지우고 크기에 끝이 있다",
      subtitle: "5절 · 만료와 가득 참",
      diagram: {
        nodes: [REQ("새 443 연결"), POL("연결을 연다"), SES("가득 차면 버림", "warn"), NAT("주소 고치기"), RULES("여는 방향만"), SRV("응답을 보냄")],
        edges: [IN, MEMO, CHANGE, LOOK, DELIVER],
        pulses: [ask("pol", "ses")],
        marks: [{ x: 222, y: 140, text: "TCP 432,000초", tone: "warn" }],
        zoom: ZOOM,
        highlight: ["ses"],
      },
      takeaway: "표가 가득 차면 **새 443 연결**만 줄을 못 만들고 버려진다",
      narration: "조용한 줄은 TCP 432,000초까지 남는다. 세션 표가 상한에 닿으면 열린 연결은 이어지고 새 443 연결은 가득 차면 버림이 된다.",
      mentions: ["TCP 432,000초", "세션 표", "새 443 연결", "가득 차면 버림"],
    },
    {
      label: "비대칭",
      title: "돌아오는 길이 다르면 B는 버린다",
      subtitle: "6절 · 비대칭 경로",
      diagram: {
        nodes: [REQ("SYN만 반복", "warn"), POL("방화벽 A"), SES("A에만 있음"), NAT("주소 고치기"), RULES("여는 방향만"), SRV("답이 B로", "accent"), FB("세션 없음", "warn")],
        edges: [IN, MEMO, CHANGE, LOOK, DELIVER, OTHER],
        pulses: [{ from: "srv", to: "fb", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["fb"],
      },
      takeaway: "첫 패킷을 못 본 **방화벽 B**는 **세션 없음**으로 버린다",
      narration: "세션 표의 줄은 방화벽 A에만 있음이라, 안쪽 서버의 답이 방화벽 B로 가면 B는 세션 없음으로 버리고 요청 하나는 SYN만 반복한다.",
      mentions: ["방화벽 A", "A에만 있음", "안쪽 서버", "방화벽 B", "세션 없음", "SYN만 반복", "세션 표", "요청 하나"],
    },
    {
      label: "주소 변환",
      title: "변환은 주소를 고칠 뿐 통과시키지 않는다",
      subtitle: "7절 · 변환과 포트 한도",
      diagram: {
        nodes: [REQ("443 접속"), POL("허용은 따로", "accent"), SES("연결 기억"), NAT("10.0.0.5:8443", "accent"), RULES("여는 방향만"), SRV("8443에서 대기")],
        edges: [IN, MEMO, CHANGE, LOOK, DELIVER],
        pulses: [ask("nat", "srv")],
        marks: [{ x: 222, y: 175, text: "포트 64,512개", tone: "warn" }],
        zoom: ZOOM,
        highlight: ["nat", "pol"],
      },
      takeaway: "**주소 변환**과 허용 규칙은 따로이고, 포트는 **64,512개**가 끝이다",
      narration: "주소 변환은 목적지를 10.0.0.5:8443으로 고치지만 허용은 따로 필요하다. 나갈 때 쓰는 포트 64,512개는 한 목적지의 동시 연결 상한이다.",
      mentions: ["주소 변환", "10.0.0.5:8443", "허용은 따로", "포트 64,512개"],
    },
    {
      label: "좁히기",
      title: "패킷이 지나는 순서대로 다섯 칸을 본다",
      subtitle: "8절 · 진단 순서",
      diagram: {
        nodes: [REQ("어디서 멈췄나", "warn"), POL("① 기록"), SES("② 변환 결과", "accent"), NAT("③ 돌아오는 길"), SRV("④ 듣기 ⑤ TLS")],
        edges: [IN, MEMO, CHANGE, DELIVER],
        pulses: [ask("req", "pol"), { ...ask("pol", "nat"), delay: 0.4 }, { ...ask("nat", "srv"), delay: 0.8 }],
        zoom: ZOOM,
        highlight: ["ses"],
      },
      takeaway: "**① 기록**부터 **④ 듣기 ⑤ TLS**까지 앞 칸을 확인하고 넘어간다",
      narration: "방화벽의 ① 기록, ② 변환 결과, ③ 돌아오는 길을 보고 서버의 ④ 듣기 ⑤ TLS를 차례로 확인한다. 세션 표의 한 줄이 둘째와 셋째를 함께 보여 준다.",
      mentions: ["① 기록", "② 변환 결과", "③ 돌아오는 길", "④ 듣기 ⑤ TLS", "세션 표"],
    },
    {
      label: "이중화",
      title: "장비가 죽으면 표를 복사했는지가 가른다",
      subtitle: "9절 · 전환",
      diagram: {
        nodes: [REQ("열린 연결"), POL("일하는 장비", "warn"), SES("복사해야 유지"), NAT("주소 고치기"), SRV("8443에서 대기"), SPARE("3.609초 뒤", "accent")],
        edges: [IN, MEMO, CHANGE, DELIVER, COPY],
        pulses: [{ from: "ses", to: "spare", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["spare", "ses"],
      },
      takeaway: "**대기 장비**가 넘겨받아도 **세션 표** 복사가 없으면 연결은 끊긴다",
      narration: "알림 1초, 우선순위 100이면 대기 장비는 3.609초 뒤 자리를 잇는다. 세션 표를 복사해야 유지되고, 아니면 열린 연결은 다시 맺는다.",
      mentions: ["대기 장비", "3.609초 뒤", "세션 표", "복사해야 유지", "열린 연결"],
    },
    {
      label: "한계",
      title: "숫자와 순서는 장비마다 다르다",
      subtitle: "10절 · 적용 범위",
      diagram: {
        nodes: [REQ("같은 요청"), POL("맞추는 방식", "warn"), SES("복사 범위", "warn"), NAT("처리 순서", "warn"), SRV("8443에서 대기"), SPARE("장비마다 확인")],
        edges: [IN, MEMO, CHANGE, DELIVER, COPY],
        zoom: ZOOM,
        highlight: ["pol", "nat"],
      },
      takeaway: "**맞추는 방식**, **처리 순서**, **복사 범위**는 설명서로 확인한다",
      narration: "Linux 예를 그대로 옮기지 않는다. 통과 판단의 맞추는 방식, 주소 변환의 처리 순서, 세션 표의 복사 범위는 장비마다 확인한다.",
      mentions: ["맞추는 방식", "처리 순서", "복사 범위", "장비마다 확인", "통과 판단", "주소 변환", "세션 표"],
    },
  ],
};
