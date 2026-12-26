import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 가로로 넓은 상자 한 줄. */
const row = (id: string, label: string, role: string, i: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: 2, y: R[i], w: 284, tone });
const chain = (ids: readonly string[]) => ids.slice(1).map((to, i) => ({ from: ids[i], to }));

/** 본문 대응: overview. */
export const PCIE_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "pcie-moe-start",
  tag: "8장 노드",
  question: "같은 카드, 왜 다를까?",
  scenes: [
    {
      label: "두 팀",
      title: "같은 카드 여덟 장인데 속도가 갈린다",
      subtitle: "(가정) 같은 엔진, 같은 양자화",
      diagram: { nodes: [row("a", "한쪽 노드", "초당 65토큰", 0, "accent"), row("b", "다른 쪽 노드", "초당 32토큰", 1, "warn")], highlight: ["a", "b"] },
      takeaway: "**한쪽 노드**와 **다른 쪽 노드**가 두 배 갈린다",
      narration: "Kimi K2.5를 올린 한쪽 노드는 사용자 한 명에게 초당 65토큰, 다른 쪽 노드는 32토큰을 준다. 두 노드는 CPU와 메모리 구성도 달라 원인을 이 기록만으로 가를 수 없다.",
      mentions: ["한쪽 노드", "다른 쪽 노드"],
    },
    {
      label: "설정",
      title: "같은 노드에서도 설정 하나로 갈린다",
      subtitle: "카드끼리 직접 쓰기",
      diagram: { nodes: [row("on", "직접 쓰기 켬", "단일 사용자 65", 0, "accent"), row("off", "직접 쓰기 끔", "단일 사용자 44", 1, "warn")], edges: chain(["on", "off"]), highlight: ["on", "off"] },
      takeaway: "**직접 쓰기 끔**이면 65가 44로 내려간다",
      narration: "한 노드에서 카드끼리 직접 쓰기 켬이면 65, 직접 쓰기 끔이면 44였다.",
      mentions: ["직접 쓰기 켬", "직접 쓰기 끔"],
    },
    {
      label: "뒤집힘",
      title: "동시 요청이 많으면 결과가 반대가 된다",
      subtitle: "동시 100개",
      diagram: { nodes: [row("on", "직접 쓰기 켬", "총 처리량 낮음", 0), row("off", "직접 쓰기 끔", "총 처리량 높음", 1, "accent"), row("all", "동시 100개", "한 설정이 둘 다 못 이김", 2, "warn")], edges: chain(["on", "off", "all"]), highlight: ["all"] },
      takeaway: "**동시 100개**에서는 막은 쪽이 앞선다",
      narration: "동시 100개를 받을 때는 직접 쓰기 끔의 총 처리량이 더 높았다. 어느 쪽이 빠른지는 목표에 따라 다르다.",
      mentions: ["동시 100개", "직접 쓰기 끔"],
    },
  ],
};

