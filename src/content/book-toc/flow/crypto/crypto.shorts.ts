import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "../isms-aml/trace.ts";

export const CRYPTO_OVERVIEW = {
  id: "crypto-nav-book", tag: "암호학을 읽는 법", question: "어디서부터 읽을까?",
  scenes: trace("자료 한 장", "작업 요청", {
    title: "계약서 한 건의 기록을 펼친다", subtitle: "서로 다른 두 문서",
    compare: ["서로 다른 두 문서", "요청서", "할 일", "보고서", "마친 일"],
    takeaway: "**자료 한 장**에서 알고 싶은 항목을 고른다.",
    narration: "서명할 사람을 찾는지, 낯선 표기를 읽으려는지, 실행이 끝났는지 궁금한지에 따라 필요한 자료가 달라진다.",
    mentions: ["자료 한 장"],
  }, [
    {
      target: "services", node: ["서비스", "계약서", "담당 팀"],
      title: "먼저 문서가 오간 곳을 본다", subtitle: "누가 서명하고 누가 받았을까?",
      compare: ["계약서의 이동", "작성자", "서명", "수신자", "확인"],
      takeaway: "**서비스**에서 한 일부터 적는다.",
      narration: "한 팀이 작성한 계약서를 다른 팀이 받았다. 계약서를 보낸 사람과 전송 서비스를 운영하는 팀이 각자 맡은 일을 찾아본다.",
      mentions: ["서비스"],
    },
    {
      target: "notation", node: ["기호", "정의 한 줄", "표기 뜻"],
      title: "설명서의 기호와 표를 대조한다", subtitle: "같은 글자가 같은 값을 뜻할까?",
      compare: ["기호의 자리", "설명서", "정의", "표", "열 이름"],
      takeaway: "**기호**가 처음 나온 줄에 뜻이 적혀 있다.",
      narration: "문서에서 처음 본 글자가 다시 나온다. 무엇을 나타내는 기호인지 앞의 정의를 확인한 뒤 표를 읽는다.",
      mentions: ["기호"],
    },
    {
      target: "products", node: ["프로그램", "작업 요청", "실행 기록"],
      title: "실행한 일을 보고서에서 찾는다", subtitle: "두 기록을 어떻게 연결할까?",
      compare: ["보고서 두 곳", "요청", "작업 번호", "결과", "실행 내역"],
      takeaway: "**프로그램**이 받은 요청과 남긴 기록을 잇는다.",
      narration: "하루에 여러 요청을 보냈다면 실행한 프로그램 이름만 보고 결과를 고르기 어렵다. 같은 작업 번호가 적힌 두 기록을 나란히 놓는다.",
      mentions: ["프로그램"],
    },
  ]),
} satisfies ShortExplainerSpec;
