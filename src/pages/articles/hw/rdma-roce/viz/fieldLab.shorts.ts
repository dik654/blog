import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { fieldLabScenes } from "../../fieldLabHead.ts";

/** 본문 대응: 현장 드릴 절(#field-lab) 머리 그림. 값은 그 절의 확인 원장과 예시 출력에서 가져왔다(실측 아님). */
export const RDMA_LAB_SHORT: ShortExplainerSpec = {
  id: "rdma-lab",
  tag: "현장 드릴",
  question: "ACTIVE면 된 걸까?",
  scenes: fieldLabScenes({
    boxes: {
      items: ["네 층", "장치~전송"],
      command: ["ib_write_bw", "두 host"],
      normal: ["GID index 3", "RoCE v2"],
      failure: ["v1 ↔ v2", "GID 불일치"],
      action: ["주소부터", "VLAN·route"],
    },
    scenes: [
      { label: "명령", title: "collective보다 verbs 길을 먼저 연다", subtitle: "server를 띄우고 peer에서 실행", takeaway: "**네 층**을 보고 **ib_write_bw**로 건넌다", narration: "장치, 주소, fabric, 전송의 네 층을 본다. 두 host에서 같은 device·port·GID index를 적고 ib_write_bw를 돌린다.", mentions: ["네 층", "ib_write_bw", "두 host"] },
      { label: "정상", title: "같은 주소 방식으로 오류 없이 건넌다", subtitle: "port ACTIVE", takeaway: "**GID index 3**의 **RoCE v2**로 통과한다", narration: "port가 ACTIVE이고 GID index 3이 RoCE v2이며 실패 0, 대역폭이 기준 안이면 NCCL log에서 같은 HCA인지 확인한다.", mentions: ["GID index 3", "RoCE v2"] },
      { label: "실패", title: "port는 ACTIVE인데 연결이 안 된다", subtitle: "두 끝의 version이 다름", takeaway: "**GID 불일치**는 port 상태로 안 보인다", narration: "port는 ACTIVE인데 local은 v1, peer는 v2인 v1 ↔ v2 GID 불일치로 연결에 실패한다.", mentions: ["v1 ↔ v2", "GID 불일치"] },
      { label: "조치", title: "cable보다 주소와 길을 먼저 맞춘다", subtitle: "firewall·RoCE mode 포함", takeaway: "**주소부터** 대조하고 다시 건넌다", narration: "GID, VLAN·route, firewall, RoCE mode를 주소부터 대조한다. port ACTIVE만으로 fabric을 승인하지 않는다.", mentions: ["주소부터", "VLAN·route"] },
    ],
  }),
};
