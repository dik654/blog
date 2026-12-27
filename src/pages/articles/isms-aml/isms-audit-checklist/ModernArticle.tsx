import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import LeaverExpansionViz from "./viz/LeaverExpansionViz";
import SampleTraceViz from "./viz/SampleTraceViz";
import { AUDIT_RECHECK, JULY_RECORDS } from "./viz/sectionHeads.shorts";

const scope = [
  ["대상", "급여 서비스", "사용자 계정과 네트워크, 데이터와 키를 다루는 곳, 배포와 백업을 맡은 사람을 확인한다."],
  ["전체 목록", "7월 배포 200건", "원본을 조회한 조건과 시각, 건수와 요약값을 남긴다. 빠진 기록이 있다면 이유를 적는다."],
  ["표본", "직접 고른 20건", "요청을 승인한 사람과 실제 적용한 설정, 실행 로그와 업무 결과를 한 건씩 잇는다."],
  ["재검사", "처음과 새 표본", "원인을 고친 뒤 이전에 실패한 사례와 새로 처리한 사례에서 같은 문제가 생기는지 확인한다."],
] as const;

const checks = [
  ["설계", "어떤 위험을 줄이려는가?", "규정에서 담당자, 조치를 시작할 조건, 예외와 대응 절차, 남겨야 할 기록을 찾는다."],
  ["운영", "7월 내내 절차를 지켰는가?", "전체 목록이 빠짐없는지부터 본다. 일반 사례와 위험이 큰 사례의 기록을 원본에서 대조한다."],
  ["발견", "무엇이 어긋났는가?", "관찰한 사실과 요구사항을 비교하고 원인과 영향, 같은 경로를 거친 대상을 따로 적는다."],
  ["재검사", "다음에도 같은 문제가 생길까?", "수정한 뒤 거절해야 할 요청과 예외 처리를 시험하고, 변경을 되돌릴 수 있는지 확인한다."],
] as const;

const failures = [
  ["심사에 제출할 사례만 따로 모았다", "원본 조회 조건과 전체 건수, 요약값과 표본을 선택한 기록을 받기 전까지 목록의 완전성 판단을 보류한다."],
  ["퇴직자 한 명의 권한만 거뒀다", "통보와 계정 처리 중 어느 단계가 빠졌는지 찾고 같은 기간에 퇴사한 사람을 모두 대조한다."],
  ["규정의 문구만 고쳤다", "운영 환경에서 바뀐 설정과 실제 처리 결과가 확인될 때까지 조치를 마친 것으로 보지 않는다."],
  ["백업이 성공했다는 로그가 있다", "복구용 키를 쓸 수 있는지 확인하고 시험 환경에 데이터를 복원한다. 업무 프로그램에서 예상한 결과가 나오는지 대조하고 실패한 경우의 대응도 기록한다."],
] as const;

