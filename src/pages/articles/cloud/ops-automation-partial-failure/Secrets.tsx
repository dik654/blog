import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECRET_LEAK_SHORT, SECRETS_RANDOM_SHORT } from "./viz/secrets.shorts";
import { CONFIG_TOOL_SHORT, SCHEDULE_LOCK_SHORT } from "./viz/schedule.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const LEAK_OUTPUT = `(예시 출력) 다른 사용자가 본 프로세스 목록 — 값은 가정
$ ps -eo user,args | grep tool
deploy   tool --host srv-037 --password S3cr3t-Example
$ tr '\\0' ' ' < /proc/4242/cmdline
tool --host srv-037 --password S3cr3t-Example`;

const PASS_CODE = `import getpass, os, subprocess

# 사람이 넣을 때: 화면에 찍히지 않고 셸 기록에도 남지 않습니다
password = getpass.getpass("새 비밀번호: ")

# 자동으로 돌 때: 소유자만 읽는 파일(권한 0600)이나 비밀 저장소에서 실행 시점에 읽습니다
with open(os.environ["TOKEN_FILE"], encoding="utf-8") as f:
    token = f.read().strip()

# 다른 프로그램에 넘길 때: 인자가 아니라 표준 입력으로
subprocess.run(["tool", "--host", host, "--password-stdin"],
               input=password, text=True, check=True, timeout=30)

# 로그에는 값이 아니라 사실만
log.info("password rotated host=%s", host)`;

const TOKEN_CODE = `import random, secrets

random.choice(alphabet)        # 시뮬레이션용. 비밀번호에 쓰지 않습니다
secrets.choice(alphabet)       # 보안용. 글자 하나 고르기
secrets.token_urlsafe(32)      # 32바이트 난수 → 주소에 넣을 수 있는 약 43자
secrets.compare_digest(a, b)   # 토큰 비교. 걸린 시간으로 값이 새지 않게`;

const SCHEDULE_CODE = `# cron: 5분마다. 잠금을 못 얻으면 기다리지 않고 끝냅니다
*/5 * * * * flock -n /run/lock/config-push.lock /usr/local/bin/config-push

# systemd: config-push.service
[Service]
Type=oneshot
ExecStart=/usr/local/bin/config-push
TimeoutStartSec=4min
LoadCredential=deploy-token:/etc/credstore/deploy-token

# systemd: config-push.timer
[Timer]
OnCalendar=*:0/5
Persistent=true

[Install]
WantedBy=timers.target`;

const TIMER_OUTPUT = `(예시 출력) systemctl list-timers config-push.timer
NEXT                        LEFT     LAST                        PASSED   UNIT               ACTIVATES
Thu 2026-12-24 10:35:00 KST 2min 10s Thu 2026-12-24 10:30:00 KST 2min 50s config-push.timer  config-push.service`;

const PLAYBOOK_CODE = `- hosts: web
  serial: [3, 10]              # 먼저 3대, 그다음부터 10대씩
  max_fail_percentage: 5       # 한 묶음의 실패가 5%를 넘으면 멈춤
  tasks:
    - name: 설정 파일은 이 내용이어야 한다
      ansible.builtin.template:
        src: app.conf.j2
        dest: /etc/app/app.conf
        mode: "0644"
      notify: reload app       # 파일이 실제로 바뀐 장비에서만 실행

    - name: 초기화 명령은 한 번만
      ansible.builtin.command:
        cmd: /usr/local/bin/app-init
        creates: /var/lib/app/.initialized   # 이 파일이 있으면 건너뜀

    - name: 계정 비밀번호 설정
      ansible.builtin.user:
        name: svc
        password: "{{ svc_password_hash }}"
      no_log: true             # 이 단계의 값은 출력과 로그에서 가림`;

const RECAP_OUTPUT = `(예시 출력) 두 번째 실행의 요약 — 값은 가정
PLAY RECAP
srv-001 : ok=4  changed=0  unreachable=0  failed=0
srv-002 : ok=4  changed=1  unreachable=0  failed=0
...
합계: 바뀜 3대 · 그대로 97대`;