/** 본문 대응: black-box. */
export const PCIE_BOX_SHORT: ShortExplainerSpec = {
  id: "pcie-moe-box",
  tag: "설계 상자",
  question: "무엇을 넣고 받나?",
  scenes: [
    {
      label: "입력",
      title: "모델과 속도와 기억 수를 넣는다",
      subtitle: "설계의 입력",
      diagram: { nodes: [row("in", "입력", "가중치·속도·대화 수", 0, "accent"), row("box", "설계 상자", "다섯 가지 일", 1)], edges: chain(["in", "box"]), highlight: ["in"] },
      takeaway: "**입력**은 모델 크기와 지킬 속도다",
      narration: "입력은 가중치 크기와 층 수, 한 사용자에게 돌려줘야 하는 속도, 동시에 쥘 대화 기억의 수다. 설계 상자가 이것을 받는다.",
      mentions: ["입력", "설계 상자"],
    },
    {
      label: "안의 일",
      title: "상자 안에서 다섯 가지 일이 일어난다",
      subtitle: "나누고, 맞추고, 담고, 내리고, 늘린다",
      diagram: { nodes: [row("in", "입력", "가중치·속도·대화 수", 0, "muted"), row("box", "설계 상자", "나눔·맞춤·담기", 1, "accent"), row("more", "남은 두 일", "내리기·늘리기", 2)], edges: chain(["in", "box", "more"]), highlight: ["box", "more"] },
      takeaway: "**설계 상자**는 가중치부터 노드 밖까지 정한다",
      narration: "설계 상자는 가중치를 카드에 나눠 담고 층마다 결과를 맞추고 대화 기억을 담는다. 남은 두 일은 넘친 기억을 내리고 노드를 늘릴 때 무엇을 보낼지 정하는 것이다.",
      mentions: ["설계 상자", "남은 두 일"],
    },
    {
      label: "출력",
      title: "부품표와 설정과 수락 명령이 나온다",
      subtitle: "설계의 출력",
      diagram: { nodes: [row("box", "설계 상자", "나눔·맞춤·담기", 0, "muted"), row("bom", "부품표와 설정", "카드·CPU·NIC·통신", 1, "store"), row("acc", "수락 명령", "기대대로 도는지", 2, "accent")], edges: chain(["box", "bom", "acc"]), highlight: ["bom", "acc"] },
      takeaway: "**수락 명령**이 빠지면 두 배 느린 노드를 받을 수 있다",
      narration: "출력은 부품표와 설정, 그리고 수락 명령이다. 이 확인 순서가 없으면 같은 부품표로도 두 배 느린 노드를 받을 수 있다.",
      mentions: ["부품표와 설정", "수락 명령"],
    },
  ],
};

/** 본문 대응: names. */
export const PCIE_NAMES_SHORT: ShortExplainerSpec = {
  id: "pcie-moe-names",
  tag: "표준 이름",
  question: "이 역할의 이름은?",
  scenes: [
    {
      label: "카드 사이",
      title: "분기기와 직접 쓰기에 이름을 붙인다",
      subtitle: "노드 안",
      diagram: { nodes: [row("sw", "PCIe 스위치", "소켓마다 하나: dual-root", 0, "accent"), row("p2p", "PCIe P2P", "호스트를 안 거치는 읽기·쓰기", 1, "accent")], edges: chain(["sw", "p2p"]), highlight: ["sw", "p2p"] },
      takeaway: "분기기는 **PCIe 스위치**, 직접 쓰기는 **PCIe P2P**다",
      narration: "레인을 슬롯 여러 개로 나누는 분기기는 PCIe 스위치이고, 카드끼리 호스트를 거치지 않고 서로의 메모리를 읽고 쓰는 기능은 PCIe P2P다.",
      mentions: ["PCIe 스위치", "PCIe P2P"],
    },
    {
      label: "계산과 기억",
      title: "맞추기와 기억 나누기의 이름",
      subtitle: "통신과 설정",
      diagram: { nodes: [row("sw", "PCIe 스위치", "소켓마다 하나: dual-root", 0, "muted"), row("p2p", "PCIe P2P", "직접 읽기·쓰기", 1, "muted"), row("ar", "all-reduce", "NCCL이 실행", 2, "accent"), row("dcp", "DCP", "기억을 시퀀스로 나눔", 3, "accent")], edges: chain(["sw", "p2p", "ar", "dcp"]), highlight: ["ar", "dcp"] },
      takeaway: "맞추기는 **all-reduce**, 기억 나누기는 **DCP**다",
      narration: "층마다 부분 결과를 모아 더하는 통신은 all-reduce이고, 대화 기억을 시퀀스 방향으로 카드에 나누는 vLLM 설정은 DCP라고 부른다.",
      mentions: ["all-reduce", "DCP"],
    },
    {
      label: "노드 밖",
      title: "망 카드와 카드 제품의 이름",
      subtitle: "노드 밖",
      diagram: { nodes: [row("sw", "GPUDirect RDMA", "NIC가 카드 메모리를 읽음", 0, "accent"), row("p2p", "ConnectX-8", "스위치를 품은 NIC", 1, "accent"), row("card", "Server Edition", "데스크톱용과 다른 제품", 2)], edges: chain(["sw", "p2p", "card"]), highlight: ["sw", "p2p"] },
      takeaway: "**ConnectX-8**은 스위치를 품은 망 카드다",
      narration: "NIC가 호스트 메모리를 거치지 않고 카드 메모리를 읽는 기능은 GPUDirect RDMA, 분기기를 품은 제품은 ConnectX-8이다. 카드의 정식 이름에는 Server Edition이 붙는다.",
      mentions: ["GPUDirect RDMA", "ConnectX-8", "Server Edition"],
    },
  ],
};