export default function ModernArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">제출한 승인서 열 장은 어디서 왔을까?</h2>
        <ShortExplainer spec={JULY_RECORDS} />
        <p className="text-lg leading-8">
          2026년 7월에 직원 급여를 계산하는 서비스(API)를 심사한다고 하자. 담당자가 배포 승인서 열 장을 건넸다. 서명은 모두 있다.
          이 열 건을 누가 무슨 기준으로 골랐을까? 승인 없이 급하게 처리한 배포가 한 건 있었다면, 승인서 폴더에서 그 일을 발견할 수 있을까?
        </p>
        <p className="leading-7">
          배포 시스템에서 7월 한 달 동안 실제로 적용한 변경을 모두 조회한다. 중복을 빼고 200건이 나왔다고 하자.
          이 200건이 이번 배포 심사의 <strong>모집단</strong>이다. 그중 자세히 확인하려고 고른 일부가 <strong>표본</strong>이다.
          이 글에서는 20건을 표본으로 고른다. 세 숫자는 모두 예시다.
        </p>
        <figure data-viz="isms-audit-checklist-evidence-flow" data-viz-canvas className="not-prose overflow-hidden rounded-xl border border-border">
          <figcaption className="bg-muted/40 p-4 text-sm font-semibold">급여 서비스의 변경 한 건을 확인하는 순서</figcaption>
          <ol className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {scope.map(([tag, title, body], step) => (
              <li className="min-w-0 space-y-2 bg-background p-4" key={tag}>
                <p className="text-sm font-bold text-primary">{step + 1} · {tag}</p>
                <p className="font-semibold">{title}</p>
                <p className="text-sm leading-6 text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
        </figure>
        <aside className="rounded-lg border border-border p-4 text-sm leading-6">
          심사에서는 보호대책이 위험을 줄이도록 설계됐는지, 정한 기간에 그 설계대로 운영했는지 따로 확인한다.
          승인서 양식이 있어도 실제 배포 때 승인받았는지는 알 수 없다. 인증 심사, 개별 법률 검토, 침투 시험은 각각 확인하는 범위가 다르다.
        </aside>
        <ContentBoundary article="isms-audit-checklist" />
      </section>

      <section id="scope-population-sample" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">배포 200건 가운데 어떤 20건을 고를까?</h2>
        <SampleTraceViz />
        <p className="leading-7">
          급여 API 주소에서 시작해 데이터를 처리하는 쪽으로 범위를 넓힌다. 신원을 확인하는 인증 제공자, 빌드와 배포 시스템(CI/CD),
          데이터베이스, 암호키 관리 시스템(KMS), 로그 수집기와 백업을 찾는다. 외부 업체에 맡긴 일과 운영자 권한도 포함한다.
          네트워크 구성도와 데이터 흐름도에 나온 목록이 실제 자산과 다르면 목록부터 바로잡는다. 어떤 자산을 뺐다면 그 자산이 심사할 위험과 무관한 이유를 남긴다.
        </p>
        <p className="leading-7">
          계정 변경, 방화벽 규칙, 관리자 권한으로 DB에 접속한 내역, 백업 작업에는 각각 별도의 모집단이 있다.
          원본에서 조회한 기간과 조건, 내보낸 시각, 건수, 원본의 요약값과 누락 조건을 적는다.
          담당자가 고른 10건만 남아 있다면 누락을 확인하기도, 유리한 사례만 골랐는지 판단하기도 어렵다.
        </p>
        <p className="leading-7">
          일반적인 처리 과정을 살피려고 무작위로 뽑은 건에 권한이 큰 배포와 예외를 승인한 배포를 더했다.
          한 건을 골라 요청 번호에서 승인자, 배포 파일과 실제 적용한 설정, 실행 로그, 급여 계산 결과까지 따라간다.
          단계마다 다른 번호를 쓰면 두 번호를 짝지은 기록이 필요하다. 20건이 모두 정상이어도 나머지 180건은 직접 보지 않았다.
          표본을 고른 이유와 놓칠 수 있는 경우, 문제가 나왔을 때 더 살펴볼 범위를 적어 둔다.
        </p>
        <dl className="grid gap-3 md:grid-cols-2">
          {checks.map(([tag, title, body]) => (
            <div key={tag} className="rounded-lg border border-border p-4">
              <dt className="font-semibold"><span className="mr-2 text-sm text-primary">{tag}</span>{title}</dt>
              <dd className="mt-2 text-sm leading-6 text-muted-foreground">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="trace-findings-remediation" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">한 계정에서 권한이 남은 이유를 찾는다</h2>
        <LeaverExpansionViz />
        <p className="leading-7">
          승인자가 쓴 계정을 확인했더니 퇴직자에게도 승인 권한이 남아 있었다. 접근부터 막고 인사팀의 퇴사 통보,
          계정 관리 시스템의 정지 작업, 예외 대기 목록과 관리자의 수동 처리를 차례로 대조한다.
          인사팀의 전체 퇴직자 명단에서 같은 처리 경로를 거친 사람을 찾는다. 발견한 사실과 지키지 못한 기준, 원인,
          위험과 영향, 영향을 받은 대상, 조치 담당자, 기한을 일곱 칸으로 나눠 적는다.
        </p>
        <p className="leading-7">
          서버와 네트워크는 자산 기준표, 취약점 조치와 패치 예외, 방화벽 변경 요청과 만료일, 실제로 규칙이 적용된 로그를 본다.
          계정은 입사·전보·퇴직 기록과 관리자 접속 내역을 대조한다. 로그와 백업은 수집 대상과 시계, 변경 방지와 복원 시험을 확인한다.
          웹 서비스에서 개인정보를 다룬다면 데이터 흐름과 고지, 동의, 접근권한, 변경 기록을 같은 기간에 맞춰 살핀다.
        </p>
        <h3 className="text-xl font-semibold">모든 배포에서 요청부터 결과까지 이어지는가?</h3>
        <p className="leading-7">
          표본 하나에서 찾아낸 결함과 별개로, 전체 200건에 필요한 기록이 다 있는지 센다. 요청부터 결과까지 확인할 수 있는 건수가 184건이라고 하자.
        </p>
        <ExplainedFormula
          question="7월에 배포한 200건 중 요청부터 업무 결과까지 확인할 수 있는 비율은 얼마일까?"
          idea="같은 기간과 범위에서 필수 기록이 모두 연결된 배포 건수를 전체 배포 건수로 나눈다."
          formula={String.raw`C=\frac{N_{\mathrm{traceable}}}{N_{\mathrm{population}}}`}
          annotatedFormula={String.raw`C=\frac{\underbrace{N_{\mathrm{traceable}}}_{\text{기록을 연결한 건수}}}{\underbrace{N_{\mathrm{population}}}_{\text{같은 기간 전체 건수}}}`}
          operations={[
            { expression: String.raw`\frac{N_{\mathrm{traceable}}}{N_{\mathrm{population}}}`, annotation: ["요청부터 결과까지 이어진 건수를","전체 건수로 나눈다","184 ÷ 200 = 0.92"] },
          ]}
          terms={[
            { symbol: "N_{\\mathrm{traceable}}", name: "기록을 연결한 건수", description: "필수 단계의 식별자와 원본 기록이 모두 이어지는 배포 건수다." },
            { symbol: "N_{\\mathrm{population}}", name: "모집단 크기", description: "같은 기간에 같은 원본과 조건으로 다시 조회할 수 있는 전체 배포 건수다." },
            { symbol: "C", name: "기록 연결 비율", description: "기록이 갖춰진 비율을 0에서 1 사이의 값으로 표시한다." },
          ]}
          assumptions={[
            "분자와 분모의 기간, 범위, 중복을 제거할 기준을 맞춘다. 전체 건수가 0이면 비율을 구하지 않는다.",
            "기록이 이어지면 그 건을 검사할 수 있다. 보호대책이 제대로 작동했는지는 따로 확인한다.",
            "C=1이어도 기록이 사실과 맞는지, 설계가 적절한지, 표본이 빠뜨린 사례가 있는지 살펴야 한다.",
          ]}
          interpretation="184 ÷ 200 = 0.92이므로 92%의 기록이 연결된다. 나머지 16건이 한 시스템이나 기간에 몰렸다면 그 경로에서 빠진 기록과 영향 범위를 먼저 확인한다. 92%는 배포 심사의 합격률로 쓸 수 없다."
        />
        <div id="paper-kisa-isms-audit" className="scroll-mt-24">
          <CitationBlock source="KISA · ISMS-P 인증기준 안내서 2023.11" citeKey={1} href="https://www.isms-p.or.kr/ntcn/rcsrm/selectGnrlRcsrmList.do">
            한국인터넷진흥원은 관리체계와 보호대책, 개인정보 처리 단계별 확인사항과 증거자료, 결함 사례를 안내한다. 2024년 적용 세부점검항목을 읽을 때에도 심사 당시의 법령과 공지, 조직의 범위를 대조한다. 안내서의 문서 목록이나 표본 한 건으로 인증 여부를 판단할 수는 없다.
          </CitationBlock>
        </div>
        <div id="paper-kisa-isms-site" className="scroll-mt-24">
          <CitationBlock source="KISA · ISMS-P 인증 제도와 공지" citeKey={2} href="https://www.isms-p.or.kr/">
            신청일과 심사일에 적용할 공지와 자료를 찾는 공식 누리집이다. 심사기관의 요청과 적용일도 확인한다. 여기서 예로 든 20건과 기록 연결 비율은 실제 인증의 필수 표본 수나 판정 기준으로 정해진 값이 아니다.
          </CitationBlock>
        </div>
      </section>

      <section id="audit-release" className="scroll-mt-20 space-y-6">
        <h2 className="text-2xl font-bold">고친 절차를 다시 검사한다</h2>
        <ShortExplainer spec={AUDIT_RECHECK} />
        <p className="leading-7">
          통보가 빠진 원인을 제거한 뒤 누락된 기간의 계정을 모두 확인한다. 그때의 사례를 같은 조건에서 수정 전후에 넣어 보고,
          이후에 퇴사한 직원의 계정도 다시 확인한다. 거절해야 할 요청과 예외 처리 경로를 시험하고 복구 방법을 점검한다.
          구현을 맡지 않은 사람이 결과를 확인하고 남은 위험을 승인할 사람을 기록한다.
        </p>
        <dl className="divide-y divide-border overflow-hidden rounded-lg border border-border">
          {failures.map(([fault, action]) => (
            <div key={fault} className="grid gap-2 p-4 text-sm leading-6 sm:grid-cols-[2fr_3fr] sm:gap-5">
              <dt className="font-semibold">{fault}</dt>
              <dd className="text-muted-foreground">{action}</dd>
            </div>
          ))}
        </dl>
        <p className="leading-7">
          수정 전후에는 적용일, 대상 목록과 시험 자료를 같게 둔다. 비교할 규정과 코드, 모형의 버전을 기록한다.
          자료가 없거나 결과가 불분명하면 통과로 처리하지 않는다. 담당자와 검토자, 배포 파일의 요약값, 일부에 먼저 적용한 결과,
          이전 버전으로 되돌린 기록과 외부 시스템에서 실제로 바뀐 내역을 함께 남긴다.
        </p>
        <h3 className="text-xl font-semibold">연습문제에서 다시 확인할 것</h3>
        <p className="leading-7">
          기초 6문제에서는 모집단과 표본의 차이를 설명하고 184건이 무엇을 뜻하는지 계산한다. 심화 4문제에서는 예외 처리가 빠졌을 때와
          백업이 복원되지 않을 때를 가정하고, 누가 어떤 기록으로 보완과 복구를 다시 확인할지 정한다.
        </p>
      </section>
    </article>
  );
}
