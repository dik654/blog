import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DCM_OPS_SHORT, DCM_SOURCE_SHORT } from "./viz/leads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const MIGRATION_CONFIG = `-- 주문 표 확장 마이그레이션 (예시)
SET lock_timeout = '2s';          -- 락을 2초 넘게 기다리면 포기
SET statement_timeout = '15s';    -- 확장 자체가 길어지면 포기
ALTER TABLE orders
  ADD COLUMN delivery_note text;  -- 휘발성 아닌 기본값(NULL) → 메타데이터만 변경

-- 배포 단계 정의 (예시)
stages: 1% → 10% → 50% → 100%   # 사용자 해시 mod 100 < 비율
min_requests_per_stage: 100       # 이보다 적으면 판정 불가로 보류
rollback_if: canary_error_rate > control_error_rate + 2%p
          or log_delay > 60s     # 감시가 안 되는 상태도 실패로 봄`;

const NORMAL_OUTPUT = `# 10% 단계 판정 (예시 출력)
time   stage  canary_req  canary_err  control_err  total_err  verdict
10:21  10%    1,012       0.2%        0.1%         0.1%       continue
10:22  10%    998         0.1%        0.1%         0.1%       continue
10:23  10%    1,005       0.2%        0.1%         0.1%       promote → 50%`;

const FAULT_OUTPUT = `# 10% 단계 판정, 결함 버전 (예시 출력)
time   stage  canary_req  canary_err  control_err  total_err  verdict
10:21  10%    1,003       19.8%       0.0%         2.0%       ROLLBACK → 0%
10:21  alert  total_err 2.0% < 경보선 3%   # 전체 경보는 울리지 않음
10:22  0%     0           -           0.0%         0.0%       paged: owner`;

