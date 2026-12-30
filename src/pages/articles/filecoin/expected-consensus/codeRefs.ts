import type { CodeRef } from "@/components/code/types";

import filecoinGo from "../../blockchain/filecoin-lotus/codebase/lotus/chain/consensus/filcns/filecoin.go?raw";
import weightGo from "../../blockchain/filecoin-lotus/codebase/lotus/chain/consensus/filcns/weight.go?raw";
import mineGo from "../../blockchain/filecoin-lotus/codebase/lotus/chain/consensus/filcns/mine.go?raw";
import electionProofGo from "./codebase/lotus/chain/types/electionproof.go?raw";
import tipsetGo from "./codebase/lotus/chain/types/tipset.go?raw";

export const codeRefs: Record<string, CodeRef> = {
  "ec-compute-win-count": {
    path: "lotus/chain/types/electionproof.go",
    code: electionProofGo,
    lang: "go",
    highlight: [177, 207],
    desc: "ComputeWinCount · 같은 입력에서 같은 당첨 횟수를 얻기 위해 VRF 해시값과 Q.256 포아송 역누적분포를 쓴다.",
    annotations: [
      { lines: [180, 184], color: "sky", note: "VRF 증명을 BLAKE2b로 해시해 [0,1) 범위의 Q.256 값으로 읽는다." },
      { lines: [185, 198], color: "emerald", note: "제공자와 네트워크의 QAP, BlocksPerEpoch에서 평균 λ를 구하고 역누적분포를 준비한다." },
      { lines: [200, 206], color: "amber", note: "VRF 해시값과 남은 확률을 대조해 j를 올린다. MaxWinCount에서 멈춘다." },
    ],
  },
  "ec-tipset-constructor": {
    path: "lotus/chain/types/tipset.go",
    code: tipsetGo,
    lang: "go",
    highlight: [102, 143],
    desc: "NewTipSet · 같은 기록을 같은 순서로 묶기 위해 블록과 티켓, 높이와 부모 목록을 확인한다.",
    annotations: [
      { lines: [102, 117], color: "sky", note: "빈 목록과 티켓이 없는 블록을 거절한 뒤 티켓 순으로 정렬한다." },
      { lines: [119, 129], color: "emerald", note: "첫 블록을 기준으로 나머지 블록의 높이와 부모 수를 대조한다." },
      { lines: [131, 142], color: "amber", note: "각 부모의 CID를 비교하고 블록 CID를 순서대로 팁셋 키에 넣는다." },
    ],
  },
  "ec-validate": {
    path: "lotus/chain/consensus/filcns/filecoin.go",
    code: filecoinGo,
    lang: "go",
    highlight: [136, 194],
    desc: "ValidateBlock · 같은 부모 상태에서 검사하도록 부모 팁셋과 과거 기준 상태를 읽고 높이와 시각, 부모 무게를 대조한다.",
    annotations: [
      { lines: [136, 153], color: "sky", note: "기본 형식을 확인한 뒤 헤더의 부모 목록에서 기준 팁셋과 과거 상태를 찾는다." },
      { lines: [161, 177], color: "emerald", note: "빈 에포크를 반영해 높이와 시각을 확인한다. 허용할 시계 오차도 확인한다." },
      { lines: [186, 194], color: "amber", note: "부모 팁셋에서 무게를 다시 계산해 헤더의 ParentWeight와 대조한다." },
    ],
  },
  "ec-winner": {
    path: "lotus/chain/consensus/filcns/filecoin.go",
    code: filecoinGo,
    lang: "go",
    highlight: [202, 254],
    desc: "winnerCheck · 블록을 제안할 자격이 있는지 판단하기 위해 채굴 자격과 선출 VRF를 확인하고 당첨 횟수를 다시 계산한다.",
    annotations: [
      { lines: [202, 214], color: "sky", note: "WinCount가 1 이상인지, 과거 기준 상태에서 채굴 자격이 있었는지 확인한다." },
      { lines: [216, 232], color: "emerald", note: "비컨 값과 에포크, 채굴자 주소에서 선출 난수를 구하고 VRF 증명을 검증한다." },
      { lines: [234, 251], color: "amber", note: "자격 박탈 여부를 확인한 뒤 QAP로 구한 WinCount와 헤더에 적힌 값을 대조한다." },
    ],
  },
  "ec-async": {
    path: "lotus/chain/consensus/filcns/filecoin.go",
    code: filecoinGo,
    lang: "go",
    highlight: [256, 320],
    desc: "ValidateBlock 후반 · 일부 검사만 성공한 블록을 거르기 위해 모든 비동기 검사 결과를 기다린다.",
    annotations: [
      { lines: [256, 274], color: "sky", note: "작업자 키로 블록 서명을 검증하고 네트워크 버전에 맞는 비컨 값인지 확인한다." },
      { lines: [276, 308], color: "emerald", note: "티켓 VRF와 WinningPoSt 검사를 각각 비동기로 시작한다." },
      { lines: [310, 320], color: "amber", note: "RunAsyncChecks에서 블록과 메시지 공통 검사를 포함한 모든 결과를 기다린다." },
    ],
  },
  "ec-weight": {
    path: "lotus/chain/consensus/filcns/weight.go",
    code: weightGo,
    lang: "go",
    highlight: [22, 82],
    desc: "Weight · 유효한 갈래를 비교하기 위해 부모 무게에 전체 QAP의 로그 항과 당첨 횟수에 따른 증가분을 더한다.",
    annotations: [
      { lines: [22, 28], color: "sky", note: "팁셋 헤더에 적힌 부모 무게에서 시작한다." },
      { lines: [32, 66], color: "emerald", note: "부모 상태의 기여도 액터에서 전체 QAP를 읽고 밑이 2인 로그를 구한다. 정수 부분에 2⁸을 곱해 더한다." },
      { lines: [68, 82], color: "amber", note: "블록별 WinCount의 합과 빌드 상수로 선출에 따른 증가분을 계산한다." },
    ],
  },
  "ec-create": {
    path: "lotus/chain/consensus/filcns/mine.go",
    code: mineGo,
    lang: "go",
    highlight: [14, 46],
    desc: "CreateBlock · 부모 팁셋을 기준으로 작업자 주소를 찾고 제안할 블록의 헤더와 메시지를 조립한다.",
    annotations: [
      { lines: [14, 18], color: "sky", note: "블록을 만들 때 받은 부모 목록에서 기준 팁셋을 불러온다." },
      { lines: [20, 28], color: "emerald", note: "과거 기준 상태에서 채굴자의 작업자 주소를 찾는다." },
      { lines: [39, 46], color: "amber", note: "서명한 헤더와 BLS·Secpk 메시지를 FullBlock으로 반환한다." },
    ],
  },
};
