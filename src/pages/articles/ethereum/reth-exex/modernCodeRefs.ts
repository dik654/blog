import type { CodeRef } from "@/components/code/types";
import notification from "./codebase/reth-v2.8.1/notification.rs?raw";
import managerDelivery from "./codebase/reth-v2.8.1/manager-delivery.rs?raw";
import finishedHeight from "./codebase/reth-v2.8.1/finished-height.rs?raw";
import restartCatchup from "./codebase/reth-v2.8.1/restart-catchup.rs?raw";

export const rethExExCodeRefs: Record<string, CodeRef> = {
  "exex-notification": {
    path: "reth-v2.8.1/crates/exex/types/src/notification.rs",
    code: notification,
    lang: "rust",
    highlight: [4, 32],
    desc: "추가할 때는 새 구간을, 취소할 때는 이전 구간을, 갈래를 바꿀 때는 두 구간을 모두 보낸다.",
    annotations: [
      { lines: [5, 15], color: "sky", note: "기준 체인에 생긴 변화를 세 종류로 나눈다." },
      { lines: [18, 32], color: "amber", note: "확장 기능은 취소할 구간과 새로 반영할 구간을 따로 꺼내 순서대로 처리한다." },
    ],
  },
  "manager-delivery": {
    path: "reth-v2.8.1/crates/exex/exex/src/context.rs + manager.rs",
    code: managerDelivery,
    lang: "rust",
    highlight: [4, 36],
    desc: "관리자가 알림을 1개만 담는 채널에 넣으면 전달은 끝난다. 확장 기능의 저장이 끝났는지는 아직 알 수 없다.",
    annotations: [
      { lines: [4, 7], color: "rose", note: "Reth가 전달을 마쳤다고 보는 시점이다." },
      { lines: [9, 15], color: "amber", note: "공용 버퍼와 확장 기능의 전용 채널을 따로 둔다." },
      { lines: [17, 31], color: "sky", note: "갈래 교체와 취소는 완료 높이 아래에서 일어나도 알린다." },
      { lines: [33, 36], color: "emerald", note: "필요한 모든 확장 기능에 전달한 뒤 공용 버퍼에서 지운다." },
    ],
  },
  "finished-height": {
    path: "reth-v2.8.1/crates/exex/exex/src/event.rs + manager.rs",
    code: finishedHeight,
    lang: "rust",
    highlight: [4, 32],
    desc: "FinishedHeight로 처리를 마쳤고 그 이전 블록도 더 필요 없다고 알린다. 로그 정리에는 해시와 최종 확정한 헤더도 쓴다.",
    annotations: [
      { lines: [4, 9], color: "sky", note: "갈래를 바꿀 때 완료 위치가 뒤로 갈 수 있다." },
      { lines: [11, 20], color: "amber", note: "공통 높이는 각 확장 기능이 알린 번호 가운데 가장 작다." },
      { lines: [22, 32], color: "emerald", note: "해시를 확인한 뒤 각 완료 높이와 합의 측의 확정 높이 중 가장 낮은 번호를 쓴다." },
    ],
  },
  "restart-catchup": {
    path: "reth-v2.8.1/crates/exex/exex/src/notifications.rs",
    code: restartCatchup,
    lang: "rust",
    highlight: [5, 36],
    desc: "저장한 위치가 기준 체인에 있는지 확인한다. 빠진 구간을 채운 뒤 그동안 쌓인 알림부터 보낸다.",
    annotations: [
      { lines: [8, 14], color: "rose", note: "저장한 위치가 기준 체인에 없다면 WAL을 읽어 이전 변화를 되돌릴 알림을 만든다." },
      { lines: [16, 21], color: "sky", note: "현재 기준 체인에서 빠진 구간을 노드의 저장소에서 읽는다." },
      { lines: [23, 31], color: "amber", note: "구간을 채우는 동안 들어온 갈래 교체와 이후 구간의 알림 등을 따로 둔다." },
      { lines: [33, 36], color: "emerald", note: "빠진 구간을 채우고 대기 중이던 알림부터 전한 다음 평소처럼 처리한다." },
    ],
  },
};

export const RETH_EXEX_PROJECT_META = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · Rust",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
} as const;
