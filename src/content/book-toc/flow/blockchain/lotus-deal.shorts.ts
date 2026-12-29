import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_LOTUS_DEAL = {
  id: "bc-nav-lotus-deal", tag: "1장 파일과 계약", question: "파일을 전송한 뒤 어디에서 보관할까?",
  scenes: follow([
    {
      target: null, node: ["파일과 계약", "전송한 파일", "맡긴 섹터"],
      title: "파일 전송과 보관 계약", subtitle: "전송한 파일 → 맡긴 섹터",
      takeaway: "**전송한 파일**의 이름과 보관을 맡은 구역을 연결한다.",
      narration: "한 파일의 식별값과 보관을 약속한 계약, 실제 보관 단위인 섹터가 가리키는 대상을 구분한다.",
      mentions: ["전송한 파일"],
    },
    {
      target: "blockchain/filecoin-lotus", node: ["파일 보관", "파일 D7", "작업 701"],
      title: "파일 D7을 맡기면 어떤 기록이 생길까?", subtitle: "파일 D7 → 작업 701",
      takeaway: "Curio가 **파일 D7**을 받아 작업 701을 등록한다.",
      narration: "파일을 받으면 Curio가 작업 701을 등록한다. 파일 보관을 맡은 노드의 작업 기록과 Lotus가 확인한 체인 영수증을 차례로 대조한다.",
      mentions: ["파일 D7", "작업 701"],
    },
    {
      target: "blockchain/ipfs-filecoin-storage", node: ["파일 주소", "찾을 이름", "내용 주소"],
      title: "같은 자료를 다시 찾으려면 어떤 이름이 필요할까?", subtitle: "찾을 이름 → 내용 주소",
      takeaway: "**내용 주소**로 가리키는 자료와 자료를 보관할 곳을 구분한다.",
      narration: "IPFS로 파일을 찾을 때 쓴 이름을 기록한다. 같은 파일을 Filecoin에 맡길 때 추가로 정할 조건이 무엇인지 살핀다.",
      mentions: ["내용 주소"],
    },
    {
      target: "blockchain/lotus-market", node: ["보관 계약", "의뢰한 파일", "약속한 기간"],
      title: "맡기는 일과 돌려받는 일은 어떻게 다를까?", subtitle: "의뢰한 파일 → 약속한 기간",
      takeaway: "**보관 계약**이 담은 기간과 실제 파일을 받는 절차를 따로 읽는다.",
      narration: "파일을 맡긴 날과 다시 요청한 날을 표시한다. 보관하기로 한 사람이 누구인지와 그날 자료를 전해 준 곳이 어디인지 확인한다.",
      mentions: ["보관 계약"],
    },
    {
      target: "blockchain/lotus-miner", node: ["저장 공간", "받은 파일", "배정한 구역"],
      title: "저장 장치를 맡은 쪽에서는 파일을 어디에 놓을까?", subtitle: "받은 파일 → 배정한 구역",
      takeaway: "**받은 파일**이 어느 구역에 들어갔는지 찾아간다.",
      narration: "보관을 맡은 곳에서 자료 여러 개를 한 구역에 넣는 과정을 본다. 이 구역의 상태를 관리하는 일과 블록을 제안하는 일을 나눈다.",
      mentions: ["받은 파일"],
    },
  ], fromParent(["6권 파일 보관", "1부 보관 약속", "1장 파일과 계약"], 1)),
} satisfies ShortExplainerSpec;
