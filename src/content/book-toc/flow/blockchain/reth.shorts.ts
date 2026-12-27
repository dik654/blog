import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH = {
  id: "bc-nav-reth", tag: "3권 실행 노드", question: "거래를 보낸 뒤 실행 노드에서 어떤 기록이 바뀔까?",
  scenes: follow([
    {
      target: null, node: ["실행 노드", "도착한 거래", "실행 결과"],
      title: "노드 한 대는 거래를 어디에 쓸까?", subtitle: "Reth에서 거래 한 건 추적하기",
      takeaway: "**실행 노드**가 요청을 접수하고 계산을 마친 뒤 자료를 저장한다.",
      narration: "블록 하나를 정하고 같은 블록 번호와 식별값을 여러 저장소에서 찾아본다. 거래가 대기 중일 때와 블록에 포함된 뒤를 나눠 본다. 노드를 다시 시작해도 같은 결과를 찾을 수 있는지 확인한다.",
      mentions: ["실행 노드"],
    },
    {
      target: "reth-start", node: ["노드 시작", "설정 파일", "열린 저장소"],
      title: "처음 실행할 때 어떤 자료부터 열까?", subtitle: "노드 시작과 저장소 선택",
      takeaway: "**설정 파일**에서 고른 체인과 저장소가 첫 조회의 기준이 된다.",
      narration: "설정을 읽은 노드가 어떤 장부를 열고 기록을 어떤 단위로 읽고 쓰는지 정한다.",
      mentions: ["설정 파일"],
    },
    {
      target: "reth-run", node: ["블록 처리", "고정한 블록", "실행한 상태"],
      title: "같은 블록을 다시 계산하면 결과도 같을까?", subtitle: "하나의 블록에서 재현한 결과",
      takeaway: "**고정한 블록**의 상태와 거래 순서를 맞춰 실행 결과를 비교한다.",
      narration: "블록을 고정하고 실행 전후에 확인한 값을 비교한다. 중단한 뒤 어디에서 다시 시작할지도 찾는다.",
      mentions: ["고정한 블록"],
    },
    {
      target: "reth-traffic", node: ["전파와 조립", "들어온 거래", "밖에서 본 값"],
      title: "거래가 언제 다른 노드에서도 보일까?", subtitle: "거래가 도착하고 블록이 바뀔 때",
      takeaway: "**들어온 거래**가 대기열을 거쳐 블록에 실린 뒤 조회되기까지 따라간다.",
      narration: "대기하던 거래가 블록에 들어가는 시점과 그 뒤에 장부를 읽는 서비스가 받는 정보를 살핀다.",
      mentions: ["들어온 거래"],
    },
  ], fromParent(["3권 실행 노드"], 3), "블록이 바뀌는 동안 온 요청"),
} satisfies ShortExplainerSpec;