/** 본문 대응: 4(secret-leak, secure-random) → 5(schedule-lock, 5분 주기와 7분 실행) → 6(config-tool, 바뀜 3 · 그대로 97). */
export default function Secrets() {
  return (
    <>
      <section id="secret-leak" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 비밀은 네 갈래로 샙니다</h2>
        <ShortExplainer spec={SECRET_LEAK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            자동화 스크립트는 장비에 들어갈 비밀번호나 토큰을 손에 쥐고 일합니다. 그 비밀은 대개 공격으로 털리기보다, 평범한 길로 흘러나갑니다. 그림의 네 쌍이 그 길입니다. 왼쪽은 비밀을 둔 자리이고 오른쪽은 그것을 보게 되는 쪽입니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{LEAK_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            첫째 길이 가장 자주 놓칩니다. Linux에서 실행 중인 프로세스의 명령 줄은 <code>/proc/&lt;pid&gt;/cmdline</code>에 있고, 기본 설정에서는 같은 서버의 다른 사용자도 읽습니다. 프로그램이 0.5초만 돌아도 그 사이에 목록을 뜨는 감시 도구가 있으면 값이 남습니다. 환경 변수는 같은 사용자와 root만 읽지만, 자식 프로세스 전부에 물려지고 오류 보고서에 통째로 찍히곤 합니다.
          </p>
          <p className="leading-7">
            둘째와 셋째는 기록입니다. 문제를 찾으려고 디버그 출력을 켜면 실행한 명령이 인자와 함께 로그에 들어가고, 로그는 수집기를 거쳐 여러 사람의 화면으로 갑니다. 손으로 친 명령은 셸 기록 파일에 남습니다. Bash에는 공백으로 시작한 줄을 기록하지 않게 하는 <code>HISTCONTROL</code> 설정이 있지만, 꺼져 있는 서버 한 대면 소용이 없습니다.
          </p>
          <p className="leading-7">
            넷째가 하드코딩, 곧 코드에 값을 직접 적는 것입니다. 저장소는 지난 기록을 전부 들고 있어서, 다음 커밋에서 지워도 옛 커밋에 남습니다. 저장소를 받은 사람, 복제본, 빌드 서버의 사본까지 모두 그 값을 가집니다. 빌드 과정에서 비밀이 새는 길은{" "}
            <Link to="/cs/cloud/devops-cicd-pipeline-operations#source">CI/CD 파이프라인 운영</Link> 글이 따로 다룹니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{PASS_CODE}</code>
          </pre>
          <p className="leading-7">
            대안의 원칙은 하나입니다. 비밀은 실행하는 순간에만, 필요한 프로세스만 읽습니다. 사람이 넣을 때는 화면에 찍히지 않는 입력을 쓰고, 자동으로 돌 때는 소유자만 읽는 파일이나 비밀 저장소에서 꺼냅니다. 다른 프로그램에는 인자 대신 표준 입력이나 파일 경로로 넘깁니다. 받는 프로그램이 그런 방법을 주는지는 그 프로그램의 설명서에서 확인합니다.
          </p>
          <p className="leading-7">
            그래도 샜다면 지우는 것으로 끝나지 않습니다. 로그에서 그 줄을 지워도 누가 이미 읽었는지 알 수 없습니다. 값을 바꿔 옛 비밀을 쓸모없게 만드는 것이 답이고, 그 교체가 5절의 순서를 따릅니다. 그런데 새 값은 무엇으로 만들어야 할까요?
          </p>
        </div>
      </section>

      <section id="secure-random" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 비밀을 만들 때는 random이 아니라 secrets입니다</h2>
        <ShortExplainer spec={SECRETS_RANDOM_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            Python에는 무작위 값을 주는 모듈이 둘 있고, 이름만 보면 <code>random</code>이 먼저 손에 잡힙니다. 하지만 <code>random</code>은 내부 상태에서 다음 값을 계산해 내는 생성기입니다. 통계와 시뮬레이션에 맞춰 설계되어, 출력을 충분히 본 사람은 상태를 되짚어 다음 값을 계산할 수 있습니다.
          </p>
        </div>
        <div className="my-6">
          <CitationBlock source="Python 문서 · secrets" citeKey={2} href="https://docs.python.org/3/library/secrets.html">
            <q>In particular, secrets should be used in preference to the default pseudo-random number generator in the random module, which is designed for modelling and simulation, not security or cryptography.</q>
          </CitationBlock>
        </div>
        <div className={PROSE}>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{TOKEN_CODE}</code>
          </pre>
          <p className="leading-7">
            <code>secrets</code>는 운영체제의 난수원에서 값을 받아 옵니다. 커널이 하드웨어의 잡음을 모아 만든 것이라, 앞의 출력을 알아도 다음을 맞힐 수 없습니다. <code>token_urlsafe(32)</code>는 32바이트, 곧 256비트를 받아 글자로 바꾸고, 바이트 하나가 약 1.3글자가 되므로 43자쯤 나옵니다.
          </p>
          <p className="leading-7">
            가르는 기준은 "남이 맞히면 곤란한가"입니다. 임시 비밀번호, API 토큰, 비밀번호 재설정 링크, 세션 식별자는 모두 <code>secrets</code>로 만듭니다. 재시도 간격에 섞는 무작위나 시험용 표본 추출은 <code>random</code>으로 충분합니다. 반대로 쓰면 앞쪽은 뚫리고 뒤쪽은 느려질 뿐입니다.
          </p>
          <p className="leading-7">
            이제 스크립트 한 번의 실행은 다 갖췄습니다. 마지막으로 남은 것은 이 스크립트를 사람 없이, 정해진 시각에 돌리는 일입니다.
          </p>
        </div>
      </section>

      <section id="schedule-lock" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 예약 실행은 겹치지 않게 잠급니다</h2>
        <ShortExplainer spec={SCHEDULE_LOCK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            5분마다 도는 스크립트가 평소에는 1분이면 끝납니다. 어느 날 장비 몇 대가 느려져 7분이 걸리면(가정), 5분에 두 번째 실행이 시작되어 2분 동안 둘이 함께 돕니다. 둘은 같은 상태 파일에 번갈아 쓰고 같은 장비를 동시에 만집니다. 느려진 날일수록 겹치고, 겹칠수록 더 느려집니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{SCHEDULE_CODE}</code>
          </pre>
          <p className="leading-7">
            cron은 시각이 되면 명령을 시작할 뿐, 앞의 실행을 보지 않습니다. 그래서 명령을 <code>flock</code>으로 감쌉니다. <code>flock</code>은 파일 하나에 잠금을 걸고 명령을 실행하며, <code>-n</code>을 주면 잠금을 못 얻었을 때 기다리지 않고 실패로 끝납니다. 이 잠금은 커널이 쥐고 있어서, 프로세스가 죽으면 파일 서술자가 닫히며 저절로 풀립니다.
          </p>
          <p className="leading-7">
            직접 만든 잠금 파일은 이 점이 다릅니다. "파일이 있으면 실행 중"이라는 방식은 스크립트가 죽을 때 파일을 못 지우면 다음 실행이 영원히 막힙니다. 한밤에 죽은 스크립트가 남긴 파일 때문에 며칠 동안 작업이 돌지 않은 것을 나중에야 발견하는 고장이 여기서 나옵니다.
          </p>
        </div>
        <div className="my-6">
          <CitationBlock source="systemd 문서 · systemd.timer(5)" citeKey={3} href="https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html">
            <q>in case the unit to activate is already active at the time the timer elapses it is not restarted, but simply left running.</q>
          </CitationBlock>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            systemd timer는 구조가 다릅니다. 타이머는 명령을 띄우지 않고 서비스 유닛을 켭니다. 그 유닛이 아직 도는 중이면 새로 켜지 않으므로, 같은 유닛끼리는 잠금 없이도 겹치지 않습니다. 출력은 journal에 남고, 시간 제한과 비밀 전달도 유닛 설정으로 겁니다. 유닛의 생애는{" "}
            <Link to="/cs/cloud/linux-systemd-boot-change-incidents">systemd 글</Link>에 있습니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{TIMER_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            이 출력에서 볼 것은 LAST와 NEXT입니다. LAST가 예상보다 오래됐으면 타이머가 꺼졌거나 서비스가 아직 도는 중입니다. <code>Persistent=true</code>는 서버가 꺼져 있던 동안 지나간 시각이 있으면 부팅 뒤에 한 번 실행하게 하며, 달력 시각으로 건 타이머에만 듣습니다. cron은 지나간 시각을 건너뜁니다.
          </p>
          <p className="leading-7">
            서버 여러 대가 같은 타이머를 쓰면 모두 같은 초에 깨어나 같은 원격 장치를 두드립니다. 이때는 <code>RandomizedDelaySec</code>으로 시작 시각을 서버마다 조금씩 흩습니다. 반면 cron은 출력을 메일로 보내거나 버리므로, 결과를 파일이나 로그에 따로 남겨야 지난 실행을 확인할 수 있습니다.
          </p>
          <p className="leading-7">
            다만 두 방법 모두 서버 한 대 안에서만 겹침을 막습니다. 같은 작업을 서버 두 대에 걸어 두었다면 서로를 모릅니다. 그때는 한 곳에서만 돌리거나, 두 서버가 함께 보는 저장소에 잠금을 둡니다. 여기까지 손으로 짠 것들을 한 번 돌아보면, 이미 누군가 만들어 둔 도구의 모양이 보입니다.
          </p>
        </div>
      </section>

      <section id="config-tool" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 구성 관리 도구는 같은 문제를 선언으로 풉니다</h2>
        <ShortExplainer spec={CONFIG_TOOL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            3절부터 9절까지 손으로 만든 것은 대상 목록, 읽고 비교해 바꾸기, 대상별 결과, 묶음 크기, 실패 한도, 비밀 가리기입니다. 구성 관리 도구는 이 묶음을 이미 갖춘 프로그램입니다. Ansible이 대표적이고, 아래 예시도 그 문법입니다. 달라지는 것은 쓰는 쪽의 말투입니다. 명령의 순서가 아니라 원하는 상태를 적습니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{PLAYBOOK_CODE}</code>
          </pre>
          <p className="leading-7">
            첫 단계가 4절의 <code>apply_config</code>와 같은 일을 합니다. 도구가 장비의 파일을 읽어 원하는 내용과 견주고, 다르면 바꾼 뒤 "바뀜"으로, 같으면 "그대로"로 보고합니다. 서비스를 다시 읽히는 동작은 파일이 실제로 바뀐 장비에서만 돕니다. 위쪽 두 줄은 6절의 "먼저 3대, 그다음 10대씩"과 실패 한도입니다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{RECAP_OUTPUT}</code>
          </pre>
          <p className="leading-7">
            이 요약을 읽는 법이 중요합니다. 방금 적용한 것을 다시 돌렸다면 바뀜이 0이어야 합니다. 0이 아니라면 둘 중 하나입니다. 어떤 단계가 멱등이 아니어서 돌 때마다 바꾸거나, 그사이 누군가 손으로 서버를 고쳤습니다. 뒤쪽을 설정 표류라 하고,{" "}
            <Link to="/cs/cloud/linux-sre-metrics-slo-safe-change#config-drift">표류를 찾는 절</Link>에서 이어집니다.
          </p>
          <p className="leading-7">
            적용하기 전에는 미리 보기를 돌립니다. 검사 모드는 장비에 쓰지 않고 무엇을 바꿀지만 보고하며, 차이 모드를 함께 켜면 바뀔 줄을 앞뒤로 보여 줍니다. 사람이 그 출력을 검토한 뒤 실제로 적용하는 흐름이 됩니다.
          </p>
          <p className="leading-7">
            도구가 풀어 주지 않는 것도 있습니다. 셸 명령을 그대로 실행하는 단계는 도구가 결과를 읽어 비교하지 못해 매번 돌고 매번 "바뀜"으로 나옵니다. 예시의 둘째 단계처럼 건너뛸 조건을 사람이 붙여야 합니다. 5절의 비밀번호 교체 같은 순서 문제도 도구가 대신 정해 주지 않습니다. 도구는 멱등을 쉽게 만들 뿐, 보장하지는 않습니다.
          </p>
          <p className="leading-7">
            그러니 직접 짠 스크립트와 도구는 경쟁하는 답이 아니라 같은 원리의 두 구현입니다. 원리를 알면 도구의 출력이 이상할 때 어디를 볼지 압니다. 다음 절은 그 "어디를 볼지"를 순서로 정리합니다.
          </p>
        </div>
      </section>
    </>
  );
}
