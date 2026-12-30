import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #boundary. 진단은 계층 순서로 내려가고 고칠 곳은 증상마다 다르다. */
export const BOUNDARY_SHORT: ShortExplainerSpec = {
  id: "lnet-boundary",
  tag: "진단 순서",
  question: "어디부터 볼까?",
  scenes: [
    {
      label: "장치",
      title: "장치와 MAC 표를 본다",
      subtitle: "veth 짝과 bridge 포트",
      diagram: {
        nodes: [
          { id: "link", label: "ip -br", role: "link·addr", x: C[0], y: R[0], tone: "accent" },
          { id: "fdb", label: "bridge fdb", role: "Pod MAC", x: C[1], y: R[0], tone: "accent" },
          { id: "route", label: "ip route get", role: "다음 차례", x: C[1], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "link", to: "fdb" }, { from: "fdb", to: "route" }],
        highlight: ["link", "fdb"],
      },
      takeaway: "**ip -br**로 장치를, **bridge fdb**로 MAC 학습을 확인한다",
      narration: "먼저 ip -br link와 addr로 veth 짝과 bridge 포트가 살아 있는지 보고, bridge fdb show로 Pod MAC이 학습돼 있는지 본다.",
      mentions: ["ip -br", "bridge fdb", "Pod MAC"],
    },
    {
      label: "경로·규칙",
      title: "경로와 규칙을 읽는다",
      subtitle: "6절과 7절의 자리",
      diagram: {
        nodes: [
          { id: "link", label: "ip -br", role: "link·addr", x: C[0], y: R[0], tone: "base" },
          { id: "fdb", label: "bridge fdb", role: "Pod MAC", x: C[1], y: R[0], tone: "base" },
          { id: "route", label: "ip route get", role: "장치·다음 홉", x: C[1], y: R[1], tone: "accent" },
          { id: "nft", label: "ip rule·nft", role: "끼어든 규칙", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "link", to: "fdb" }, { from: "fdb", to: "route" }, { from: "route", to: "nft" }],
        highlight: ["route", "nft"],
      },
      takeaway: "**ip route get**으로 길을, **ip rule·nft**로 규칙을 읽는다",
      narration: "ip route get으로 결정된 장치와 다음 홉을 확인하고, ip rule·nft 명령으로 끼어든 규칙과 다섯 훅의 규칙을 읽는다.",
      mentions: ["ip route get", "ip rule·nft"],
    },
    {
      label: "장부·이름",
      title: "conntrack과 이름 해석을 확인한다",
      subtitle: "8절과 3절",
      diagram: {
        nodes: [
          { id: "link", label: "ip -br", role: "link·addr", x: C[0], y: R[0], tone: "base" },
          { id: "fdb", label: "bridge fdb", role: "Pod MAC", x: C[1], y: R[0], tone: "base" },
          { id: "route", label: "ip route get", role: "장치·다음 홉", x: C[1], y: R[1], tone: "base" },
          { id: "nft", label: "ip rule·nft", role: "끼어든 규칙", x: C[0], y: R[1], tone: "base" },
          { id: "ct", label: "conntrack -S", role: "drop 수", x: C[0], y: R[2], tone: "accent" },
          { id: "dig", label: "dig", role: "질의 순서", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "link", to: "fdb" }, { from: "fdb", to: "route" }, { from: "route", to: "nft" }, { from: "nft", to: "ct" }, { from: "ct", to: "dig" }],
        highlight: ["ct", "dig"],
      },
      takeaway: "**conntrack -S**와 **dig**로 표와 질의 순서를 확인한다",
      narration: "conntrack -S의 drop을 세고, Pod 안에서 dig +search +showsearch로 실제 질의 순서를 본다.",
      mentions: ["conntrack -S", "dig", "질의 순서"],
    },
    {
      label: "고치기",
      title: "증상에 따라 고칠 곳이 다르다",
      subtitle: "이름, 상한, CNI 설정",
      diagram: {
        nodes: [
          { id: "link", label: "hairpin", role: "CNI 설정", x: C[0], y: R[0], tone: "base" },
          { id: "fdb", label: "bridge fdb", role: "Pod MAC", x: C[1], y: R[0], tone: "muted" },
          { id: "route", label: "ip route get", role: "장치·다음 홉", x: C[1], y: R[1], tone: "muted" },
          { id: "nft", label: "상한", role: "센 다음에", x: C[0], y: R[1], tone: "base" },
          { id: "ct", label: "수명", role: "timeout·종료", x: C[0], y: R[2], tone: "accent" },
          { id: "dig", label: "이름", role: "끝점·ndots", x: C[1], y: R[2], tone: "accent" },
        ],
        highlight: ["dig", "ct"],
      },
      takeaway: "**이름**, **수명**, **hairpin** 가운데 증상에 맞는 곳을 고친다",
      narration: "헛질의는 이름에 끝점을 붙이거나 ndots를 낮추고, table full은 상한을 올리기 전에 수명을 보며, 자기 Service 무응답은 hairpin을 켠다.",
      mentions: ["이름", "수명", "hairpin", "상한"],
    },
  ],
};
