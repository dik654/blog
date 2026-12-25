/**
 * 본문에 싣는 코드와 실행 결과. 2026-12-25에 /tmp 가상환경(rdflib 7.6.0, pyshacl 0.40.2, owlrl 7.6.2, kuzu 0.11.3, 파이썬 3.12의 sqlite3)에서
 * 실제로 돌려 얻은 것과 같은 내용입니다. 접두어 선언은 줄여 적었습니다. 값은 예제 허브와 같은 지어낸 가정입니다.
 */
export const MEANING_RUN = `오늘 2027-01-05(화), 마루씰 리드타임 7, 출하 2일, 약속 2027-01-15
달력일로 읽으면:  입고 01-12 -> 도착 01-14 -> 약속 이내  (추가 비용 140,000원)
영업일로 읽으면:  입고 01-14 -> 도착 01-16 -> 약속을 넘김 (추가 비용 140,000원)`;

export const RENAME = `# 속성 이름을 leadTimeDays -> leadTimeCalendarDays 로 바꾼 뒤, 옛 이름으로 묻는다
SPARQL(rdflib):   []                                  # 오류 없이 빈 목록
Cypher(Kùzu):     Binder exception: Cannot find property leadTimeDays for o.
SQL(SQLite):      no such column: lead_time_days
# 새 이름으로 고치면 SPARQL도 [('S-311', 7, '2027-01-14', True, 140000)] 로 돌아옴`;

export const TIERS = `ex:offer_S-311_P-00417 ex:unitPriceKrw 17500 .   # 수량 구간 단가를 같은 속성으로 하나 더 적었다
# 옛 질의를 그대로 돌리면
[('S-311', 7, '2027-01-14', True, 140000),
 ('S-311', 7, '2027-01-14', True, 100000)]    # 한 조건이 두 행으로, 추가 비용도 둘`;

export const CLOSED = `ex:OfferShape a sh:NodeShape ; sh:targetClass ex:SupplyOffer ; sh:closed true ;
    sh:ignoredProperties ( rdf:type ) ;
    sh:property [ sh:path ex:offeredBy ] , [ sh:path ex:offerPart ] , [ sh:path ex:leadTimeDays ] ,
                [ sh:path ex:unitPriceKrw ] , [ sh:path ex:approval ] .
# 기존 데이터: conforms = True
# ex:offer_S-203_P-00417 ex:validTo "2026-12-31"^^xsd:date 를 더하면
conforms = False
Message: Node ex:offer_S-203_P-00417 is closed. It cannot have value: Literal("2026-12-31", datatype=xsd:date)`;

export const SYMMETRIC = `ex:substitutableWith a owl:ObjectProperty , owl:SymmetricProperty , owl:TransitiveProperty .   # 아래 결과는 선언을 줄여 가며 얻은 것
ex:P-00417 ex:substitutableWith ex:P-00418 .   ex:P-00418 ex:substitutableWith ex:P-00419 .

선언 없음        -> P-00417의 대체 부품: ['P-00418']
대칭만           -> ['P-00418']
대칭 + 추이      -> ['P-00417', 'P-00418', 'P-00419']   # 자기 자신까지, 두 걸음 건넌 부품까지 후보가 됨`;

export const REGRESS = `def check(g, expected, biz):
    late, alts = run(g, biz=biz)
    got = {
        "Q1 약속을 못 맞출 라인": late,
        "Q3 승인된 다른 공급사": [(s, lead) for s, lead, *_ in alts],
        "Q4 대체하면 맞추나, 추가 비용": [(ok, cost) for _, _, _, ok, cost in alts],
    }
    for name, want in expected.items():
        print("PASS" if got[name] == want else "FAIL", name,
              "" if got[name] == want else f"기대 {want} / 실제 {got[name]}")

OLD = {"Q1 약속을 못 맞출 라인": ["SO-1042_2"],
       "Q3 승인된 다른 공급사": [("S-311", 7)],
       "Q4 대체하면 맞추나, 추가 비용": [(True, 140000)]}
NEW = {**OLD, "Q4 대체하면 맞추나, 추가 비용": [(False, 140000)]}   # 기대 답을 먼저 고친다`;

export const REGRESS_RUN = `[1] 변경 전 (달력일)
PASS Q1 약속을 못 맞출 라인
PASS Q3 승인된 다른 공급사
PASS Q4 대체하면 맞추나, 추가 비용
[2] 뜻 바꾸기 선언: 기대 답만 고침, 구현은 아직
PASS Q1 약속을 못 맞출 라인
PASS Q3 승인된 다른 공급사
FAIL Q4 대체하면 맞추나, 추가 비용 기대 [(False, 140000)] / 실제 [(True, 140000)]
[3] 구현을 영업일 계산으로 고침
PASS Q1 약속을 못 맞출 라인
PASS Q3 승인된 다른 공급사
PASS Q4 대체하면 맞추나, 추가 비용`;

export const LINT = `# (1) 속성별 채워진 건수: 오타 속성과 거의 안 쓰는 속성이 보인다
SELECT ?p (COUNT(DISTINCT ?s) AS ?n) WHERE { ?s a ex:OrderLine ; ?p ?v } GROUP BY ?p
-> OrderLine 3건 중  qty 3 / requestsPart 2 / promiseDate 2 / promiseDat 1

# (2) 선언한 속성 목록에 없는 속성
SELECT DISTINCT ?p WHERE { ?s ?p ?o . FILTER (STRSTARTS(STR(?p), 'https://example.org/supply#'))
                           FILTER (?p NOT IN (ex:requestsPart, ex:qty, ex:promiseDate, ...)) }
-> ['promiseDat']       # 오류 없이 저장된 오타`;

export const BACKFILL_RUN = `필수(minCount 1)로 먼저 걸면    conforms = False, 대상 3건(offer_S-203, S-311, S-402)  심각도 Violation
Warning으로 걸면               conforms = False, 대상 3건, 심각도 Warning
Warning + allow_warnings=True  conforms = True
validTo를 모두 채운 뒤          conforms = True`;

export const ORPHAN = `편집 기록: edit_1(SO-1042_2에 새 약속일 01-22), edit_2(SO-1042_1에 01-27)
키 변경 전              고아 편집: []
SO-1042_2 -> L-2027-000812   고아 편집: ['edit_1']     # 편집이 가리키는 라인이 사라짐`;
