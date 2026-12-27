import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BATCH_SUMMARY_SHORT, RUN_COMMAND_SHORT } from "./viz/opening.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const RUN_CODE = `import subprocess

# 위험: 문자열 한 줄이 셸로 가서 해석된다
subprocess.run(f"ping -c 1 {host}", shell=True)

# 안전: 인자를 리스트로, 종료 코드는 예외로, 시간에는 끝을
try:
    result = subprocess.run(
        ["ping", "-c", "1", host],
        check=True,           # 0이 아닌 종료 코드면 CalledProcessError
        timeout=5,            # 5초 안에 안 끝나면 TimeoutExpired
        capture_output=True,
        text=True,
    )
except subprocess.CalledProcessError as err:
    outcome = f"failed: exit {err.returncode}"
except subprocess.TimeoutExpired:
    outcome = "failed: timeout"
else:
    outcome = "ok"`;

/** 본문 대응: S(overview, 1분 요약) → B(run-command). 숫자는 ops-automation-partial-failure.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 100대 중 37번째에서 멈춘 스크립트</h2>
        <ShortExplainer spec={BATCH_SUMMARY_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            서버 100대에 설정 파일 하나를 배포하던 스크립트가 37번째에서 오류를 내며 죽었다. 36대는 바뀐 것 같고 37번째는 바뀌었는지 모르겠는데, 나머지 63대는 손도 대지 않았다. 다시 돌려도 될까? 위 그림이 그 답을 1분 안에 보여 준다.
          </p>
          <p className="leading-7">
            한 대에서 잘 도는 스크립트를 100번 반복한다고 100대짜리 자동화가 되지는 않는다. 100대 가운데 몇 대는 반드시 응답이 늦거나 거부하기 때문이다. 일괄 작업의 기본 상태는 "전부 성공"이 아니라 "일부만 성공"이고, 그 상태에서 멈춰도 다시 시작할 수 있는 스크립트가 필요하다.
          </p>
          <p className="leading-7">
            그 조건은 하나씩 채워 간다. 명령을 안전하게 실행하고 대상마다 결과를 남기며, 다시 돌려도 같은 결과가 나오게 한다. 동시에 몇 대를 할지 정하고 비밀을 흘리지 않고 예약 실행이 겹치지 않게 하는 일이 그 뒤를 잇는다. 변경을 조금씩 넓히는 판단 자체는{" "}
            <Link to="/cs/cloud/linux-sre-metrics-slo-safe-change#staged-rollout">단계적 배포</Link>와{" "}
            <Link to="/cs/cloud/deploy-change-management">배포와 변경 관리</Link> 글의 몫이다.
          </p>
          <p className="leading-7">
            우선 그림에서 가져갈 것은 순서 하나다. 읽고, 비교하고, 다를 때만 바꾸고, 다시 읽어 확인한 뒤 적는다. 이 순서의 칸마다 왜 그래야 하는지가 다음 절부터의 이야기다.
          </p>
        </div>
        <ContentBoundary article="ops-automation-partial-failure" />
      </section>

      <section id="run-command" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 명령 하나를 실행할 때 정할 세 가지</h2>
        <ShortExplainer spec={RUN_COMMAND_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            운영 스크립트의 가장 작은 단위는 명령 하나를 실행하는 일이고, Python에서는 <code>subprocess.run</code>이 맡는다. 여기서 정할 것이 셋 있다. 값을 어떻게 넘길지, 실패를 어떻게 알아챌지, 얼마나 기다릴지다.
          </p>
          <p className="leading-7">
            첫째가 그림의 앞 다섯 장면이다. <code>shell=True</code>로 문자열을 넘기면 셸이 그 문자열을 다시 해석한다. 세미콜론·파이프·백틱·달러 기호는 셸에게 뜻이 있는 글자라서 장비 목록의 값 하나가 명령으로 바뀌는데, 목록이 외부 파일이나 다른 시스템에서 온다면 실제로 일어나는 일이다.
          </p>
        </div>
        <div className="my-6">
          <CitationBlock source="Python 문서 · subprocess, Security Considerations" citeKey={1} href="https://docs.python.org/3/library/subprocess.html#security-considerations">
            <q>If the shell is invoked explicitly, via shell=True, it is the application&apos;s responsibility to ensure that all whitespace and metacharacters are quoted appropriately to avoid shell injection vulnerabilities.</q>
          </CitationBlock>
        </div>
        <div className={PROSE}>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{RUN_CODE}</code>
          </pre>
          <p className="leading-7">
            인자를 리스트로 넘기면 셸이 끼지 않아 값이 글자 그대로 인자 하나가 된다. 그렇다고 끝은 아닌데, <code>-</code>로 시작하는 값은 받는 프로그램이 옵션으로 읽을 수 있으니, 장비 이름은 허용하는 글자 규칙으로 먼저 걸러 낸다. 파이프가 필요하면 셸 대신 Python 안에서 프로세스 둘을 잇고, 셸을 꼭 써야 할 때만 값마다 <code>shlex.quote</code>로 감싼다.
          </p>
          <p className="leading-7">
            둘째는 종료 코드, 곧 명령이 끝나며 남기는 숫자 하나다. 0이 성공인데 <code>subprocess.run</code>은 기본으로 이 숫자를 검사하지 않아서 실패한 명령 뒤에도 다음 줄이 그대로 실행된다. <code>check=True</code>를 주면 0이 아닌 값이 예외가 되니 지나칠 수가 없다.
          </p>
          <p className="leading-7">
            셋째는 시간이다. 응답 없는 장비에 건 명령은 끝나지 않으므로, 제한이 없으면 그 한 대가 뒤의 모든 장비를 붙잡는다. <code>timeout</code>을 주면 그 시간이 지났을 때 프로세스를 죽이고 예외를 올린다. 프로세스가 만들어지고 끝나는 과정은{" "}
            <Link to="/cs/cloud/linux-process-signals-pid1-fds#lifecycle">프로세스와 신호</Link> 글에 있다.
          </p>
          <p className="leading-7">
            이렇게 하면 명령 하나가 성공, 실패, 시간 초과 가운데 무엇으로 끝났는지 알 수 있다. 그 결과를 장비마다 어떻게 남기고 나눌까?
          </p>
        </div>
      </section>
    </>
  );
}
