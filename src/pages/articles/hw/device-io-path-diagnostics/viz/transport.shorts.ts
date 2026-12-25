import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: library(라이브러리가 고른 길을 로그 한 줄로 읽기).
 * 로그 줄의 꼴은 NCCL 공개 소스 src/transport/net.cc의 INFO 호출에서 확인한 것이다:
 *   "Channel %02d/%d : %d[%d] -> %d[%d] [send] via NET/%s/%d%s%s%s" 이고, GPU 직접(GDR)이 켜진 길에만 "/GDRDMA"가 붙는다.
 *   NET/뒤의 이름은 선택된 네트워크 플러그인 이름(IB 또는 Socket), 그다음 숫자는 네트워크 장치 번호다.
 * 아래 줄 예시는 소스의 형식 문자열에서 만든 예상 형태이며 이 서버에서 실행한 출력이 아니다.
 */

const GPU = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "gpu", label: "GPU 메모리", role, x: C[0], y: R[0], tone });
const HOST = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "host", label: "호스트 메모리", role, x: C[1], y: R[0], tone });
const NIC = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "nic", label: "NIC", role, x: C[0], y: R[1], tone });
const SOCK = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "sock", label: "커널 소켓", role, x: C[1], y: R[1], tone });
const LINE = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "line", label: "로그 줄", role, x: C[0], y: R[2], w: 284, tone });

export const NCCL_TRANSPORT_LINE_SHORT: ShortExplainerSpec = {
  id: "device-io-nccl-transport-line",
  tag: "장치 I/O 경로 진단",
  question: "NCCL 로그의 길 이름 한 줄은 데이터가 실제로 어디를 지났는지 어떻게 말해 줄까?",
  scenes: [
    {
      label: "직접",
      title: "GPU 메모리에서 NIC로 직접 가는 길",
      subtitle: "줄 끝에 GDRDMA가 붙습니다",
      diagram: {
        nodes: [GPU("송신 버퍼"), NIC("바로 읽음"), LINE("via NET/IB/0/GDRDMA")],
        edges: [{ from: "gpu", to: "nic", label: "직접", dir: "forward" }],
        pulses: [{ from: "gpu", to: "nic", kind: "payload" }],
        highlight: ["line"],
      },
      takeaway: "줄 끝의 **GDRDMA**가 직접 길의 표시입니다",
      narration: "NIC가 GPU 메모리를 바로 읽는 길이면 로그 줄은 via NET/IB/0/GDRDMA처럼 끝납니다. 전송 이름 뒤의 숫자는 네트워크 장치 번호입니다.",
      mentions: ["GPU 메모리", "NIC", "로그 줄", "GDRDMA"],
    },
    {
      label: "경유",
      title: "호스트 메모리를 거치면 GDRDMA가 빠집니다",
      subtitle: "같은 IB인데 줄이 다릅니다",
      diagram: {
        nodes: [GPU("송신 버퍼"), HOST("한 번 내림", "warn"), NIC("호스트에서 읽음"), LINE("via NET/IB/0", "warn")],
        edges: [{ from: "gpu", to: "host", label: "복사" }, { from: "host", to: "nic", label: "읽기", labelSide: "flip" }],
        pulses: [{ from: "gpu", to: "host", kind: "payload" }],
        highlight: ["host", "line"],
      },
      takeaway: "**GDRDMA**가 없으면 호스트 메모리를 거친 길입니다",
      narration: "직접 길이 준비되지 않으면 데이터는 호스트 메모리에 한 번 내려간 뒤 NIC가 읽습니다. 전송 이름은 그대로 IB라서 줄 끝에 GDRDMA가 있는지가 구분점입니다.",
      mentions: ["호스트 메모리"],
      textOnly: ["GDRDMA"], // 줄 끝에 없는 것이 요점이라 그림에 글자로 둘 수 없다
    },
    {
      label: "소켓",
      title: "RDMA를 못 찾으면 소켓 전송이 잡힙니다",
      subtitle: "이름이 IB에서 Socket으로 바뀝니다",
      diagram: {
        nodes: [GPU("송신 버퍼", "muted"), HOST("한 번 내림", "warn"), NIC("RDMA 안 씀", "muted"), SOCK("TCP로 보냄", "warn"), LINE("via NET/Socket/0", "warn")],
        edges: [{ from: "host", to: "sock", label: "복사", dir: "forward" }, { from: "gpu", to: "host", dir: "forward" }],
        pulses: [{ from: "host", to: "sock", kind: "payload" }],
        highlight: ["sock", "line"],
      },
      takeaway: "줄에 **Socket**이 보이면 RDMA가 아닙니다",
      narration: "RDMA 장치를 찾지 못하거나 IB 전송을 끄면 NCCL은 오류 없이 소켓 전송으로 내려갑니다. 줄은 via NET/Socket/0처럼 바뀌고 데이터는 커널 소켓을 지납니다.",
      mentions: ["커널 소켓"],
    },
    {
      label: "한쪽만",
      title: "보내는 쪽과 받는 쪽은 줄이 따로입니다",
      subtitle: "송신만 호스트를 거칠 수 있습니다",
      diagram: {
        nodes: [GPU("송신은 내림"), HOST("송신 경유", "warn"), NIC("수신은 직접"), LINE("[send] 줄과 [receive] 줄", "accent")],
        edges: [{ from: "gpu", to: "host", label: "송신", dir: "forward" }, { from: "host", to: "nic", dir: "forward" }],
        pulses: [{ from: "gpu", to: "host", kind: "payload" }],
        highlight: ["line"],
      },
      takeaway: "**[send]** 줄과 **[receive]** 줄을 따로 봅니다",
      narration: "소스에서 송신 줄과 수신 줄은 따로 찍히고 GDRDMA 표시도 각각 정해집니다. 기본값이 방향마다 다를 수 있어 한쪽 줄만 보고 판단하지 않습니다.",
      mentions: ["[send]", "[receive]"],
    },
    {
      label: "읽는 법",
      title: "줄을 읽는 순서는 전송, 장치 번호, 표시입니다",
      subtitle: "그다음에야 변수를 바꿉니다",
      diagram: {
        nodes: [LINE("via NET/전송/장치번호/GDRDMA", "accent"), NIC("전송이 IB인가", "base"), GPU("GDRDMA가 있나", "base")],
        edges: [{ from: "nic", to: "gpu", label: "다음", dir: "forward" }],
        highlight: ["line"],
      },
      takeaway: "먼저 **전송**, 다음에 **GDRDMA** 유무를 봅니다",
      narration: "전송 이름이 IB인지 Socket인지를 먼저 보고, IB라면 GDRDMA 표시가 있는지를 봅니다. 줄 형식은 NCCL 버전에 따라 달라질 수 있어 쓰는 버전의 소스나 문서로 확인합니다.",
      mentions: ["GDRDMA"],
    },
  ],
};
