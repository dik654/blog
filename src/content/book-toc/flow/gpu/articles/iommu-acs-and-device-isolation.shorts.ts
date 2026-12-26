// 장면 1 overview, 장면 2 per-device-table, 장면 3 walk, 장면 4 modes, 장면 5 fault, 장면 6 bypass, 장면 7 acs, 장면 8 groups, 장면 9 vm-vs-bare, 장면 10 verify
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: hw/iommu-acs-and-device-isolation. 장 층(chapter:device-memory-path)의 "IOMMU·ACS" 칸(C0·R2)을 확대한 그림이다.
 * 주인공 "버퍼 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있다. 이 글의 값: NIC 3b:00.0이 0xFFE01000에 쓰기,
 * 읽기 6번·600ns(100ns 가정), ACS 켜짐이면 합 100→50GB/s(링크 50GB/s 가정).
 * 질문 하나: 장치가 낸 주소는 누가 검사할까?
 */
const ZOOM = { path: ["2권 추론", "장치 길", "IOMMU·ACS"], origin: { x: 66, y: 173 } } as const;

type Tone = ShortNode["tone"];
const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: Tone): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const req = (role: string) => box("req", "버퍼 하나", role, 0, 0, "accent");
const nic = (role: string, tone?: Tone) => box("nic", "NIC", role, 1, 0, tone);
const gate = (role: string, tone?: Tone) => box("gate", "문지기", role, 1, 1, tone);
const ram = (role: string, tone?: Tone) => box("ram", "RAM", role, 1, 2, tone ?? "store");

