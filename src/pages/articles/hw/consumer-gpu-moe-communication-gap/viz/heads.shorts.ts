// 절 머리 그림: incident, path, why, names, mechanism, field-lab. 숫자는 (가정) 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]): ShortNode => ({ id, label, role, x, y, tone });

export const CONSUMER_INCIDENT_HEAD: ShortExplainerSpec = {
  id: "consumer-case",
  tag: "사건",
  question: "들어갔는데 왜 느릴까?",
  scenes: [
    {
      label: "올림",
      title: "60GB를 카드 둘에 나눠 올렸다",
      subtitle: "(가정)",
      diagram: {
        nodes: [N("n0", "60GB 모델", "가중치", C[0], R[0]), N("n1", "32GB 카드 둘", "fit", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**60GB 모델**은 올라갔다",
      narration: "60GB 모델을 32GB 카드 둘에 나눠 올리자 가중치는 들어갔다.",
      mentions: ["60GB 모델", "32GB 카드 둘"],
    },
    {
      label: "몰림",
      title: "토큰이 좁은 통로에서 몰린다",
      subtitle: "MoE layer마다",
      diagram: {
        nodes: [N("n0", "32GB 카드 둘", "fit", C[1], R[0]), N("n1", "좁은 통로", "host 경유", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**좁은 통로**의 traffic이 처리량을 깎는다",
      narration: "MoE 층마다 흩고 모으는 traffic이 32GB 카드 둘 사이의 좁은 통로에 몰린다.",
      mentions: ["좁은 통로", "32GB 카드 둘"],
    },
    {
      label: "별개",
      title: "한 번 올린 성공은 승인이 아니다",
      subtitle: "장시간 조건",
      diagram: {
        nodes: [N("n0", "좁은 통로", "host 경유", C[1], R[1]), N("n1", "서비스 승인", "오류·온도", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**서비스 승인**은 계산·이동·온도·오류를 함께 본다",
      narration: "load 한 번의 성공이 아니라 좁은 통로와 오류·온도까지 봐야 서비스 승인이다.",
      mentions: ["서비스 승인", "좁은 통로"],
    },
  ],
};

export const CONSUMER_PATH_HEAD: ShortExplainerSpec = {
  id: "consumer-path",
  tag: "경로",
  question: "토큰은 어디로 가나?",
  scenes: [
    {
      label: "고름",
      title: "토큰마다 조각 일부를 고른다",
      subtitle: "top-k",
      diagram: {
        nodes: [N("n0", "토큰", "하나", C[0], R[0]), N("n1", "조각 선택", "일부만", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**토큰**마다 **조각 선택**이 다르다",
      narration: "토큰마다 조각 선택이 일어난다.",
      mentions: ["토큰", "조각 선택"],
    },
    {
      label: "건너감",
      title: "다른 장치면 통로를 건너간다",
      subtitle: "host 통로",
      diagram: {
        nodes: [N("n0", "조각 선택", "일부만", C[1], R[0]), N("n1", "다른 장치", "계산", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**다른 장치**의 조각은 통로를 건넌다",
      narration: "조각 선택이 다른 장치면 데이터가 통로를 건너간다.",
      mentions: ["다른 장치", "조각 선택"],
    },
    {
      label: "복귀",
      title: "돌아와야 다음 층이 시작한다",
      subtitle: "반복",
      diagram: {
        nodes: [N("n0", "다른 장치", "계산", C[1], R[1]), N("n1", "다음 layer", "결과 도착 뒤", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**다음 layer**는 결과가 돌아와야 시작한다",
      narration: "다른 장치의 결과가 돌아와야 다음 layer로 넘어간다.",
      mentions: ["다음 layer", "다른 장치"],
    },
  ],
};

export const CONSUMER_WHY_HEAD: ShortExplainerSpec = {
  id: "consumer-why",
  tag: "관문",
  question: "왜 따로 확인할까?",
  scenes: [
    {
      label: "장치별",
      title: "메모리는 장치마다 따로 할당한다",
      subtitle: "합계 착시",
      diagram: {
        nodes: [N("n0", "총 VRAM", "64GB", C[0], R[0], "warn"), N("n1", "장치별 fit", "각 32GB", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**총 VRAM**만 보면 fit을 못 판정한다",
      narration: "총 VRAM이 아니라 장치별 fit을 봐야 한다.",
      mentions: ["총 VRAM", "장치별 fit"],
    },
    {
      label: "통신",
      title: "다른 GPU의 전문가를 쓸 때마다 통신이 일어난다",
      subtitle: "PCIe 그대로",
      diagram: {
        nodes: [N("n0", "장치별 fit", "각 32GB", C[1], R[0]), N("n1", "원격 expert", "되풀이", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**원격 expert**가 통신을 만든다",
      narration: "장치별 fit이 맞아도 선택한 expert가 원격 expert면 통신이 되풀이된다.",
      mentions: ["원격 expert", "장치별 fit"],
    },
    {
      label: "그대로",
      title: "용량을 늘려도 경로는 그대로다",
      subtitle: "board 안정성",
      diagram: {
        nodes: [N("n0", "원격 expert", "되풀이", C[1], R[1]), N("n1", "경로·안정성", "안 바뀜", C[0], R[0], "muted")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "용량은 **경로·안정성**을 바꾸지 않는다",
      narration: "원격 expert의 통신을 낳는 경로·안정성은 용량을 늘려도 그대로다.",
      mentions: ["경로·안정성", "원격 expert"],
    },
  ],
};

export const CONSUMER_NAMES_HEAD: ShortExplainerSpec = {
  id: "consumer-names",
  tag: "이름",
  question: "역할에 어떤 이름이 붙나?",
  scenes: [
    {
      label: "MoE",
      title: "일부만 고르는 구조가 MoE다",
      subtitle: "top-k",
      diagram: {
        nodes: [N("n0", "조각 고르기", "역할", C[0], R[0]), N("n1", "MoE", "top-k", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**MoE**는 token당 활성 조각을 줄인다",
      narration: "조각 고르기 구조의 이름은 MoE다.",
      mentions: ["MoE", "조각 고르기"],
    },
    {
      label: "교환",
      title: "흩고 모으는 통신이 All-to-all",
      subtitle: "통신 tail",
      diagram: {
        nodes: [N("n0", "MoE", "top-k", C[1], R[0]), N("n1", "All-to-all", "흩고 모음", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**All-to-all**의 tail이 처리량을 제한한다",
      narration: "MoE의 흩고 모으는 통신은 All-to-all이다.",
      mentions: ["All-to-all", "MoE"],
    },
    {
      label: "신호",
      title: "장치 오류와 성능 제한 여부를 확인한다",
      subtitle: "운영",
      diagram: {
        nodes: [N("n0", "All-to-all", "흩고 모음", C[1], R[1]), N("n1", "Xid·throttle", "운영 신호", C[0], R[0], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**Xid·throttle** 0건이 안정성 증명은 아니다",
      narration: "All-to-all과 별개로 장치 신호는 Xid·throttle이다.",
      mentions: ["Xid·throttle", "All-to-all"],
    },
  ],
};

export const CONSUMER_MECH_HEAD: ShortExplainerSpec = {
  id: "consumer-mech",
  tag: "내부",
  question: "무엇을 순서대로 열까?",
  scenes: [
    {
      label: "용량",
      title: "용량과 대역폭부터 본다",
      subtitle: "첫째",
      diagram: {
        nodes: [N("n0", "용량·대역폭", "사양", C[0], R[0]), N("n1", "링크 경로", "대조·측정", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**용량·대역폭** 다음이 **링크 경로**다",
      narration: "먼저 용량·대역폭, 그다음 링크 경로를 본다.",
      mentions: ["용량·대역폭", "링크 경로"],
    },
    {
      label: "민감도",
      title: "EP 통신이 긴 경로에 더해진다",
      subtitle: "둘째",
      diagram: {
        nodes: [N("n0", "링크 경로", "대조·측정", C[1], R[0]), N("n1", "EP 통신", "dispatch", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**EP 통신**은 링크 경로에 민감하다",
      narration: "EP 통신은 링크 경로의 영향을 직접 받는다.",
      mentions: ["EP 통신", "링크 경로"],
    },
    {
      label: "판정",
      title: "줄이고 가린 뒤 출시를 판정한다",
      subtitle: "셋째",
      diagram: {
        nodes: [N("n0", "EP 통신", "dispatch", C[1], R[1]), N("n1", "출시 판정", "SLO", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "마지막은 **출시 판정**이다",
      narration: "EP 통신을 줄이는 방법을 재 본 뒤 출시 판정을 한다.",
      mentions: ["출시 판정", "EP 통신"],
    },
  ],
};

export const CONSUMER_FIELD_HEAD: ShortExplainerSpec = {
  id: "consumer-field",
  tag: "현장 드릴",
  question: "무엇을 한 번에 기록할까?",
  scenes: [
    {
      label: "묶기",
      title: "같은 실행에서 용량·경로·열·오류를 확인한다",
      subtitle: "증거",
      diagram: {
        nodes: [N("n0", "버전·전력", "manifest", C[0], R[0]), N("n1", "경로 측정", "nvbandwidth", C[1], R[1], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**버전·전력**과 **경로 측정**을 같은 run에 묶는다",
      narration: "버전·전력과 경로 측정을 한 실행에 함께 남긴다.",
      mentions: ["버전·전력", "경로 측정"],
    },
    {
      label: "오래",
      title: "몇 시간 뒤의 오류를 잡는다",
      subtitle: "soak",
      diagram: {
        nodes: [N("n0", "경로 측정", "nvbandwidth", C[1], R[0]), N("n1", "장시간 log", "Xid·온도", C[1], R[1], "warn")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "**장시간 log**가 늦게 오는 실패를 잡는다",
      narration: "경로 측정 뒤에 장시간 log로 Xid와 온도를 본다.",
      mentions: ["장시간 log", "경로 측정"],
    },
    {
      label: "판정",
      title: "출력 예시는 실측이 아니다",
      subtitle: "읽는 법",
      diagram: {
        nodes: [N("n0", "장시간 log", "Xid·온도", C[1], R[1]), N("n1", "판정 기록", "운영 여부", C[0], R[0], "accent")],
        edges: [{ from: "n0", to: "n1" }],
        pulses: [{ from: "n0", to: "n1", kind: "request" }],
        highlight: ["n1"],
      },
      takeaway: "용량 성공과 **판정 기록**은 별개다",
      narration: "장시간 log를 근거로 판정 기록을 남기며 예시 출력은 실측이 아니다.",
      mentions: ["판정 기록", "장시간 log"],
    },
  ],
};
