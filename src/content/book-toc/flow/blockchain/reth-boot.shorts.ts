import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_BOOT = {
  id: "bc-nav-reth-boot", tag: "1장 실행 준비", question: "처음 실행한 노드는 어떤 장부를 열까?",
  scenes: follow([
    {
      target: null, node: ["실행 준비", "실행 명령", "체인과 값"],
      title: "처음 실행할 때 정하는 것", subtitle: "실행 명령 → 체인과 값",
      takeaway: "**실행 명령**이 가리키는 설정에서 어느 체인의 초기값을 쓸지 찾는다.",
      narration: "실행 명령에서 체인의 첫 상태를 찾고 한 값이 저장과 전송에 쓰이는 바이트로 바뀌는 과정을 따라간다.",
      mentions: ["실행 명령"],
    },
    {
      target: "blockchain/reth", node: ["노드의 구성", "실행 요청", "각 부분의 일"],
      title: "한 요청이 들어오면 어떤 부분이 움직일까?", subtitle: "실행 요청 → 각 부분의 일",
      takeaway: "**노드의 구성**에서 요청을 받고 실행하고 저장하는 곳을 짚는다.",
      narration: "Reth 한 대가 시작하는 장면을 떠올린다. 밖에서 자료를 받는 부분에서 출발해 실행한 결과가 남는 저장소까지 이어 본다.",
      mentions: ["노드의 구성"],
    },
    {
      target: "blockchain/reth-cli", node: ["시작 명령", "명령줄 옵션", "노드 설정"],
      title: "명령 한 줄에서 노드가 어떻게 만들어질까?", subtitle: "명령줄 옵션 → 노드 설정",
      takeaway: "**명령줄 옵션**을 읽은 뒤 노드에 연결할 구성 요소가 정해진다.",
      narration: "실행할 때 지정한 이름과 경로를 적는다. 이 값이 설정에 들어가는 순간과 해당 설정으로 실제 구성 요소를 준비하는 순간을 구별한다.",
      mentions: ["명령줄 옵션"],
    },
    {
      target: "blockchain/reth-chainspec", node: ["최초 상태", "체인 설정", "첫 계정 상태"],
      title: "아직 거래가 없다면 어떤 값에서 시작할까?", subtitle: "체인 설정 → 첫 계정 상태",
      takeaway: "**체인 설정**에서 첫 블록과 계정의 초기값을 찾는다.",
      narration: "처음 실행한 경우와 이미 쓰던 저장소를 연 경우를 나란히 둔다. 사용할 규칙을 고를 때 각각 무엇을 읽는지 확인한다.",
      mentions: ["체인 설정"],
    },
    {
      target: "blockchain/reth-alloy-primitives", node: ["값과 바이트", "프로그램 값", "기록할 바이트"],
      title: "한 숫자가 저장될 때 무엇으로 보일까?", subtitle: "프로그램 값 → 기록할 바이트",
      takeaway: "**프로그램 값**을 읽을 때와 바이트로 쓸 때의 표기를 맞춰 본다.",
      narration: "같은 값 하나를 고정한다. 프로그램에 붙은 자료형과 저장하거나 보낼 때의 바이트 표현을 오가며 읽는다.",
      mentions: ["프로그램 값"],
    },
  ], fromParent(["3권 실행 노드", "1부 노드 시작", "1장 실행 준비"], 1)),
} satisfies ShortExplainerSpec;
