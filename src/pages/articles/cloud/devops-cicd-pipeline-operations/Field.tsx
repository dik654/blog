import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CICD_OPS_SHORT, CICD_SOURCE_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const WORKFLOW_SETTINGS = `# .github/workflows/ci.yml 일부 (예시)
permissions:
  contents: read            # 저장소 토큰은 읽기만
  id-token: write           # OIDC 토큰 발급에만 씀

steps:
  - uses: actions/checkout@<40자 커밋 SHA>   # v4.x
    with:
      persist-credentials: false            # 토큰을 디스크에 남기지 않음
  - uses: actions/cache@<40자 커밋 SHA>      # v4.x
    with:
      path: ~/.npm                          # node_modules가 아니라 다운로드 캐시
      key: \${{ runner.os }}-npm-\${{ hashFiles('**/package-lock.json') }}
      restore-keys: \${{ runner.os }}-npm-
  - run: npm ci
  - uses: aws-actions/configure-aws-credentials@<40자 커밋 SHA>
    with:
      role-to-assume: arn:aws:iam::111122223333:role/deploy-prod   # 장기 키 대신 역할`;

const NORMAL_RUN = `# 평소 PR 한 건 (예시 출력)
cache   key=Linux-npm-3f9a…  hit     restore 28s
deps    npm ci                       12s   (캐시 적중)
shard 1 tests a,f        8m + 2m  = 10m00s  pass
shard 2 tests b,c,d,e    3+3+2+2m = 10m00s  pass
retries 0     egress    registry.npmjs.org, github.com
creds   OIDC  sub=repo:org/app:environment:prod  expires 1h`;

const FAULT_RUN = `# 같은 저장소, 문제가 겹친 날 (예시 출력)
cache   key=Linux-npm-pods  hit     restore 4m13s   ← 새로 받기 90s보다 느림
shard 1 tests a,b,c      8m + 3m + 3m = 14m00s  pass
shard 2 tests d,e,f      2m + 2m + 2m =  6m00s  pass   ← 시간 기록 없이 개수로 나눔
retries 3     test_upload_timeout (flaky 표시 없음)
egress  gist.githubusercontent.com    ← 예상 밖 송신
creds   AWS_ACCESS_KEY_ID (저장된 장기 키, 마지막 교체 410일 전)`;

