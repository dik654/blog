import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(오류 없는 고장) → order(아래에서 위로 보는 순서). 구간별 상세는 link·gate·nic-gpu·library 절.
 * 왼쪽은 확인할 구간을 아래부터 쌓고, 오른쪽은 그 구간이 틀렸을 때 조용히 떨어지는 느린 길이다.
 * 구간은 4개: 링크와 배치(R[3]) → 문지기(R[2]) → NIC와 GPU 사이(R[1]) → 라이브러리가 고른 길(R[0]).
 * 어느 값도 실측이 아니다. 길의 이름은 NCCL·커널·lspci 공식 문서와 공개 소스에서 확인한 것만 쓴다.
 */

const LINK = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "link", label: "링크", role: "폭, 세대, 위치", x: C[0], y: R[3], tone });
const GATE = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "gate", label: "문지기", role: "IOMMU, ACS", x: C[0], y: R[2], tone });
const NICGPU = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "nicgpu", label: "NIC와 GPU", role: "직접 길 등록", x: C[0], y: R[1], tone });
const LIB = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "lib", label: "라이브러리", role: "고른 전송", x: C[0], y: R[0], tone });

const SLOW_LINK: ShortNode = { id: "slowlink", label: "좁은 링크", role: "x8, 낮은 세대", x: C[1], y: R[3], tone: "warn" };
const SLOW_GATE: ShortNode = { id: "slowgate", label: "루트 우회", role: "P2P가 위로 감", x: C[1], y: R[2], tone: "warn" };
const SLOW_NIC: ShortNode = { id: "slownic", label: "호스트 경유", role: "메모리에 한 번", x: C[1], y: R[1], tone: "warn" };
const SLOW_LIB: ShortNode = { id: "slowlib", label: "소켓 전송", role: "RDMA 아님", x: C[1], y: R[0], tone: "warn" };

export const SILENT_FALLBACK_LADDER_SHORT: ShortExplainerSpec = {
  id: "device-io-silent-ladder",
  tag: "장치 I/O 경로 진단",
  question: "오류도 없는데 느리다. 어느 구간이 말없이 느린 길로 떨어졌을까?",
  scenes: [
    {
      label: "링크",
      title: "맨 아래는 링크와 배치입니다",
      subtitle: "슬롯에 꽂혔다고 최대 속도는 아닙니다",
      diagram: {
        nodes: [LINK("accent"), GATE("muted"), NICGPU("muted"), LIB("muted"), SLOW_LINK],
        edges: [{ from: "link", to: "slowlink", dir: "forward", dashed: true }],
        highlight: ["link", "slowlink"],
      },
      takeaway: "**링크**가 좁게 붙어도 오류는 없습니다",
      narration: "확인은 맨 아래 링크에서 시작합니다. 링크가 x8이나 낮은 세대로 붙은 좁은 링크여도 데이터는 오류 없이 지나가고 속도만 줄어듭니다.",
      mentions: ["링크", "좁은 링크"],
    },
    {
      label: "문지기",
      title: "그 위는 문지기 설정입니다",
      subtitle: "격리 설정이 직접 길을 막습니다",
      diagram: {
        nodes: [LINK(), GATE("accent"), NICGPU("muted"), LIB("muted"), SLOW_LINK, SLOW_GATE],
        edges: [{ from: "gate", to: "slowgate", dir: "forward", dashed: true }],
        highlight: ["gate", "slowgate"],
      },
      takeaway: "**문지기**가 켜지면 직접 길이 루트로 올라갑니다",
      narration: "다음 구간은 IOMMU와 ACS 같은 문지기 설정입니다. 격리가 켜져 있으면 장치끼리의 직접 길이 루트 우회로 바뀌거나 지원 밖이 되어 느려집니다.",
      mentions: ["문지기", "루트 우회"],
    },
    {
      label: "NIC와 GPU",
      title: "다음은 NIC와 GPU 사이의 직접 길입니다",
      subtitle: "등록이 안 되면 호스트 메모리를 거칩니다",
      diagram: {
        nodes: [LINK(), GATE(), NICGPU("accent"), LIB("muted"), SLOW_LINK, SLOW_GATE, SLOW_NIC],
        edges: [{ from: "nicgpu", to: "slownic", dir: "forward", dashed: true }],
        highlight: ["nicgpu", "slownic"],
      },
      takeaway: "직접 길이 안 열리면 **호스트 경유**가 됩니다",
      narration: "NIC가 GPU 메모리를 바로 읽으려면 드라이버와 모듈 조건이 맞아야 합니다. NIC와 GPU 사이가 준비되지 않으면 말없이 호스트 경유로 호스트 메모리에 한 번 내렸다가 보냅니다.",
      mentions: ["NIC와 GPU", "호스트 경유"],
    },
    {
      label: "라이브러리",
      title: "맨 위는 라이브러리가 고른 전송입니다",
      subtitle: "로그 한 줄이 어떤 길을 골랐는지 말합니다",
      diagram: {
        nodes: [LINK(), GATE(), NICGPU(), LIB("accent"), SLOW_LINK, SLOW_GATE, SLOW_NIC, SLOW_LIB],
        edges: [{ from: "lib", to: "slowlib", dir: "forward", dashed: true }],
        highlight: ["lib", "slowlib"],
      },
      takeaway: "RDMA를 못 찾으면 **소켓 전송**이 잡힙니다",
      narration: "맨 위에서는 NCCL 같은 라이브러리가 쓸 전송을 고릅니다. RDMA 장치를 찾지 못하면 오류 없이 소켓 전송이 잡히고, 이 선택은 로그 한 줄에 남습니다.",
      mentions: ["라이브러리", "소켓 전송"],
    },
    {
      label: "순서",
      title: "아래가 틀리면 위의 확인은 뜻이 없습니다",
      subtitle: "라이브러리 변수는 맨 마지막에 만집니다",
      diagram: {
        nodes: [LINK("warn"), GATE(), NICGPU(), LIB("muted"), SLOW_LINK, SLOW_GATE, SLOW_NIC, SLOW_LIB],
        highlight: ["link"],
      },
      takeaway: "**링크**가 좁으면 위의 변수를 만져도 소용없습니다",
      narration: "링크가 x8로 붙어 있다면 라이브러리의 환경 변수를 아무리 바꿔도 같은 병목이 남습니다. 그래서 링크부터 정상을 확인합니다.",
      mentions: ["링크", "라이브러리"],
    },
    {
      label: "올라가기",
      title: "아래에서 위로 한 구간씩 정상을 확인합니다",
      subtitle: "구간마다 확인 명령이 하나씩 있습니다",
      diagram: {
        nodes: [LINK("store"), GATE("store"), NICGPU("store"), LIB("store")],
        edges: [
          { from: "link", to: "gate", dir: "forward" },
          { from: "gate", to: "nicgpu", dir: "forward" },
          { from: "nicgpu", to: "lib", dir: "forward" },
        ],
        pulses: [
          { from: "link", to: "gate", kind: "request" },
          { from: "gate", to: "nicgpu", kind: "request", delay: 0.6 },
          { from: "nicgpu", to: "lib", kind: "request", delay: 1.2 },
        ],
        highlight: ["link"],
      },
      takeaway: "**정상**을 확인한 구간 위에서만 다음을 봅니다",
      narration: "링크가 정상이면 문지기, 그다음 NIC와 GPU 사이, 마지막에 라이브러리가 고른 길을 봅니다. 구간마다 정상일 때의 모양을 알아야 비정상이 보입니다.",
      mentions: ["링크", "문지기", "NIC와 GPU", "라이브러리"],
      textOnly: ["정상"],
    },
  ],
};
