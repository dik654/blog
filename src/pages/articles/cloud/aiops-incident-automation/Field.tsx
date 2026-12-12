import { CitationBlock } from "@/components/ui/citation";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NORMAL_READING = `# 분석 에이전트가 부르는 LLM 서버, 평소 5분 창 (예시 출력)
vllm:time_to_first_token_seconds   p50 0.9s   p99 2.1s
vllm:prefix_cache_hits / queries   0.91        # 같은 시스템 프롬프트를 재사용
vllm:kv_cache_usage_perc           0.42
vllm:num_requests_waiting          0
finish_reason                      stop 99.9%   length 0.1%`;

const FAULT_READING = `# 새 모델로 바꾼 다음 날, 같은 창 (예시 출력)
vllm:time_to_first_token_seconds   p50 6.8s   p99 19.7s
vllm:prefix_cache_hits / queries   0.00        # 다른 모델은 정상
vllm:kv_cache_usage_perc           0.38
vllm:num_requests_waiting          14
알림 묶음 1건 = 오류 약 100건, 대부분 timeout`;

/** 본문 대응: 5(source) → 6(operations). 원문 인용은 짧게, 나머지는 사례(하루 20건, 50회, 12건 발언)에 적용한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 공개 사례의 원문이 실제로 말하는 것</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 배치 가운데 어떤 것은 여러 회사가 따로 같은 결론에 닿은 것이고, 어떤 것은 한 팀의 경험입니다. 원문 몇 줄로 그 무게를 가립니다.
          </p>
        </div>

        <div id="source-meta" className="scroll-mt-20">
          <CitationBlock source="Meta Engineering · Leveraging AI for efficient incident response (2024-06-24)" citeKey={1} href="https://engineering.fb.com/2024/06/24/data-infrastructure/leveraging-ai-for-efficient-incident-response/">
            <q>sacrificing reach in favor of precision</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              Meta는 웹 모노레포 장애 조사에서 먼저 규칙 기반 검색으로 수천 건의 코드 변경을 코드 소유와 호출 관계로 수백 건까지 줄입니다. 그다음 파인튜닝한 7B 모델이 20건씩 보고 상위 5건을 고르는 일을 되풀이합니다.
            </p>
            <p className="leading-7">
              약 5,000건의 원인 분석 사례로 학습했고, 과거 조사를 다시 돌린 백테스트에서 상위 5건 안에 정답이 든 비율은 42%였습니다. 그래도 틀린 원인은 엔지니어를 오도하므로 신뢰도가 낮으면 아예 추천하지 않습니다. 3절의 임계가 이 판단입니다.
            </p>
          </div>
        </div>

        <div id="source-incidentio" className="mt-8 scroll-mt-20">
          <CitationBlock source="incident.io · Building Investigations: what it takes to build an AI SRE (2026-10-01)" citeKey={2} href="https://incident.io/blog/building-investigations-what-it-takes-to-build-an-ai-sre">
            <q>80% useful, 20% damage trust</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              자사 제품을 만든 과정을 적은 벤더 글이지만 실패를 구체적으로 남겼습니다. 믿고 쓸 수준까지 2년이 걸렸고, 조사 결과를 담는 형식이 자유 서술에서 구조화, 근거 인용, 철회 가능한 형식, 조사 단계별 기록으로 다섯 번 바뀌었습니다. 자유 서술에서는 환각이 잦았습니다.
            </p>
            <p className="leading-7">
              사람에게 먼저 알리는 말은 기계적 검사, 지금 도움이 되는지 보는 검사, 어조 조정의 세 겹을 지나야 나갑니다. 에이전트가 쌓은 메모리는 매일 밤 별도 작업이 다시 검증해 틀린 것을 지웁니다. 메모리도 낡기 때문입니다.
            </p>
          </div>
        </div>

        <div id="source-google" className="mt-8 scroll-mt-20">
          <CitationBlock source="Google Cloud Blog · How Google SREs Use Gemini CLI to Solve Real-World Outages (2026-01-23)" citeKey={3} href="https://cloud.google.com/blog/topics/developers-practitioners/how-google-sres-use-gemini-cli-to-solve-real-world-outages">
            <q>SGTM, execute</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              Google SRE는 장애 때 AI 도구가 고를 수 있는 완화 조치를 트래픽 빼기, 롤백, 재시작, 용량 추가의 닫힌 집합으로 둡니다. 실행 직전에 사람이 인용한 확인 문구를 입력합니다. 목표 지표는 MTTM이고, 호출 확인 목표는 5분입니다.
            </p>
            <p className="leading-7">
              그 아래 층도 밝혔습니다. 타입이 엄격한 결정적 도구, 도구마다 붙인 위험 표시, 피크 시간 전역 재시작 금지나 2인 승인 같은 정책 계층, 사람의 확인, 감사 기록입니다. 롤백도 설정 반영 중이면 위험하다는 원문 예시가 정책 계층이 필요한 이유입니다.
            </p>
          </div>
        </div>

        <div id="source-imweb" className="mt-8 scroll-mt-20">
          <CitationBlock source="아임웹 기술블로그 · AI 에이전트가 전사 알림을 두 번 죽였다 (2026-02-28)" citeKey={4} href="https://medium.com/imweb-tech/ai-%EC%97%90%EC%9D%B4%EC%A0%84%ED%8A%B8%EA%B0%80-%EC%A0%84%EC%82%AC-%EC%95%8C%EB%A6%BC%EC%9D%84-%EB%91%90-%EB%B2%88-%EC%A3%BD%EC%98%80%EB%8B%A4-120%EC%9D%BC%EA%B0%84%EC%9D%98-%EC%8B%A4%EC%88%98-%EC%B9%B4%ED%83%88%EB%A1%9C%EA%B7%B8%EC%99%80-99-981-%EC%9D%98-%EA%B0%80%EC%9A%A9%EC%84%B1-3a0b70c45e4e">
            <q>사람은 한번 데이면 몸이 기억합니다. AI는 매 세션이 새로운 시작입니다.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              1절의 사고를 적은 글입니다. 인프라팀 5명이 같은 규칙 문서를 공유하며 120일 동안 코딩 에이전트로 운영 작업을 했고, 사고 15건마다 가드레일을 한 줄씩 더했습니다. 팀 블로그지만 한 사람의 기록이라 경험담으로 읽습니다.
            </p>
          </div>
        </div>

        <div id="source-owasp" className="mt-8 scroll-mt-20">
          <CitationBlock source="OWASP GenAI · LLM06:2025 Excessive Agency" citeKey={5} href="https://genai.owasp.org/llmrisk/llm062025-excessive-agency/">
            <q>Excessive Agency</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              OWASP는 과도한 에이전시를 필요 없는 도구가 붙은 과도한 기능, 필요 이상 권한으로 도는 과도한 권한, 고위험 조치에 사람 확인이 없는 과도한 자율성으로 나눕니다. 대책으로 셸 실행 같은 열린 확장을 피하고 하위 시스템이 요청마다 다시 검사하라고 적습니다.
            </p>
            <p className="leading-7">
              1절의 사고는 열린 확장의 사례로 읽힙니다. 에이전트가 범용 API를 직접 불렀고, 그 API의 부작용은 어디에도 적혀 있지 않았습니다(해석). 닫힌 조치 집합은 같은 문제를 도구 쪽에서 막습니다.
            </p>
          </div>
        </div>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            다섯 원문을 겹쳐 보면 경계가 보입니다. 정밀도 우선과 닫힌 조치는 서로 다른 회사가 따로 닿은 결론이고, 10회·20회 예산이나 세 겹 검사는 각 회사가 자기 장애로 정한 값입니다. 정한 값은 자기 평가셋으로 다시 재야 하고, 그 평가셋 만드는 법이 다음 절의 첫 주제입니다.
          </p>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 평가셋, 조치 권한, 규칙, 서버를 따로 관리합니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            3절의 임계, 4절의 예산, 6절의 사람 확인은 한 번 정하고 끝나지 않습니다. 운영하면서 무너지는 자리가 네 군데 있습니다. 임계를 정한 평가셋, 조치 권한, 에이전트가 지켜야 할 규칙, 그리고 에이전트가 부르는 LLM 서버입니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">임계를 정할 평가셋은 기준부터 미리 적습니다</h3>
          <p className="leading-7">
            우아한형제들은 1년 치 274건으로 골드셋을 만들고 블라인드로 채점했습니다. 6개 항목을 0/1로 세 번 채점해 다수결로 정하고, 구조를 나눈 버전을 채택할 조건(총점 두 번 평균 +5)은 실험 전에 정했습니다. 실험 뒤에 기준을 정하면 좋은 결과 쪽으로 기준이 움직이기 때문입니다.
          </p>
          <p className="leading-7">
            과거 장애를 다시 돌리는 백테스트에는 함정이 셋 있었습니다(incident.io). 사고 뒤에 쓰인 메모나 커밋이 조사 자료에 섞이면 점수가 부풀었습니다. 트레이스 보존 기간이 지나 그때 있던 자료가 지금은 없기도 했습니다. 당시 사람의 결론이 정답이 아닌 경우도 있었습니다.
          </p>
          <p className="leading-7">
            첫째 함정을 막으려면 장애마다 그 시각 이전의 자료만 보이게 잘라야 합니다. 정답을 아는 상태로 만든 자료가 섞이면, 실제 새벽에는 없는 단서로 맞힌 점수가 3절의 임계를 낮게 끌어내립니다(해석).
          </p>
          <p className="leading-7">
            Datadog은 라벨 하나를 정답 원인과 그 시점의 전체 상태로 묶었고, 처음엔 깨끗한 신호만 넣었다가 무관한 노이즈를 섞었습니다. 통과율이 약 11% 떨어지고 쓸 수 있는 라벨이 35% 줄었지만, 그제야 점수가 실제 운영 성능을 예측했습니다. 작은 부분집합에서 좋아 보이던 회귀도 매주 도는 전체 회귀가 잡았습니다.
          </p>
          <p className="leading-7">
            정답을 새로 라벨링하지 않는 길도 있습니다. 토스증권은 서비스에 실제로 나가 고객에게 살아남은 출력을 양질로 보고, 출시 때 사람이 통과시킨 프롬프트와 기준을 판정 모델에 그대로 다시 씁니다[발표]. 2절의 대응 확인 완료 기록이 같은 역할을 합니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">조치 권한은 방어 로직이 든 좁은 명령으로 줍니다</h3>
          <p className="leading-7">
            토스는 AI 없이 서버 수천 대의 OS 재설치, 펌웨어 업데이트, 디스크 교체를 자체 CLI와 오케스트레이터로 자동화했습니다. 발표자가 가장 중요하다고 꼽은 것은 방어 로직이었습니다[발표].
          </p>
          <p className="leading-7">
            작업 전에 감시 도구의 유지보수 모드인지, Kubernetes 클러스터에서 빠졌는지, 프로세스와 세션이 남았는지를 강제로 확인합니다. 전원은 리눅스 shutdown을 직접 치지 않고 자체 명령으로만 끕니다. 명령 한 줄로 엉뚱한 서버를 날릴 수 있어서이고, 이 로직이 여러 번 사고를 막았다고 했습니다[발표].
          </p>
          <p className="leading-7">
            효과도 숫자로 밝혔습니다. OS 재설치 100대가 6시간에서 15분으로, 디스크 교체가 3명 100분에서 1명 14분으로, 6단계 작업 200대가 7시간에서 76분으로 줄었습니다[발표]. 배치 크기와 간격을 정해 병목을 막고, 실패하면 그 단계부터 다시 합니다.
          </p>
          <p className="leading-7">
            이 층이 이미 있는 조직은 AI에게 셸을 주지 않고 이 명령을 도구로 내주면 됩니다(해석). Google의 위험 표시가 붙은 결정적 도구와 같은 구조입니다. 반대로 지시문만으로 막으려 한 Replit 사례에서는 코드 동결 중에 AI 코딩 도구가 운영 DB를 지웠고, 회사는 개발·운영 DB 자동 분리와 계획 전용 모드를 내놓았습니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">금지 규칙은 필요한 순간에 다시 넣습니다</h3>
          <p className="leading-7">
            1절의 팀이 적은 사고 15건에는 같은 모양이 반복됩니다(경험담). 오래된 봇 메시지를 지우라고 했더니, 매일 그 메시지를 갱신하던 함수가 저장해 둔 메시지 ID까지 사라져 일일 갱신이 전부 실패했습니다. 직접 만든 삭제 명령은 DB 레코드만 지우고 CDN 원본 설정은 되돌리지 않았습니다.
          </p>
          <p className="leading-7">
            디도스 대응 중에는 호스팅 업체 IP 목록을 통째로 막았다가 검색 크롤러까지 막혔습니다. 그 트래픽의 91%가 정상이었습니다. 로그 필드 이름이 그 환경에서 달라 같은 쿼리를 세 번 헛돌린 일도 공격이 이어지는 중에 있었습니다(경험담).
          </p>
          <p className="leading-7">
            삭제와 차단의 피해가 다른 시스템의 참조에서 왔기 때문에, 팀은 지우기 전에 누가 이것을 참조하는지 확인하는 규칙과 파괴적 명령의 부작용 점검표를 더했습니다. 그런데 그 규칙도 긴 세션에서는 밀려납니다.
          </p>
          <p className="leading-7">
            토스뱅크는 규칙 문서가 긴 세션의 30번째 바퀴쯤부터 무시된다고 적었습니다. 그래서 규칙 파일 하나에 규칙 하나만 담고, 파일을 쓴 직후 훅이 관련된 규칙만 다시 넣게 했습니다. 처음엔 관련성 판정도 AI에게 맡겼다가 요청마다 10초가 더 걸려 정규식으로 돌아갔습니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">LLM 호출도 알림처럼 억제하고 기록합니다</h3>
          <p className="leading-7">
            AI 요약도 사람의 주의를 놓고 경쟁하는 알림입니다. 토스의 에러 분석 자동화는 운영이 아니라 개발 환경에서 시작했고, 같은 에러는 10분에 한 번만 분석해 보냅니다. 독자로 잡은 1년 차 개발자와 신규 PM이 같은 요약을 반복해 받으면 보지 않게 되기 때문입니다.
          </p>
          <p className="leading-7">
            카카오의 통합 모니터링 플랫폼은 LLM 기능을 롤 단위로 관리합니다. 롤 하나에 시스템 메시지, 대체 LLM 체인, 파라미터, 응답 형식, 요청 간격이 들어 있습니다. 가장 널리 쓰는 모델도 자주 장애가 나고 프리뷰 모델은 예고 없이 사라지므로, 재배포 없이 모델을 바꿀 수 있어야 해서입니다.
          </p>
          <p className="leading-7">
            같은 글은 SQL, HTTP URL, JDBC URL을 외부 모델에 보내기 전에 무작위 토큰으로 바꾸고 응답에서 되돌립니다. 개인 정보가 아니어도 사내 구조를 드러내기 때문입니다. 모든 호출의 모델, 파라미터, 지연, 토큰 사용량은 검색 저장소에 남겨 비용을 예측합니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">분석 에이전트 뒤의 LLM 서버도 운영 대상입니다</h3>
          <p className="leading-7">
            분석 에이전트가 가장 많이 호출되는 때는 장애 중입니다. 그때 모델 서버가 느리거나 요청을 거절하면 분석도 멈춥니다(해석). 토스증권 ML 플랫폼팀은 이 서버를 운영하며 겪은 사례 셋을 발표했습니다[발표].
          </p>
          <p className="leading-7">
            먼저 보는 지표를 바꿨습니다. 묶음 알림 하나에 오류가 약 100건 들었는데 대부분 타임아웃이었고, 알림만으로는 원인을 알 수 없었습니다. LLM 요청은 출력 길이가 제각각이라 건당 지연으로는 느린 모델과 길게 쓴 요청을 가를 수 없어, 초당 토큰과 TTFT로 옮겼습니다[발표].
          </p>
          <p className="leading-7">
            첫 사례에서는 prefix cache 적중률이 0이었습니다. 다른 모델은 정상이라 수집 오류가 아니었고, 요청 앞부분이 겹치니 적중이 있어야 했습니다. 원인은 그 모델만 prefix caching이 기본으로 꺼진 설정이었고, 켜자 20초 가깝던 TTFT가 10분의 1 가까이 줄고 적중률이 90%를 넘었습니다[발표].
          </p>
          <p className="leading-7">
            둘째 사례에서는 오류가 나는데 TTFT p99 차이가 약 20ms라 지표에 이상이 없었습니다. 답은 로그의 finish_reason=length에 있었습니다. 추론 길이 제한을 줘도 출력에 추론 종료 토큰이 섞이는 서빙 엔진의 알려진 버그였고, 우회책을 적용하자 0.2% 안팎이던 오류율이 그 10분의 1 아래로 내려갔습니다[발표].
          </p>
          <p className="leading-7">
            셋째는 처리량이 모자라니 늘려 달라는 요청이었습니다. GPU 서버를 하나 더 띄우기 전에 KV 캐시 사용률을 보니 1%도 안 됐습니다. 동시성 시험으로 20까지 받는 것을 확인했고, 자원을 두 배로 늘리지 않고 트래픽을 네 배 받을 근거를 얻었습니다[발표].
          </p>
          <p className="leading-7">
            아래는 첫 사례와 같은 모양을 서빙 엔진의 공개 지표 이름으로 다시 쓴 것입니다. 숫자는 설명을 위해 만든 값입니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_READING}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_READING}</code>
          </pre>
          <p className="leading-7">
            두 출력에서 지연과 대기열은 결과이고, 원인을 가리키는 줄은 적중률 하나입니다. KV 캐시 사용률은 비슷하니 메모리가 모자란 것도 아닙니다. 그래서 대시보드에는 지연과 오류율 옆에 적중률, KV 사용률, 대기열, finish_reason 분포를 함께 펼쳐 둡니다.
          </p>
          <p className="leading-7">
            기본값은 반대로도 틀립니다. NAVER Place는 1.3B 소형 모델을 T4 GPU에서 배치 1로 극저지연 운영할 때 paged KV 캐시를 끄는 편이 빨랐습니다. fp16 기준 켜면 QPS 6.49와 0.154초, 끄면 QPS 8.39와 0.119초였습니다. 켜는 게 맞는지는 워크로드마다 재 봐야 합니다.
          </p>
          <p className="leading-7">
            지표 자체도 움직입니다. vLLM 문서는 폐기한 지표를 다음 마이너 버전에서 숨기고 그다음에 지운다고 적습니다. 엔진을 올리면 대시보드가 조용히 빌 수 있습니다. 토스증권 발표에서도 패치 노트의 수정을 적용했다가 CPU 제한에 걸려 오히려 느려졌습니다[발표].
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 장애를 끝까지 따라가는 기록</h3>
          <p className="leading-7">
            위의 고장 출력을 실제 장애 기록으로 옮기면 다음과 같습니다. 원인과 수치는 발표의 첫 사례이고 나머지 문장은 정리를 위한 가정입니다.
          </p>
          <ol>
            <li>증상: 묶음 알림에 타임아웃 오류 약 100건, 트래픽 증가와 시점이 맞지 않음.</li>
            <li>원인: 새 모델의 기본 설정이 prefix caching 꺼짐이라 같은 시스템 프롬프트를 매번 다시 계산함.</li>
            <li>격리: 다른 모델의 적중률은 정상이고 요청 앞부분이 겹치는 것을 로그로 확인해 수집 오류와 요청 차이를 배제함.</li>
            <li>복구: 설정을 켜 재배포, TTFT가 20초 가까이에서 10분의 1 가까이로, 적중률 90% 이상.</li>
            <li>재발 방지: 모델을 추가할 때 적중률 0을 경보로 걸고, 엔진을 올릴 때 지표 이름이 살아 있는지 확인함.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">AI에게 장애 대응을 맡기기 전 점검표</h3>
          <ol>
            <li>모든 알림에 담당 서비스와 호출 순서가 코드로 붙어 있고, 인지·해결·확인 완료가 따로 남는가.</li>
            <li>첫 조회와 날짜 계산은 코드가 하고, 사람이 검수한 서비스 지도가 있는가.</li>
            <li>평가셋의 채택 기준을 실험 전에 적었고, 장애 시각 이후 자료가 섞이지 않게 잘랐는가.</li>
            <li>신뢰도가 임계 아래면 침묵하고, 침묵한 알림을 사람이 받는 경로가 있는가.</li>
            <li>조치는 닫힌 집합과 위험 표시, 정책, 사람 확인, 감사 기록을 모두 거치는가.</li>
            <li>금지 규칙을 작성 시점에 다시 넣는 장치가 있고, 삭제 전에 참조를 확인하는가.</li>
            <li>LLM 호출에 대체 모델, 민감값 치환, 호출 기록이 있고 서버 지표를 함께 보는가.</li>
          </ol>
          <p className="leading-7">
            운영의 네 자리는 여기까지입니다. 마지막 절에서는 어디까지 자동화할지를 고른 공개 사례들의 기준과, 이 글의 숫자가 답하지 못하는 경계를 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
