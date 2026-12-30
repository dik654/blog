// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 node-trace, 장면 8 network, 장면 9 kubernetes, 장면 10 boundary, 장면 11 review-questions
/**
 * 글 머리 큰 그림: gpu/pcie-blackwell-moe-node-build. 11장(스케줄러·스토리지·노드를 고른다)의 "노드" 쪽에서 갈라지는 곁가지 글이다.
 * 주인공 "요청 하나"는 장 층과 같은 자리(C0·R0)에 있다. 수치는 모두 본문 값이며 속도는 rtx6kpro 위키의 현장 경험, 나머지는 사양과 계산이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const CH = N("ch", "노드 고르기", "11장의 주제", 1, 0, "muted");
const ZOOM = { path: ["2권 추론", "고르기", "8장 노드"], origin: { x: 222, y: 25 } } as const;

function scene(label: string, title: string, subtitle: string, reqRole: string, a: ShortNode, b: ShortNode, c: ShortNode | null, takeaway: string, narration: string, mentions: readonly string[]) {
  const extra = c ? [c] : [];
  return {
    label, title, subtitle,
    diagram: {
      nodes: [N("req", "요청 하나", reqRole, 0, 0, "accent"), CH, a, b, ...extra],
      edges: [{ from: "req", to: a.id }, { from: a.id, to: b.id }],
      pulses: [{ from: a.id, to: b.id, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [b.id],
    },
    takeaway, narration, mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gpu-pcie",
  tag: "8장 MoE 노드",
  question: "같은 카드, 왜 다를까?",
  scenes: [
    {
      label: "두 배",
      title: "같은 카드 여덟 장인데 속도가 두 배 갈린다",
      subtitle: "1절 · 11장에서 갈라짐",
      diagram: {
        nodes: [N("req", "요청 하나", "토큰을 기다림", 0, 0, "accent"), CH, N("me", "8장 노드", "65 대 32 tok/s", 1, 1, "warn")],
        edges: [{ from: "req", to: "ch" }, { from: "ch", to: "me", label: "갈라짐", dashed: true }],
        zoom: ZOOM,
        highlight: ["me"],
      },
      takeaway: "**요청 하나**를 처리하는 속도가 **8장 노드**마다 다르다",
      narration: "11장의 노드 고르기에서 같은 카드를 쓴 두 곳의 8장 노드를 비교한다. 같은 요청 하나에 한쪽은 초당 65토큰, 다른 쪽은 32토큰을 돌려준다(가정).",
      mentions: ["노드 고르기", "8장 노드", "요청 하나"],
    },
    scene("설계", "모델과 목표를 넣으면 부품표가 나온다", "2절 · 입력과 출력", "목표 속도", N("in", "입력", "모델·속도·기억", 0, 1), N("out", "산출물", "부품표·수락", 1, 1, "accent"), null, "**산출물**은 부품표와 설정, 수락 명령이다", "모델과 요청 하나를 처리할 목표 속도가 입력이다. 산출물은 부품표와 설정, 수락 명령이다.", ["입력", "산출물", "요청 하나"]),
    scene("기억 칸", "595GB를 넣으면 카드마다 약 14GB가 남는다", "3절 · 기억 칸", "긴 대화", N("w", "가중치", "장마다 74.4GB", 0, 1, "store"), N("kv", "기억 칸", "장마다 13.9GB", 1, 1, "accent"), N("cap", "담는 토큰", "약 19.8만", 1, 2, "warn"), "**기억 칸**은 여덟 장을 더해도 한 장 몫이다", "595.2GB를 여덟 장에 나누면 장마다 가중치가 74.4GB이고 기억 칸은 13.9GB다. 기억이 복제되어 담는 토큰은 약 19.8만(계산)이다.", ["가중치", "기억 칸", "담는 토큰"]),
    scene("세 길", "카드끼리 가는 길은 세 갈래다", "4절 · PCIe 나무", "층마다 맞춤", N("same", "같은 스위치", "가장 짧은 길", 0, 1), N("sock", "소켓 넘기", "먼 길", 1, 1, "accent"), N("host", "호스트 경유", "직접 쓰기 끔", 1, 2, "warn"), "**같은 스위치** 안이 가장 짧고 **소켓 넘기**는 멀다", "전용 다리가 없어 층마다의 통신은 같은 스위치 안, 소켓 넘기, 직접 쓰기를 끈 호스트 경유 가운데 한 길을 탄다.", ["같은 스위치", "소켓 넘기", "호스트 경유"]),
    scene("122번", "토큰 하나에 122번 맞춘다", "5절 · 왕복 지연", "토큰 15.4ms", N("read", "가중치 읽기", "1.25ms", 0, 1), N("sync", "맞추기", "61층×2번", 1, 1, "accent"), null, "남는 시간은 **맞추기**의 왕복 지연이 채운다", "65 tok/s의 토큰 하나에서 가중치 읽기는 1.25ms뿐이고, 나머지는 주로 122번의 맞추기에 걸린다(계산, 추론).", ["가중치 읽기", "맞추기"]),
    scene("이름", "역할에 표준 이름을 붙인다", "6절 · 용어", "같은 노드", N("sw", "PCIe 스위치", "분기기", 0, 1), N("ar", "all-reduce", "NCCL이 실행", 1, 1, "accent"), N("dcp", "DCP", "기억 나누기", 1, 2), "**PCIe 스위치**, **all-reduce**, **DCP**로 부른다", "분기기는 PCIe 스위치, 층마다의 모아 더하기는 all-reduce, 기억을 시퀀스로 나누는 설정은 DCP다.", ["PCIe 스위치", "all-reduce", "DCP"]),
    scene("수락", "부품표를 설정하고 명령으로 받는다", "7절 · 수락 순서", "수락을 기다림", N("cfg", "설정 목록", "현장 경험", 0, 1), N("acc", "수락 순서", "길에서 속도까지", 1, 1, "accent"), null, "**수락 순서**를 통과해야 노드를 받는다", "설정 목록은 현장 경험의 후보이고, 수락 순서가 카드 사이 길부터 동시성 sweep까지 확인한 뒤 노드를 받는다.", ["설정 목록", "수락 순서"]),
    scene("노드 밖", "망은 앞뒤를 나눌 때만 바빠진다", "8절 · 노드 사이 데이터", "요청과 응답", N("rep", "복제본 늘림", "글자만 오감", 0, 1), N("pd", "앞뒤 분리", "14.05GB 넘김", 1, 1, "accent"), null, "**앞뒤 분리**에서만 RDMA와 400G가 일한다", "복제본 늘림에는 요청과 응답 글자만 오가지만 앞뒤 분리는 200K 대화의 기억 14.05GB를 넘긴다(계산).", ["복제본 늘림", "앞뒤 분리"]),
    scene("배치", "복제본 하나가 노드 하나를 통째로 쓴다", "9절 · 쿠버네티스", "분배기를 지남", N("lws", "LWS 그룹", "size 1", 0, 1), N("kq", "Kueue 승인", "Workload 하나", 1, 1, "accent"), null, "**LWS 그룹** 전체를 **Kueue 승인** 하나로 받는다", "LWS 그룹 size 1이 노드 한 대의 카드 여덟 장을 잡고, Kueue 승인은 그룹 전체를 Workload 하나로 본다(초안).", ["LWS 그룹", "Kueue 승인"]),
    scene("한계", "이 설계는 아직 측정되지 않았다", "11절 · 비어 있는 것", "서비스 목표", N("src", "남의 기록", "오차가 없음", 0, 1), N("test", "빌려서 측정", "아직 안 함", 1, 1, "warn"), null, "**남의 기록**만으로는 살지 정할 수 없다", "근거는 남의 기록과 계산이라, 같은 구성을 빌려서 측정해 자기 트레이스의 숫자를 넣은 뒤에야 살지 정한다.", ["남의 기록", "빌려서 측정"]),
    scene("문제", "조건을 바꿔 결과를 예상해 본다", "12절 · 다음 경계", "같은 노드", N("u", "사용률 0.95", "기억 칸?", 0, 1), N("two", "노드 두 대", "앞뒤 분리?", 1, 1, "accent"), null, "**사용률 0.95**와 **노드 두 대**를 예상해 보자", "사용률 0.95로 올릴 때의 기억 칸, 노드 두 대로 늘릴 때 먼저 증명할 것을 직접 예상해 본다.", ["사용률 0.95", "노드 두 대"]),
  ],
};