/** 본문 대응: 5(source) → 6(operations). 원문 인용은 짧게, 나머지는 사례(10,000건·20%·40초·2초)에 적용한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 공개 자료에서 확인할 수 있는 변경 절차</h2>
        <div className="mb-6">
          <ShortExplainer spec={DCM_SOURCE_SHORT} />
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞에서 본 숫자가 다 같은 무게는 아니다. 원문이 직접 잰 값이 있고 경험치나 설문인 값이 있으며, 흔히 떠돌지만 원문이 없는 값도 있다. 몇 줄씩 읽어 경계를 확인해 보자.
          </p>
        </div>

        <div id="source-sre-seventy" className="scroll-mt-20">
          <CitationBlock source="Google · Site Reliability Engineering, Introduction" citeKey={1} href="https://sre.google/sre-book/introduction/">
            <q>SRE has found that roughly 70% of outages are due to changes in a live system.</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              바로 뒤에 점진적 롤아웃, 빠르고 정확한 감지, 안전한 롤백이라는 처방 셋이 붙고, 이 셋을 자동화하라고 한다. 결론은 변경을 줄이라는 것이 아니라 나쁜 변경에 노출되는 사용자의 양을 줄이라는 것인데, 여기가 앞서 본 판단 전체의 출발점이다.
            </p>
            <p className="leading-7">
              다만 70%는 Google 내부 경험치이고 측정 방법과 기간은 원문에 없다. 함께 인용되는 "Gartner: 장애의 80%가 변경 때문"은 원출처를 찾을 수 없었다. 확인되는 것은 2002년 발표에서 사람과 프로세스 요인이 최대 80%라고 했다는 2차 기록뿐이라 여기서는 쓰지 않는다.
            </p>
          </div>
        </div>

        <div id="source-uptime" className="mt-8 scroll-mt-20">
          <CitationBlock source="Uptime Institute · Annual Outage Analysis 2026 (2025년 데이터)" citeKey={2} href="https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf">
            주요 네트워크 장애 원인 1위는 설정·변경 관리 실패 41%(응답 122건)였고, 하드웨어와 서드파티 망이 각 34%였다. IT 시스템·소프트웨어 장애에서는 펌웨어·소프트웨어 결함 53%가 설정·변경 관리 51%를 처음으로 앞섰다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              운영자 설문이므로 우리 서비스의 장애 확률로 읽으면 안 된다. 그래도 Uptime의 해석은 쓸모가 있다. 위험이 운영자의 손 실수에서 업데이트와 구성 요소 사이의 상호작용 쪽으로 옮겨 가고 있다는 것이다.
            </p>
          </div>
        </div>

        <div id="source-fail-small" className="mt-8 scroll-mt-20">
          <CitationBlock source="Cloudflare · Code Orange: Fail Small (2025-12-19), 후속 글 (2026-05-01)" citeKey={3} href="https://blog.cloudflare.com/fail-small-resilience-plan/">
            설정 변경은 수 초 안에 서버의 90%에 닿고, 거의 즉시 배포하는 능력은 유용하지만 실제로 필요한 경우는 드물다고 적었다. 해법은 코드에 쓰던 건강 지표 기반 배포를 설정까지 넓혀, 어느 단계든 실패하면 롤백이 자동으로 시작되게 하는 것이었다(요약).
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              2026년 5월 후속 글에 따르면 대부분의 내부 설정은 이제 즉시가 아니라 실시간 건강 감시와 함께 점진적으로 나간다. 그 전에는 같은 방법이 가능은 했지만 어려웠고 일관되게 쓰이지 않았다고 한다. 4절의 빠른 길은 설계라기보다 공용 장치가 없어 생긴 것이었던 셈이다.
            </p>
          </div>
        </div>

        <div id="source-knight" className="mt-8 scroll-mt-20">
          <CitationBlock source="U.S. SEC · Knight Capital Americas LLC 행정 명령, Release No. 34-70694 (2013-10-16)" citeKey={4} href="https://www.sec.gov/litigation/admin/2013/34-70694.pdf">
            2012년 8월 1일, 새 기능을 넣으며 9년간 쓰지 않던 옛 기능의 플래그를 재사용했고, 서버 8대 중 1대에 새 코드가 복사되지 않았다. 그 서버에서 옛 코드가 되살아나 약 45분 동안 주문을 쏟아냈고 손실은 약 4억 6천만 달러였다(요약).
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              이 사고에서는 되돌리기가 장애를 키웠다. 원인을 찾던 중 정상 배포된 7대에서도 새 코드를 걷어 내자, 그 7대까지 재사용된 플래그를 받고 옛 기능을 실행했다. 옛 버전이 지금의 플래그 상태와 맞는지 확인하지 않은 롤백은 이렇게 또 하나의 사고가 된다.
            </p>
            <p className="leading-7">
              신호가 없지도 않았다. 장 시작 전 오전 8시 1분부터 그 기능이 꺼져 있다는 자동 메일이 97통 나갔지만, 경보로 설계된 메시지가 아니라 아무도 보지 않았고, 두 번째 기술자의 확인을 요구하는 문서화된 절차도 없었다.
            </p>
          </div>
        </div>

        <div id="source-lock-queue" className="mt-8 scroll-mt-20">
          <CitationBlock source="GoCardless · Zero-downtime Postgres migrations - the hard parts / PostgreSQL 문서 ALTER TABLE" citeKey={5} href="https://gocardless.com/blog/zero-downtime-postgres-migrations-the-hard-parts/">
            아무도 쓰지 않는 빈 표에 외래 키를 다는 변경이 자주 쓰는 부모 표의 가장 강한 락을 기다리다 API를 약 15초 멈췄다. 대기 중인 그 락은 뒤에 오는 모든 쿼리를 막았고, 같은 변경을 백업에서 재현하면 몇백 밀리초였다(요약).
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              글이 내린 대책은 마이그레이션에 앱이 견딜 만큼의 lock_timeout을 걸라는 것이다. 앱을 죽이느니 배포를 멈추는 편이 낫다는 이유에서다. 재시도 루프를 함께 두는 것은 이 글에 나오는 말이 아니라 현장의 관행이다(해석).
            </p>
            <p className="leading-7">
              PostgreSQL 문서에 따르면 NOT NULL을 바로 걸 때는 전체 표를 훑는 동안 그 락을 쥔다. 그래서 쓰는 순서가 따로 있는데, 검증 없이 CHECK 제약을 먼저 더하고 쓰기를 막지 않는 락으로 검증한 뒤 NOT NULL을 거는 것이다. 유효한 CHECK가 있으면 훑기를 건너뛴다.
            </p>
          </div>
        </div>

        <div id="source-dora-cab" className="mt-8 scroll-mt-20">
          <CitationBlock source="DORA · Accelerate State of DevOps 2019" citeKey={6} href="https://dora.dev/publications/pdf/state-of-devops-2019.pdf">
            외부 기구의 승인을 요구하는 정형 변경 관리가 있는 조직의 응답자는 하위 성과 그룹일 가능성이 2.6배 높았다. 더 정형화된 승인이 변경 실패율을 낮춘다는 가설은 지지하는 증거를 찾지 못했다(요약).
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              반대로 승인이 늘면 절차가 느려지고 배치가 커져 위험이 오른다는 가설은 데이터로 지지됐다. 보고서는 문제가 생기면 승인을 더 무겁게 만드는 대응이 상황을 더 나쁘게 만든다고 시사한다. 다만 설문 기반 상관이지 인과의 증명은 아니다.
            </p>
            <p className="leading-7">
              여섯 원문을 겹치면 경계가 보인다. 변경이 장애를 부른다는 것과 승인이 실패율을 못 낮춘다는 것은 경험치와 설문이고, 희석과 락 대기열과 롤백 사고는 원문이 직접 잰 사실이다. 운영 규칙은 뒤쪽 사실 위에 세운다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 설정 변경에도 배포 절차를 적용하되 승인 부담을 줄인다</h2>
        <div className="mb-6">
          <ShortExplainer spec={DCM_OPS_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            6절의 릴리스를 지킨 장치를 매일 쓰는 규칙으로 옮겨 보자. 코드에만 있던 문을 설정과 표 구조와 운영 명령에도 세우고, 사람의 승인은 그 문 앞이 아니라 리뷰 안으로 옮기는 것이 핵심이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">설정을 내보내는 규칙</h3>
          <p className="leading-7">
            첫째, 설정과 위협 대응 데이터도 소프트웨어와 같은 건강 검증과 빠른 되돌리기를 타야 한다. Cloudflare가 2025년 12월 사고 뒤 사후 조치 1번으로 적은 내용이다. AWS는 코드, 인프라, OS 패치, 설정과 플래그의 파이프라인을 따로 두어 하나가 막혀도 다른 것은 서지 않게 한다.
          </p>
          <p className="leading-7">
            둘째, 긴급 전역 경로는 남기되 예외로 만든다. Cloudflare는 2019년 사고 뒤 규칙을 단계 배포로 바꾸면서, 지금 벌어지는 공격에 대응할 때만 전역 배포를 남겼다. AWS도 긴급 수정은 굽는 시간을 줄이되 선임 엔지니어 검토와 동시 변경 제한을 붙인다.
          </p>
          <p className="leading-7">
            셋째, 설정을 읽는 쪽은 마지막 정상 설정을 들고 있다가 새 설정이 이상하면 기록만 남기고 옛것을 쓴다. 넷째는 한 번에 퍼지는 양을 묶는 일이다. KT는 재발 방지책에 한 번에 갱신되는 경로 정보 개수 제한을 넣었고, 크기가 갑자기 두 배가 된 설정을 거부하는 검사도 같은 발상이다(해석).
          </p>

          <h3 className="mt-8 text-xl font-semibold">자동 되돌리기 기준은 어떻게 정할까</h3>
          <p className="leading-7">
            기준은 세 겹으로 건다. 카나리가 대조군보다 나쁜지 보는 상대 기준, 둘이 함께 나빠지는 경우를 잡는 SLO 같은 절대 기준, 그리고 3절의 최소 데이터 조건이다. 요청 수가 0으로 떨어지는 것도 따로 봐야 하는데, 트래픽이 끊기면 오류율 경보는 조용하기 때문이다.
          </p>
          <p className="leading-7">
            지표를 못 읽은 것과 지표가 나쁜 것은 구분한다. Argo Rollouts는 조회 실패를 연속 4번까지 허용하는 값을 따로 두어, 감시 시스템이 흔들려도 배포가 바로 죽지 않게 한다. 반면 측정 실패 허용값의 기본은 0이라, 잡음 많은 지표에 그대로 쓰면 멀쩡한 배포가 계속 되돌아간다.
          </p>
          <p className="leading-7">
            판정 불가는 사람에게 넘긴다. 지표가 시끄러우면 팀이 카나리를 끄거나 무시하게 된다고 Google SRE 워크북은 경고한다. 그러니 새 지표는 판정에 넣기 전 몇 주 동안 결과만 기록하는 모드로 돌려 임계값을 실제 데이터에 맞추는 것이 좋다(해석).
          </p>
          <p className="leading-7">
            아래는 6절 릴리스의 설정 예시와 10% 단계 판정 기록이다. 정상 버전은 카나리와 대조군이 같아 50%로 넘어가고, 결함 버전은 전체 경보가 조용한 채로 새 버전 몫의 차이만으로 되돌아간다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{MIGRATION_CONFIG}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_OUTPUT}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_OUTPUT}</code>
          </pre>

          <h3 className="mt-8 text-xl font-semibold">장애 하나를 끝까지 따라가는 기록</h3>
          <p className="leading-7">
            6절의 표 확장에 lock_timeout이 없었다고 가정하고, 증상에서 재발 방지까지 한 줄씩 적어 본다(가정).
          </p>
          <ol>
            <li>증상: 배포 시작 직후 주문 API 응답이 약 40초 동안 멈췄고, 앱 서버 오류는 없이 연결 대기만 늘었다.</li>
            <li>원인: 표 확장이 40초짜리 집계 조회 뒤에서 가장 강한 락을 기다렸고, 그 뒤로 주문 요청 약 6,667건이 줄을 섰다.</li>
            <li>격리: 대기 중인 락과 막고 있는 세션을 데이터베이스의 락 정보에서 찾아, 집계 조회를 끝내거나 변경 세션을 취소했다.</li>
            <li>복구: 변경을 lock_timeout 2초와 재시도로 다시 걸고, 집계 조회는 읽기 복제본으로 옮긴 뒤 표 확장을 마쳤다.</li>
            <li>재발 방지: 모든 마이그레이션 파일에 lock_timeout을 강제하는 검사를 넣고, 배포 표시에 표 구조 변경도 찍게 했다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">배포 표시에 설정과 권한까지</h3>
          <p className="leading-7">
            장애 대응의 첫 질문은 방금 무엇이 바뀌었느냐다. 그래프 위에 배포 시각을 세로선으로 찍어 두면, 꺾인 지점 바로 앞에 변경이 있는지가 가장 빠른 단서가 된다. Cloudflare 2025년 11월과 KT 2021년은 둘 다 처음에 외부 공격을 의심했다.
          </p>
          <p className="leading-7">
            KT 장애는 12시 45분께 복구된 뒤에도 오후 2시 30분께까지 공격으로 알려져 있었다. 코드 배포만 찍어서는 모자란 이유가 여기 있다. 앞에서 본 사고 대부분이 설정, 데이터, 권한 변경이었으니 표시 대상도 거기까지 넓힌다(해석).
          </p>
          <p className="leading-7">
            표시가 없다고 변경이 없었던 것은 아니다. 토스는 정책·실험·데이터 변경을 한 시간 축에 모은 내부 도구를 만들면서, 거기 없다는 것을 없었던 일로 읽지 않도록 수집 범위와 알려진 빈틈을 따로 적어 두었다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">승인할 때 실제로 확인해야 할 항목</h3>
          <p className="leading-7">
            KT 2021년 작업은 승인받은 작업이었다. 그런데 승인 조건은 새벽 1시에서 6시 사이에 작업하는 것이었고, 실제로는 낮에 KT 관리자 없이 협력사 작업자끼리 진행했다. 명령 스크립트의 exit 누락도 사전 검증에서 못 잡았고 장애는 약 89분 이어졌다.
          </p>
          <p className="leading-7">
            승인 문서는 있었지만 그 조건이 지켜지는지 기계로 확인하는 장치가 없었던 것이다. 재발 방지책에도 관제센터가 승인된 작업계획서 준수 여부를 기술적으로 점검한다는 항목이 들어갔다. 빠진 것은 무거운 승인이 아니라 조건 확인이었던 셈이다(해석).
          </p>
          <p className="leading-7">
            DORA가 권하는 대안도 방향이 같다. 외부 승인 대신 코드를 아는 동료의 리뷰로 옮기고, 누가 승인했는지는 버전 관리 기록으로 남겨 직무 분리 요구를 채운다. 위원회는 개별 변경 승인 대신 팀 간 조율과 고위험 변경 표시를 맡는다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">동결은 해제일이 더 위험하다</h3>
          <p className="leading-7">
            대목이나 연말에 비긴급 변경을 막는 것은 그 기간 장애가 비싸고, 배포가 없으면 원인 후보에서 방금 바꾼 것이 빠지기 때문이다. 하지만 동결을 비판해 온 한 엔지니어는 자신이 겪은 최악의 장애들이 휴일 동결 직후에 났다고 회고한다(경험담).
          </p>
          <p className="leading-7">
            동결 동안 쌓인 변경이 해제일에 한꺼번에 나가기 때문으로 보인다(해석). 그래서 동결을 쓰는 팀은 해제 직후 며칠을 평소보다 더 작게, 더 천천히 굴린다. Cloudflare가 2025년 12월 장애 뒤 모든 네트워크 변경을 잠갔듯, 동결은 안전장치가 신뢰를 잃었을 때 다시 쌓는 시간으로 쓸 때 가장 정당하다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">변경 대비 장애율로 재면 생기는 일</h3>
          <p className="leading-7">
            네이버 검색 SRE팀은 장애 건수를 변경 공지 건수로 나눈 장애율을 KPI로 쓴다. 장애 대부분이 변경 배포 중이나 그 뒤에 난다는 데서 착안해 분모를 시간이 아니라 변경 수로 잡았다. 2020년 값은 0.45%, 변경 공지 200건당 약 1건 이하였다.
          </p>
          <p className="leading-7">
            1% 아래로 내려가자 다른 문제가 생겼다. 장애가 줄수록 복구 시간 평균의 표본이 줄어 몇 건의 긴 값이 평균을 흔들었고, 티켓의 발생부터 복구 완료까지가 실제 사용자 영향 시간과 달랐다. 결국 팀이 새로 잡은 지표는 경보가 울리고 풀리기까지의 시간이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">배포 전 점검표</h3>
          <ol>
            <li>이 변경이 코드, 설정, 표 구조, 운영 명령 중 무엇이고 어느 경로로 나가는지 적는다. 빠른 경로라면 그 이유도 적는다.</li>
            <li>카나리 지표를 새 버전 몫으로 떼어 보는지, 최소 요청 수와 0건일 때의 처리를 정했는지 확인한다.</li>
            <li>새 서버가 웜업을 마친 뒤에 트래픽을 받는지 확인한다.</li>
            <li>표 구조 변경은 더하기만인지, 지우기는 되돌릴 기간 뒤로 미뤘는지, lock_timeout이 걸렸는지 본다.</li>
            <li>되돌린 옛 버전이 지금의 데이터·플래그·설정과 맞는지, 되돌리기를 실제로 돌려 본 적이 있는지 확인한다.</li>
            <li>변경을 낸 사람이 결과를 지켜볼 수 있는 시간인지 본다.</li>
          </ol>
          <p className="leading-7">
            운영 규칙은 여기까지다. 남은 것은 이 규칙이 통하지 않는 계층과, 앞의 숫자가 답하지 못하는 경계다.
          </p>
        </div>
      </section>
    </>
  );
}
