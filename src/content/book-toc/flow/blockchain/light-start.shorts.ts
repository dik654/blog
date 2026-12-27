import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_LIGHT_START = {
  id: "bc-nav-light-start", tag: "4장 시작점", question: "전체 기록을 받지 않고 어디부터 확인할까?",
  scenes: follow([
    {
      target: null, node: ["시작점", "기준 블록", "갱신한 기록"],
      title: "Helios가 처음 읽는 블록", subtitle: "기준 블록 → 갱신한 기록",
      takeaway: "**기준 블록**에서 출발해 새 자료를 확인한 뒤 저장한 기록을 갱신한다.",
      narration: "시작할 기록을 하나 정하고 새로 도착한 갱신 자료를 확인한 뒤 저장한 값이 달라지는 시점을 찾는다.",
      mentions: ["기준 블록"],
    },
    {
      target: "blockchain/helios", node: ["가벼운 노드", "기준 블록", "로컬 응답"],
      title: "내 컴퓨터의 응답은 어디에서 왔을까?", subtitle: "기준 블록 → 로컬 응답",
      takeaway: "**가벼운 노드**가 직접 보관한 정보와 밖에서 가져온 값을 구분한다.",
      narration: "Helios가 기준으로 삼은 블록부터 지갑이 읽은 응답까지 이어 본다. 가운데에서 원격 서버에 다시 묻는 지점에 표시한다.",
      mentions: ["가벼운 노드"],
    },
    {
      target: "blockchain/helios-bootstrap", node: ["처음 시작", "시작 기준점", "첫 저장 상태"],
      title: "처음에 어느 블록을 기준으로 삼을까?", subtitle: "시작 기준점 → 첫 저장 상태",
      takeaway: "**시작 기준점**과 처음 저장한 상태를 나란히 놓는다.",
      narration: "처음 켜진 노드에 아직 없는 정보가 무엇인지 살핀다. 기준점에서 받은 자료를 어느 칸에 채웠는지 첫 저장 기록을 보며 확인한다.",
      mentions: ["시작 기준점"],
    },
    {
      target: "blockchain/helios-types", node: ["갱신 형식", "받은 문서", "항목별 값"],
      title: "받은 문서의 어느 칸을 읽을까?", subtitle: "받은 문서 → 항목별 값",
      takeaway: "**받은 문서**의 항목 이름을 프로그램이 읽는 값에 연결한다.",
      narration: "갱신 요청 한 건을 골라 시점과 대상 블록을 나타낸 칸을 찾는다. 프로그램에 건네기 전과 뒤에 같은 자료가 어떤 이름으로 보이는지 비교한다.",
      mentions: ["받은 문서"],
    },
    {
      target: "blockchain/helios-consensus", node: ["갱신 확인", "새 갱신 자료", "검토 결과"],
      title: "지금 받은 갱신 자료를 쓸 수 있을까?", subtitle: "새 갱신 자료 → 검토 결과",
      takeaway: "**새 갱신 자료**가 가리키는 시점과 현재 보관한 기록을 비교한다.",
      narration: "같은 갱신 자료를 받았을 때 확인할 항목을 하나씩 짚는다. 검토가 끝난 순간에 저장된 상태까지 달라졌는지 구별한다.",
      mentions: ["새 갱신 자료"],
    },
    {
      target: "blockchain/helios-update", node: ["저장 반영", "확인한 자료", "바뀐 기록"],
      title: "검토가 끝나면 어느 칸을 바꿀까?", subtitle: "확인한 자료 → 바뀐 기록",
      takeaway: "**확인한 자료**를 적용하기 전과 후의 저장 기록을 비교한다.",
      narration: "갱신 하나를 적용한 뒤 앞당겨진 지점과 그대로 남은 지점을 찾는다. 다음 응답은 어느 쪽의 기록에 기대는지도 표시한다.",
      mentions: ["확인한 자료"],
    },
  ], fromParent(["2권 이더리움", "2부 외부 결과", "4장 시작점"], 2)),
} satisfies ShortExplainerSpec;
