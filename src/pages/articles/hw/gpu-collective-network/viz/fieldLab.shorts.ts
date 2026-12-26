import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { fieldLabScenes } from "../../fieldLabHead.ts";

/** 본문 대응: 현장 드릴 절(#field-lab) 머리 그림. 값은 그 절의 확인 원장과 예시 출력에서 가져왔다(실측 아님). */
export const COLL_LAB_SHORT: ShortExplainerSpec = {
  id: "coll-lab",
  tag: "현장 드릴",
  question: "어느 길로 합쳤을까?",
  scenes: fieldLabScenes({
    boxes: {
      items: ["2→4→전체", "규모를 넓힘"],
      command: ["all-reduce", "NCCL log"],
      normal: ["NET/IB", "값 오류 0"],
      failure: ["NET/Socket", "rank 13 대기"],
      action: ["host 점검", "GID·route"],
    },
    scenes: [
      { label: "명령", title: "규모를 넓히며 log와 함께 돌린다", subtitle: "rank마다 log 파일", takeaway: "**2→4→전체**로 넓히며 **all-reduce**를 돌린다", narration: "node를 2→4→전체로 넓히며 message 크기를 바꿔 all-reduce를 돌리고 rank마다 NCCL log를 남긴다.", mentions: ["2→4→전체", "all-reduce", "NCCL log"] },
      { label: "정상", title: "의도한 RDMA 길을 썼는지 먼저 본다", subtitle: "transport와 정확성", takeaway: "**NET/IB**와 **값 오류 0**을 함께 본다", narration: "log에 NET/IB와 HCA가 보이고 값 오류 0이며 busbw가 node 수에 맞는 기준 안이면 승인한다.", mentions: ["NET/IB", "값 오류 0"] },
      { label: "실패", title: "socket으로 물러난 채 rank가 멈춘다", subtitle: "IB 장치를 못 찾음", takeaway: "**NET/Socket**은 느리다는 말보다 먼저 볼 증거다", narration: "IB 장치를 찾지 못해 NET/Socket으로 물러나고 rank 13 대기 끝에 timeout이 난다.", mentions: ["NET/Socket", "rank 13 대기"] },
      { label: "조치", title: "멈춘 rank의 host부터 좁혀 간다", subtitle: "manifest·GID·counter", takeaway: "**host 점검**은 rank 13에서 시작한다", narration: "rank 13 host 점검으로 RDMA 구성 목록, GID·route, fabric counter를 확인한다.", mentions: ["host 점검", "GID·route"] },
    ],
  }),
};
