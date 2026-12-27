// 장면 1 overview, 장면 2 triples, 장면 3 domain, 장면 4 open-world, 장면 5 fit, 장면 6 shacl, 장면 7 sparql, 장면 8 quantity, 장면 9 order, 장면 10 vocab, 장면 11 sources-check, 장면 12 prediction-questions
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { ontoScenes } from "./onto-head-flow-bd19-21.ts";

// 글 머리 큰 그림: ai/owl-inference-shacl-validation-sparql. 20장 곁가지(더 읽기), 본편 ontology-four-traditions에서 갈라진다. 값은 모두 글에 있다.
const ZOOM = { path: ["4권 만들기", "업무 개체 모델", "네 가지 뜻", "추론과 검사"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ow-head",
  tag: "추론과 검사",
  question: "같은 규칙, 왜 다른 답?",
  scenes: ontoScenes(ZOOM, [
    {"add": ["같은 규칙", "OWL·SHACL"], "label": "같은 규칙", "title": "같은 규칙을 적었는데 빈 값이 통과했다", "subtitle": "OWL은 통과, SHACL은 위반", "takeaway": "**같은 규칙**이 두 표준에서 다르게 읽힌다", "narration": "네 가지 뜻에서 갈라져, 지연 주문의 라인 규칙을 같은 규칙으로 OWL과 SHACL에 적는다.", "mentions": ["지연 주문", "같은 규칙", "네 가지 뜻"], "notes": ["약속 납기는 하나 있다", "빈 라인 SO-1099_1"]},
    {"add": ["트리플", "합집합 5개"], "label": "트리플", "title": "사실은 칸 하나씩 트리플이 된다", "subtitle": "합치면 값이 둘", "takeaway": "**트리플**은 합치면 충돌도 남는다", "narration": "ERP 3개와 영업 2개를 합치면 트리플 5개이고 약속 납기가 두 값이다.", "mentions": ["트리플"]},
    {"add": ["domain", "결론을 만듦"], "label": "domain", "title": "domain은 막지 않고 결론을 만든다", "subtitle": "발주가 라인이 된다", "takeaway": "**domain**은 검문소가 아니다", "narration": "domain 때문에 PO-7731이 OrderLine으로 분류되고 sh:class가 원본에서 잡는다.", "mentions": ["domain"]},
    {"add": ["열린 세계", "sameAs"], "label": "열린 세계", "title": "안 적힌 것은 모름, 이름은 합쳐진다", "subtitle": "공급사 둘이 sameAs", "takeaway": "**열린 세계**는 이름도 합친다", "narration": "열린 세계에서는 함수형 속성의 공급사 둘이 같은 회사라는 결론이 된다.", "mentions": ["열린 세계"]},
    {"add": ["OWL의 몫", "계층·추이"], "label": "OWL의 몫", "title": "계층과 추이를 찾는 일이 OWL의 몫이다", "subtitle": "최소 개수는 못 적는다", "takeaway": "**OWL의 몫**은 따라 나오는 사실이다", "narration": "OWL의 몫은 계층과 추이이고, 프로파일 셋 어디에도 최소 개수로 잡는 길은 없다.", "mentions": ["OWL의 몫"]},
    {"add": ["SHACL 모양", "위반 보고"], "label": "모양", "title": "SHACL은 적힌 것을 세어 보고한다", "subtitle": "대상과 조건", "takeaway": "**SHACL 모양**의 보고서가 일감이 된다", "narration": "SHACL 모양은 대상을 고르고 조건을 요구해 SO-1099_1의 위반을 보고한다.", "mentions": ["SHACL 모양"]},
    {"add": ["SPARQL", "점검·규칙"], "label": "SPARQL", "title": "읽고, 점검하고, 규칙도 적용한다", "subtitle": "없음을 다루는 법", "takeaway": "**SPARQL**은 질의로 빈 값을 찾는다", "narration": "SPARQL의 NOT EXISTS 점검은 약속 납기 없는 라인을 목록에 올린다.", "mentions": ["SPARQL"]},
    {"set": {"2": ["할당 노드", "수량 40"]}, "label": "수량", "title": "40은 관계의 값이라 노드로 올린다", "subtitle": "트리플 4개 대 6개", "takeaway": "**할당 노드**가 수량 40을 받는다", "narration": "할당 노드는 4줄이고 재정의는 참인 문장까지 6줄이다.", "mentions": ["할당 노드"]},
    {"set": {"3": ["앞뒤 검사", "판정 표"]}, "label": "순서", "title": "검사는 추론의 앞과 뒤에 둔다", "subtitle": "판정 표로 적을 곳을 가른다", "takeaway": "**앞뒤 검사**가 서로 다른 것을 잡는다", "narration": "앞뒤 검사는 입력의 빈 값과 추론이 만든 이상한 결론을 따로 잡는다.", "mentions": ["앞뒤 검사"]},
    {"set": {"4": ["가져온 어휘", "공리 검토"]}, "label": "어휘", "title": "남의 어휘는 이름만 받고 공리는 검토한다", "subtitle": "SHACL 1.2는 초안", "takeaway": "**가져온 어휘**의 공리는 바로 켜지 않는다", "narration": "가져온 어휘는 용어와 정의를 받고 결론을 만드는 공리는 하나씩 본다.", "mentions": ["가져온 어휘"]},
    {"set": {"5": ["확인 범위", "12-25 실행"]}, "label": "확인", "title": "실행한 것과 못 한 것을 나눈다", "subtitle": "OWL DL 추론기는 미확인", "takeaway": "**확인 범위** 밖은 주장하지 않는다", "narration": "확인 범위는 2026-12-25의 규격 확인과 세 라이브러리 실행이다.", "mentions": ["확인 범위"]},
  ]),
};
