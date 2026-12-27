import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_START = {
  id: "bc-nav-reth-start", tag: "1부 노드 시작", question: "처음 실행할 때 어떤 자료부터 열까?",
  scenes: follow([
    {
      target: null, node: ["노드 시작", "설정 파일", "열린 저장소"],
      title: "노드 시작과 저장소 선택", subtitle: "설정 파일 → 열린 저장소",
      takeaway: "**설정 파일**에서 고른 체인과 저장소가 첫 조회의 기준이 된다.",
      narration: "설정을 읽은 노드가 어떤 장부를 열고 기록을 어떤 단위로 읽고 쓰는지 정한다.",
      mentions: ["설정 파일"],
    },
    {
      target: "reth-boot", node: ["실행 준비", "실행 명령", "체인과 값"],
      title: "처음 실행한 노드는 어떤 장부를 열까?", subtitle: "처음 실행할 때 정하는 것",
      takeaway: "**실행 명령**이 가리키는 설정에서 어느 체인의 초기값을 쓸지 찾는다.",
      narration: "실행 명령에서 체인의 첫 상태를 찾고 한 값이 저장과 전송에 쓰이는 바이트로 바뀌는 과정을 따라간다.",
      mentions: ["실행 명령"],
    },
    {
      target: "reth-pages", node: ["저장 구조", "값 한 건", "읽고 쓴 양"],
      title: "같은 값 하나를 고칠 때 어디까지 다시 쓸까?", subtitle: "기록을 모아 쓰거나 나누어 찾기",
      takeaway: "**값 한 건**을 바꾸더라도 읽고 쓰는 자료의 양은 저장 방식에 따라 달라진다.",
      narration: "같은 읽기와 쓰기 작업을 두 구조에 적용하고 복구한 뒤에 읽은 파일과 페이지 수를 비교한다.",
      mentions: ["값 한 건"],
    },
    {
      target: "reth-durable", node: ["저장 완료", "저장할 변경", "복구한 시점"],
      title: "쓰는 중에 노드가 멈추면 어떤 값이 보일까?", subtitle: "여러 저장소가 보여 주는 한 시점",
      takeaway: "**저장할 변경**이 여러 곳에 나뉘면 중단 뒤 함께 읽을 수 있는 지점을 찾는다.",
      narration: "한 데이터베이스에서 반영을 마친 시점과 여러 저장소에 걸쳐 같은 상태를 읽을 수 있는 시점을 나눠 본다.",
      mentions: ["저장할 변경"],
    },
  ], fromParent(["3권 실행 노드", "1부 노드 시작"], 1), "저장소를 닫았다 다시 열기"),
} satisfies ShortExplainerSpec;
