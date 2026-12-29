import type { CodeRef } from "@/components/code/types";
import mainSrc from "./codebase/reth/main.rs?raw";
import builderSrc from "./codebase/reth/builder.rs?raw";
import statesSrc from "./codebase/reth/states.rs?raw";
import componentsSrc from "./codebase/reth/components.rs?raw";

export const codeRefs: Record<string, CodeRef> = {
  "cli-main": {
    path: "bin/reth/src/main.rs + crates/cli/commands/src/node.rs",
    lang: "rust",
    highlight: [7, 37],
    desc: "v2.8.1에서 명령줄을 읽은 뒤 NodeConfig와 데이터베이스를 준비한다. NodeBuilder에 이 값을 넣고 실행을 맡긴다.",
    annotations: [
      { lines: [7, 8], color: "sky", note: "clap으로 명령줄을 해석한다." },
      { lines: [11, 15], color: "emerald", note: "이더리움용 부품과 과거 구간을 채울 기능을 연결한다." },
      {
        lines: [29, 30],
        color: "amber",
        note: "설정을 정리한 뒤 데이터베이스를 연다.",
      },
      { lines: [33, 37], color: "violet", note: "노드를 시작할 코드에 빌더를 넘긴다." },
    ],
    code: mainSrc,
  },
  "builder-struct": {
    path: "crates/node/builder/src/builder/mod.rs",
    lang: "rust",
    highlight: [4, 15],
    desc: "v2.8.1의 NodeBuilder가 설정과 데이터베이스, 체인 명세의 형식을 관리한다.",
    annotations: [
      { lines: [5, 8], color: "sky", note: "설정과 데이터베이스를 받는다. RocksDB를 쓰는 경우에는 해당 조회 계층도 받는다." },
      { lines: [11, 14], color: "emerald", note: "처음에는 설정만 있고 데이터베이스와 조회 계층은 비어 있다." },
    ],
    code: builderSrc,
  },
  "builder-node": {
    path: "crates/node/builder/src/builder/mod.rs",
    lang: "rust",
    highlight: [20, 42],
    desc: "node()가 노드 형식, 핵심 부품, 부가 기능을 차례로 정한다.",
    annotations: [
      {
        lines: [21, 26],
        color: "emerald",
        note: "노드에 쓸 형식을 먼저 정한다.",
      },
      { lines: [29, 36], color: "amber", note: "반환 형식에는 부품을 만드는 빌더와 부가 기능도 포함한다." },
      { lines: [38, 40], color: "violet", note: "형식을 정한 뒤 부품과 부가 기능을 연결한다." },
    ],
    code: builderSrc,
  },
  "builder-states": {
    path: "crates/node/builder/src/builder/states.rs",
    lang: "rust",
    highlight: [4, 31],
    desc: "NodeBuilderWithTypes에서 with_components를 부르면 NodeBuilderWithComponents가 된다.",
    annotations: [
      { lines: [5, 8], color: "sky", note: "노드 형식만 정했고 부품은 아직 정하지 않았다." },
      {
        lines: [13, 18],
        color: "emerald",
        note: "이 노드에 쓸 수 있는 부품 빌더만 받는다.",
      },
      { lines: [20, 30], color: "amber", note: "다음 단계의 빌더와 기본 훅을 만든다." },
    ],
    code: statesSrc,
  },
  "builder-final": {
    path: "crates/node/builder/src/builder/states.rs",
    lang: "rust",
    highlight: [34, 59],
    desc: "NodeBuilderWithComponents에 핵심 부품과 부가 기능, 단계별로 부를 훅이 있다.",
    annotations: [
      {
        lines: [35, 45],
        color: "amber",
        note: "형식 조건에 맞는 핵심 부품과 부가 기능을 받는다.",
      },
      { lines: [50, 59], color: "violet", note: "부품을 초기화한 뒤와 노드를 시작한 뒤에 각각 훅을 부른다." },
    ],
    code: statesSrc,
  },
  "node-components": {
    path: "crates/node/builder/src/components/mod.rs",
    lang: "rust",
    highlight: [4, 28],
    desc: "v2.8.1의 NodeComponents는 거래 풀과 EVM, 합의 규칙 검증과 네트워크에 쓸 자료형을 제한한다.",
    annotations: [
      { lines: [8, 11], color: "sky", note: "거래 풀에서 쓸 수 있는 거래 형식을 정한다." },
      { lines: [13, 16], color: "emerald", note: "EVM과 합의 규칙 검증에 쓰는 기본 자료형을 맞춘다." },
      { lines: [17, 19], color: "amber", note: "네트워크에서도 같은 기본 자료형을 써야 한다." },
      { lines: [21, 27], color: "violet", note: "실행 부품과 페이로드 빌더에 접근할 핸들을 얻는다." },
    ],
    code: componentsSrc,
  },
  "components-struct": {
    path: "crates/node/builder/src/components/mod.rs",
    lang: "rust",
    highlight: [30, 41],
    desc: "Components는 실행 부품과 페이로드 빌더의 핸들을 한데 모은다.",
    annotations: [
      {
        lines: [35, 40],
        color: "rose",
        note: "조립한 핵심 부품과 페이로드 빌더의 핸들을 저장한다.",
      },
    ],
    code: componentsSrc,
  },
};
