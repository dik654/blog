/** 본문 대응: #need 절 머리 그림. 값은 본문 값이고 노드 수·이미지 구분은 (가정)이다. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

export const COMPAT_HOST_SHORT: ShortExplainerSpec = {
  id: "cmp-host",
  tag: "5절 경계",
  question: "이미지 다이제스트만 고정하면 될까?",
  scenes: [
    {
      label: "고정",
      title: "컨테이너 안은 고정할 수 있다",
      subtitle: "사용자 공간",
      diagram: {
        nodes: [
          N("box", "컨테이너", "CUDA·NCCL", C[0], R[0], "accent"),
          N("dig", "image digest", "파일 고정", C[1], R[1], "base"),
        ],
        edges: [{ from: "box", to: "dig" }],
        pulses: [{ from: "box", to: "dig", kind: "payload" }],
        highlight: ["box", "dig"],
      },
      takeaway: "**image digest**는 컨테이너 안을 고정한다",
      narration: "컨테이너 안의 CUDA runtime과 프레임워크는 image digest로 고정할 수 있다.",
      mentions: ["컨테이너", "image digest"],
    },
    {
      label: "밖의 것",
      title: "드라이버와 펌웨어는 호스트에 남는다",
      subtitle: "digest 바깥",
      diagram: {
        nodes: [
          N("box", "컨테이너", "CUDA·NCCL", C[0], R[0], "base"),
          N("dig", "image digest", "파일 고정", C[1], R[1], "base"),
          N("host", "호스트", "드라이버·NIC", C[0], R[2], "warn"),
        ],
        edges: [{ from: "box", to: "dig" }, { from: "box", to: "host" }],
        pulses: [{ from: "box", to: "host", kind: "payload" }],
        highlight: ["host"],
      },
      takeaway: "**호스트**의 드라이버와 NIC 펌웨어는 digest 밖이다",
      narration: "GPU kernel driver는 호스트가 제공하고 NIC의 RDMA kernel module과 펌웨어도 호스트에 남는다.",
      mentions: ["호스트"],
    },
    {
      label: "명세",
      title: "실행 단위는 호환 명세다",
      subtitle: "compatibility manifest",
      diagram: {
        nodes: [
          N("box", "컨테이너", "CUDA·NCCL", C[0], R[0], "base"),
          N("dig", "image digest", "파일 고정", C[1], R[1], "base"),
          N("host", "호스트", "드라이버·NIC", C[0], R[2], "base"),
          N("man", "호환 명세", "둘을 묶음", C[1], R[3], "store"),
        ],
        edges: [{ from: "box", to: "dig" }, { from: "box", to: "host" }, { from: "dig", to: "man" }, { from: "host", to: "man" }],
        pulses: [{ from: "host", to: "man", kind: "payload" }],
        highlight: ["man"],
      },
      takeaway: "**호환 명세**가 재현할 수 있는 실행 단위다",
      narration: "image digest와 호스트 버전, 런타임·scheduler 설정을 묶은 호환 명세가 재현할 수 있는 실행 단위다.",
      mentions: ["image digest", "호환 명세"],
    },
  ],
};
