import type { MapCard } from "./types.ts";

/**
 * 칸: 운영 자동화. 여러 장비에 같은 작업을 스크립트로 돌릴 때 명령 실행·비밀·부분 실패·겹친 실행을 다루는 자리입니다.
 * 블로그에는 노드 안 자동 업데이트·cron이 파이프라인 모르게 바꾸는 문제(/cs/cloud/linux-sre-metrics-slo-safe-change),
 * 비밀·인증서 만료(/cs/cloud/expiry-certs-secrets-backup), 반복 작업의 중복 실행(/cs/ai/claw-task-team)이 있고,
 * 일괄 작업의 부분 실패·shell=True·비밀 누출 경로는 정면으로 다룬 글이 없어 층을 채웠습니다.
 * 근거: Python subprocess 보안 고려 사항, Python secrets 모듈, systemd.timer(5), flock(1), Ansible check 모드 문서.
 */
export const AUTOMATION_CARDS: readonly MapCard[] = [
  // ── 여러 대에 한꺼번에 ──────────────────────────────────────────
  {
    id: "batch-partial-failure",
    layer: "automation",
    part: "batch",
    kind: "실무",
    concept: "일괄 작업의 부분 실패",
    question: "장비 100대에 설정을 넣는 스크립트가 37대째에서 일부 실패하고 멈췄다. 다시 돌리려면 스크립트가 무엇을 남겼어야 할까?",
    aliases: ["일괄 작업이 중간에 실패하면?", "재실행해도 안전한 스크립트는?", "어디까지 바뀌었는지 어떻게 알아?", "멱등성은 무엇이야?"],
    prereq: [],
    deeper: [
      { label: "운영 자동화와 부분 실패: 장비마다 결과를 남기고, 실패를 둘로 나눕니다", href: "/cs/cloud/ops-automation-partial-failure#target-state" },
      { label: "SRE로 서버 보기: 단계적 배포", href: "/cs/cloud/linux-sre-metrics-slo-safe-change#staged-rollout" },
      { label: "배포와 변경 관리", href: "/cs/cloud/deploy-change-management" },
    ],
    tiers: {
      basic: {
        text: "대상마다 상태(시작 전·진행 중·성공·실패와 이유)를 파일이나 표에 남기고, 실패를 '다시 해도 되는 것'(시간 초과·일시 접속 실패)과 '사람이 봐야 하는 것'(인증 거부·설정 문법 오류)으로 나눕니다. 각 작업은 이미 원하는 상태면 아무것도 하지 않게(멱등) 짜서, 전체를 다시 돌려도 성공한 장비는 그대로 둡니다.",
      },
      deep: {
        text: "가장 까다로운 것은 '장비에는 바꿨는데 기록하기 전에 스크립트가 죽은' 경우입니다. 그래서 기록을 믿지 말고, 다시 돌릴 때 장비의 실제 설정을 먼저 읽어 원하는 상태와 비교한 뒤에만 바꿉니다. 처음 몇 대로 먼저 해 보고(단계적 적용), 실패율이 정한 선을 넘으면 나머지를 멈추는 장치를 둡니다.",
      },
      zoom: {
        text: "장비 한 대마다 '읽기 → 비교 → 바꾸기 → 확인 → 기록'을 지나고, 다시 돌리면 같은 순서를 처음부터 밟되 이미 맞는 장비는 비교에서 끝납니다.",
        figure: {
          kind: "flow",
          caption: "장비 한 대에 대한 멱등 작업",
          steps: [
            { label: "현재 설정 읽기", note: "기록이 아니라 장비 실제 값", tone: "accent" },
            { label: "원하는 상태와 비교", note: "같으면 '변경 없음'으로 끝", tone: "store" },
            { label: "바꾸기", note: "실패면 이유 분류: 재시도 가능 / 사람 필요", tone: "warn" },
            { label: "다시 읽어 확인", note: "바뀐 값이 원하는 값인가" },
            { label: "대상별 상태 기록", note: "성공·실패·변경 없음 + 시각" },
          ],
          links: ["다르면", "적용", "검증", "남김"],
        },
      },
    },
  },
  {
    id: "concurrency-limit",
    layer: "automation",
    part: "batch",
    kind: "원리",
    concept: "동시 실행 수",
    question: "100대를 한 대씩 하면 느리고 100대를 동시에 하면 위험하다. 동시 실행 수는 무엇을 보고 정할까?",
    aliases: ["병렬로 몇 대씩 돌려?", "동시에 다 돌리면 무엇이 위험해?", "작업자 풀은 무엇이야?"],
    prereq: ["batch-partial-failure"],
    deeper: [{ label: "운영 자동화와 부분 실패: 동시에 몇 대를 돌릴지는 무엇이 버티는지로 정합니다", href: "/cs/cloud/ops-automation-partial-failure#concurrency" }, { label: "SRE로 서버 보기: 단계적 배포", href: "/cs/cloud/linux-sre-metrics-slo-safe-change#staged-rollout" }],
    tiers: {
      basic: {
        text: "한 번에 망가져도 서비스가 버티는 대수(이중화 쌍의 한쪽만, 한 랙씩)와, 작업이 함께 두드리는 공용 장치(인증 서버, 설정 저장소, 관리망 대역)의 여유로 정합니다. 정한 수만큼만 일하는 작업자 풀을 두고, 실패가 쌓이면 새 작업을 멈춥니다. 빨리 끝내는 것보다 반쯤 망가진 채 멈추지 않는 것이 먼저입니다.",
      },
    },
  },
  {
    id: "config-tool-idempotent",
    layer: "automation",
    part: "batch",
    kind: "원리",
    concept: "구성 관리 도구",
    question: "같은 일을 직접 짠 스크립트 대신 구성 관리 도구(Ansible 류)로 하면 무엇이 달라질까?",
    aliases: ["Ansible은 왜 써?", "check 모드(dry run)는 무엇이야?", "원하는 상태로 적는다는 게 무슨 뜻이야?"],
    prereq: ["batch-partial-failure"],
    deeper: [
      { label: "운영 자동화와 부분 실패: 구성 관리 도구는 같은 문제를 선언으로 풉니다", href: "/cs/cloud/ops-automation-partial-failure#config-tool" },
      { label: "SRE로 서버 보기: 설정 표류", href: "/cs/cloud/linux-sre-metrics-slo-safe-change#config-drift" },
      { label: "CI/CD 파이프라인 운영", href: "/cs/cloud/devops-cicd-pipeline-operations" },
    ],
    tiers: {
      basic: {
        text: "명령 순서 대신 '이 파일은 이 내용, 이 서비스는 켜짐'처럼 원하는 상태를 적으면, 도구가 각 장비를 읽어 다른 것만 바꾸고 바꿨는지(changed) 알려 줍니다. 그래서 다시 돌려도 안전하고, 바꾸기 전에 무엇이 바뀔지 미리 보는 모드(check·diff)로 검토할 수 있습니다. 대상 목록·동시 수·실패 시 멈춤도 설정으로 둡니다.",
        source: { label: "Ansible 문서: check 모드와 diff 모드", href: "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html" },
      },
      deep: {
        text: "도구를 써도 셸 명령을 그대로 실행하는 단계는 멱등이 아니라서, 실행 조건(이미 있으면 건너뜀)을 직접 붙여야 합니다. 원하는 상태 파일을 저장소에 두고 검토를 거쳐 적용하면 누가 언제 무엇을 바꿨는지가 남고, 정기적으로 check 모드를 돌려 손으로 바뀐 서버(표류)를 찾습니다.",
      },
    },
  },

  // ── 명령과 비밀 ─────────────────────────────────────────────────
  {
    id: "secret-leak",
    layer: "automation",
    part: "secret",
    kind: "실무",
    concept: "비밀이 새는 길",
    question: "자동화 스크립트의 장비 비밀번호가 로그와 ps 출력에 보였다. 비밀은 어떤 길로 새고 어떻게 넘겨야 할까?",
    aliases: ["비밀번호를 명령 인자로 넘기면 안 돼?", "스크립트에 비밀번호를 적어 두면?", "로그에 토큰이 찍혔어", "환경 변수는 안전해?"],
    prereq: [],
    deeper: [
      { label: "운영 자동화와 부분 실패: 비밀은 네 갈래로 샙니다", href: "/cs/cloud/ops-automation-partial-failure#secret-leak" },
      { label: "날짜가 되면 터지는 것: 비밀", href: "/cs/cloud/expiry-certs-secrets-backup" },
      { label: "프로세스·신호·PID 1: 프로세스 정보", href: "/cs/cloud/linux-process-signals-pid1-fds" },
    ],
    tiers: {
      basic: {
        text: "명령 인자는 같은 서버의 다른 사용자도 ps나 /proc에서 볼 수 있고, 디버그 로그는 인자·환경 변수를 통째로 찍기 쉬우며, 코드에 적은 비밀은 저장소 기록에 영원히 남습니다. 비밀은 권한을 좁힌 파일이나 비밀 관리 서비스에서 실행할 때 읽고, 표준 입력으로 넘기고, 로그에서는 가립니다. 샌 비밀은 지우는 것이 아니라 바꿉니다.",
      },
    },
  },
  {
    id: "shell-true",
    layer: "automation",
    part: "secret",
    kind: "원리",
    concept: "shell=True의 위험",
    question: "Python에서 subprocess.run(f\"ping {host}\", shell=True)처럼 장비 이름을 문자열로 붙여 실행하면 무엇이 위험할까?",
    aliases: ["shell=True는 왜 위험해?", "명령 주입은 무엇이야?", "subprocess에 리스트로 넘기는 이유는?"],
    prereq: ["secret-leak"],
    deeper: [{ label: "운영 자동화와 부분 실패: 명령 하나를 실행하는 데도 세 가지를 정해야 합니다", href: "/cs/cloud/ops-automation-partial-failure#run-command" }, { label: "프로세스·신호·PID 1: 프로세스가 실행되는 길", href: "/cs/cloud/linux-process-signals-pid1-fds#lifecycle" }],
    tiers: {
      basic: {
        text: "문자열이 셸에 넘어가 해석되므로, host에 `x; rm -rf ~` 같은 값이 섞이면 뒤 명령까지 실행됩니다(명령 주입). 장비 목록이 외부 파일·사용자 입력에서 오면 실제로 생기는 일입니다. `subprocess.run([\"ping\", \"-c\", \"1\", host])`처럼 인자를 리스트로 넘기면 셸 없이 실행되어 값이 그대로 인자 하나가 됩니다.",
        source: { label: "Python 문서: subprocess 보안 고려 사항", href: "https://docs.python.org/3/library/subprocess.html#security-considerations" },
      },
      deep: {
        text: "셸 기능(파이프·와일드카드)이 꼭 필요하면 각 값을 `shlex.quote`로 감싸지만, 가능하면 파이프도 Python 안에서 프로세스 두 개를 이어 처리합니다. 반환 코드를 확인하지 않으면 실패한 명령을 성공으로 기록하므로 `check=True`와 시간 제한(`timeout=`)을 함께 씁니다. 시간 제한이 없으면 응답 없는 장비 하나가 일괄 작업 전체를 붙잡습니다.",
      },
    },
  },
  {
    id: "secrets-vs-random",
    layer: "automation",
    part: "secret",
    kind: "원리",
    concept: "secrets와 random",
    question: "임시 비밀번호나 토큰을 만들 때 Python의 random 대신 secrets를 써야 하는 이유는?",
    aliases: ["random 모듈로 비밀번호 만들면 안 돼?", "secrets.token_urlsafe는 무엇이야?", "암호학적 난수는 무엇이야?"],
    prereq: ["secret-leak"],
    deeper: [{ label: "운영 자동화와 부분 실패: 비밀을 만들 때는 random이 아니라 secrets입니다", href: "/cs/cloud/ops-automation-partial-failure#secure-random" }, { label: "날짜가 되면 터지는 것: 비밀", href: "/cs/cloud/expiry-certs-secrets-backup" }],
    tiers: {
      basic: {
        text: "random은 시뮬레이션용 의사 난수라, 출력 일부를 보면 다음 값을 계산할 수 있어 보안용으로 쓰면 안 된다고 문서에 적혀 있습니다. secrets는 OS가 제공하는 암호학적으로 안전한 난수를 써서 예측할 수 없는 토큰을 만듭니다. 예: `secrets.token_urlsafe(32)`.",
        source: { label: "Python 문서: secrets", href: "https://docs.python.org/3/library/secrets.html" },
      },
    },
  },

  // ── 예약 실행 ───────────────────────────────────────────────────
  {
    id: "cron-timer-lock",
    layer: "automation",
    part: "schedule",
    kind: "실무",
    concept: "cron·systemd timer·잠금",
    question: "5분마다 도는 점검 스크립트가 가끔 5분을 넘겨 두 개가 겹쳐 돈다. cron과 systemd timer는 무엇이 다르고, 겹침은 어떻게 막을까?",
    aliases: ["cron과 systemd timer 차이는?", "스크립트가 중복 실행돼", "flock은 무엇이야?", "서버가 꺼져 있던 동안 놓친 작업은?"],
    prereq: ["systemctl-enable"],
    deeper: [
      { label: "운영 자동화와 부분 실패: 예약 실행은 겹치지 않게 잠급니다", href: "/cs/cloud/ops-automation-partial-failure#schedule-lock" },
      { label: "반복 작업의 중복 실행과 미완료 상태", href: "/cs/ai/claw-task-team#team-cron" },
      { label: "SRE로 서버 보기: 노드 안 자동화", href: "/cs/cloud/linux-sre-metrics-slo-safe-change#change-path" },
    ],
    tiers: {
      basic: {
        text: "cron은 시각이 되면 앞 실행이 끝났는지 상관없이 새로 시작하므로 `flock -n /run/check.lock 스크립트`처럼 잠금을 겁니다. systemd timer는 서비스 유닛을 켜는 방식이라 같은 서비스가 아직 돌고 있으면 새로 시작하지 않고, 출력이 journal에 남으며, Persistent=true면 꺼져 있던 동안 놓친 실행을 부팅 뒤 한 번 합니다.",
        source: { label: "systemd.timer(5) 설명서", href: "https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html" },
      },
      deep: {
        text: "잠금은 실행이 비정상으로 끝나도 풀려야 하므로, 파일이 있는지로 판단하는 방식보다 커널이 프로세스 종료 때 풀어 주는 flock을 씁니다. 많은 서버가 같은 시각에 같은 원격 장치를 두드리지 않게 timer의 RandomizedDelaySec로 시작을 흩고, 실행 시간 상한(서비스의 시간 제한)을 둡니다. cron은 출력을 메일로 보내거나 버리므로 결과를 따로 기록합니다.",
        source: { label: "flock(1) 설명서", href: "https://man7.org/linux/man-pages/man1/flock.1.html" },
      },
    },
  },
];
