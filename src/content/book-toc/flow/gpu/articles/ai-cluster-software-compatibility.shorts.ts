// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
/**
 * 글 머리 큰 그림: gpu/ai-cluster-software-compatibility. 장 층(chapter:requirements-to-bom)의 "버전 맞춤" 칸(C1·R1)을 확대한 그림이다.
 * 주인공 "요청 하나"(16노드 작업)는 장 층과 같은 자리(C0·R0)에 있다. 값은 모두 본문 값이며 15/16대·이미지 A/B는 (가정)이다.
 * 질문 하나: 열여섯 대가 같은 조합임을 무엇으로 증명할까?
 */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const ZOOM = { path: ["2권 추론", "장비 목록", "버전 맞춤"], origin: { x: 222, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gpu-compat",
  tag: "호환성 원장",
  question: "16대가 같은 조합일까?",
  scenes: [
    {
      label: "멈춤",
      title: "15대는 통과했는데 한 대에서 작업이 멈춘다",
      subtitle: "1절 · 같은 컨테이너, 다른 결과",
      diagram: {
        nodes: [
          N("req", "요청 하나", "16노드 작업", C[0], R[0], "accent"),
          N("n15", "15대", "통과", C[0], R[1], "base"),
          N("n1", "마지막 1대", "멈춤", C[1], R[1], "warn"),
        ],
        edges: [{ from: "req", to: "n15" }, { from: "req", to: "n1" }],
        pulses: [{ from: "req", to: "n1", kind: "payload" }], zoom: ZOOM,
        highlight: ["n15", "n1"],
      },
      takeaway: "**마지막 1대**의 조합이 다르면 작업 전체가 멈춘다",
      narration: "요청 하나를 맡은 16노드 작업에 같은 이미지를 배포했다. 15대는 통과했지만 마지막 1대가 커널과 NIC 펌웨어 조합이 달라 통신을 시작하지 못한다(가정).",
      mentions: ["요청 하나", "15대", "마지막 1대"],
    },
    {
      label: "두 경로",
      title: "컨테이너 아래에서 길이 둘로 갈라진다",
      subtitle: "2절 · 계산과 통신",
      diagram: {
        nodes: [
          N("req", "요청 하나", "16노드 작업", C[0], R[0], "accent"),
          N("calc", "계산 경로", "GPU 드라이버", C[0], R[1], "base"),
          N("net", "통신 경로", "NIC 펌웨어", C[1], R[1], "base"),
        ],
        edges: [{ from: "req", to: "calc" }, { from: "req", to: "net" }],
        pulses: [{ from: "req", to: "net", kind: "payload" }], zoom: ZOOM,
        highlight: ["calc", "net"],
      },
      takeaway: "**계산 경로**와 **통신 경로**는 서로 다른 드라이버를 지난다",
      narration: "요청 하나를 처리하는 작업은 계산 경로로 GPU 드라이버를 지나고, 통신 경로로 NIC 펌웨어를 지난다. 두 길은 운영체제와 커널만 함께 쓴다.",
      mentions: ["요청 하나", "계산 경로", "통신 경로"],
    },
    {
      label: "한 대 차이",
      title: "93.75% 성공으로는 작업이 뜨지 않는다",
      subtitle: "3절 · 16대가 같아야 한다",
      diagram: {
        nodes: [
          N("req", "요청 하나", "16노드 작업", C[0], R[0], "accent"),
          N("n15", "15대", "이미지 A", C[0], R[1], "base"),
          N("n1", "1대", "이미지 B", C[1], R[1], "warn"),
          N("rate", "배포 성공률", "93.75%", C[1], R[2], "warn"),
        ],
        edges: [{ from: "req", to: "n15" }, { from: "req", to: "n1" }, { from: "n1", to: "rate" }],
        pulses: [{ from: "n1", to: "rate", kind: "payload" }], zoom: ZOOM,
        highlight: ["rate"],
      },
      takeaway: "**배포 성공률** 93.75%는 문턱이 아니다",
      narration: "15대가 이미지 A이고 1대만 이미지 B라면 배포 성공률은 15/16, 곧 93.75%다. 한 작업의 최소 단위가 16노드라서 요청 하나를 맡은 작업은 16/16이 통과해야 뜬다(가정).",
      mentions: ["요청 하나", "1대", "15대", "배포 성공률"],
    },
    {
      label: "바꾸는 층",
      title: "바꾸기 쉬운 층과 묶어 바꾸는 층이 있다",
      subtitle: "4절 · 컨테이너와 호스트",
      diagram: {
        nodes: [
          N("req", "요청 하나", "16노드 작업", C[0], R[0], "accent"),
          N("box", "컨테이너", "앱·패키지", C[0], R[1], "base"),
          N("host", "호스트 층", "커널·펌웨어", C[1], R[1], "accent"),
        ],
        edges: [{ from: "req", to: "box" }, { from: "box", to: "host" }],
        pulses: [{ from: "box", to: "host", kind: "payload" }], zoom: ZOOM,
        highlight: ["host"],
      },
      takeaway: "**호스트 층**은 점검 창과 rollback 이미지가 필요하다",
      narration: "요청 하나가 쓰는 앱과 Python 패키지는 컨테이너로 비교적 자주 바꾼다. 커널·드라이버·펌웨어가 있는 호스트 층은 재부팅과 rollback 이미지를 함께 준비해야 한다.",
      mentions: ["요청 하나", "컨테이너", "호스트 층"],
    },
    {
      label: "호환 명세",
      title: "image digest 하나로는 모자란다",
      subtitle: "5절 · 컨테이너가 못 담는 것",
      diagram: {
        nodes: [
          N("req", "요청 하나", "16노드 작업", C[0], R[0], "accent"),
          N("box", "컨테이너", "image digest", C[0], R[1], "base"),
          N("host", "호스트 층", "드라이버·NIC", C[1], R[1], "base"),
          N("comb", "호환 명세", "둘을 묶음", C[0], R[2], "store"),
        ],
        edges: [{ from: "req", to: "box" }, { from: "box", to: "comb" }, { from: "host", to: "comb" }],
        pulses: [{ from: "host", to: "comb", kind: "payload" }], zoom: ZOOM,
        highlight: ["comb"],
      },
      takeaway: "**호환 명세**는 컨테이너와 호스트를 함께 묶는다",
      narration: "컨테이너의 image digest를 고정해도 GPU 드라이버와 NIC 모듈은 호스트 층에 남는다. 그래서 요청 하나를 재현하려면 둘을 묶은 호환 명세를 남긴다.",
      mentions: ["요청 하나", "컨테이너", "호스트 층", "호환 명세"],
    },
    {
      label: "세 이름",
      title: "섞이는 이름을 경로의 자리로 가른다",
      subtitle: "6절 · NCCL과 DOCA-OFED",
      diagram: {
        nodes: [
          N("req", "요청 하나", "16노드 작업", C[0], R[0], "accent"),
          N("nccl", "NCCL", "집단 연산", C[1], R[0], "accent"),
          N("ofed", "DOCA-OFED", "드라이버·도구", C[1], R[1], "accent"),
          N("comb", "호환 명세", "버전까지 기록", C[0], R[2], "store"),
        ],
        edges: [{ from: "req", to: "nccl" }, { from: "nccl", to: "ofed" }, { from: "ofed", to: "comb" }],
        pulses: [{ from: "ofed", to: "comb", kind: "payload" }], zoom: ZOOM,
        highlight: ["nccl", "ofed"],
      },
      takeaway: "**NCCL**은 스케줄러가 아니라 집단 통신 라이브러리다",
      narration: "요청 하나를 맡은 작업의 합계·복사 같은 집단 연산은 NCCL이 경로를 고르고, 그 아래 RDMA 드라이버·도구는 DOCA-OFED가 맡는다. 호환 명세에는 배포판과 버전까지 적는다.",
      mentions: ["요청 하나", "NCCL", "DOCA-OFED", "호환 명세"],
    },
    {
      label: "원장 검증",
      title: "명세를 원장 한 행으로 만들어 넓힌다",
      subtitle: "7절 · canary부터 16대까지",
      diagram: {
        nodes: [
          N("req", "요청 하나", "16노드 작업", C[0], R[0], "accent"),
          N("row", "원장 한 행", "기준 조합", C[0], R[1], "store"),
          N("can", "canary 1대", "여섯 시험", C[1], R[1], "base"),
          N("all", "16대", "같은 시험", C[1], R[2], "accent"),
        ],
        edges: [{ from: "req", to: "row" }, { from: "row", to: "can" }, { from: "can", to: "all" }],
        pulses: [{ from: "can", to: "all", kind: "payload" }], zoom: ZOOM,
        highlight: ["row", "can", "all"],
      },
      takeaway: "**canary 1대**에서 처음 어긋난 층을 먼저 찾는다",
      narration: "원장 한 행에 기준 조합을 적고 canary 1대에서 재부팅부터 집단 통신까지 차례로 시험한다. 통과하면 작은 작업 묶음을 거쳐 16대로 넓히고, 그 뒤에야 요청 하나를 맡긴다.",
      mentions: ["원장 한 행", "canary 1대", "16대", "요청 하나"],
    },
    {
      label: "release 행",
      title: "같은 문서에서도 두 값이 다르다",
      subtitle: "8절 · DGX OS 7.6.0",
      diagram: {
        nodes: [
          N("req", "요청 하나", "16노드 작업", C[0], R[0], "accent"),
          N("rel", "7.6.0 행", "580.178.04", C[0], R[1], "store"),
          N("cur", "현재 저장소", "580.196.07", C[1], R[1], "warn"),
          N("row", "원장 한 행", "확인일·ID", C[0], R[2], "base"),
        ],
        edges: [{ from: "req", to: "rel" }, { from: "rel", to: "row" }, { from: "cur", to: "row" }],
        pulses: [{ from: "cur", to: "row", kind: "payload" }], zoom: ZOOM,
        highlight: ["rel", "cur"],
      },
      takeaway: "**7.6.0 행**은 고정되고 **현재 저장소**는 움직인다",
      narration: "2026-09-14 공개된 7.6.0 행의 GPU driver는 580.178.04이고, 2026-11-02에 본 현재 저장소는 580.196.07이다. 요청 하나를 돌릴 조합은 원장 한 행에 확인일과 release ID를 함께 적는다.",
      mentions: ["7.6.0 행", "현재 저장소", "원장 한 행", "요청 하나"],
    },
    {
      label: "profile",
      title: "DOCA는 필요한 만큼만 설치한다",
      subtitle: "9절 · profile 고르기",
      diagram: {
        nodes: [
          N("req", "요청 하나", "16노드 작업", C[0], R[0], "accent"),
          N("need", "필요한 기능", "ConnectX RDMA", C[0], R[1], "base"),
          N("p1", "doca-ofed", "드라이버·도구", C[1], R[1], "accent"),
          N("p2", "doca-roce", "RoCE만", C[1], R[2], "base"),
        ],
        edges: [{ from: "req", to: "need" }, { from: "need", to: "p1" }, { from: "need", to: "p2" }],
        pulses: [{ from: "need", to: "p2", kind: "payload" }], zoom: ZOOM,
        highlight: ["p1", "p2"],
      },
      takeaway: "**필요한 기능**을 먼저 정하고 가장 작은 profile을 고른다",
      narration: "요청 하나를 맡은 노드에 필요한 기능이 ConnectX RDMA 드라이버·도구뿐이면 doca-ofed, RoCE만이면 doca-roce를 본다. 더 넓은 기능은 다른 profile에서 확인한다.",
      mentions: ["요청 하나", "필요한 기능", "doca-ofed", "doca-roce"],
    },
    {
      label: "현장 시험",
      title: "원장을 통과해도 시험은 남는다",
      subtitle: "10절 · 호환성 표의 한계",
      diagram: {
        nodes: [
          N("req", "요청 하나", "16노드 작업", C[0], R[0], "accent"),
          N("row", "원장 한 행", "시작 조건", C[0], R[1], "muted"),
          N("test", "현장 시험", "실제 모델로", C[1], R[1], "accent"),
          N("long", "장시간 안정", "성능·정확성", C[1], R[2], "accent"),
        ],
        edges: [{ from: "req", to: "row" }, { from: "row", to: "test" }, { from: "test", to: "long" }],
        pulses: [{ from: "test", to: "long", kind: "payload" }], zoom: ZOOM,
        highlight: ["test", "long"],
      },
      takeaway: "**원장 한 행**은 시작 조건일 뿐 **현장 시험**을 대신하지 않는다",
      narration: "원장 한 행을 통과한 뒤에도 현장 시험에서 실제 모델·메시지 크기·토폴로지로 정확성, 성능, 장시간 안정을 재야 요청 하나를 믿고 맡길 수 있다.",
      mentions: ["원장 한 행", "현장 시험", "장시간 안정", "요청 하나"],
    },
  ],
};