/** 본문 대응: node-trace. */
export const PCIE_TRACE_SHORT: ShortExplainerSpec = {
  id: "pcie-moe-trace",
  tag: "부품표에서 수락",
  question: "산 노드를 어떻게 받나?",
  scenes: [
    {
      label: "부품표",
      title: "3절의 노드를 부품표로 옮긴다",
      subtitle: "근거 등급과 함께",
      diagram: { nodes: [row("case", "3절의 노드", "595.2GB · 8장 · 0.92", 0, "muted"), row("bom", "부품표", "카드·섀시·CPU·NIC", 1, "accent")], edges: chain(["case", "bom"]), highlight: ["bom"] },
      takeaway: "**부품표**는 근거 등급을 달고 적는다",
      narration: "3절의 노드를 부품표로 적는다. 항목마다 공식 사양인지 현장 경험인지 설계 판단인지를 함께 남긴다.",
      mentions: ["부품표", "3절의 노드"],
    },
    {
      label: "설정",
      title: "BIOS부터 엔진까지 설정을 정한다",
      subtitle: "현장 경험 등급의 후보",
      diagram: { nodes: [row("case", "3절의 노드", "595.2GB · 8장 · 0.92", 0, "muted"), row("bom", "부품표", "카드·섀시·CPU·NIC", 1, "muted"), row("cfg", "설정 목록", "단일용과 동시용이 반대", 2, "accent")], edges: chain(["case", "bom", "cfg"]), highlight: ["cfg"] },
      takeaway: "**설정 목록**은 목표마다 반대라 노드마다 고른다",
      narration: "설정 목록에서 단일 사용자 속도용은 P2P를 더 쓰고 동시 처리량용은 P2P를 끈다. 한 노드에 둘 다 맞출 수는 없다.",
      mentions: ["설정 목록"],
    },
    {
      label: "수락",
      title: "명령 순서로 노드를 받아들인다",
      subtitle: "topo에서 동시성 sweep까지",
      diagram: { nodes: [row("bom", "부품표", "카드·섀시·CPU·NIC", 0, "muted"), row("cfg", "설정 목록", "후보 값", 1, "muted"), row("acc", "수락 순서", "길·대역폭·통신·속도", 2, "accent"), row("label", "노드 라벨", "합격 프로파일 기록", 3, "store")], edges: chain(["bom", "cfg", "acc", "label"]), highlight: ["acc", "label"] },
      takeaway: "**수락 순서**를 통과한 결과를 **노드 라벨**로 남긴다",
      narration: "수락 순서는 카드 사이 길과 대역폭, 통신 지연을 재고 단일 사용자와 동시성 sweep으로 끝난다. 결과는 노드 라벨로 남긴다.",
      mentions: ["수락 순서", "노드 라벨"],
    },
  ],
};

