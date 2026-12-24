import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RERUN_CRASH_SHORT, ROTATION_ORDER_SHORT, STATE_RETRY_SHORT, WORKER_POOL_SHORT } from "./viz/batch.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const RETRY_CODE = `import json, os, subprocess, time

TRANSIENT = (subprocess.TimeoutExpired, ConnectionError)   # 다시 하면 풀릴 수 있는 것
RETRY_WAITS = (2, 4, 8)                                     # 초 (가정)

def run_one(host):
    """장비 한 대의 결과를 문자열 하나로 돌려줍니다."""
    for wait in (0, *RETRY_WAITS):          # 첫 시도 + 재시도 3회
        time.sleep(wait)
        try:
            return apply_config(host)       # "changed" 또는 "unchanged"
        except TRANSIENT as err:
            last = err                      # 일시 오류: 다음 바퀴에서 다시
        except Exception as err:            # 인증 거부, 문법 오류 등
            return f"failed: needs human: {type(err).__name__}"
    return f"failed: retries exhausted: {type(last).__name__}"

def record(path, host, outcome):
    """끝날 때마다 한 줄. 디스크까지 내려보낸 뒤에야 다음 장비로 갑니다."""
    line = json.dumps({"host": host, "outcome": outcome, "at": int(time.time())})
    with open(path, "a", encoding="utf-8") as f:
        f.write(line + "\\n")
        f.flush()
        os.fsync(f.fileno())`;

const STATE_OUTPUT = `(예시 출력) 상태 파일의 끝부분과 재실행 뒤의 합계
{"host": "srv-035", "outcome": "changed", "at": 1766540112}
{"host": "srv-036", "outcome": "changed", "at": 1766540143}
--- 여기서 첫 실행이 죽음. 재실행 ---
{"host": "srv-036", "outcome": "unchanged", "at": 1766541001}
{"host": "srv-037", "outcome": "unchanged", "at": 1766541003}
{"host": "srv-038", "outcome": "changed", "at": 1766541034}
...
합계: unchanged 37 · changed 61 · failed 2 (needs human 1, retries exhausted 1)`;

const APPLY_CODE = `def apply_config(host):
    current = read_remote(host)            # 기록이 아니라 장비의 실제 값
    if current == DESIRED:
        return "unchanged"                 # 이미 맞으면 아무것도 하지 않음
    write_remote(host, DESIRED)            # 임시 파일에 쓰고 이름 바꾸기로 교체
    if read_remote(host) != DESIRED:       # 다시 읽어 확인
        raise RuntimeError("verify failed")
    return "changed"`;

const ROTATE_CODE = `import secrets

def rotate(host, vault):
    pending = vault.get_pending(host)
    if pending is None:
        pending = secrets.token_urlsafe(32)
        vault.set_pending(host, pending)             # ① 새 비밀을 먼저 저장
    if not can_login(host, pending):                 # 지난번에 이미 바꿨는지 확인
        change_password(host, old=vault.get_current(host), new=pending)   # ② 장비에 적용
        if not can_login(host, pending):             # ③ 새 비밀로 접속 시험
            raise RuntimeError("new password not accepted")
    vault.promote(host)                              # ④ 대기 → 현재`;

const POOL_CODE = `from concurrent.futures import ThreadPoolExecutor, as_completed

def run_batch(hosts, workers, fail_limit):
    failures = 0
    with ThreadPoolExecutor(max_workers=workers) as pool:
        futures = {pool.submit(run_one, host): host for host in hosts}
        for done in as_completed(futures):
            outcome = done.result()
            record(STATE_FILE, futures[done], outcome)
            if outcome.startswith("failed"):
                failures += 1
            if failures > fail_limit:
                pool.shutdown(wait=True, cancel_futures=True)   # 돌던 것만 끝내고 나머지는 취소
                return False
    return True

if run_batch(hosts[:3], workers=3, fail_limit=0):       # 먼저 3대, 하나라도 실패하면 멈춤
    run_batch(hosts[3:], workers=10, fail_limit=5)      # 나머지 97대를 10대씩`;

