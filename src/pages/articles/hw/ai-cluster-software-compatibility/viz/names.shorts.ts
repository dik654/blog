/** 본문 대응: #names 절 머리 그림. 값은 본문 값이고 노드 수·이미지 구분은 (가정)이다. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const COMPAT_NAMES_SHORT: ShortExplainerSpec = {
  id: "cmp-names",
  tag: "6절 이름",
  question: "세 이름은 각각 뭘까?",
  scenes: [
    {
      label: "NCCL",
      title: "집단 연산의 경로를 고른다",
      subtitle: "라이브러리",
      diagram: {
        nodes: [
          N("job", "16대 작업", "합계·복사", C[0], R[0], "base"),
          N("nccl", "NCCL", "경로 고름", C[1], R[1], "accent"),
        ],
        edges: [{ from: "job", to: "nccl" }],
        pulses: [{ from: "job", to: "nccl", kind: "payload" }],
        highlight: ["nccl"],
      },
      takeaway: "**NCCL**은 스케줄러가 아니고 망 장비를 대신하지 않는다",
      narration: "NCCL은 여러 GPU의 합계·복사·모으기에 맞는 경로를 고르는 라이브러리다.",
      mentions: ["NCCL"],
    },
    {
      label: "OFED",
      title: "RDMA 드라이버·도구 묶음",
      subtitle: "통신 경로의 아래",
      diagram: {
        nodes: [
          N("job", "16대 작업", "합계·복사", C[0], R[0], "base"),
          N("nccl", "NCCL", "경로 고름", C[1], R[1], "base"),
          N("ofed", "OFED", "RDMA 묶음", C[0], R[2], "accent"),
        ],
        edges: [{ from: "job", to: "nccl" }, { from: "nccl", to: "ofed" }],
        pulses: [{ from: "nccl", to: "ofed", kind: "payload" }],
        highlight: ["ofed"],
      },
      takeaway: "**OFED**는 RDMA용 드라이버·라이브러리·도구 묶음이다",
      narration: "OFED라는 이름은 RDMA용 커널 드라이버·사용자 라이브러리·도구 묶음을 가리킨다.",
      mentions: ["OFED"],
    },
    {
      label: "DOCA",
      title: "DOCA는 더 넓은 SDK 체계다",
      subtitle: "BlueField·ConnectX",
      diagram: {
        nodes: [
          N("job", "16대 작업", "합계·복사", C[0], R[0], "base"),
          N("nccl", "NCCL", "경로 고름", C[1], R[1], "base"),
          N("ofed", "OFED", "RDMA 묶음", C[0], R[2], "base"),
          N("doca", "DOCA", "더 넓은 SDK", C[1], R[3], "accent"),
        ],
        edges: [{ from: "job", to: "nccl" }, { from: "nccl", to: "ofed" }, { from: "ofed", to: "doca" }],
        pulses: [{ from: "ofed", to: "doca", kind: "payload" }],
        highlight: ["doca"],
      },
      takeaway: "**DOCA**의 doca-ofed profile은 드라이버·도구만 설치한다",
      narration: "DOCA는 BlueField·ConnectX용으로 더 넓은 SDK·패키지 체계이고, doca-ofed profile은 MLNX_OFED와 비슷한 드라이버·도구만 넣는다.",
      mentions: ["DOCA"],
    },
  ],
};
