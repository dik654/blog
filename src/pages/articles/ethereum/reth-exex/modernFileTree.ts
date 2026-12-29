import type { FileNode } from "@/components/code/types";

const file = (name: string, path: string, codeKey: string): FileNode => ({
  name,
  type: "file",
  path,
  codeKey,
});

const dir = (name: string, children: FileNode[]): FileNode => ({
  name,
  type: "dir",
  children,
});

export const rethExExV281Tree: FileNode = dir("reth-v2.8.1", [
  dir("crates/exex/types/src", [
    file("notification.rs · commit/reorg/revert", "reth-v2.8.1/crates/exex/types/src/notification.rs", "exex-notification"),
  ]),
  dir("crates/exex/exex/src", [
    file("context.rs와 manager.rs · 알림 전달", "reth-v2.8.1/crates/exex/exex/src/context.rs + manager.rs", "manager-delivery"),
    file("event.rs와 manager.rs · 처리 완료와 로그 정리", "reth-v2.8.1/crates/exex/exex/src/event.rs + manager.rs", "finished-height"),
    file("notifications.rs · 재시작과 누락 구간 복구", "reth-v2.8.1/crates/exex/exex/src/notifications.rs", "restart-catchup"),
  ]),
]);
