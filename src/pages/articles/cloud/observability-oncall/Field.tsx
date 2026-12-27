import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { OPERATIONS_SHORT, SOURCE_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const RULES = `# 저장소 자기 감시 규칙 (예시)
시계열 수   prometheus_tsdb_head_series
  - 1시간 추세로 4시간 안에 메모리 한도 도달  → 밤에도 호출
  - 1일 추세로 4일 안에 메모리 한도 도달      → 업무 시간 티켓
줄당 메모리 process_resident_memory_bytes / prometheus_tsdb_head_series  → 주간 리뷰
항상 울리는 신호  Watchdog → 바깥 감시자, 1분 간격, 5분 무신호면 호출`;

const NORMAL_OUTPUT = `# 21:00 배포 직전 (예시 출력)
head_series        9,000
memory             0.04 GiB / 한도 8 GiB
watchdog           마지막 신호 20:59:40  정상`;

const FAULT_OUTPUT = `# 22:00 배포 1시간 뒤 (예시 출력)
head_series        900,000   평소의 100배
memory             4.1 GiB / 한도 8 GiB
추세               1시간 추세로 약 1시간 뒤 한도 도달  → 호출
watchdog           마지막 신호 21:59:40  정상`;

/** 본문 대응: 5(source) → 6(operations). 원문 인용은 짧게, 나머지는 사례(9,000줄→180만 줄, 23:10~23:50)에 적용한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 문서와 운영 기록이 실제로 말하는 것</h2>
        <ShortExplainer spec={SOURCE_SHORT} />
        <div className={`${PROSE} mt-6 mb-6`}>
          <p className="text-lg leading-8">
            앞의 규칙 가운데 어떤 것은 도구 문서가 정하고, 어떤 것은 운영 팀이 스스로 재서 정했다. 원문 몇 줄로 그 경계를 확인해 보자.
          </p>
        </div>

        <div id="source-prometheus-labels" className="scroll-mt-20">
          <CitationBlock source="Prometheus 문서 — Metric and label naming" citeKey={1} href="https://prometheus.io/docs/practices/naming/">
            <q>every unique combination of key-value label pairs represents a new time series</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 문서는 사용자 ID나 이메일 주소처럼 값이 끝없이 늘어나는 차원을 라벨에 넣지 말라고 적는다. 계측 지침 문서는 대부분의 지표에 라벨이 없어야 하고, 카디널리티를 10 미만으로 두며, 100을 넘을 것 같으면 다른 방법을 찾으라고 한다.
            </p>
            <p className="leading-7">
              같은 문서의 예도 3절과 모양이 같다. 노드 1만 대의 파일시스템 지표는 시계열 약 10만 개라 괜찮지만, 여기에 사용자 1만 명별 쿼터를 더하면 수천만 개가 되어 현재 구현으로는 너무 많다고 적었다.
            </p>
          </div>
        </div>

        <div id="source-watchdog" className="mt-8 scroll-mt-20">
          <CitationBlock source="Prometheus Operator 런북 — Watchdog" citeKey={2} href="https://runbooks.prometheus-operator.dev/runbooks/general/watchdog/">
            <q>This is an alert meant to ensure that the entire alerting pipeline is functional.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              런북에 따르면 이 알림은 항상 울리므로 항상 수신자에게 가야 하고, 울리지 않으면 바깥 시스템에 알림 체계가 동작하지 않는다고 알려야 한다. 원인의 예로는 전달기 설정 오류, 잘못된 자격 증명과 주소, 방화벽 변경을 든다.
            </p>
            <p className="leading-7">
              3절처럼 저장소가 죽는 경우만 말하는 것이 아니다. 자격 증명 하나가 만료돼도 알림은 조용해지고, 그 고요함은 평온과 똑같아 보인다.
            </p>
          </div>
        </div>

        <div id="source-naver-mttm" className="mt-8 scroll-mt-20">
          <CitationBlock source="네이버 D2 — 네이버 검색 SRE 2편, SRE KPI 개발기 (2023-01-27)" citeKey={3} href="https://d2.naver.com/helloworld/9231267">
            <q>일시적으로 1~2분 튀었다가 경보가 해제되는 경우가 전체 경보의 절반 이상</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              이 팀은 처음에 장애 티켓으로 평균 복구 시간을 재려 했다. 그런데 값이 해마다 1시간을 넘었는데도, 검색 서비스에서 실제로 1시간 넘게 이어진 장애는 없었다. 장애가 줄수록 표본도 줄어 이상값 하나에 평균이 흔들린 것이다.
            </p>
            <p className="leading-7">
              그래서 모든 검색 서비스에 같은 기준으로 걸린 경보가 발동해 해제될 때까지를 쟀다. 짧은 경보 때문에 평균이 좋아 보이지 않도록 대표값은 10분 이상 경보로만 계산했고, 그러자 값이 최대 6배쯤 커졌다고 적었다. 6절의 35분 경보는 이 대표값에 들어간다.
            </p>
          </div>
        </div>

        <div id="source-naver-baseline" className="mt-8 scroll-mt-20">
          <CitationBlock source="네이버 D2 — 네이버 검색 SRE, 상위 레벨 모니터링 시스템 (2024-07-17)" citeKey={4} href="https://d2.naver.com/helloworld/0281668">
            <q>이전 5주와 같은 요일 같은 시간의 트래픽 중앙값을 기준으로</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              이어지는 문장에서는 그 기준의 40% 이하이거나 200% 이상이면 이상 상황으로 본다고 한다. 검색 트래픽이 하루와 한 주의 생활 주기를 따른다는 관찰에서 나온 규칙이고, 임계 조건은 시스템이 바뀌면 조정한다고 적었다.
            </p>
            <p className="leading-7">
              고정 임계값은 월요일 아침과 일요일 새벽을 같은 선으로 잰다. 같은 요일 같은 시각과 견주면 평소 출렁임은 경보가 되지 않고 평소와 다른 출렁임만 남는다. 평균 대신 중앙값을 쓰면 지난 5주 가운데 장애가 있던 한 주가 기준선을 끌어내리지 않는다(해석).
            </p>
          </div>
        </div>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            원문 네 줄을 겹쳐 보면 경계가 드러난다. 라벨 하나가 줄을 늘린다는 것과 감시자를 감시하라는 것은 도구 문서가 정한다. 몇 분짜리 경보를 셀지, 무엇을 평소로 볼지는 운영 팀이 자기 트래픽을 재서 정한 숫자이고, 이런 숫자는 매일의 설정으로만 지켜진다.
          </p>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 매일 지키는 감시 설정과 장애 기록</h2>
        <ShortExplainer spec={OPERATIONS_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            6절의 밤은 바깥 감시자 덕에 5분 만에 알아챘지만, 저장소가 죽기 전에 막을 기회도 있었다. 저장소가 자기 줄 수를 감시하고 있었다면 9시 배포 1시간 뒤에 이미 이상이 보였을 것이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">저장소가 자기 자신을 감시하는 설정</h3>
          <p className="leading-7">
            아래는 사례 저장소의 자기 감시 규칙과, 배포 직전과 1시간 뒤에 읽은 값이다. 깨울지 말지는 앞의 알림 원칙 글이 든 예를 따랐는데, 1시간 추세로 4시간 안에 바닥나면 호출, 1일 추세로 4일 안이면 티켓이다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{RULES}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_OUTPUT}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            줄당 메모리를 따로 재는 이유는 3절의 4.5 GiB와 11 GiB처럼 공개 추정이 두 배 넘게 갈리기 때문이다. 자기 저장소의 메모리를 줄 수로 나눈 값을 주마다 적어 두면, 한도까지 남은 줄 수를 남의 숫자가 아니라 자기 숫자로 계산할 수 있다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 장애를 끝까지 따라가는 기록</h3>
          <p className="leading-7">6절의 밤을 증상에서 재발 방지까지 한 줄씩 적으면 이렇다(가정).</p>
          <ol>
            <li>증상: 23:15 바깥 감시자가 Watchdog 신호 5분 무신호로 호출했다. 안쪽 알림은 23:10 이후 0건이었다.</li>
            <li>원인: 21:00 배포가 요청 수 지표에 user_id 라벨을 더해 시계열이 9,000줄에서 180만 줄로 늘었고, 저장소는 메모리 부족으로 재시작을 반복했다.</li>
            <li>격리: 같은 저장소를 쓰는 다른 서비스의 경보도 멈췄다고 보고, 바깥 합성 점검으로 주문 경로가 정상임을 먼저 확인했다.</li>
            <li>복구: 23:35 배포를 되돌리고 저장소를 다시 띄워 23:50에 신호가 돌아왔다. 23:10~23:50의 지표 40분은 비어 남았다.</li>
            <li>재발 방지: 지표 변경 리뷰에 라벨 값이 유한한지 묻는 항목을 넣고, 줄 수 추세 경보를 호출로 올리고, 사용자별 정보는 로그와 추적 기록으로 옮겼다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">온콜 교대를 시작할 때 무엇을 확인할까</h3>
          <p className="leading-7">호출이 오기 전에 깨는 쪽이 막혀 있지 않은지부터 본다. 일반적인 순서는 다음과 같다.</p>
          <ol>
            <li>휴대폰 방해 금지 모드가 호출 전화를 막지 않는지 시험 호출로 확인한다.</li>
            <li>평소 안 쓰는 운영 접속 경로와 내부 접속망, 클라우드 콘솔의 자격 증명이 만료되지 않았는지 들어가 본다.</li>
            <li>노트북 충전과 휴대용 핫스팟, 런북 링크, 이전 교대의 인수인계 메모를 확인한다.</li>
            <li>대형 장애 런북에 자동 축소 일시 중지와 비상용 접근 경로가 들어 있는지 본다.</li>
            <li>바깥 감시자와 상태 페이지가 서비스와 다른 장애 영역에 있는지 분기마다 확인한다.</li>
          </ol>
          <p className="leading-7">
            넷째 항목은 1절의 Slack 장면에서 나왔다. 장애로 트래픽이 줄면 자동 축소가 조사 중인 서버를 회수한다. 둘째 항목은 평소 안 쓰는 경로의 토큰이 조용히 만료되기 때문인데, 한 호출 서비스의 온콜 가이드도 같은 이유로 저장소와 자격 증명을 미리 최신으로 두라고 적었다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">기준선은 평소의 모양을 따른다</h3>
          <p className="leading-7">
            우아한형제들은 CPU와 메모리 대신 실시간 로그인 수, 주문 수, 결제 성공률 같은 서비스 지표로 장애를 잡는다. 모든 시스템 지표를 빠짐없이 감시할 수는 없고, 그 사각지대의 장애도 결국 서비스 지표에 드러나기 때문이다. 예측값은 과거 데이터의 중앙값으로 만든다.
          </p>
          <p className="leading-7">
            배달 주문은 점심과 저녁에 몰리는 모양이 뚜렷해 예측하기 쉽다는 것도 그 글이 든 이유다. 7절의 네이버 5주 규칙과 같은 생각이다. 평소가 일정한 모양을 그리는 서비스일수록 고정선보다 같은 시각의 과거 값과 견주는 편이 덜 시끄럽다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">로그에 남지 않는 실패를 보는 법</h3>
          <p className="leading-7">
            토스의 2021년 발표는 서비스 사이의 프록시(Istio)가 남기는 응답 플래그(response flag)로 로그에 남지 않는 상황을 봤다고 소개했다(발표 영상 자막). 보낼 대상이 없거나 상태 확인에 실패한 경우, 회로 차단기가 열린 경우, 클라이언트 읽기 시간 초과와 서버 무응답이 각각 다른 플래그로 남는다.
          </p>
          <p className="leading-7">
            중간 구간의 장애는 받는 쪽에서 트래픽이 적게 들어온 것으로만 보여서, 단순히 한가했다고 오판하기 쉽기 때문이라고 했다. 같은 발표는 서버가 죽은 것을 1초마다 보내는 ping 지표로 잡아 서비스 목록에서 바로 뺐다고도 했다. 쿠버네티스의 노드 판정에는 지연이 있었기 때문이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">청구서로 오는 카디널리티</h3>
          <p className="leading-7">
            관측을 SaaS로 사면 3절의 줄 수가 메모리 대신 청구서로 온다. 한 컨설팅 회사는 GKE Autopilot과 Datadog의 기본값이 맞물려 아무도 설정하지 않은 커스텀 지표 수천 개가 들어오면서 청구가 20배가 됐다고 적었다. 원인을 찾는 데는 벤더 지원팀과 2주가 걸렸다.
          </p>
          <p className="leading-7">
            관리형 파드에는 수집 표시가 기본으로 달렸고, 수집기의 통합 기능도 기본으로 켜져 표시된 곳을 전부 긁었다. 둘 다 설계대로 동작한 결과여서 누구의 설정 실수도 아니었고, 리뷰로 잡을 수 있는 문제도 아니었던 셈이다. 관리형 네임스페이스를 빼자 몇백 개로 떨어졌다.
          </p>
          <p className="leading-7">
            규모가 커지면 숫자도 커진다. 한 기술 뉴스레터는 Coinbase가 한 관측 벤더에 연 6,500만 달러를 냈다고 전·현직 엔지니어 확인으로 보도했다(회사 자체 확인은 아님). 그래서 커스텀 지표 수는 청구서가 아니라 하루 단위 대시보드로 먼저 본다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">알림 정리는 정기 행사로</h3>
          <p className="leading-7">
            Cloudflare는 모든 알림의 상태를 저장해 분석했더니 담당 팀 라벨이 없어 아무에게도 가지 않는 알림, 폐기된 클러스터의 알림, 세 알림이 서로를 누르는 억제 순환이 나왔다고 적었다. 알림이 오지 않은 이유까지 기록해야 이런 것이 보인다.
          </p>
          <p className="leading-7">
            새 알림은 바로 호출에 잇지 않고 약 1주 동안 작성자에게만 메일로 보내 배포와 트래픽 피크를 겪게 한 뒤 들인다. 한번 호출에 들어간 알림은 지웠다가 장애 나면 어쩌느냐는 반대에 막혀 빼기 어렵기 때문이다. 앞의 국내 SRE는 작성 의도를 모르면 두기보다 지운다는 원칙을 썼다(경험담).
          </p>
          <p className="leading-7">
            감시를 켜고 지키는 쪽의 원문과 절차는 여기까지다. 남은 것은 그 감시를 들고 사는 사람 쪽과, 이 글의 숫자가 답하지 못하는 경계다.
          </p>
        </div>
      </section>
    </>
  );
}
