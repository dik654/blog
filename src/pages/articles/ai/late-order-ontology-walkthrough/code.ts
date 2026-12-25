/**
 * 본문에 싣는 코드 조각. 2026-12-25에 /tmp 가상환경(rdflib 7.6.0, pyshacl 0.40.2, kuzu 0.11.3)에서 실제로 돌려 본 것과 같은 내용입니다.
 * 운영 온톨로지 표기(OPS_PSEUDO)는 돌릴 엔진이 없는 의사 표기입니다.
 */
export const TURTLE = `@prefix ex:   <https://example.org/supply#> .
@prefix owl:  <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix sh:   <http://www.w3.org/ns/shacl#> .
@prefix xsd:  <http://www.w3.org/2001/XMLSchema#> .

ex:requestsPart a owl:ObjectProperty ; rdfs:domain ex:OrderLine ; rdfs:range ex:Part .
ex:supersedes   a owl:ObjectProperty , owl:TransitiveProperty .

ex:SO-1042_2 a ex:OrderLine ; ex:requestsPart ex:P-00417 ;
    ex:qty 40 ; ex:promiseDate "2027-01-15"^^xsd:date .
ex:PO-7731 a ex:PurchaseOrder ; ex:forPart ex:P-00417 ; ex:fromSupplier ex:S-203 ;
    ex:eta "2027-01-28"^^xsd:date ; ex:state "OPEN" .
ex:alloc_1 a ex:Allocation ; ex:forLine ex:SO-1042_2 ; ex:fromPO ex:PO-7731 ; ex:allocatedQty 40 .
ex:offer_S-311_P-00417 a ex:SupplyOffer ; ex:offeredBy ex:S-311 ; ex:offerPart ex:P-00417 ;
    ex:leadTimeDays 7 ; ex:unitPriceKrw 18500 ; ex:approval ex:APPROVED .

ex:OrderLineShape a sh:NodeShape ; sh:targetClass ex:OrderLine ;
    sh:property [ sh:path ex:promiseDate ; sh:datatype xsd:date ; sh:minCount 1 ; sh:maxCount 1 ] ;
    sh:property [ sh:path ex:requestsPart ; sh:class ex:Part ; sh:minCount 1 ; sh:maxCount 1 ] .`;

export const SPARQL = `SELECT ?line ?po ?altSupplier ?lead ?price WHERE {
  ?a a ex:Allocation ; ex:forLine ?line ; ex:fromPO ?po .
  ?line ex:promiseDate ?promise ; ex:requestsPart ?part .
  ?po ex:eta ?eta ; ex:state "OPEN" ; ex:fromSupplier ?cur .
  FILTER (?eta + "P2D"^^xsd:dayTimeDuration > ?promise)      # 출하 2일
  OPTIONAL {
    ?o a ex:SupplyOffer ; ex:offerPart ?part ; ex:offeredBy ?altSupplier ;
       ex:approval ex:APPROVED ; ex:leadTimeDays ?lead ; ex:unitPriceKrw ?price .
    FILTER (?altSupplier != ?cur)
  }
}`;

export const CYPHER = `// Kùzu 0.11.3 방언: 노드·관계 표를 먼저 만들어야 합니다(스키마 필수).
CREATE NODE TABLE OrderLine(id STRING, qty INT64, promiseDate DATE, PRIMARY KEY(id));
CREATE NODE TABLE PurchaseOrder(id STRING, eta DATE, state STRING, PRIMARY KEY(id));
CREATE REL TABLE ALLOCATED_FROM(FROM OrderLine TO PurchaseOrder, qty INT64);  // 수량이 관계 속성

MATCH (l:OrderLine)-[:ALLOCATED_FROM]->(po:PurchaseOrder {state:'OPEN'})-[:FROM_SUPPLIER]->(cur:Supplier)
WHERE po.eta + interval('2 days') > l.promiseDate
MATCH (l)-[:REQUESTS]->(p:Part)
OPTIONAL MATCH (p)<-[:OFFER_FOR]-(o:SupplyOffer {approval:'APPROVED'})-[:OFFERED_BY]->(alt:Supplier)
WHERE alt.id <> cur.id
RETURN l.id, po.id, alt.name, o.leadTimeDays, o.unitPriceKrw ORDER BY o.leadTimeDays;`;

export const OPS_PSEUDO = `objectType: OrderLine
  primaryKey: orderLineId          # so_no + "/" + line_no (결정적)
  backedBy:   dataset integrated.order_line
  properties: { qty: integer, promiseDate: date(편집 가능), status: enum, partNo, orderNo }
linkType: OrderLine.allocations <-> Allocation.orderLine   # 할당을 객체로 올려 수량을 가짐
linkType: PurchaseOrder.supersedes <-> PurchaseOrder.supersededBy

actionType: directAlternateSupply
  parameters: { latePo, offer, qty, reason }
  submissionCriteria: [ user in "구매담당", offer.approval == APPROVED,
                        offer.partNo == latePo.partNo, qty <= latePo.qty, latePo.state == OPEN ]
  writebackWebhook: 구매시스템.createRequisition(...)   # 먼저 부르고, 실패하면 전부 중단
  rules: [ create PurchaseOrder{state: REQUESTED, eta: today + offer.leadDays, externalRef: 요청번호},
           link new.supersedes -> latePo, move Allocation(latePo) -> new, latePo.state = SUPERSEDED ]
  actionLog: on`;

export const NORMALIZE = `import re
def norm_part(s):                       # 'P-00417' · '417' · 'P-417' · '00310-A'
    m = re.fullmatch(r"(?:P-)?0*(\\d+)(?:-([A-Z]))?", s.strip().upper())
    return ("P-%05d" % int(m.group(1)), m.group(2)) if m else None   # (품번, 개정)

def parse_ref(s):                       # 'SO-1042/2' · 'so1042-1'
    m = re.fullmatch(r"(SO-\\d+)/(\\d+)", s.strip())
    if m: return f"{m.group(1)}/{m.group(2)}"
    m = re.fullmatch(r"so(\\d+)-(\\d+)", s.strip(), re.I)
    return f"SO-{m.group(1)}/{m.group(2)}" if m else None          # None이면 실패로 센다

def norm_name(s):                       # '(주)' · '주식회사' · 공백을 지움
    return re.sub(r"\\(주\\)|주식회사|\\s", "", s)`;
