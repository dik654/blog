// 절 머리 그림(overview·hash-tricks 일부는 기존 쇼츠). 숫자는 본문의 가정 값과 당사자 측정값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const ECMP_FEW_HEAD: ShortExplainerSpec = {
  id: "ecmp-few",
  tag: "큰 흐름",
  question: "왜 해시가 빗나갈까?",
  scenes: [
    {
      label: "일반",
      title: "흐름이 수백만이면 해시가 고르다",
      subtitle: "클라우드 서비스",
      diagram: {
        nodes: [N("n0", "흐름 수백만", "작음", C[0], R[0]), N("n1", "고른 링크", "20% 아래", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**흐름 수백만**은 **고른 링크**를 만든다",
      narration: "일반 서비스는 흐름 수백만 개가 작아서 해시가 고른 링크를 만든다.",
      mentions: ["흐름 수백만", "고른 링크"],
    },
    {
      label: "학습",
      title: "GPU 연결은 수십~수백 개뿐이다",
      subtitle: "코끼리 흐름",
      diagram: {
        nodes: [N("n0", "흐름 수십", "400G 순간", C[0], R[0], "warn"), N("n1", "겹침", "곧 넘침", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**흐름 수십**은 한두 번만 겹쳐도 넘친다",
      narration: "학습 GPU는 흐름 수십~수백 개로 400G를 순간 채워 겹침 한두 번이 곧 넘침이 된다.",
      mentions: ["흐름 수십", "겹침"],
    },
    {
      label: "층",
      title: "3단 Clos는 같은 해시를 세 번 쓴다",
      subtitle: "해시 양극화",
      diagram: {
        nodes: [N("n0", "겹침", "층마다", C[1], R[0]), N("n1", "해시 양극화", "쏠림 누적", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "층마다 **겹침**이 겹쳐 **해시 양극화**가 된다",
      narration: "ToR, 집선, 코어가 같은 다섯 칸을 해시해 겹침이 누적되는 것이 해시 양극화다.",
      mentions: ["겹침", "해시 양극화"],
    },
  ],
};

export const ECMP_DICE_HEAD: ShortExplainerSpec = {
  id: "ecmp-dice",
  tag: "흐름 8개",
  question: "몇 개가 한 링크에 몰릴까?",
  scenes: [
    {
      label: "던지기",
      title: "흐름 8개를 링크 4개에 던진다",
      subtitle: "같은 확률",
      diagram: {
        nodes: [N("n0", "흐름 8개", "400G", C[0], R[0]), N("n1", "링크 4개", "800G씩", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "올라가는 용량과 총량은 **1:1**이다",
      narration: "흐름 8개와 링크 4개는 총량이 3,200G로 같아 1:1이며 둘씩 나뉠 때만 모두 400G를 쓴다.",
      mentions: ["흐름 8개", "링크 4개"],
    },
    {
      label: "드묾",
      title: "정확히 둘씩은 3.85%뿐이다",
      subtitle: "2,520 ÷ 65,536",
      diagram: {
        nodes: [N("n0", "흐름 8개", "400G", C[0], R[0]), N("n1", "링크 4개", "800G씩", C[1], R[0]), N("n2", "2·2·2·2", "약 3.85%", C[0], R[1], "accent")],
        edges: [{ from: "n1", to: "n2" }],
        pulses: [{ from: "n1", to: "n2", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**2·2·2·2**는 약 3.85%의 운이다",
      narration: "흐름 8개가 링크 4개에 정확히 2·2·2·2로 나뉠 확률은 약 3.85%다.",
      mentions: ["흐름 8개", "링크 4개", "2·2·2·2"],
    },
    {
      label: "흔함",
      title: "3개가 몰릴 확률이 51.3%다",
      subtitle: "빈 링크 37.7%",
      diagram: {
        nodes: [N("n0", "2·2·2·2", "약 3.85%", C[0], R[1], "muted"), N("n1", "최대 3개", "51.3%", C[1], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**최대 3개**가 가장 흔한 결과다",
      narration: "2·2·2·2보다 최대 3개가 51.3%로 흔하고 4개도 34.0%다.",
      mentions: ["2·2·2·2", "최대 3개"],
    },
  ],
};

export const ECMP_WIRE_HEAD: ShortExplainerSpec = {
  id: "ecmp-wire",
  tag: "올라갈 일",
  question: "해시 전에 무엇을 할까?",
  scenes: [
    {
      label: "배선",
      title: "번호가 같은 NIC는 같은 리프",
      subtitle: "레일",
      diagram: {
        nodes: [N("n0", "같은 번호", "GPU 쌍", C[0], R[0]), N("n1", "같은 리프", "올라감 0", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**같은 리프** 안이면 해시가 없다",
      narration: "같은 번호의 NIC를 같은 리프에 꽂으면 같은 리프 안에서 끝난다.",
      mentions: ["같은 리프", "같은 번호"],
    },
    {
      label: "배치",
      title: "한 작업은 가깝게 모은다",
      subtitle: "스케줄러",
      diagram: {
        nodes: [N("n0", "같은 리프", "올라감 0", C[1], R[0]), N("n1", "작업 모으기", "흩으면 되살아남", C[1], R[1], "accent")],
        edges: [{ from: "n1", to: "n0" }],
        pulses: [{ from: "n1", to: "n0", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**작업 모으기**가 깨지면 올라갈 일이 돌아온다",
      narration: "작업 모으기가 안 되면 같은 리프로 끝나던 흐름이 다시 올라간다.",
      mentions: ["작업 모으기", "같은 리프"],
    },
    {
      label: "여유",
      title: "올라가는 용량을 두 배로 늘린다",
      subtitle: "값이 두 배",
      diagram: {
        nodes: [N("n0", "작업 모으기", "먼저", C[1], R[1]), N("n1", "여유 용량", "2배→1:1.125", C[0], R[0], "store")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**여유 용량**은 효과는 있지만 비싸다",
      narration: "작업 모으기 다음 수단은 여유 용량이며 Meta는 2배로 늘렸다가 1:1.125까지 줄였다.",
      mentions: ["여유 용량", "작업 모으기"],
    },
  ],
};

export const ECMP_LABEL_HEAD: ShortExplainerSpec = {
  id: "ecmp-label",
  tag: "이름표",
  question: "스위치가 무엇을 읽게 할까?",
  scenes: [
    {
      label: "다섯 칸",
      title: "QP를 늘려도 다섯 칸이 같으면 한 길",
      subtitle: "Meta 첫 시도",
      diagram: {
        nodes: [N("n0", "QP 4개", "연결 늘림", C[0], R[0]), N("n1", "다섯 칸", "변함없음", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**다섯 칸**이 같으면 스위치 눈에는 한 흐름",
      narration: "QP 4개로 늘려도 포트가 같아 다섯 칸이 변하지 않으면 같은 길을 탄다.",
      mentions: ["QP 4개", "다섯 칸"],
    },
    {
      label: "QP 번호",
      title: "해시 입력에 QP 번호를 더한다",
      subtitle: "사용자 정의 필드",
      diagram: {
        nodes: [N("n0", "QP 4개", "연결 늘림", C[0], R[0]), N("n1", "QP 번호", "해시 입력", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**QP 번호**를 읽으면 길이 갈라진다",
      narration: "스위치가 QP 번호까지 해시에 넣으면 QP 4개가 서로 다른 길로 갈 수 있다.",
      mentions: ["QP 번호", "QP 4개"],
    },
    {
      label: "출발 포트",
      title: "출발 포트를 골라 길을 정한다",
      subtitle: "Tencent·Alibaba",
      diagram: {
        nodes: [N("n0", "QP 번호", "Meta", C[0], R[1]), N("n1", "출발 포트", "길 예측", C[1], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**출발 포트**는 길을 호스트가 고르는 손잡이",
      narration: "QP 번호 대신 해시를 재현해 출발 포트마다 올라가는 링크를 알아 고른다.",
      mentions: ["출발 포트", "QP 번호"],
    },
  ],
};

export const ECMP_HOST_HEAD: ShortExplainerSpec = {
  id: "ecmp-host",
  tag: "서버 안 정지",
  question: "정지는 어디서 시작될까?",
  scenes: [
    {
      label: "신호",
      title: "PFC 정지는 옆으로 번진다",
      subtitle: "일시 정지",
      diagram: {
        nodes: [N("n0", "서버 NIC", "정지 보냄", C[0], R[0], "warn"), N("n1", "ToR", "번짐", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**서버 NIC**의 정지가 **ToR**로 번진다",
      narration: "서버 NIC가 보낸 일시 정지는 ToR를 거쳐 옆으로 번진다.",
      mentions: ["서버 NIC", "ToR"],
    },
    {
      label: "원인",
      title: "루프백과 바깥이 PCIe에서 겹친다",
      subtitle: "Azure 2:1",
      diagram: {
        nodes: [N("n0", "루프백", "서버 안", C[0], R[1]), N("n1", "서버 NIC", "정지 보냄", C[0], R[0]), N("n2", "바깥", "서버 밖", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }, { from: "n2", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }, { from: "n2", to: "n1", kind: "request" }],
        highlight: ["n2"],
      },
      takeaway: "**루프백**과 **바깥**이 2:1로 겹친다",
      narration: "루프백 트래픽과 바깥 트래픽이 PCIe에서 겹치면 서버 NIC가 정지를 보낸다.",
      mentions: ["루프백", "바깥", "서버 NIC"],
    },
    {
      label: "확인",
      title: "PFC가 오르면 호스트부터 찾는다",
      subtitle: "PCIe·RDMA·TCP",
      diagram: {
        nodes: [N("n0", "서버 NIC", "범인", C[0], R[0]), N("n1", "서버 안 점검", "PCIe·혼합", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "카운터가 오르면 **서버 안 점검**이 먼저다",
      narration: "PFC가 늘면 서버 NIC를 지목하고 서버 안 점검, 곧 PCIe 구성과 loopback 시험, TCP 혼합을 본다.",
      mentions: ["서버 NIC", "서버 안 점검"],
    },
  ],
};

export const ECMP_FLAP_HEAD: ShortExplainerSpec = {
  id: "ecmp-flap",
  tag: "조용한 손실",
  question: "느려지는 원인은 어디 숨나?",
  scenes: [
    {
      label: "깜빡임",
      title: "링크가 잠깐 끊겼다 돌아온다",
      subtitle: "두 번 수렴",
      diagram: {
        nodes: [N("n0", "깜빡임", "수 초", C[0], R[0], "warn"), N("n1", "라우팅", "내림·올림", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**깜빡임**은 라우팅을 두 번 흔든다",
      narration: "깜빡임이 나면 라우팅이 내려갈 때와 올라올 때 다시 수렴한다.",
      mentions: ["깜빡임", "라우팅"],
    },
    {
      label: "대책",
      title: "타임아웃은 길이와 길 유무로 정한다",
      subtitle: "길게 또는 짧게",
      diagram: {
        nodes: [N("n0", "깜빡임", "수 초", C[0], R[0]), N("n1", "타임아웃", "맞교환", C[0], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**타임아웃**은 한 방향 손잡이가 아니다",
      narration: "깜빡임을 버티려면 타임아웃을 길게, 다른 길이 있으면 짧게 둔다.",
      mentions: ["타임아웃", "깜빡임"],
    },
    {
      label: "어긋남",
      title: "설정과 배선은 조용히 달라진다",
      subtitle: "자동 점검",
      diagram: {
        nodes: [N("n0", "설정·배선", "어긋남", C[1], R[1], "warn"), N("n1", "기준선", "대조", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**기준선**과 대조해야 어긋남이 보인다",
      narration: "설정·배선 어긋남은 기준선과 비교해 찾는다.",
      mentions: ["설정·배선", "기준선"],
    },
  ],
};

export const ECMP_CHECK_HEAD: ShortExplainerSpec = {
  id: "ecmp-check",
  tag: "점검 순서",
  question: "싼 것부터 무엇을 볼까?",
  scenes: [
    {
      label: "배선",
      title: "배선과 배치를 먼저 확인한다",
      subtitle: "장비 안 고침",
      diagram: {
        nodes: [N("n0", "배선·배치", "올라감 감소", C[0], R[0], "accent"), N("n1", "해시 분산", "남은 흐름", C[1], R[1])],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**배선·배치** 다음이 **해시 분산**이다",
      narration: "먼저 배선·배치를 보고 남은 흐름에 해시 분산을 쓴다.",
      mentions: ["배선·배치", "해시 분산"],
    },
    {
      label: "계수",
      title: "순서·깜빡임·타임아웃을 지켜본다",
      subtitle: "세 계수",
      diagram: {
        nodes: [N("n0", "해시 분산", "남은 흐름", C[1], R[0]), N("n1", "세 계수", "작업에 보임", C[0], R[1], "store")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**세 계수**가 학습에서 보이는 증상이다",
      narration: "해시 분산 뒤에는 순서 어긋남과 깜빡임, ACK 타임아웃의 세 계수를 지켜본다.",
      mentions: ["세 계수", "해시 분산"],
    },
    {
      label: "대형만",
      title: "자체 NIC 구성은 대형의 몫이다",
      subtitle: "가져갈 것 고르기",
      diagram: {
        nodes: [N("n0", "세 계수", "지켜봄", C[0], R[1]), N("n1", "대형 구성", "자체 NIC", C[1], R[0], "muted")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**대형 구성**은 그대로 옮기지 않는다",
      narration: "자체 NIC와 중앙 경로 계산 같은 대형 구성은 빼고 세 계수부터 본다.",
      mentions: ["대형 구성", "세 계수"],
    },
  ],
};

export const ECMP_CHECKED_HEAD: ShortExplainerSpec = {
  id: "ecmp-checked",
  tag: "확인 범위",
  question: "어디까지 직접 읽었나?",
  scenes: [
    {
      label: "원문",
      title: "사례는 원문을 직접 열었다",
      subtitle: "2026-12-24",
      diagram: {
        nodes: [N("n0", "공개 원문", "논문·블로그", C[0], R[0]), N("n1", "효과 수치", "자체 측정", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**효과 수치**는 당사자 자체 측정이다",
      narration: "공개 원문에서 읽은 효과 수치는 당사자 자체 측정이다.",
      mentions: ["공개 원문", "효과 수치"],
    },
    {
      label: "계산",
      title: "3.85%와 1.5배는 가정 계산이다",
      subtitle: "측정 아님",
      diagram: {
        nodes: [N("n0", "효과 수치", "자체 측정", C[1], R[0]), N("n1", "가정 계산", "측정 아님", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**가정 계산**은 측정값이 아니다",
      narration: "3.85%, 89.1%, 1.5배는 가정 계산이며 효과 수치와 견주지 않는다.",
      mentions: ["가정 계산", "효과 수치"],
    },
    {
      label: "범위",
      title: "사례는 모두 학습 망이다",
      subtitle: "추론 측정 없음",
      diagram: {
        nodes: [N("n0", "가정 계산", "측정 아님", C[1], R[1]), N("n1", "추론 망", "자료 없음", C[0], R[0], "muted")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**추론 망**의 직접 측정은 읽지 못했다",
      narration: "사례는 학습 망뿐이고 추론 망을 잰 자료는 읽은 범위에 없었다.",
      mentions: ["추론 망"],
    },
  ],
};
