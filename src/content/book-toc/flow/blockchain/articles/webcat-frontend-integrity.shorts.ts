// 장면 1 overview, 장면 2 enrollment, 장면 3 signed-manifest, 장면 4 local-verification, 장면 5 failure-boundary, 장면 6 evidence, 장면 7 self-check
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["2권 이더리움", "2부 외부 결과", "6장 화면의 출처"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc30",
  tag: "화면 코드",
  question: "받은 파일을 실행할까?",
  scenes: [
    {
      label: "비교",
      title: "브라우저에 도착한 app.js를 살핀다",
      subtitle: "같은 HTTPS 연결로 받은 응답",
      diagram: trace([["화면의 값", "배포 목록"], ["확인 대상", "app.js"], ["전송", "HTTPS"], ["브라우저", "수신"], ["서버 확인", "성공"], ["개발자 승인", "대조 전"], ["대조 대상", "승인본"]]),
      takeaway: "개발자가 승인한 파일인지 **추가 확인**이 필요하다.",
      narration: "브라우저가 HTTPS로 app.js를 받았다. 서버 확인에 성공했어도 개발자 승인을 확인할 일이 남는다.",
      mentions: ["app.js", "HTTPS", "브라우저", "서버 확인"],
    },
    {
      label: "등록",
      title: "도메인에 등록한 서명자를 확인한다",
      subtitle: "검증자 2/3가 합의한 등록 상태",
      diagram: trace([["화면의 값", "배포 목록"], ["사이트 등록", "서명자"], ["등록 문서", "해시"], ["검증자", "2/3 서명"], ["등록 목록", "머클 증명"], ["갱신 검사", "높이와 시각"], ["도메인", "해시 대조"], ["신뢰 정책", "일치 확인"]]),
      takeaway: "**등록 목록**이 사이트의 서명자를 확인할 기준이다.",
      narration: "검증자 2/3 서명과 머클 증명, 높이와 시각을 확인한 등록 목록에서 도메인을 찾는다. 등록 문서의 해시가 일치하면 서명자와 신뢰 정책을 확인할 수 있다.",
      mentions: ["서명자", "등록 문서", "해시", "검증자"],
    },
    {
      label: "승인",
      title: "배포 목록에서 파일과 실행 정책을 찾는다",
      subtitle: "개발자가 공개한 승인 자료",
      diagram: trace([["화면의 값", "배포 목록"], ["경로", "app.js"], ["승인값", "파일 해시"], ["정책", "CSP"], ["승인 서명", "개발자"], ["기록 증명", "공개 로그"], ["사이트 묶음", "목록과 증명"], ["전달 파일", "bundle"]]),
      takeaway: "**서명**과 공개 기록으로 목록의 승인을 확인한다.",
      narration: "개발자가 app.js의 파일 해시와 CSP를 적은 목록에 서명한다. 공개 로그의 증명까지 담은 사이트 묶음이 bundle.json이다.",
      mentions: ["app.js", "파일 해시", "CSP", "개발자"],
    },
    {
      label: "판정",
      title: "한 바이트 다른 파일에서 검사가 멈춘다",
      subtitle: "등록한 사이트에서 app.js를 읽은 경우",
      diagram: trace([["화면의 값", "배포 목록"], ["등록 확인", "E 통과"], ["목록 승인", "M 통과"], ["받은 파일", "1바이트 차이"], ["응답 비교", "R 실패"], ["실행 전", "차단"], ["오류 화면", "사유 표시"]]),
      takeaway: "**E와 M**이 맞아도 R이 틀리면 실행하지 않는다.",
      narration: "이 예에서는 받은 파일의 해시가 달라 응답 비교에서 멈춘다. 확장이 실행 전에 차단하고 오류 화면을 띄운다.",
      mentions: ["받은 파일", "응답 비교", "실행 전", "차단"],
    },
    {
      label: "범위",
      title: "검사에 성공해도 모르는 것이 있다",
      subtitle: "일치 여부를 확인한 경우",
      diagram: trace([["화면의 값", "배포 목록"], ["검사 결과", "모두 일치"], ["실행 허용", "승인본"], ["코드 품질", "별도 확인"], ["개발 의도", "판단 밖"], ["공급망", "별도 점검"], ["가용성", "보장 밖"]]),
      takeaway: "승인 여부와 **코드의 안전성**은 서로 다른 질문이다.",
      narration: "검사 결과로 승인본이라는 점을 확인했다. 코드 품질이나 개발 의도, 공급망과 서비스 가용성까지 알 수는 없다.",
      mentions: ["검사 결과", "승인본", "코드 품질", "개발 의도"],
    },
    {
      label: "근거",
      title: "공개된 기능과 미측정 결과를 구분한다",
      subtitle: "2026년 공개 자료와 공식 문서",
      diagram: trace([["화면의 값", "배포 목록"], ["공개 시점", "3월 3일"], ["브라우저", "Firefox"], ["시험 단계", "알파"], ["확인 동작", "불일치 차단"], ["안정성", "감사 전"], ["검사 지연", "미측정"], ["실제 차단률", "미측정"]]),
      takeaway: "**알파 공개**만으로 모든 환경의 결과를 판단할 수 없다.",
      narration: "3월 3일 공개 자료는 Firefox 알파에서 불일치 차단을 설명한다. 대상 환경에서 검사 지연과 실제 차단률은 미측정이다.",
      mentions: ["3월 3일", "Firefox", "알파", "불일치 차단"],
    },
    {
      label: "복습",
      title: "읽어 온 파일에서 다시 확인할 세 조건",
      subtitle: "사이트가 준 app.js와 배포 목록의 대조",
      diagram: trace([["화면의 값", "배포 목록"], ["사이트 기준", "등록 정보"], ["승인 근거", "서명과 증명"], ["실제 자료", "읽어 온 파일"], ["경로별 해시", "일치"], ["실행 정책", "CSP 일치"], ["세 조건", "통과"], ["실행 판단", "허용"]]),
      takeaway: "실행을 허용하려면 **세 조건**을 모두 만족해야 한다.",
      narration: "등록 정보를 대조하고 서명과 증명을 확인한다. 읽어 온 파일의 해시와 실행 정책까지 일치하면 이 검사를 통과한다.",
      mentions: ["등록 정보", "서명과 증명", "읽어 온 파일", "일치"],
    },
  ],
};
