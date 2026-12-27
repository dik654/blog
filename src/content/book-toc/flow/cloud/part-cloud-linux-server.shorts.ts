import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(1권 2부 Linux 서버 한 대) 흐름. 권 층 2부 장면(C1·R1)의 확대다.
 * 본문 대응: 목차 원장의 두 장(linux-kernel-basics → linux-incidents).
 */
const ZOOM = { path: ["Cloud", "서버 한 대", "Linux 서버"], origin: { x: 222, y: 99 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const C1 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c1", label: "커널의 분배", role: "CPU·메모리·파일", x: C[1], y: R[0], tone });
const C2 = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "c2", label: "원인 좁히기", role: "자원 하나로", x: C[1], y: R[1], tone });

export const CLOUD_PART_LINUX_SERVER_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-part-linux",
  tag: "2부 Linux 서버",
  question: "서버 안에선 왜 느릴까?",
  scenes: [
    {
      label: "문제",
      title: "CPU는 40%인데 작업이 느리다",
      subtitle: "2부의 흐름: 나누는 법에서 원인으로",
      diagram: {
        nodes: [REQ("서버에서 느림"), C1(), C2()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**가 느린 까닭은 사용률만으로 모른다",
      narration: "(가정) CPU 두 개짜리 서버에서 요청 하나가 느리다. top의 CPU 사용률은 40%인데 load average는 3을 넘는다.",
      mentions: ["요청 하나"],
    },
    {
      label: "1장",
      title: "커널이 프로세스에 자원을 나눠 준다",
      subtitle: "다음 층에서 확대: 1장의 여섯 글",
      diagram: {
        nodes: [REQ("시스템 콜로 부탁"), C1("accent"), C2()],
        edges: [{ from: "req", to: "c1" }],
        pulses: [{ from: "req", to: "c1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c1"],
      },
      takeaway: "**커널의 분배**를 알아야 기다린 곳이 보인다",
      narration: "요청을 처리하는 프로그램은 시스템 콜로 커널에 일을 부탁한다. 커널의 분배에 따라 CPU를 받거나 디스크와 연결을 기다리며 잠든다.",
      mentions: ["커널의 분배", "시스템 콜", "요청"],
    },
    {
      label: "2장",
      title: "증상 하나에서 자원 하나를 골라낸다",
      subtitle: "다음 층에서 확대: 2장의 여섯 글",
      diagram: {
        nodes: [REQ("증상으로 드러남"), C1(), C2("accent"), { id: "sym", label: "종료 코드 137", role: "SIGKILL", x: C[0], y: R[1], tone: "warn" }],
        edges: [{ from: "c1", to: "c2" }],
        pulses: [{ from: "c1", to: "c2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["c2", "sym"],
      },
      takeaway: "**원인 좁히기**는 메모리·디스크·연결을 하나씩 본다",
      narration: "기다림은 load 상승이나 137 종료 같은 증상으로 나타난다. 원인 좁히기에서는 메모리, 디스크, 프로세스, 연결, 부팅을 하나씩 확인한다.",
      mentions: ["원인 좁히기", "증상", "137"],
    },
  ],
};
