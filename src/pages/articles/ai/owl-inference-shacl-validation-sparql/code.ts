/**
 * 본문에 싣는 코드와 실행 결과. 2026-12-25에 /tmp 가상환경(rdflib 7.6.0, pyshacl 0.40.2, owlrl 7.6.2, 파이썬 3.12)에서
 * 실제로 돌려 얻은 것과 같은 내용입니다. 접두어(@prefix ex: <https://example.org/supply#> 등)는 줄여 적었습니다.
 */
export const OWL_MIN = `ex:OrderLine rdfs:subClassOf [ a owl:Restriction ;
    owl:onProperty ex:promiseDate ;
    owl:minCardinality "1"^^xsd:nonNegativeInteger ] .`;

export const SHACL_MIN = `ex:OrderLineShape a sh:NodeShape ; sh:targetClass ex:OrderLine ;
    sh:property [ sh:path ex:promiseDate ; sh:datatype xsd:date ;
                  sh:minCount 1 ; sh:maxCount 1 ] .`;

export const DATA_1099 = `ex:SO-1042_2 a ex:OrderLine ; ex:requestsPart ex:P-00417 ;
    ex:qty 40 ; ex:promiseDate "2027-01-15"^^xsd:date .
ex:SO-1099_1 a ex:OrderLine ; ex:requestsPart ex:P-00417 ; ex:qty 5 .   # 약속 납기가 없는 라인`;

export const RUN_MIN = `# OWL 쪽: owlrl(OWL 2 RL)로 닫은 뒤
SO-1099_1의 promiseDate 값: []        오류 트리플: 0개
# SHACL 쪽: 같은 데이터
conforms = False
Message: Less than 1 values on ex:SO-1099_1->ex:promiseDate`;

export const RUN_UNION = `ERP 3개 + 영업 편집 2개 = 합집합 5개
ex:SO-1042_2 ex:promiseDate -> ['2027-01-15', '2027-01-22']   # 충돌이 오류가 아니라 값 둘로 나타남`;

export const TURTLE_SLASH = `ex:SO-1042/2 a ex:OrderLine .            # 파싱 실패: 접두어 이름 안의 / 는 그대로 못 씀
ex:SO-1042\\/2 a ex:OrderLine .           # 이스케이프하면 통과
<https://example.org/supply#SO-1042/2> a ex:OrderLine .   # 전체 IRI로 적으면 통과`;

export const BAD_DOMAIN = `ex:PO-7731 ex:requestsPart ex:P-00417 .   # 주문 라인용 속성을 발주에 잘못 달았다
ex:requestsPart rdfs:domain ex:OrderLine .`;

export const RUN_DOMAIN = `추론 없이 SHACL:                    conforms = True
RDFS 추론 뒤 PO-7731의 type:         ['OrderLine', 'PurchaseOrder']
추론한 그래프에 SHACL:               conforms = False
    Focus Node: ex:PO-7731
    Message: Less than 1 values on ex:PO-7731->ex:promiseDate
pyshacl(inference='rdfs')로 한 번에:  conforms = False, 대상 ex:PO-7731`;

export const DOMAIN_SHAPE = `ex:RequestsPartDomain a sh:NodeShape ;
    sh:targetSubjectsOf ex:requestsPart ;     # requestsPart를 쓴 모든 주어를
    sh:class ex:OrderLine .                   # 주문 라인이어야 한다고 검사`;

export const RUN_DOMAIN_SHAPE = `잘못 단 데이터(추론 없이): conforms = False
    Focus Node: ex:PO-7731   Message: Value does not have class ex:OrderLine
제대로 단 데이터:           conforms = True`;

export const FUNCTIONAL = `ex:fromSupplier a owl:FunctionalProperty .      # 발주 하나에 공급사는 하나
ex:PO-7731 ex:fromSupplier ex:S-203 , ex:S-311 .   # 그런데 둘을 적었다`;

export const RUN_FUNCTIONAL = `owlrl 추론 뒤:  S-203 owl:sameAs S-311 (그리고 그 반대)           # 오류가 아니라 결론
differentFrom을 더하면: 'sameAs' and 'differentFrom' cannot be used on the same
                        subject-object pair   # owlrl은 이 문장을 ErrorMessage 트리플로 남김
SHACL(sh:maxCount 1):  conforms = False
    Message: More than 1 values on ex:PO-7731->ex:fromSupplier

# 합쳐진 뒤 "현재 공급사 S-203이 아닌 쪽의 공급 조건"을 묻는 질의
합치기 전: ['o2']        합친 뒤: ['o1', 'o2']   # o1은 청솔정밀 자신의 20일 조건`;

