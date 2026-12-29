import type { CodeRef, FileNode } from "@/components/code/types";
import execSource from "./codebase/jolt/tracer/src/instruction/add.rs?raw";
import lookupSource from "./codebase/jolt/crates/jolt-lookup-tables/src/instructions/riscv/add.rs?raw";
import memorySource from "./codebase/jolt/crates/jolt-claims/src/twist/memory_checking.rs?raw";
import transcriptSource from "./codebase/jolt/crates/jolt-verifier/src/verifier.rs?raw";
/** Original complete files, a16z/jolt 47130f3dc9a51a7ac2754a98ff0aa31981a6b810 (2026-10-02). */
export const codeRefs: Record<string, CodeRef> = {
"jolt-exec": { path: "jolt/tracer/src/instruction/add.rs", code: execSource, lang: "rust", highlight: [17, 25], desc: "ADD.exec가 두 레지스터의 값을 더해 목적 위치에 쓴다. wrapping_add는 정해진 비트 폭을 넘으면 처음으로 돌아간다.", annotations: [{"lines": [19, 24], "color": "sky", "note": "두 입력 3과 4를 읽고 결과 7을 목적 레지스터에 쓴다."}] },
"jolt-lookup": { path: "jolt/crates/jolt-lookup-tables/src/instructions/riscv/add.rs", code: lookupSource, lang: "rust", highlight: [8, 30], desc: "조회에 쓴 입력과 실행 시점의 값이 맞아야 한다. XLEN만큼의 비트만 남기고 같은 wrapping_add로 더한다.", annotations: [{"lines": [18, 23], "color": "sky", "note": "입력에 마스크를 씌워 명령의 비트 폭을 맞춘다."}, {"lines": [26, 30], "color": "sky", "note": "3과 4를 더해 7을 얻는다."}] },
"jolt-memory": { path: "jolt/crates/jolt-claims/src/twist/memory_checking.rs", code: memorySource, lang: "rust", highlight: [36, 54], desc: "레지스터에서 읽고 쓴 값에 γ의 거듭제곱을 곱한 합을 주소와 변화량으로 다시 구해 비교한다.", annotations: [{"lines": [36, 43], "color": "sky", "note": "쓴 값 7과 두 입력 3, 4를 γ=2로 묶으면 29다."}, {"lines": [45, 54], "color": "sky", "note": "주소와 시점을 고르고 이전 값과 변화량을 써서 같은 합을 구한다."}] },
"jolt-transcript": { path: "jolt/crates/jolt-verifier/src/verifier.rs", code: transcriptSource, lang: "rust", highlight: [916, 949], desc: "프로그램이나 공개 출력이 바뀌면 검증할 내용도 달라진다. 질문을 만들 기록에 준비 자료의 요약값과 입출력, 실행 길이를 넣는다.", annotations: [{"lines": [924, 928], "color": "sky", "note": "프로그램 준비 자료의 요약값을 기록한다."}, {"lines": [940, 948], "color": "sky", "note": "공개 입출력과 실행 길이도 질문을 정할 때 쓰인다."}] },
};
export const fileTree: FileNode = { name: "jolt", type: "dir", children: [
{ name: "tracer/src/instruction/add.rs", type: "file", path: "jolt/tracer/src/instruction/add.rs", codeKey: "jolt-exec" },
{ name: "crates/jolt-lookup-tables/src/instructions/riscv/add.rs", type: "file", path: "jolt/crates/jolt-lookup-tables/src/instructions/riscv/add.rs", codeKey: "jolt-lookup" },
{ name: "crates/jolt-claims/src/twist/memory_checking.rs", type: "file", path: "jolt/crates/jolt-claims/src/twist/memory_checking.rs", codeKey: "jolt-memory" },
{ name: "crates/jolt-verifier/src/verifier.rs", type: "file", path: "jolt/crates/jolt-verifier/src/verifier.rs", codeKey: "jolt-transcript" },
] };
