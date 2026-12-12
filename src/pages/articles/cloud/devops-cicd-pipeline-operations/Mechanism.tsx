import TermBreakdown from "@/components/articles/term-breakdown";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShardBalanceViz from "./viz/ShardBalanceViz";
import PipelineTraceViz from "./viz/PipelineTraceViz";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/**
 * 본문 대응: 2(why-two) → 3(names) → 4(trace).
 * trace는 small-case의 같은 PR(테스트 1,000개·63.2%)과 why-two의 두 샤드 10분을 다시 쓴다.
 */
export default function Mechanism() {
  return (
    <>
      <section id="why-two" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 새 기계, 캐시 키, 테스트 나누기가 그 모양인 이유</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            칸마다의 관행은 질문 하나에 대한 답입니다. 매번 새 기계를 쓰면 무엇을 얻고 잃는가, 캐시는 언제 바뀌는가, 테스트를 어떻게 나눠야 빨리 끝나는가.
          </p>

          <h3 className="mt-8 text-xl font-semibold">매번 새 기계에서 시작하는 이유</h3>
          <p className="leading-7">
            GitHub Actions가 빌려주는 호스티드 러너는 작업마다 새 가상 머신으로 뜹니다. 이전 작업이 남긴 파일과 프로세스가 결과를 바꿀 일이 없어서입니다. 대신 지난번에 받은 라이브러리와 빌드 중간물도 매번 사라집니다.
          </p>
          <p className="leading-7">
            직접 운영하는 셀프호스티드 러너를 오래 켜 두면 반대 문제가 생깁니다. GitHub 보안 문서는 이런 러너가 신뢰할 수 없는 코드에 계속 오염될 수 있다고 경고하고, 공개 저장소에는 거의 절대 붙이지 말라고 적습니다. 그래서 작업 하나 뒤 버리는 1회용 러너로 옮겨 갑니다.
          </p>
          <p className="leading-7">
            사양도 같지 않습니다. 같은 표준 리눅스 러너가 공개 저장소에서는 4 CPU와 16GB, 비공개 저장소에서는 2 CPU와 8GB입니다. 오픈소스에서 잰 빌드 시간을 사내 저장소로 옮기면 그대로 나오지 않고, 메모리 부족 같은 새 실패도 생깁니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">같은 키로 다시 저장해도 캐시는 바뀌지 않습니다</h3>
          <p className="leading-7">
            새 기계의 손실을 메우는 것이 캐시입니다. 그런데 GitHub 캐시는 불변이라 같은 키로 다시 저장해도 덮어쓰지 않습니다. 키를 고정 문자열로 두면 처음 만든 캐시가 계속 쓰이고, 의존성이 바뀔수록 설치 시간이 다시 붙습니다.
          </p>
          <p className="leading-7">
            그래서 키에 lock 파일의 해시를 넣습니다. 의존성이 바뀌면 키가 바뀌어 새 캐시가 생기고, 그대로면 같은 캐시를 씁니다. 반대로 키에 커밋 해시까지 넣어 너무 잘게 쪼개면 적중률이 0이 됩니다.
          </p>
          <p className="leading-7">
            정확한 키가 없을 때를 위해 접두사만 적은 대체 키를 둡니다. 접두사가 맞는 캐시 가운데 가장 최근 것이 돌아오므로, 의존성이 바뀐 직후에는 낡은 캐시 위에서 설치가 돕니다. 기능 브랜치는 기본 브랜치의 캐시를 읽지만 형제 브랜치의 것은 못 읽습니다.
          </p>
          <p className="leading-7">
            캐시할 대상도 고릅니다. <code>npm ci</code>는 시작할 때 <code>node_modules</code>를 지우므로 그 폴더를 캐시하면 되살린 것을 바로 지웁니다. 7일 넘게 안 쓴 캐시는 지워지고 저장소당 10GB를 넘으면 오래 안 쓴 것부터 밀려나서, 커밋이 뜸한 저장소는 월요일 첫 빌드가 늘 느립니다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">테스트는 개수가 아니라 걸리는 시간으로 나눕니다</h3>
          <p className="leading-7">
            테스트를 여러 기계에 나눠 돌리는 것을 샤딩이라 합니다. 전체 완료 시간은 가장 늦게 끝나는 샤드가 정합니다. 테스트 파일 6개가 8, 3, 3, 2, 2, 2분씩 걸린다고 하고(가정) 샤드 두 개에 나눠 봅니다.
          </p>
        </div>
        <div className="my-6">
          <ShardBalanceViz />
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            목록 순서대로 개수만 맞춰 나누면 긴 파일이 몰린 샤드가 14분을 붙잡고 다른 샤드는 6분 만에 놉니다. 시간순으로 정렬해 번갈아 나눠도 13분입니다. 긴 것부터 지금 가장 덜 찬 샤드에 넣으면 10분으로 하한과 같아집니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 샤드 두 개의 완료 시간"
          question="8, 3, 3, 2, 2, 2분짜리 테스트 파일을 샤드 두 개에 나누면 몇 분 만에 끝나나요?"
          scope="파일 하나는 쪼갤 수 없고, 샤드마다 준비 시간은 0으로 둡니다. 파일 시간은 지난 실행 기록이 정확하다고 가정합니다."
          steps={[
            {
              label: "하한",
              expression: "max(20분 ÷ 2, 가장 긴 파일 8분)",
              result: "10분",
              reason: "샤드가 아무리 고르게 나눠도 전체의 절반보다, 또 가장 긴 파일 하나보다 빨리 끝날 수 없습니다.",
            },
            {
              label: "개수로 3개씩, 목록 순서",
              expression: "8 + 3 + 3 = 14분, 2 + 2 + 2 = 6분",
              result: "14분",
              reason: "개수는 같아도 긴 파일이 한쪽에 몰리면 그 샤드가 전체를 붙잡습니다.",
            },
            {
              label: "시간순 정렬 뒤 번갈아",
              expression: "8 + 3 + 2 = 13분, 3 + 2 + 2 = 7분",
              result: "13분",
              reason: "정렬해도 가장 긴 파일을 받은 샤드가 다음 몫까지 받아 여전히 기웁니다.",
            },
            {
              label: "긴 것부터 덜 찬 샤드에",
              expression: "8 + 2 = 10분, 3 + 3 + 2 + 2 = 10분",
              result: "10분",
              reason: "매번 지금 가장 적게 찬 샤드에 넣으므로 두 샤드가 함께 끝납니다. 이 사례에서는 하한과 같습니다.",
            },
          ]}
          conclusion="샤드의 완료 시간은 개수가 아니라 시간의 합으로 정해지므로, 지난 실행 시간으로 긴 것부터 덜 찬 샤드에 넣습니다."
          caveats={[
            "8, 3, 3, 2, 2, 2분은 계산을 보이려고 정한 값입니다(가정).",
            "긴 것부터 넣는 방식이 늘 하한에 닿지는 않습니다. Pinterest 원문도 최적이 보장되지는 않는다고 적습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            Pinterest Android CI가 같은 일을 겪었습니다. 테스트 개수로 고르게 나누던 방식과 실행 시간 기반 배정을 같은 시점에 나란히 돌리자, 가장 느린 샤드가 863초에서 392초로 줄고 전체 빌드가 약 9분(36%) 짧아졌습니다.
          </p>
          <p className="leading-7">
            이 방식은 지난 실행 기록에 기대므로 기록이 틀리면 무너집니다. 그래서 Pinterest는 기록 없는 새 테스트에 최악값을 가정하고, 재시도가 꼬리 값을 부풀리니 p90 대신 평균을 쓰며, 기록 서비스가 죽으면 라운드로빈으로 물러납니다.
          </p>
          <p className="leading-7">
            나누면 순서도 바뀝니다. 다른 테스트와 같이 돌게 되면서 숨어 있던 순서 의존성과 공유 상태 버그가 드러나, 나누자마자 흔들리는 테스트가 늘어난 것처럼 보이기도 합니다.
          </p>
          <p className="leading-7">
            즉 새 기계는 깨끗함과 맞바꾼 시간을 캐시로 되찾고, 캐시는 키가 바뀌어야 갱신되며, 테스트는 시간으로 나눕니다. 구조는 여기까지로 설명이 됩니다. 남은 일은 각 칸을 업계가 부르는 이름으로 맞추는 것입니다.
          </p>
        </div>
      </section>

      <section id="names" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 여섯 칸의 장치와 열쇠에 표준 이름을 붙입니다</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">칸마다 하는 일은 앞에서 정했으니 이름과 기본값만 맞추면 됩니다.</p>
        </div>
        <TermBreakdown
          title="역할과 이름"
          items={[
            {
              term: "호스티드 러너와 셀프호스티드 러너",
              description: "CI 작업을 실제로 돌리는 기계입니다. 호스티드는 CI 업체가 빌려주고, 셀프호스티드는 직접 운영합니다.",
              example: "GitHub 호스티드 작업은 최대 6시간, 셀프호스티드는 최대 5일까지 돌고, 셀프호스티드 대기열에서 24시간이 지나면 자동 취소됩니다.",
              boundary: "호스티드 러너는 다른 고객과 공인 IP를 나눠 써서 IP 기준 한도에 남의 사용량까지 같이 걸립니다.",
            },
            {
              term: "에페메럴 러너와 ARC",
              description: "작업 하나만 받고 버리는 1회용 러너입니다. ARC(Actions Runner Controller)는 쿠버네티스에서 러너 파드를 띄웠다 지웁니다.",
              example: "당근 SRE팀은 ARC 러너를 운영하며 가장 자주 받은 문의가 작업이 Queued에 멈췄다는 것이라, 대기열을 웹훅으로 직접 세는 exporter를 만들었습니다.",
              boundary: "GitHub 문서는 1회용으로 등록해도 러너가 작업 하나만 실행한다는 보장은 없다고 적습니다.",
            },
            {
              term: "캐시 key와 restore-keys",
              description: "key는 정확히 맞는 캐시를 찾는 이름이고, restore-keys는 정확한 것이 없을 때 쓰는 접두사 목록입니다.",
              example: "key: runner.os-npm-(package-lock.json 해시), restore-keys: runner.os-npm- 처럼 씁니다.",
              boundary: "같은 key로는 다시 저장되지 않고, 접두사가 맞으면 가장 최근 캐시가 돌아옵니다.",
            },
            {
              term: "flaky 테스트와 격리(quarantine)",
              description: "코드가 같은데 통과하기도 실패하기도 하는 테스트와, 그것을 PR을 막지 않게 빼내 주인에게 넘기는 정책입니다.",
              example: "Slack은 실패 테스트를 끄는 PR과 담당 팀 티켓을 자동으로 만들어 main 안정성을 19.82%에서 96%로 올렸습니다.",
              boundary: "결과만 숨기면 이력이 짧은 새 테스트의 진짜 실패까지 숨깁니다(Slack의 첫 시도).",
            },
            {
              term: "샤딩과 LPT",
              description: "테스트를 여러 기계에 나눠 돌리는 것과, 긴 것부터 가장 덜 찬 기계에 넣는 배정 규칙(Longest Processing Time)입니다.",
              example: "4절의 10분 배정이 LPT이고 Pinterest가 원문에서 직접 이 이름을 씁니다.",
              boundary: "시간 기록이 낡았거나 재시도로 부풀면 배정이 다시 기웁니다.",
            },
            {
              term: "서드파티 액션과 SHA 고정",
              description: "워크플로가 부르는 남의 단계와, 그것을 태그가 아닌 40자 커밋 해시로 부르는 방식입니다.",
              example: "uses: owner/action@(40자 SHA) # v45.0.7 처럼 버전은 주석으로 남기고 갱신은 Dependabot이나 Renovate PR로 받습니다.",
              boundary: "태그는 다른 커밋으로 옮길 수 있지만 커밋 해시는 내용의 해시라 옮길 수 없습니다.",
            },
            {
              term: "시크릿 마스킹",
              description: "등록된 비밀값이 로그에 찍히면 별표로 바꿔 보여 주는 기능입니다.",
              example: "GitHub 문서는 JSON 덩어리 대신 값마다 따로 등록하고, 서명한 JWT 같은 파생 값도 따로 등록하라고 합니다.",
              boundary: "원래 문자열과 정확히 같아야 가립니다. base64로 바꾸거나 일부만 찍히면 못 가립니다.",
            },
            {
              term: "GITHUB_TOKEN과 persist-credentials",
              description: "작업마다 발급되는 저장소 토큰과, actions/checkout이 그 토큰을 git 설정에 남길지 정하는 옵션입니다.",
              example: "persist-credentials의 기본값은 true라 이후 단계의 모든 코드가 디스크에서 토큰을 읽을 수 있습니다.",
              boundary: "토큰 권한은 permissions 블록으로 줄이고, 기본값은 읽기 전용으로 둡니다.",
            },
            {
              term: "OIDC 단기 자격 증명",
              description: "CI가 작업마다 받은 신원 토큰을 클라우드가 믿도록 설정해, 저장된 키 없이 그 작업에서만 쓰는 자격 증명을 받는 방식입니다.",
              example: "클라우드 쪽 신뢰 정책은 sub 클레임(예: repo:org/repo:environment:prod)으로 저장소와 브랜치, 환경을 좁힙니다.",
              boundary: "조건을 와일드카드로 넓히면 조건에 맞는 아무 워크플로나 권한을 얻습니다.",
            },
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            3절의 63.2%는 flaky 테스트의 곱셈이고, 4절의 10분은 LPT 샤딩입니다. 같은 이름으로 한 PR을 처음부터 끝까지 따라가 봅니다.
          </p>
        </div>
      </section>

      <section id="trace" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 같은 PR이 2025년 3월 15일에 돌았다면</h2>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            3절과 4절의 저장소를 다시 씁니다. 테스트 1,000개를 파일 6개로 묶어 두 샤드에 10분씩 돌리고, 의존성은 새로 받으면 90초가 걸립니다(가정). 이 PR은 변경 파일 목록을 뽑는 tj-actions/changed-files를 <code>@v45</code> 태그로 부르고 있었습니다(가정).
          </p>
        </div>
        <PipelineTraceViz />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            체크아웃이 먼저입니다. <code>actions/checkout</code>은 기본값대로 저장소 토큰을 git 설정에 남깁니다. 그 뒤의 모든 단계, <code>npm install</code>이 부르는 postinstall 스크립트까지 그 토큰을 디스크에서 읽을 수 있습니다.
          </p>
          <p className="leading-7">
            다음은 캐시 복원입니다. 같은 760MB <code>node_modules</code>를 한 사용자는 다른 CI에서 6초, GitHub 캐시에서 28초에 되살렸다고 보고했습니다(경험담). 28초도 90초보다 빠르니 이득처럼 보이지만, 이득은 적중률과 저장 시간까지 넣어 셉니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 캐시 한 번의 기대 이득"
          question="새로 받으면 90초 걸리는 의존성을 캐시로 되살리면 실행당 몇 초를 아끼나요?"
          scope="의존성 설치 단계 하나만 셉니다. 적중률 80%, 저장 20초, 저장 한 번이 10번의 실행에 쓰인다고 가정합니다."
          steps={[
            {
              label: "맞았을 때 아끼는 시간",
              expression: "90초 − 28초",
              result: "62초",
              reason: "28초는 이슈 보고에 나온 GitHub 캐시 복원 시간입니다. 크기를 대역폭으로 나눈 값이 아니라 실측을 넣습니다.",
            },
            {
              label: "적중률 반영",
              expression: "0.8 × 62초",
              result: "49.6초",
              reason: "다섯 번 중 한 번은 키가 맞지 않아 어차피 새로 받습니다.",
            },
            {
              label: "저장 비용을 쓰임 수로 나눔",
              expression: "20초 ÷ 10회",
              result: "2초",
              reason: "저장은 한 번이지만 그 캐시를 쓰는 실행들이 비용을 나눠 냅니다.",
            },
            {
              label: "실행당 기대 이득",
              expression: "49.6초 − 2초",
              result: "47.6초",
              reason: "이 PR에서는 캐시가 제값을 합니다.",
            },
            {
              label: "파일이 많은 캐시, 복원 253초",
              expression: "0.8 × (90초 − 253초) − 2초",
              result: "−132.4초",
              reason: "253초는 압축 도구를 바꾼 뒤에도 남은 4분 13초입니다. 복원이 새로 받기보다 느리면 캐시는 손해입니다.",
            },
          ]}
          conclusion="캐시의 이득은 용량이 아니라 실측 복원 시간과 적중률로 셉니다. 파일 개수가 많으면 작은 캐시도 새로 받기보다 느려집니다."
          caveats={[
            "90초, 적중률 80%, 저장 20초와 10회는 계산을 보이려고 정한 값입니다(가정). 식은 연구 노트의 해석이며 공개된 일반 공식은 없습니다.",
            "28초와 253초는 서로 다른 사용자의 이슈 보고입니다(경험담). 자기 CI의 적중 실행과 미스 실행 로그에서 값을 뽑아 넣습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            파일 수가 많으면 계산이 뒤집힙니다. macOS 러너에서 CocoaPods 캐시 복원이 2시간을 넘긴 이슈의 댓글에서는 압축 도구를 바꾼 뒤에도 4분 13초가 걸렸습니다(경험담). 복원 시간은 바이트 수보다 파일 개수와 압축 해제 성능에 좌우됩니다.
          </p>
          <p className="leading-7">
            그래서 도구도 상한을 둡니다. GitHub 캐시 액션은 조각 다운로드가 멈추면 기본 10분 뒤 캐시 미스로 넘어갑니다. 새로 받는 데 10분이 안 걸리는 작업에서 복원이 10분에 가깝다면 이미 손해입니다.
          </p>
          <p className="leading-7">
            그다음이 변경 파일 단계입니다. 3월 14일부터 15일 사이 공격자는 이 액션의 여러 버전 태그를 악성 커밋 하나로 옮겼습니다. <code>@v45</code>로 부르던 이 PR은 아무것도 바꾸지 않았는데 다음 실행부터 악성 코드를 돌렸습니다. 영향 범위는 45.0.7 이하였습니다.
          </p>
          <p className="leading-7">
            악성 코드는 러너 작업 프로세스의 메모리를 긁어 시크릿을 찾고, base64로 두 번 인코딩해 로그에 찍었습니다. 마스킹은 원래 문자열과 정확히 같은 것만 가리므로 통하지 않았습니다. 로그가 공개된 저장소에서는 그 순간 시크릿이 공개됐습니다.
          </p>
          <p className="leading-7">
            테스트는 두 샤드에서 10분씩 돌았고, 1,000개 가운데 하나가 흔들려 빨간불이 떴습니다. 3절의 63.2%가 이번 PR에 걸린 것입니다. 누군가 다시 돌리기를 누르자 초록불이 됐지만, 그 재실행은 변경 파일 단계도 다시 돌려 시크릿을 한 번 더 찍었습니다.
          </p>
          <p className="leading-7">
            마지막 칸에서 차이가 갈립니다. 시크릿에 저장해 둔 클라우드 키가 장기 키였다면 교체하기 전까지 계속 유효합니다. OIDC로 받은 자격 증명이었다면 그 작업 하나에서만 유효하고 곧 만료되어 교체할 것이 없습니다.
          </p>
          <p className="leading-7">
            사고는 StepSecurity의 Harden-Runner가 러너에서 <code>gist.githubusercontent.com</code>으로 나가는 예상 밖 연결을 잡으며 드러났습니다. 테스트가 아니라 러너의 송신 트래픽 감시가 잡은 것입니다. 수정 버전은 46.0.1이었습니다.
          </p>
          <p className="leading-7">
            PR 하나를 따라가 보니 시간은 캐시와 샤드에서, 위험은 움직이는 태그와 오래 사는 열쇠에서 샜습니다. 다음 절에서는 이 판단의 근거가 된 원문 몇 줄을 읽습니다.
          </p>
        </div>
      </section>
    </>
  );
}
