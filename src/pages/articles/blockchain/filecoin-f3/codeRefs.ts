import type { CodeRef } from "@/components/code/types";
import certsGo from "./codebase/go-f3/certs.go?raw";
import gpbftGo from "./codebase/go-f3/gpbft.go?raw";

export const codeRefs: Record<string, CodeRef> = {
  "f3-run": {
    path: "go-f3/certs.go",
    code: certsGo,
    lang: "go",
    highlight: [12, 47],
    desc: "go-f3 v0.8.15는 회차와 기준점이 이어지는지 확인하고 서명과 투표권 표의 CID를 검증한다.",
    annotations: [
      {
        lines: [17, 28],
        color: "sky",
        note: "먼저 회차와 ECChain, 이전에 확정한 기준점이 이어지는지 확인한다.",
      },
      {
        lines: [29, 31],
        color: "emerald",
        note: "과거 회차의 서명은 해당 회차의 투표권 표로 검증한다.",
      },
      {
        lines: [33, 42],
        color: "amber",
        note: "변경분을 적용한 뒤 투표권 표의 CID가 인증서에 기록한 값과 일치해야 다음으로 넘어간다.",
      },
    ],
  },
  "gpbft-run": {
    path: "go-f3/gpbft.go",
    code: gpbftGo,
    lang: "go",
    highlight: [4, 33],
    desc: "go-f3 v0.8.15에서 강한 정족수 ceil(2W/3)를 계산하고 0라운드의 QUALITY 단계로 들어가는 과정을 본다.",
    annotations: [
      { lines: [4, 16], color: "sky", note: "W=120이면 강한 정족수의 문턱은 80이다." },
      {
        lines: [20, 22],
        color: "emerald",
        note: "0라운드는 QUALITY 단계에서 시작한다.",
      },
      {
        lines: [24, 33],
        color: "amber",
        note: "QUALITY에서 정족수를 채우거나 시간이 다 되면 지지를 받은 가장 긴 앞 구간으로 PREPARE 단계에 들어간다.",
      },
    ],
  },
};