/** 본문 대응: 0(target-state) → 1(idempotent-rerun, 37번째 장비) → 2(rotation-order) → 3(concurrency, 50분과 5분). */
export default function Batch() {
  return (
    <>
      <section id="target-state" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 장비마다 결과를 남기고, 실패를 둘로 나눕니다</h2>
        <ShortExplainer spec={STATE_RETRY_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            1절에서 막막했던 이유는 스크립트가 "전체가 실패했다"만 남겼기 때문입니다. 100대 작업은 작은 작업 100개이고, 결과도 100개가 따로 있어야 합니다. 장비 하나가 끝날 때마다 이름, 결과, 이유, 시각을 한 줄로 파일에 덧붙이면, 스크립트가 어디서 죽든 그 앞까지는 남습니다.
          </p>
          <p className="leading-7">
            실패에는 두 종류가 있습니다. 시간 초과나 접속 끊김은 잠시 뒤에 다시 하면 풀리는 일시 오류입니다. 인증 거부나 설정 문법 오류는 몇 번을 해도 같은 영구 오류입니다. 이 둘을 가르지 않으면 풀릴 실패를 사람에게 떠넘기거나, 안 풀릴 실패를 끝없이 다시 시도하게 됩니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{RETRY_CODE}</code>
          </pre>
          <p className="leading-7">
            재시도에는 반드시 끝을 둡니다. 예시는 세 번까지, 기다리는 시간을 2초, 4초, 8초로 늘립니다(가정). 간격을 늘리는 이유는 장비나 망이 숨을 돌릴 시간을 주기 위해서입니다. 100대가 같은 박자로 다시 두드리지 않게 간격에 조금씩 무작위를 섞기도 합니다.
          </p>
          <p className="leading-7">
            어떤 오류가 어느 쪽인지는 코드가 미리 정해야 합니다. 원칙은 "확실히 일시적인 것만 일시 오류로 적고, 모르는 것은 사람에게"입니다. 모르는 오류를 다시 시도해도 되는지는 다음 절의 조건, 곧 같은 작업을 두 번 해도 안전한지에 달려 있습니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{STATE_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            이 파일이 있으면 질문이 달라집니다. "다시 돌려도 되나"가 아니라 "실패한 두 대가 왜 실패했나"를 묻게 됩니다. 한 대의 결과를 남기는 법은 여기까지입니다. 그런데 출력 가운데 줄에 이상한 점이 있습니다. 36번은 두 번 적혔고, 37번은 바꾼 적이 없다는데 왜 이미 맞을까요?
          </p>
        </div>
      </section>

      <section id="idempotent-rerun" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 바꿨는데 기록하기 전에 죽었다면: 장비를 다시 읽습니다</h2>
        <ShortExplainer spec={RERUN_CRASH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            "장비를 바꾼다"와 "바꿨다고 적는다"는 두 동작이고, 그 사이에는 언제나 틈이 있습니다. 스크립트가 그 틈에서 죽으면 장비는 새 값인데 기록에는 없거나, 시작할 때 적어 둔 "진행 중"만 남습니다. 순서를 뒤집어 먼저 적고 바꿔도 마찬가지입니다. 이번에는 적혀 있는데 장비는 옛 값입니다. 두 곳에 쓰는 한 이 어긋남은 없앨 수 없습니다.
          </p>
          <p className="leading-7">
            그래서 없애려 하지 않고, 어긋나도 괜찮게 만듭니다. 방법은 기록을 사실로 믿지 않는 것입니다. 다시 돌릴 때 장비의 실제 값을 먼저 읽고, 원하는 값과 같으면 아무것도 하지 않습니다. 이렇게 짠 작업은 한 번 하나 열 번 하나 결과가 같고, 이 성질을 멱등이라 부릅니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{APPLY_CODE}</code>
          </pre>
          <p className="leading-7">
            앞 절의 출력이 이것으로 설명됩니다. 재실행은 100대를 처음부터 다시 밟았고, 36번까지는 이미 맞아서 "unchanged"가 한 줄 더 붙었습니다. 37번은 첫 실행이 바꿔 놓고 적지 못한 장비라 역시 "unchanged"입니다. 그래서 합계가 변경 없음 37대, 바꿈 61대, 실패 2대가 됩니다.
          </p>
          <p className="leading-7">
            멱등이 아닌 작업은 대개 "더하는" 동작입니다. 설정 파일 끝에 줄을 덧붙이는 명령은 두 번 돌리면 두 줄이 됩니다. 이를 "이 줄이 있어야 한다"로 바꾸면 멱등이 됩니다. 서비스 재시작도 마찬가지로, 무조건이 아니라 설정이 실제로 바뀌었을 때만 합니다.
          </p>
          <p className="leading-7">
            쓰다가 죽는 경우도 봐야 합니다. 설정 파일을 직접 덮어쓰다 죽으면 반쯤 쓰인 파일이 남습니다. 그래서 옆에 임시 파일로 다 쓴 뒤 이름 바꾸기로 한 번에 교체합니다. 이름 바꾸기는 중간 상태가 없어서, 장비에는 옛 파일 아니면 새 파일만 있습니다. 이 동작의 바닥은{" "}
            <Link to="/cs/cloud/linux-vfs-mount-page-cache-fsync#fsync">fsync 절</Link>에 있습니다.
          </p>
          <p className="leading-7">
            읽어서 비교할 수 있는 상태는 이것으로 풀립니다. 하지만 읽을 수 없는 상태가 있습니다. 다음 절이 그 경우입니다.
          </p>
        </div>
      </section>

      <section id="rotation-order" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 다시 읽을 수 없는 것은 의도를 먼저 적습니다</h2>
        <ShortExplainer spec={ROTATION_ORDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            계정 비밀번호를 무작위 값으로 바꾸는 작업을 생각해 봅니다. 설정 파일과 달리 비밀번호는 장비에서 다시 읽어 올 수 없습니다. 장비를 먼저 바꾸고 저장하기 전에 죽으면, 새 비밀번호는 죽은 프로세스의 메모리에만 있었습니다. 그 장비에는 이제 아무도 못 들어갑니다.
          </p>
          <p className="leading-7">
            푸는 방법은 순서입니다. 바꾸기 전에 "이 값으로 바꿀 예정"을 먼저 저장합니다. 그다음 장비를 바꾸고, 새 값으로 실제로 들어가 본 뒤에야 예정을 현재로 올립니다. 어느 단계에서 죽어도 새 값은 저장소에 있고, 옛 값도 올리기 전까지는 지우지 않습니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{ROTATE_CODE}</code>
          </pre>
          <p className="leading-7">
            이 함수는 어디서 죽었든 다시 부르면 됩니다. 대기 값이 남아 있으면 새로 만들지 않고 그 값을 씁니다. 그 값으로 이미 접속되면 지난번에 장비까지 바꾼 것이므로 올리기만 합니다. 접속되지 않으면 장비는 아직 옛 값이니 적용부터 다시 합니다. 읽을 수 없는 상태를 "접속해 본다"는 시험으로 읽어 낸 셈입니다.
          </p>
          <p className="leading-7">
            같은 모양은 다른 곳에도 있습니다. 데이터베이스가 실제 데이터를 고치기 전에 무엇을 할지 로그에 먼저 쓰는 것, 인증서를 갈 때 새것을 받아 두고 확인한 뒤 옛것을 치우는 것이 그렇습니다. 되돌릴 수 없는 일 앞에는 의도를 남기고, 확인한 뒤에 옛것을 버립니다. 비밀의 수명과 교체 주기는{" "}
            <Link to="/cs/cloud/expiry-certs-secrets-backup">날짜가 되면 터지는 것</Link> 글이 다룹니다.
          </p>
          <p className="leading-7">
            장비 한 대를 안전하게 다시 하는 법은 이것으로 닫힙니다. 남은 것은 100대를 어떤 박자로 돌리느냐입니다.
          </p>
        </div>
      </section>

      <section id="concurrency" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 동시에 몇 대를 돌릴지는 무엇이 버티는지로 정합니다</h2>
        <ShortExplainer spec={WORKER_POOL_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 100대에 걸리는 시간"
          question="한 대에 30초가 걸린다면 동시 실행 수에 따라 전체 시간은 얼마일까요?"
          scope="한 대 30초는 가정이고, 실패와 재시도, 먼저 돌리는 3대의 확인 시간은 빼고 셉니다."
          steps={[
            { label: "한 대씩", expression: "30초 × 100대", result: "3,000초 = 50분", reason: "앞 장비가 끝나야 다음 장비를 시작합니다." },
            { label: "10대씩", expression: "100대 ÷ 10 = 10묶음, 30초 × 10묶음", result: "300초 = 약 5분", reason: "같은 30초 동안 열 대가 함께 끝납니다." },
            { label: "100대 동시", expression: "30초 × 1묶음", result: "30초", reason: "가장 빠르지만 틀린 설정이 100대에 함께 들어갑니다." },
          ]}
          conclusion="10대씩이면 50분이 약 5분으로 줄고, 한 번에 위험에 놓이는 장비는 10대로 묶입니다."
          caveats={["공용 장치가 한꺼번에 받는 요청 수도 동시 실행 수와 같아집니다.", "응답이 늦은 장비는 시간 제한까지 자리를 차지하므로 실제 시간은 더 깁니다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            동시 실행 수를 정하는 기준은 속도가 아니라 두 가지 한도입니다. 하나는 한꺼번에 망가져도 서비스가 버티는 대수입니다. 이중화된 쌍이라면 한쪽씩, 랙 단위로 나뉘어 있다면 한 랙씩입니다. 다른 하나는 모든 작업이 함께 두드리는 공용 장치의 여유입니다. 인증 서버, 설정 저장소, 관리망이 여기에 듭니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{POOL_CODE}</code>
          </pre>
          <p className="leading-7">
            코드의 마지막 두 줄이 그림의 넷째 장면입니다. 먼저 3대만 돌려 하나라도 실패하면 멈추고, 통과하면 나머지 97대를 10대씩 돌립니다. 틀린 설정 파일은 3대에서 걸리므로 100대에 닿지 않습니다.
          </p>
          <p className="leading-7">
            실패 한도는 "장비가 이상한가, 작업이 이상한가"를 가르는 장치입니다. 100대 중 한두 대가 실패하면 그 장비의 문제일 가능성이 큽니다. 여섯 대째 실패했다면 작업 자체가 틀렸을 가능성이 커지므로, 새 장비에 손대기를 멈춥니다. 반쯤 바뀐 채 멈추는 것이 전부 틀리게 바뀌는 것보다 낫습니다.
          </p>
          <p className="leading-7">
            멈췄을 때 남는 것은 3절의 상태 파일과 4절의 멱등 작업입니다. 원인을 고친 뒤 처음부터 다시 돌리면, 이미 맞는 장비는 변경 없음으로 지나갑니다. 구조는 이것으로 다 섰고, 다음 절부터는 이 스크립트가 손에 쥔 비밀을 다룹니다.
          </p>
        </div>
      </section>
    </>
  );
}
