import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EC_ANN, EC_LAT, EC_ROLL } from "./viz/sections.shorts";

const prose = "prose prose-neutral max-w-none dark:prose-invert";
const sourceLink = "text-sm text-primary underline underline-offset-4";

export default function QdrantOperations() {
  return (
    <>
      <section id="qdrant-search-quality" className="scroll-mt-20 space-y-5">
        <h2 className="text-2xl font-bold">Qdrant에 넣은 뒤에도 같은 문서를 찾는지 확인한다</h2>
        <ShortExplainer spec={EC_ANN} />
        <div className={prose}>
          <p>
            입력 규칙과 색인 세대를 맞췄다면 다음 질문은 검색 과정에서 후보를 놓치지 않느냐다.
            같은 문서 벡터를 모두 비교했을 때 가까운 다섯 문서를 A부터 E까지라고 부르자.
            근사 검색은 E를 놓치고 다른 문서 F를 가져왔다고 가정한다. 다음 그림의 문자는 이 예에서만 쓰는 문서 이름이다.
          </p>
        </div>
        <figure className="not-prose space-y-4 border-y border-border py-5" aria-label="전수 검색 A B C D E와 근사 검색 A B C D F의 문서 집합 비교">
          {[
            { label: "전수 검색의 상위 5개", documents: ["A", "B", "C", "D", "E"] },
            { label: "근사 검색의 상위 5개", documents: ["A", "B", "C", "D", "F"] },
          ].map((row) => (
            <div key={row.label} className="space-y-2">
              <p className="text-sm font-medium">{row.label}</p>
              <div className="flex flex-wrap gap-2">
                {row.documents.map((document, index) => (
                  <span key={document} className={`flex h-11 w-11 items-center justify-center border text-base ${index < 4 ? "border-primary/50 bg-primary/10 text-primary" : "border-border"}`}>
                    {document}
                  </span>
                ))}
              </div>
            </div>
          ))}
          <figcaption className="text-sm leading-6 text-muted-foreground">
            공통 문서 A·B·C·D가 4개이므로 전수 검색과의 일치율은 4 ÷ 5 = 80%다. 설명용 가정이다.
          </figcaption>
        </figure>
        <div className={prose}>
          <p>
            이 일치율을 ANN recall이라고 한다. 전수 검색 자체가 잘못된 문서를 가깝게 놓았다면 일치율이 100%여도 사용자는 원하는 답을 못 찾는다.
            정답 문서가 후보에 들어왔는지는 관련도 라벨로 Recall@k를 계산하고, 그 문서가 앞에 있는지는 nDCG@k로 평가한다.
            지표의 분모와 정답 기준은 <Link to="/cs/ai/embedding-evaluation">임베딩 평가</Link>에서 확인할 수 있다.
          </p>
          <p>
            Qdrant의 같은 collection에 같은 질의 벡터·필터·거리 함수·반환 개수를 적용한다.
            먼저 <code>exact: true</code>로 전수 검색 결과를 저장한 다음, 근사 검색의 <code>hnsw_ef</code>만 바꿔 비교한다.
            이 값은 그래프를 탐색할 때 유지하는 후보 범위에 영향을 주므로 보통 값을 키울수록 검색 시간이 늘고 누락이 줄어든다.
            결과를 몇 개 반환할지는 별도 필드인 <code>limit</code>이 정한다.
          </p>
          <p>
            아래는 공식 Query API 형식에 맞춘 요청 예시다. 4차원 collection에 넣을 설명용 벡터이고 실행 결과를 나타내지는 않는다.
            비교할 때는 이 요청의 <code>params</code>를 <code>{'{"exact": true}'}</code>로 바꾼다.
          </p>
          <pre className="overflow-x-auto text-sm" style={{ backgroundColor: "var(--muted)" }}><code>{`POST /collections/policy_v1/points/query
{
  "query": [0.2, 0.1, 0.9, 0.7],
  "filter": {
    "must": [{ "key": "tenant_id", "match": { "value": "demo" } }]
  },
  "params": { "exact": false, "hnsw_ef": 128 },
  "limit": 5
}`}</code></pre>
          <p>
            모든 비교에서 권한 필터를 유지하고 양자화 설정도 기록한다. 결과가 같다면 collection의 색인 상태도 확인한다.
            작은 데이터나 미완성 색인은 전수 검색으로 처리될 수 있어 <code>hnsw_ef</code>를 바꿔도 차이가 없을 수 있다.
            <code>indexed_only</code>를 켜면 색인되지 않은 데이터가 검색에서 빠질 수 있으니 최신 문서가 누락되지 않는지도 함께 확인한다.
          </p>
        </div>
        <p><a className={sourceLink} href="https://qdrant.tech/documentation/tutorials-search-engineering/ann-recall/">Qdrant ANN recall 평가</a>{" · "}<a className={sourceLink} href="https://qdrant.tech/documentation/search/search/">Qdrant Query API와 검색 옵션</a></p>
      </section>

      <section id="search-latency" className="scroll-mt-20 space-y-5">
        <h2 className="text-2xl font-bold">사용자가 기다린 시간을 요청 한 건에서 추적한다</h2>
        <ShortExplainer spec={EC_LAT} />
        <div className={prose}>
          <p>
            검색 품질을 맞춘 뒤에는 사용자가 문장을 보낸 순간부터 결과를 받은 순간까지 잰다.
            이미 계산한 벡터를 Qdrant에 넣는 시험은 DB 구간을 비교하는 데 알맞지만,
            실제 검색 API에는 문장을 토큰으로 바꾸는 시간과 GPU를 기다리는 시간이 더 들어간다.
          </p>
        </div>
        <figure className="not-prose border-l border-primary/50 pl-5">
          <ol className="space-y-3 text-sm leading-6">
            <li><strong>문장 수신</strong> → 권한 확인과 토큰화</li>
            <li><strong>인코더 대기</strong> → 배치 구성과 GPU 계산 → 질의 벡터</li>
            <li><strong>Qdrant 왕복</strong> → 권한 필터를 적용한 후보 문서</li>
            <li><strong>재순위 모델 대기와 계산</strong> → 후보의 순서 변경</li>
            <li><strong>응답 직렬화와 전송</strong> → 클라이언트 수신 완료</li>
          </ol>
          <figcaption className="mt-4 text-sm text-muted-foreground">단일 검색 요청의 관측 구간이다. 재순위를 사용하지 않는 요청은 그 구간을 건너뛴다.</figcaption>
        </figure>
        <div className={prose}>
          <p>
            각 구간에 같은 요청 ID를 남기면 지연이 어디서 시작했는지 찾을 수 있다.
            인코더 대기가 길면 배치 크기·최대 대기 시간·입력 길이를 먼저 보고, DB 왕복이 길면 필터와 탐색 범위, 저장장치 상태를 확인한다.
            요청별 대기와 계산을 나눠 기록해야 GPU를 늘릴지 후보 수를 줄일지 판단할 수 있다.
          </p>
          <p>
            p95는 관측한 시간의 95%가 그 값 이내에 들어오는 경계다. 단계별 p95를 더한 값은 전체 요청의 p95와 일반적으로 다른데,
            서로 다른 요청이 각 단계의 꼬리를 만들기 때문이다. 요청 100개 중 앞의 6개만 인코더에서 100ms 걸린다고 가정해 보자.
            다음 6개는 DB에서만 100ms 걸리고 나머지 시간은 모두 0ms다.
            두 단계의 p95는 각각 100ms지만 전체 요청은 최대 100ms다. 전체 지연은 각 요청의 시작과 종료로 직접 계산한다.
          </p>
          <p>
            동시 사용자 8명이 응답을 받은 뒤 다음 검색을 보내는 시험은 닫힌 부하다(인원은 가정).
            서버가 느려지면 다음 요청도 늦게 들어온다. 반면 초당 20건처럼 도착률을 정하는 열린 부하에서는 응답이 밀려도 새 요청이 들어온다(도착률은 가정).
            첫 시험은 동시 사용 상황을, 두 번째는 유입을 감당하는지를 확인한다. Grafana k6에서는 각각
            <code>constant-vus</code>와 <code>constant-arrival-rate</code>로 구성할 수 있다.
          </p>
          <p>
            시험 결과에는 목표 도착률과 실제 시작·완료 건수, 성공·오류·시간 초과를 함께 남긴다.
            k6의 <code>dropped_iterations</code>는 시작하지 못한 반복을 나타내므로 성공 요청의 p95와 함께 확인한다.
            질의 집합, 길이 분포, 워밍업·측정 시간, 캐시 상태, 배치 설정도 고정해야 다음 실행과 비교할 수 있다.
          </p>
        </div>
        <p><a className={sourceLink} href="https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/">k6의 열린 부하와 닫힌 부하</a>{" · "}<a className={sourceLink} href="https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/dropped-iterations/">시작하지 못한 반복의 해석</a></p>
      </section>

      <section id="index-rollout" className="scroll-mt-20 space-y-5">
        <h2 className="text-2xl font-bold">색인을 바꿀 때는 질의 인코더도 함께 전환한다</h2>
        <ShortExplainer spec={EC_ROLL} />
        <div className={prose}>
          <p>
            같은 입력에서 품질과 지연을 확인했다면 이제 실제 요청을 새 세대로 옮길 차례다.
            이전 문서 색인을 <code>policy_v1</code>, 새 인코더로 만든 색인을 <code>policy_v2</code>라고 부르자.
            두 이름은 배포 과정을 설명하기 위한 예시다. 새 색인을 채우는 동안 들어오는 추가·수정·삭제도 양쪽에 반영한다.
            문서 ID와 원본 버전을 비교해, 오래된 내용을 덮어쓰거나 삭제한 문서를 되살리지 않았는지 확인한다.
          </p>
          <p>
            Qdrant는 collection에 별칭을 붙이고 여러 별칭 변경을 한 요청에서 원자적으로 처리할 수 있다.
            원자적이라는 말은 그 변경 묶음의 중간 상태가 노출되지 않는다는 뜻이다.
            별칭이 새 collection을 가리켜도 애플리케이션의 인코더는 따로 바뀐다.
            따라서 배포 설정에서 인코더와 collection을 한 쌍으로 골라야 하고,
            전환 도중 실행 중인 요청도 처음 고른 쌍을 끝까지 쓰게 한다.
          </p>
          <p>
            품질이 떨어지면 이전 인코더와 이전 collection으로 함께 돌아간다.
            관찰 기간에는 양쪽에 변경을 계속 반영하고 이전 모델도 보관해야 최신 자료를 가진 상태로 복구할 수 있다.
            용량 산정에는 이 기간의 색인 두 벌, 재임베딩 작업, 필요할 때 동시에 올릴 인코더 메모리까지 넣는다.
            별칭 교체가 빠르더라도 이 준비에 드는 저장공간과 계산량은 남는다.
          </p>
          <p>
            최종 배포 기록에는 인코더·토크나이저 revision과 입력 규칙을 적고,
            여기에 collection과 원본 데이터 버전, 검색·배치 설정, 품질 지표와 부하 결과를 함께 남긴다. 같은 기록으로 이전 세대를 골라 실제 복구 요청까지 확인하면
            앞에서 정한 입력 계약이 운영에서도 지켜지는지 설명할 수 있다.
          </p>
        </div>
        <p><a className={sourceLink} href="https://qdrant.tech/documentation/manage-data/collections/#collection-aliases">Qdrant collection 별칭</a>{" · "}<a className={sourceLink} href="https://qdrant.tech/documentation/tutorials-operations/embedding-model-migration/">모델 변경과 이전 세대 복구</a></p>
        <div className={prose}>
          <h3>다시 설명해 보기</h3>
          <ul>
            <li>ANN recall이 100%여도 관련 문서를 놓칠 수 있는 까닭은 무엇일까? (답 — Qdrant 검색 품질 절)</li>
            <li>DB가 빨라도 검색 API가 느리다면 어느 구간을 재야 할까? (답 — 요청 지연 절)</li>
            <li>새 인코더를 배포한 뒤 collection 별칭만 되돌리면 어떤 문제가 생길까? (답 — 색인 전환 절)</li>
          </ul>
        </div>
      </section>
    </>
  );
}