export const HIERARCHY = `ex:Seal rdfs:subClassOf ex:Part .   ex:P-00417 a ex:Seal .
ex:supersedes a owl:ObjectProperty , owl:TransitiveProperty .
ex:PO-7802 ex:supersedes ex:PO-7731 .   ex:PO-7850 ex:supersedes ex:PO-7802 .`;

export const RUN_HIERARCHY = `?x a ex:Part                     추론 없이 []         경로 ?x a/rdfs:subClassOf* ex:Part -> ['P-00417']   owlrl 뒤 ['P-00417']
PO-7850 ex:supersedes ?y         추론 없이 ['PO-7802']  경로 ex:supersedes+ -> ['PO-7802', 'PO-7731']  owlrl 뒤 ['PO-7731', 'PO-7802']`;

export const SHACL_REPORT = `[ a sh:ValidationReport ; sh:conforms false ;
  sh:result [ a sh:ValidationResult ;
      sh:resultSeverity sh:Violation ;                      # 심각도
      sh:focusNode ex:SO-1099_1 ;                           # 어느 개체가
      sh:resultPath ex:promiseDate ;                        # 어느 속성에서
      sh:sourceConstraintComponent sh:MinCountConstraintComponent ;   # 어느 조건을 어겼나
      sh:resultMessage "Less than 1 values on ex:SO-1099_1->ex:promiseDate" ] ]`;

export const SHACL_MORE = `ex:POShape a sh:NodeShape ; sh:targetClass ex:PurchaseOrder ;
    sh:property [ sh:path ex:orderedOn ; sh:lessThan ex:eta ] .   # 발주일은 입고 예정일보다 앞`;

export const RUN_SHACL_MORE = `orderedOn 2027-02-03, eta 2027-01-28 -> conforms = False
    Message: Value of ex:PO-7731->ex:eta <= Literal("2027-02-03", datatype=xsd:date)
orderedOn 2026-12-20                 -> conforms = True

# 대상 지정: ex:RushLine rdfs:subClassOf ex:OrderLine, ex:SO-1100_1 a ex:RushLine (추론기 없이)
sh:targetClass ex:OrderLine 모양이 SO-1100_1도 검사함 -> conforms = False`;

export const SPARQL_LINT = `SELECT ?l WHERE {
  ?l a ex:OrderLine .
  FILTER NOT EXISTS { ?l ex:promiseDate ?d }      # 값이 없는 라인을 찾는다
}                                                  # -> ['SO-1099_1']`;

export const SPARQL_CONSTRUCT = `CONSTRUCT { ?l a ex:LateLine } WHERE {
  ?a ex:forLine ?l ; ex:fromPO ?po .
  ?l ex:promiseDate ?p .  ?po ex:eta ?e .
  FILTER (?e + "P2D"^^xsd:dayTimeDuration > ?p)    # 출하 2일을 더해도 약속을 넘는 라인
}                                                  # -> [(SO-1042_2, LateLine)]`;

export const QTY_ALLOC = `ex:alloc_1 a ex:Allocation ; ex:forLine ex:SO-1042_2 ;
    ex:fromPO ex:PO-7731 ; ex:allocatedQty 40 .                      # 트리플 4개`;

export const QTY_REIFY = `ex:SO-1042_2 ex:allocatedFrom ex:PO-7731 .                         # 사실 자체
[] a rdf:Statement ; rdf:subject ex:SO-1042_2 ; rdf:predicate ex:allocatedFrom ;
   rdf:object ex:PO-7731 ; ex:qty 40 .                                # 사실에 대한 설명, 합쳐 트리플 6개`;

export const RUN_QTY = `할당 노드      수량 [40]    재정의(reification)  수량 [40]
재정의 문장만 있고 본 트리플이 없을 때 ASK { SO-1042_2 allocatedFrom PO-7731 } = False
SO-1042_2에 할당 둘(40 + 10)이 있으면 SUM(?q) = 50
RDF-star식 << ... >> 표기: rdflib 7.6.0의 Turtle 파서가 받지 않아 실행하지 못함`;

export const PIPE = `원본 데이터               -> SHACL(추론 없이)            conforms = True
원본 + RDFS 추론          -> SHACL                        conforms = False (PO-7731이 OrderLine이 됨)
원본 + 필수를 OWL로만 적음 -> 추론기                       오류 없음, 위반 0건`;