/** 본문 대응: boundary. */
export const PCIE_LIMITS_SHORT: ShortExplainerSpec = {
  id: "pcie-moe-limits",
  tag: "측정 안 함",
  question: "무엇이 비어 있나?",
  scenes: [
    {
      label: "근거",
      title: "어떤 숫자도 직접 잰 것이 아니다",
      subtitle: "사양·코드 읽기·현장 기록·계산",
      diagram: { nodes: [row("src", "남의 기록과 계산", "반복·오차가 없음", 0, "warn"), row("ours", "직접 잰 값", "아직 없음", 1, "warn")], edges: [{ from: "src", to: "ours", dir: "none", dashed: true }], highlight: ["ours"] },
      takeaway: "**직접 잰 값**은 아직 하나도 없다",
      narration: "이 설계의 근거는 남의 기록과 계산이다. 직접 잰 값이 없으므로 배수를 일반 법칙으로 쓰지 않는다.",
      mentions: ["남의 기록과 계산", "직접 잰 값"],
    },
    {
      label: "목표",
      title: "900 tok/s는 요청 하나로는 9에 그친다",
      subtitle: "AA-AgentPerf Tier 1",
      diagram: { nodes: [row("src", "동시 100개", "합계 900 tok/s", 0), row("one", "요청 하나", "9 tok/s", 1, "warn"), row("slo", "평가 기준", "요청별 P25 20 이상", 2, "accent")], edges: chain(["src", "one", "slo"]), highlight: ["one", "slo"] },
      takeaway: "**요청 하나**의 9는 **평가 기준** 20에 못 미친다",
      narration: "동시 100개의 900 tok/s를 요청 하나로 나누면 9 tok/s다. 평가 기준은 요청별 P25 20 tok/s 이상이다.",
      mentions: ["동시 100개", "요청 하나", "평가 기준"],
    },
    {
      label: "순서",
      title: "빌려서 먼저 재고 살지 정한다",
      subtitle: "가격은 파라미터",
      diagram: { nodes: [row("src", "빌려서 측정", "우리 트레이스로", 0, "accent"), row("one", "처리량과 가동률", "손익분기를 정함", 1), row("buy", "구매 결정", "가격은 파라미터", 2, "store")], edges: chain(["src", "one", "buy"]), highlight: ["src"] },
      takeaway: "**빌려서 측정**한 숫자로 **구매 결정**을 한다",
      narration: "같은 구성을 먼저 빌려서 측정한 뒤 처리량과 가동률을 넣어 구매 결정을 내린다.",
      mentions: ["빌려서 측정", "구매 결정"],
    },
  ],
};

/** 본문 대응: review-questions. 답은 본문의 절에 있다. */
export const PCIE_REVIEW_SHORT: ShortExplainerSpec = {
  id: "pcie-moe-review",
  tag: "다음 경계",
  question: "바꾸면 어떻게 될까?",
  scenes: [
    {
      label: "기억 칸",
      title: "사용률을 올리면 기억 칸은 얼마가 될까",
      subtitle: "0.92에서 0.95로",
      diagram: { nodes: [row("u", "사용률 0.95", "장마다 쓰는 몫", 0, "accent"), row("kv", "기억 칸", "몇 GB, 몇 토큰?", 1, "warn")], edges: chain(["u", "kv"]), highlight: ["kv"] },
      takeaway: "**기억 칸**은 3절의 식으로 다시 센다",
      narration: "사용률 0.95를 넣고 BF16 기억으로 기억 칸이 몇 토큰 늘지 3절의 식으로 세어 보자.",
      mentions: ["사용률 0.95", "기억 칸"],
    },
    {
      label: "긴 문맥",
      title: "200K의 65 대신 27과 23을 보면",
      subtitle: "맞추기 한 번의 시간",
      diagram: { nodes: [row("long", "컨텍스트 200K", "켬 27 · 끔 23", 0, "accent"), row("sync", "맞추기 한 번", "0K보다 클까?", 1, "warn")], edges: chain(["long", "sync"]), highlight: ["sync"] },
      takeaway: "**맞추기 한 번**으로 읽는 셈이 왜 위험한지 따져 보자",
      narration: "컨텍스트 200K의 두 속도 차이를 맞추기 한 번에 붙는 시간으로 돌리면 어떤 함정이 있을지 5절에서 확인한다.",
      mentions: ["컨텍스트 200K", "맞추기 한 번"],
    },
    {
      label: "두 노드",
      title: "앞뒤 분리를 함께 도입하려면",
      subtitle: "100GbE 노드를 두 대로",
      diagram: { nodes: [row("two", "노드 두 대", "앞뒤 일 분리", 0, "accent"), row("prove", "먼저 증명할 것", "망 경로와 NCCL 값", 1, "warn")], edges: chain(["two", "prove"]), highlight: ["prove"] },
      takeaway: "**먼저 증명할 것**과 바꿀 값을 8절에서 고른다",
      narration: "노드 두 대로 늘리며 앞뒤 일을 나누면 먼저 증명할 것과 바꿀 NCCL 값이 생긴다. 8절이 답이다.",
      mentions: ["노드 두 대", "먼저 증명할 것"],
    },
  ],
};
