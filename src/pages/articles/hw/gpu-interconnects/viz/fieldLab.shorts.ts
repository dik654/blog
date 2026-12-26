import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { fieldLabScenes } from "../../fieldLabHead.ts";

/** 본문 대응: 현장 드릴 절(#field-lab) 머리 그림. 값은 그 절의 확인 원장과 예시 출력에서 가져왔다(실측 아님). */
export const IC_LAB_SHORT: ShortExplainerSpec = {
  id: "ic-lab",
  tag: "현장 드릴",
  question: "느린 쌍을 어떻게 찾을까?",
  scenes: fieldLabScenes({
    boxes: {
      items: ["topology 표", "GPU·CPU·NIC"],
      command: ["pair 시험", "쌍마다 전송"],
      normal: ["NV18", "P2P 켜짐"],
      failure: ["SYS", "지연 5배"],
      action: ["pair 격리", "원인 확인 뒤"],
    },
    scenes: [
      { label: "명령", title: "설계의 표를 실제 전송과 대조한다", subtitle: "nvidia-smi topo와 pair 시험", takeaway: "**topology 표**만으로 끝내지 않고 **pair 시험**을 돌린다", narration: "GPU·CPU·NIC의 경로를 topology 표로 적고, pair 시험으로 쌍마다 대역폭과 지연을 잰다.", mentions: ["topology 표", "pair 시험"] },
      { label: "정상", title: "예상한 직결 경로가 그대로 나온다", subtitle: "GPU0과 GPU1", takeaway: "**NV18**이고 **P2P 켜짐**이면 배치에 연결한다", narration: "GPU0과 GPU1이 NV18이고 P2P 켜짐이며 대역폭이 기준 안이면 topology label에 연결한다.", mentions: ["NV18", "P2P 켜짐"] },
      { label: "실패", title: "한 쌍만 먼 길로 돌아간다", subtitle: "GPU4와 GPU5", takeaway: "**SYS**가 나오면 설계한 NV18과 다르다", narration: "GPU4와 GPU5가 SYS로 나오고 P2P가 꺼져 지연이 기준의 지연 5배라면 그 쌍의 문제다.", mentions: ["SYS", "지연 5배"] },
      { label: "조치", title: "원인을 확인하고 그 쌍을 떼어 놓는다", subtitle: "slot·fabric manager·상태", takeaway: "확인한 뒤 **pair 격리**를 한다", narration: "CUDA·NVLink 상태, slot과 baseboard 목록, fabric manager와 hardware 상태를 확인한 뒤 pair 격리를 한다.", mentions: ["pair 격리"] },
    ],
  }),
};
