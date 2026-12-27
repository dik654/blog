import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(Cloud 1권 1부 1장 책임과 권한, 요청 경로) 흐름. 부 층 1장 칸(C1·R0)의 확대라 zoom.origin이 그 상자 가운데(222, 25)다.
 * 장면 i ↔ 본문 글: 1.1 cloud-certification-roadmap-2026, 1.2 cloud-foundations-responsibility-regions,
 * 1.3 cloud-identity-access-hierarchy, 1.4 cloud-networking-request-path (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다. 계약: .ops-logs/flow_cloud_ch1_contract.md
 */
const ZOOM = { path: ["Cloud", "1권 서버", "책임과 경로"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const S1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s1", label: "학습 순서", role: "40시간 배분", x: C[1], y: R[0], tone });
const S2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s2", label: "책임과 용량", role: "담당·대수", x: C[1], y: R[1], tone });
const S3 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s3", label: "권한 판정", role: "허용·거절", x: C[0], y: R[1], tone });
const S4 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "s4", label: "요청 경로", role: "주소·길·허용", x: C[0], y: R[2], tone });

export const CLOUD_CHAPTER_CLOUD_REQUEST_BOUNDARIES_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-ch-boundaries",
  tag: "1장 책임과 경로",
  question: "요청은 무엇을 지나나?",
  scenes: [
    {
      label: "403",
      title: "사설 저장소 요청이 403으로 실패한다",
      subtitle: "어디부터 볼까",
      diagram: { nodes: [REQ("403 거절", "warn"), S1(), S2(), S3(), S4()], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**요청 하나**의 실패는 여러 경계를 나눠 봐야 좁혀진다",
      narration: "(가정) 사설 저장소를 읽는 요청 하나가 403으로 실패했다. 서비스 이름을 아는 것만으로는 주체, 정책 범위, 망 경로, 감사 로그 가운데 무엇부터 볼지 정할 수 없다.",
      mentions: ["요청 하나", "403"],
    },
    {
      label: "순서",
      title: "403 질문에서 거꾸로 40시간의 학습 순서를 만든다",
      subtitle: "1.1 · 학습 순서",
      diagram: {
        nodes: [REQ("판단할 질문"), S1("accent"), S2(), S3(), S4()],
        edges: [{ from: "req", to: "s1" }],
        pulses: [{ from: "req", to: "s1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s1"],
      },
      takeaway: "**학습 순서**는 목표 직무가 내리는 결정에서 거꾸로 정한다",
      narration: "(가정) 40시간이면 학습 순서를 공통 원리 10시간, 시험 범위 14시간, 실습 10시간, 모의 문제와 오답 6시간으로 나눈다. 공통 원리인 권한·망·실행·저장·복구가 다음 글부터 요청에 붙는다.",
      mentions: ["학습 순서", "40시간"],
    },
    {
      label: "책임",
      title: "요청이 닿을 자원의 담당과 대수를 정한다",
      subtitle: "1.2 · 책임과 용량",
      diagram: {
        nodes: [REQ("초당 80→260건"), S1(), S2("accent"), S3(), S4()],
        edges: [{ from: "s1", to: "s2" }],
        pulses: [{ from: "s1", to: "s2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s2"],
      },
      takeaway: "**책임과 용량**을 층과 피크에 맞춰 적는다",
      narration: "(가정) 서버 한 대가 초당 50건을 처리하면 평소 80건은 2대, 점심 260건은 6대가 필요하다. 책임과 용량을 함께 보며 데이터·계정·운영체제·물리 장비마다 누가 맡는지 적는다.",
      mentions: ["책임과 용량", "80", "260"],
    },
    {
      label: "권한",
      title: "주체·행동·대상·범위를 모아 허용할지 가른다",
      subtitle: "1.3 · 권한 판정",
      diagram: {
        nodes: [REQ("허용 또는 거절"), S1(), S2(), S3("accent"), S4()],
        edges: [{ from: "s2", to: "s3" }],
        pulses: [{ from: "s2", to: "s3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s3"],
      },
      takeaway: "**권한 판정**은 명시적 거부가 먼저, 허용이 없으면 거절이다",
      narration: "로그인에 성공해도 요청이 통과하는 것은 아니다. 권한 판정은 상위 정책의 범위 안에서 명시적 거부를 먼저 보고, 명시적 허용이 없으면 거절한 뒤 주체·행동·대상·결과를 감사 로그에 남긴다.",
      mentions: ["권한 판정", "거절"],
    },
    {
      label: "경로",
      title: "이름이 주소가 되고 길과 규칙을 지나 앱에 닿는다",
      subtitle: "1.4 · 요청 경로",
      diagram: {
        nodes: [REQ("443 요청"), S1(), S2(), S3(), S4("accent")],
        edges: [{ from: "s3", to: "s4" }],
        pulses: [{ from: "s3", to: "s4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["s4"],
      },
      takeaway: "**요청 경로**에서는 처음 막힌 관문 하나를 찾는다",
      narration: "(가정) 443 요청이 5초 뒤 timeout이 나면 요청 경로를 따라 DNS 주소, 경로표, 허용 규칙, 상태 검사, 응답 경로를 차례로 확인한다. 모든 규칙을 열지 않고 처음 실패한 관문만 고친다.",
      mentions: ["요청 경로", "443"],
    },
  ],
};