/** 본문 대응: 5(source) → 6(operations). 원문 인용은 짧게, 나머지는 사례(1,000개·63.2%, 10분 샤드, 28초·253초 복원)에 적용한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 공식 문서와 사례 원문에서 확인할 수 있는 사실</h2>
        <div className="mb-6">
          <ShortExplainer spec={CICD_SOURCE_SHORT} />
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 숫자 가운데 어떤 것은 원문에 있고 어떤 것은 흔히 잘못 옮겨진다. 원문 몇 줄이면 그 경계가 확인된다.
          </p>
        </div>

        <div id="source-google-flaky" className="scroll-mt-20">
          <CitationBlock source="Google Testing Blog — Flaky Tests at Google and How We Mitigate Them (2016-05)" citeKey={1} href="https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html">
            <q>about 84% of the transitions we observe from pass to fail involve a flaky test!</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 글은 전체 테스트 실행의 약 1.5%가 flaky 결과를 냈고, 테스트의 약 16%에 어느 정도 flakiness가 있다고 적는다. 통과에서 실패로 바뀐 신호 다섯 개 중 넷 이상이 코드 변경이 아니라 흔들림이었다는 뜻이다.
            </p>
            <p className="leading-7">
              흔히 함께 인용되는 '테스트 420만 개'라는 숫자는 이 글에 없다. Microsoft의 2019년 논문이 같은 사람의 기조연설에서 옮긴 값이므로, 쓸 때는 출처를 따로 밝혀야 한다.
            </p>
          </div>
        </div>

        <ExplainedFormula
          question="흔들리는 테스트가 n개 있으면 PR이 적어도 한 번 빨간불을 볼 확률은?"
          idea="초록불은 모든 테스트가 통과해야 켜진다. 그래서 통과 확률을 개수만큼 곱한 뒤 1에서 빼면 적어도 하나가 실패할 확률이 나온다."
          formula={String.raw`P_{\text{red}} = 1 - (1 - p)^{n}`}
          annotatedFormula={String.raw`\underbrace{P_{\text{red}}}_{\text{PR이 빨간불}} = 1 - (\underbrace{1 - p}_{\text{테스트 하나 통과}})^{\overbrace{n}^{\text{테스트 수 }1000}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{P_{\text{red}}}_{\text{PR이 빨간불}}\\[8pt]= 1 - (\underbrace{1 - p}_{\substack{\text{테스트 하나}\\[2pt]\text{통과}}})^{\overbrace{n}^{\text{테스트 수 }1000}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`1 - p`,
              annotation: "테스트 하나가 흔들리지 않고 통과할 확률이다. p가 0.001이면 0.999다",
            },
            {
              expression: String.raw`(1 - p)^{n}`,
              annotation: "모든 테스트가 함께 통과할 확률이다. 0.999를 1,000번 곱하면 약 0.368이 된다",
            },
            {
              expression: String.raw`1 - (1 - p)^{n}`,
              annotation: "적어도 하나가 실패할 확률이다. 약 0.632, 곧 PR 셋 중 둘이 빨간불인 셈이다",
            },
          ]}
          terms={[
            { symbol: String.raw`P_{\text{red}}`, name: "빨간불 확률", description: "코드와 무관한 흔들림 때문에 PR이 적어도 한 번 실패할 확률." },
            { symbol: String.raw`p`, name: "테스트 하나의 흔들림 확률", description: "같은 코드에서 테스트 하나가 실패할 확률. 사례는 0.1%(가정)다." },
            { symbol: String.raw`n`, name: "테스트 수", description: "PR 하나가 돌리는 테스트 개수. 사례는 1,000개다." },
          ]}
          assumptions={[
            "테스트마다 흔들림이 서로 독립이고 확률이 같다고 가정한다.",
            "실제로는 소수의 테스트가 실패 대부분을 내므로, 이 식은 상한에 가까운 직관용이다.",
          ]}
          interpretation="사례에 넣으면 1 − 0.999^1000 ≈ 63.2%다. 테스트를 늘릴수록 같은 품질의 테스트로도 CI 신뢰도가 떨어지는 구조가 드러난다."
        />

        <div id="source-pinterest" className="mt-8 scroll-mt-20">
          <CitationBlock source="Pinterest Engineering — Slashing CI Wait Times: How Pinterest Cut Android Testing Build Times by 36%+ (2025-11)" citeKey={2} href="https://medium.com/pinterest-engineering/slashing-ci-wait-times-how-pinterest-cut-android-testing-build-times-by-36-feb6ff121d91">
            <q>Compared with sorted count-based sharding, runtime-aware sharding reduced the slowest shard from 863s to 392s (−54.6%)</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              비교 기준은 조심해서 봐야 한다. 한 기술 뉴스 정리는 이 36%를 패키지 단위 분할 대비로 소개했지만, 원문의 비교 대상은 시간순 정렬 뒤 개수로 고르게 나누던 방식이며, 두 방식을 같은 시점에 나란히 돌렸다. 기준선이 오히려 더 강했던 것이다.
            </p>
            <p className="leading-7">
              같은 원문에는 조건이 다른 숫자가 더 있다. 첫 시험 실행의 샤드 차이 276초에서 28초, 요약의 597초에서 130초는 서로 다른 측정이라 863초와 한 숫자로 섞지 않는다.
            </p>
          </div>
        </div>

        <div id="source-github-hardening" className="mt-8 scroll-mt-20">
          <CitationBlock source="GitHub Docs — Security hardening for GitHub Actions (2026-12 열람)" citeKey={3} href="https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions">
            <q>The best measure is to lock your workflow dependencies with a lockfile</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 문서는 시크릿 값이 변형되는 방법이 여러 가지라 자동 마스킹은 보장되지 않는다고 적는다(요지). 그래서 JSON 덩어리로 감싸지 말고 값마다 등록하며, 시크릿에서 만든 값도 따로 등록하라고 한다.
            </p>
            <p className="leading-7">
              lockfile은 <code>.github/workflows/actions.lock</code>에 액션마다 실제로 돌 커밋과 출처 저장소의 숫자 ID를 적고, 같은 저장소 안의 전이 액션까지 덮는다. fork에만 있는 커밋은 실행 때 거부한다. 문서에 출시 시점과 제공 범위는 적혀 있지 않다.
            </p>
          </div>
        </div>

        <div id="source-github-oidc" className="mt-8 scroll-mt-20">
          <CitationBlock source="GitHub Docs — OpenID Connect reference, Immutable subject claims (2026-12 열람)" citeKey={4} href="https://docs.github.com/en/actions/reference/security/oidc">
            <q>repo:octo-org@123456/octo-repo@456789:ref:refs/heads/main</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              2026년 7월 15일 이후 만든 저장소는 소유자 ID와 저장소 ID가 들어간 이 형식을 기본 sub로 쓴다. 이전 형식은 <code>repo:octo-org/octo-repo:ref:refs/heads/main</code>이다. 그날 이후 이름을 바꾸거나 이전한 저장소도 새 형식으로 바뀐다.
            </p>
            <p className="leading-7">
              이름만 든 sub는 저장소를 지우고 같은 이름으로 다시 만들면 같은 조건을 통과할 수 있다. 숫자 ID를 넣으면 그 길이 막힌다고 읽힌다(해석, 문서에 이 설명 문장은 없음).
            </p>
          </div>
        </div>

        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            원문을 겹쳐 보면 경계가 드러난다. 흔들림의 크기와 샤딩의 효과는 한 회사의 측정이고, 캐시 불변성과 마스킹의 한계는 도구의 명세다. 명세는 기본값으로 바꿀 수 있지만 측정은 자기 저장소에서 다시 재야 한다.
          </p>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 파이프라인을 매일 지키는 설정과 점검</h2>
        <div className="mb-6">
          <ShortExplainer spec={CICD_OPS_SHORT} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            6절의 PR이 겪은 일은 대부분 기본값에서 나왔다. 토큰을 디스크에 남기는 체크아웃, 태그로 부른 액션, 저장소에 넣어 둔 장기 키가 그것이다. 그래서 운영은 설정 파일에서 기본값을 하나씩 뒤집는 데서 시작한다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">기본값을 뒤집는 워크플로 설정</h3>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{WORKFLOW_SETTINGS}</code>
          </pre>
          <p className="leading-7">
            줄마다 이유가 있다. 토큰은 읽기만 주어 침해된 단계가 태그를 옮기거나 릴리스를 올리지 못하게 하고, 커밋 해시로 액션을 부르되 버전은 주석에 남겨 갱신 PR을 사람이 읽게 한다. 클라우드 쪽 신뢰 정책은 sub를 저장소와 환경까지 좁힌다.
          </p>
          <p className="leading-7">
            갱신 봇에도 함정이 있다. HN의 한 댓글은 봇이 악성 커밋으로 갱신 PR을 올리고 사람이 대충 승인하면 같은 공격에 노출된다고 지적했다(경험담). 고정은 갱신 PR을 읽는 습관과 함께여야 효과가 있다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">평소와 고장 난 날의 실행 기록</h3>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_RUN}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_RUN}</code>
          </pre>
          <p className="leading-7">
            고장 난 날의 기록이 무서운 것은 성공으로 끝났다는 점이다. 테스트는 모두 통과했지만 캐시 복원이 새로 받기보다 느렸고, 샤드 하나가 14분을 붙잡았으며, 재시도 3번이 흔들림을 덮은 데다 예상 밖 송신까지 있었다. 그래서 성공 여부가 아니라 단계별 시간과 송신 목적지를 본다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">결과가 일정하지 않은 테스트는 격리하고 담당자를 정한다</h3>
          <p className="leading-7">
            Slack 모바일 팀은 개발자 120명 이상이 주당 PR 550건 이상을 올리던 2020년에 main 안정성이 약 20%였고, 실패 하나를 사람이 분류하는 데 약 28분이 들었다. 개발자는 자기 PR을 병합하고 싶어 하지 상관없는 테스트를 조사하고 싶어 하지 않는다는 것이 출발점이었다.
          </p>
          <p className="leading-7">
            첫 시도는 결과만 걸러 냈는데, 이력이 짧은 새 테스트를 흔들림으로 오판해 진짜 실패가 main에 들어갔다. 둘째 시도는 테스트를 코드에서 끄는 PR과 담당 팀 티켓을 자동으로 만들었고, main 안정성은 2021년 2월 96%가 됐다.
          </p>
          <p className="leading-7">
            재시도는 표시된 테스트에만 건다. 구글은 flaky로 표시된 테스트나 사용자가 요청한 경우에만 다시 돌린다고 답했다. 또 한 구글 엔지니어에 따르면 안정적이던 테스트가 흔들리기 시작한 경우 약 6분의 1이 프로덕션 버그였다(경험담).
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 사고를 끝까지 따라가는 기록</h3>
          <p className="leading-7">
            위의 고장 기록에 찍힌 예상 밖 송신이 실제 침해였다면 어떻게 될까? 증상에서 재발 방지까지 한 줄씩 적어 보자(가정).
          </p>
          <ol>
            <li>증상: 러너 송신 감시가 gist.githubusercontent.com 연결을 경보했고, 공개 로그에 base64 덩어리가 찍혀 있었다.</li>
            <li>원인: 태그로 부른 서드파티 액션의 태그가 악성 커밋으로 옮겨져 있었다.</li>
            <li>격리: 그 액션을 쓰는 워크플로를 모두 끄고, 영향 기간의 실행 로그를 지운 뒤 같은 액션을 쓰는 저장소 목록을 뽑았다.</li>
            <li>복구: 그 기간 실행이 볼 수 있던 시크릿을 목록에서 찾아 모두 교체하고, 저장해 둔 장기 키는 폐기했다.</li>
            <li>재발 방지: 액션을 커밋 해시나 lockfile로 고정하고, persist-credentials를 끄고, 클라우드 키를 OIDC 역할로 바꾸고, 조직의 허용 액션 목록을 켰다.</li>
          </ol>
          <p className="leading-7">
            복구 줄에서 막히는 것은 어떤 시크릿을 어디에 저장했는지 목록이 없을 때다. CircleCI는 2023년 침해 뒤 고객에게 모든 시크릿 교체와 OIDC 전환을 권고했다. 목록이 없으면 교체보다 무엇을 교체할지 찾는 데 시간이 먼저 든다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">국내 팀들이 실제로 바꾼 것</h3>
          <p className="leading-7">
            쿠팡은 하루 3천 건 넘는 모바일 빌드를 Mac mini 물리 장비에서 AWS로 옮기고, 처리량이 임계치 아래로 떨어지면 늘리는 오토스케일링을 붙였다. 출시 한 달 뒤에는 빌드 시간이 45%, 정적 분석이 77% 줄었고 최대 대기는 1시간에서 15분 미만이 됐다.
          </p>
          <p className="leading-7">
            같은 글은 macOS 빌드 기계만은 기술적 어려움 때문에 수동으로 늘린다고 적었다. 리눅스 러너처럼 탄력적으로 늘리기 어려운 칸이 따로 있다는 국내 실례다.
          </p>
          <p className="leading-7">
            토스는 저장소를 미리 복제해 둔 이미지로 모노레포 체크아웃 36분을 22초로 줄였다고 블로그에 적었다. 2022년 발표에서는 알파 배포가 하루 150회를 넘어 빌드 1분이 하루 2시간 30분 넘게 쌓인다고 계산했고, 얕은 클론은 변경 파일 분석을 깨뜨려 partial clone을 택했다고 말했다(발표, 자동 자막).
          </p>
          <p className="leading-7">
            무신사 QA 팀은 하루 꼬박 걸리던 회귀 테스트를 자동화 범위 기준 30분으로 줄이면서 병렬 워커마다 로그인을 한 번만 하게 했다. 테스트마다 로그인하면 준비 비용이 병렬의 이득을 먹기 때문이다. LINE은 빌드 노드를 개발자 워크로드 노드와 분리했다.
          </p>
          <p className="leading-7">
            하이퍼커넥트는 GitHub Enterprise 서버판이라 캐시 액션을 쓸 수 없었다. 대신 lock 파일 해시를 폴더 이름으로 삼는 캐시를 직접 만들어 iOS 빌드를 7분에서 1분 30초로 줄였으니, 도구가 없어도 4절의 원리는 그대로 옮겨진다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">분기마다 보는 점검표</h3>
          <ol>
            <li>태그나 브랜치로 부르는 액션이 남았는지, Composite 액션 안쪽까지 찾는다.</li>
            <li>저장소 토큰 기본값이 읽기 전용인지, persist-credentials를 끈 워크플로가 어디인지 본다.</li>
            <li>저장된 장기 클라우드 키와 마지막 교체일을 목록으로 뽑고, OIDC로 바꿀 수 있는 것을 고른다.</li>
            <li>OIDC 신뢰 정책에 조직 전체 와일드카드가 있는지, 새로 만들거나 이름을 바꾼 저장소가 있는지 본다.</li>
            <li>캐시 적중 실행과 미스 실행의 단계별 시간을 나란히 놓고, 복원이 새로 받기보다 느린 캐시를 끈다.</li>
            <li>격리된 테스트 수가 줄고 있는지, 가장 많은 PR을 막은 테스트부터 고쳤는지 본다.</li>
          </ol>
          <p className="leading-7">
            매일 지키는 쪽의 설정과 기록은 여기까지다. 그렇다면 이 장치들로도 막지 못하는 것은 무엇이고, 앞의 숫자가 답하지 못하는 경계는 어디일까?
          </p>
        </div>
      </section>
    </>
  );
}
