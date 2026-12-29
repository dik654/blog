import type { FileNode } from "@/components/code/types";

const file = (name: string, path: string, codeKey: string): FileNode => ({ name, type: "file", path, codeKey });
const dir = (name: string, children: FileNode[]): FileNode => ({ name, type: "dir", children });

export const rethSyncV281Tree: FileNode = dir("reth-v2.8.1", [
  dir("engine/tree", [
    file("끝 블록 누락과 경로 선택", "crates/engine/tree/src/tree/mod.rs", "engine-path"),
    file("과거 구간의 단독 기록", "crates/engine/tree/src/backfill.rs + tree/mod.rs", "backfill-control"),
  ]),
  dir("stages/api", [
    file("단계별 실행과 되돌림", "crates/stages/api/src/pipeline/mod.rs", "pipeline"),
  ]),
]);