function diagram(nodes: ShortNode[], path: readonly (readonly [string, string])[], highlight: string[]): ShortDiagram {
  const edges = path.map(([from, to]) => ({ from, to }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" }], zoom: ZOOM, highlight };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-iommu",
  tag: "38장 IOMMU",
  question: "장치 주소는 누가 검사할까?",
  scenes: [
    {
      label: "갈림",
      title: "한 문서가 IOMMU를 끄라고도 켜라고도 한다",
      subtitle: "1절 · 검사와 지름길",
      diagram: diagram(
        [req("장치가 쓸 곳"), nic("3b:00.0", "base"), gate("켤까 끌까", "accent"), ram("검사 전")],
        [["req", "nic"], ["nic", "gate"], ["gate", "ram"]],
        ["gate"],
      ),
      takeaway: "**문지기**를 켤지 끌지는 서버 쓰임에 달렸다",
      narration: "NIC가 버퍼 하나를 쓸 때 IOMMU라는 문지기가 사이에 설 수 있다. CUDA 가이드는 베어메탈에서는 끄라고 하고 가상 머신에서는 켜라고 한다.",
      mentions: ["버퍼 하나", "문지기", "NIC"],
      // 베어메탈·가상 머신 상자는 9절 장면에서 처음 그린다. 여기서는 갈림의 이유로만 부른다.
      textOnly: ["베어메탈", "가상 머신"],
    },
    {
      label: "장치마다",
      title: "문지기는 장치마다 따로 표를 둔다",
      subtitle: "2절 · 같은 숫자, 다른 곳",
      diagram: diagram(
        [req("장치 주소"), nic("3b:00.0", "base"), gate("장치마다 표", "accent"), ram("표가 고른 쪽"), box("other", "다른 장치", "다른 표를 씀", 0, 1, "muted")],
        [["req", "nic"], ["nic", "gate"], ["gate", "ram"]],
        ["other", "gate"],
      ),
      takeaway: "**다른 장치**의 같은 주소는 다른 곳을 가리킨다",
      narration: "문지기는 요청자 번호로 표를 골라 장치 주소를 RAM의 물리 주소로 바꾼다. 다른 장치는 같은 숫자를 써도 다른 표를 거치므로 NIC의 버퍼 하나를 건드리지 못한다.",
      mentions: ["문지기", "다른 장치", "버퍼 하나"],
    },
    {
      label: "표 읽기",
      title: "0xFFE01000 하나를 바꾸는 데 표를 여섯 번 읽는다",
      subtitle: "3절 · 루트, 컨텍스트, 네 단계",
      diagram: diagram(
        [req("0xFFE01000"), nic("3b:00.0", "base"), gate("읽기 6번", "accent"), ram("물리 주소"), box("cost", "600ns", "캐시에 없을 때", 0, 1, "accent")],
        [["req", "nic"], ["nic", "gate"], ["gate", "ram"]],
        ["gate", "cost"],
      ),
      takeaway: "**읽기 6번**, 100ns로 가정하면 **600ns**다",
      narration: "NIC 3b:00.0이 0xFFE01000에 쓰면 루트 표와 컨텍스트 표를 거쳐 네 단계를 내려가므로 읽기 6번이다. 한 번 100ns를 가정하면 600ns이고, 캐시에 있으면 더 읽지 않는다.",
      mentions: ["0xFFE01000", "읽기 6번", "600ns"],
    },
    {
      label: "세 상태",
      title: "꺼짐·통과·변환 가운데 변환만 주소를 바꾼다",
      subtitle: "4절 · 문서마다 허용 범위가 다르다",
      diagram: diagram(
        [req("장치 주소"), nic("3b:00.0", "base"), gate("변환이면 바꿈", "accent"), ram("꺼짐·통과는 그대로"), box("same", "통과", "identity", 0, 1, "accent")],
        [["req", "nic"], ["nic", "gate"], ["gate", "ram"]],
        ["same"],
      ),
      takeaway: "**통과**와 꺼짐은 장치 주소가 물리 주소다",
      narration: "IOMMU가 꺼졌거나 identity인 통과 상태면 장치가 낸 주소가 그대로 물리 주소라 P2P의 전제가 지켜진다. 변환 상태의 문지기는 장치마다 표로 바꾼다.",
      mentions: ["통과", "문지기", "identity"],
    },
    {
      label: "폴트",
      title: "표에 없는 주소는 버려지고 기록이 남는다",
      subtitle: "5절 · 로그 한 줄",
      diagram: diagram(
        [req("표에 없는 주소"), nic("3b:00.0 쓰기", "warn"), gate("막고 기록", "warn"), ram("닿지 않음", "muted"), box("log", "폴트 로그", "누가·어디·왜", 0, 1, "warn")],
        [["req", "nic"], ["nic", "gate"], ["gate", "log"]],
        ["log"],
      ),
      takeaway: "**폴트 로그**가 문제 장치를 찾는 단서다",
      narration: "변환 모드의 문지기는 표에 없는 주소를 버려 RAM에 닿지 않게 하고, 누가 어느 방향으로 어디에 접근했는지를 폴트 로그에 남긴다.",
      mentions: ["폴트 로그", "문지기", "RAM"],
    },
    {
      label: "지름길",
      title: "스위치에서 꺾인 패킷은 문지기를 지나지 않는다",
      subtitle: "6절 · GPU 창으로 직행",
      diagram: diagram(
        [req("GPU로 보냄"), nic("GPU 창에 씀", "accent"), gate("지나지 않음", "muted"), ram("닿지 않음", "muted"), box("sw", "스위치", "주소 보고 꺾음", 0, 1, "accent"), box("gpu", "GPU", "창으로 받음", 0, 2, "accent")],
        [["req", "nic"], ["req", "sw"], ["sw", "gpu"]],
        ["sw", "gpu"],
      ),
      takeaway: "**스위치**가 꺾으면 검사도 폴트 기록도 없다",
      narration: "NIC가 버퍼 하나를 GPU 창의 주소로 쓰면 같은 스위치가 GPU로 꺾는다. 이 길은 문지기에 닿지 않는다.",
      mentions: ["버퍼 하나", "스위치", "GPU", "문지기"],
    },
    {
      label: "ACS",
      title: "ACS를 켜면 위로 올려 검사하고 속도를 내준다",
      subtitle: "7절 · 합 100→50GB/s",
      diagram: diagram(
        [req("GPU로 보냄"), nic("GPU 창에 씀", "base"), gate("위에서 검사", "accent"), box("gpu", "GPU", "검사 뒤 받음", 0, 2), box("sw", "스위치", "ACS 켬", 0, 1, "accent"), box("sum", "P2P 두 건", "합 100→50GB/s", 0, 3, "warn")],
        [["req", "sw"], ["sw", "gate"]],
        ["gate", "sum"],
      ),
      takeaway: "**ACS**를 켜면 격리를 얻고 지름길을 잃는다",
      narration: "ACS를 켠 스위치는 패킷을 위로 올려 문지기를 지나게 한다. 링크 50GB/s를 가정하면 동시에 하는 P2P 두 건의 합이 100GB/s에서 50GB/s로 준다.",
      mentions: ["ACS", "스위치", "문지기", "P2P 두 건"],
    },
    {
      label: "그룹",
      title: "검사를 피해 오갈 수 있는 장치는 한 그룹이다",
      subtitle: "8절 · 격리의 단위",
      diagram: diagram(
        [req("장치 사이 전송"), nic("같은 브리지 아래", "warn"), gate("못 보는 길", "muted"), box("sw", "브리지", "ACS 없음", 0, 1, "warn"), box("dev", "다른 장치", "같은 그룹", 0, 2, "warn")],
        [["req", "sw"], ["sw", "dev"]],
        ["dev"],
      ),
      takeaway: "한 그룹은 **한 소유자**에게만 통째로 넘긴다",
      narration: "ACS가 없는 브리지 아래에서는 NIC와 다른 장치가 검사를 피해 주고받을 수 있어 커널이 둘을 같은 그룹으로 묶고, 한 소유자에게만 넘긴다.",
      mentions: ["브리지", "다른 장치", "같은 그룹"],
    },
    {
      label: "정반대",
      title: "베어메탈과 가상 머신은 반대로 정한다",
      subtitle: "9절 · 지름길이냐 격리냐",
      diagram: diagram(
        [req("누가 쓰나"), nic("나눠 주는가", "base"), box("bare", "베어메탈", "끄거나 통과", 0, 1, "accent"), box("vm", "가상 머신", "IOMMU·ACS 필수", 1, 1, "accent")],
        [["req", "bare"], ["nic", "vm"]],
        ["bare", "vm"],
      ),
      takeaway: "**가상 머신**에서는 ACS를 끌 수 없다",
      narration: "혼자 쓰는 베어메탈은 지름길이 필요해 IOMMU를 끄거나 통과로 두고 ACS를 확인한다. 가상 머신은 장치를 따로 떼어 줘야 해서 IOMMU와 ACS가 필수다.",
      mentions: ["베어메탈", "가상 머신"],
      textOnly: ["문지기"],
    },
    {
      label: "확인",
      title: "지금 상태는 dmesg, ACSCtl, 그룹으로 읽는다",
      subtitle: "10절 · 보는 곳까지만",
      diagram: diagram(
        [req("지금 어느 길"), nic("3b:00.0", "base"), box("dmesg", "dmesg", "IOMMU 상태", 0, 1, "accent"), box("acs", "ACSCtl", "브리지의 ACS", 0, 2, "accent"), box("group", "그룹", "type 파일", 1, 2)],
        [["req", "dmesg"], ["dmesg", "acs"], ["acs", "group"]],
        ["dmesg", "acs"],
      ),
      takeaway: "**dmesg**와 **ACSCtl**을 먼저 읽는다",
      narration: "커널이 IOMMU를 어떻게 잡았는지는 dmesg로, 브리지의 설정은 ACSCtl 줄로 본다. 그룹과 type 파일까지 읽으면 버퍼 하나가 검사를 받는지 꺾이는지 알 수 있다.",
      mentions: ["dmesg", "ACSCtl", "그룹", "버퍼 하나"],
    },
  ],
};
