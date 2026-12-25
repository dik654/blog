/**
 * 본문 코드 조각. 가/나/라는 2026-12-25에 /tmp 가상환경(rdflib 7.6.0, pyshacl 0.40.2, kuzu 0.11.3, sqlite 3.45.1)에서 돌린 것과 같은 내용입니다.
 * 다(운영 온톨로지)와 라의 지표 정의는 특정 제품 문법이 아닌 의사 표기이고 돌리지 않았습니다.
 */
export const TURTLE_LINE = `ex:SO-1042_2 a ex:OrderLine ;
    ex:requestsPart ex:P-00417 ;
    ex:qty 40 ;
    ex:promiseDate "2027-01-15"^^xsd:date .
ex:alloc_1 a ex:Allocation ;                 # 수량 40을 담으려고 중간 노드가 생김
    ex:forLine ex:SO-1042_2 ; ex:fromPO ex:PO-7731 ; ex:allocatedQty 40 .`;

export const CYPHER_LINE = `// Kùzu 0.11.3 방언. 노드와 관계 표를 먼저 선언합니다.
CREATE NODE TABLE OrderLine(id STRING, qty INT64, promiseDate DATE, PRIMARY KEY(id));
CREATE NODE TABLE PurchaseOrder(id STRING, eta DATE, state STRING, PRIMARY KEY(id));
CREATE REL TABLE ALLOCATED_FROM(FROM OrderLine TO PurchaseOrder, qty INT64);
CREATE (:OrderLine {id:'SO-1042/2', qty:40, promiseDate: date('2027-01-15')});
-- 관계를 만들 때: ... CREATE (l)-[:ALLOCATED_FROM {qty:40}]->(p)`;

export const OPS_LINE = `# 의사 표기(특정 제품 문법 아님, 실행 확인하지 않음)
objectType: OrderLine
  primaryKey: orderLineId                 # "SO-1042/2"
  backedBy:   dataset integrated.order_line
  properties:
    qty:         integer
    promiseDate: date   { editable: true, mergeStrategy: userEditsWin }
linkType: OrderLine.allocations <-> Allocation.orderLine   # 수량을 가진 가운데 객체
actionType: revisePromiseDate(line, newDate, reason)
  submissionCriteria: [ user in "영업담당", newDate >= today ]
  rules: [ modify line.promiseDate = newDate ]
  actionLog: on`;

export const METRIC_PSEUDO = `# 의사 표기(dbt MetricFlow의 모양을 빌린 것, 실행 확인하지 않음)
semanticModel: order_line          # 한 행 = 주문 라인 하나
  entities:   [ {name: order_line, type: primary, expr: id} ]
  dimensions: [ promise_dt, status ]
semanticModel: allocation          # 한 행 = 할당 하나
  entities:   [ {name: order_line, type: foreign, expr: line_id}, {name: po, type: foreign, expr: po_id} ]
metric: late_line_qty
  type: simple
  definition: 주문 라인 수량의 합, 단 라인마다 한 번만 센다
  filter: 입고 예정일 + 2일 > 약속 납기`;

export const FANOUT_SQL = `-- 가정: SO-1042/2의 할당이 발주 7731에 20, 7732에 20으로 쪼개짐(허브 예제는 할당 하나)
select sum(order_line.qty), count(*)
from order_line
join allocation a on a.line_id = order_line.id
join po on po.id = a.po_id
where date(po.eta, '+2 days') > order_line.promise_dt;
-- (80, 2)   라인 하나가 할당 줄 수만큼 불어나 수량 40이 두 번 더해짐

select sum(qty), count(*) from order_line where id in (
  select a.line_id from allocation a join po on po.id = a.po_id
  join order_line l on l.id = a.line_id
  where date(po.eta, '+2 days') > l.promise_dt);
-- (40, 1)   라인을 먼저 가려내고 합침`;

export const SHACL_SHAPE = `ex:S a sh:NodeShape ; sh:targetClass ex:OrderLine ;
    sh:property [ sh:path ex:promiseDate ; sh:minCount 1 ; sh:maxCount 1 ] .`;

export const FIX_TRIPLE = `DELETE { ex:SO-1042_2 ex:promiseDate ?d }
INSERT { ex:SO-1042_2 ex:promiseDate "2027-01-30"^^xsd:date }
WHERE  { ex:SO-1042_2 ex:promiseDate ?d }`;

export const FIX_GRAPH = `MATCH (l:OrderLine {id:'SO-1042/2'}) SET l.promiseDate = date('2027-01-30')`;
