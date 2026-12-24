import type { MapCard } from "./types.ts";

/**
 * 칸: 바꾸기. 장비 교체·설정 변경·패치를 계획하고 되돌릴 기준을 정하고, 백업을 복구로 확인하는 자리입니다.
 * 배포·변경 관리와 되돌리기는 /cs/cloud/deploy-change-management와 /cs/cloud/linux-sre-metrics-slo-safe-change에,
 * 백업 시한과 복구 시험은 /cs/cloud/expiry-certs-secrets-backup·/cs/isms-aml/isms-backup-recovery에 있어 링크합니다.
 * 망 장비 교체 작업서와 '이중화 = 무중단?'은 층을 채웠습니다.
 * 근거: 위 글들이 인용한 운영 지침, Google SRE 책의 변경 관리 장.
 */
export const CHANGE_CARDS: readonly MapCard[] = [
  {
    id: "swap-procedure",
    layer: "change",
    kind: "실무",
    concept: "장비 교체 작업서",
    question: "운영 중인 코어 스위치를 새 장비로 바꾼다. 작업서에 무엇을 적어야 승인을 받을 수 있을까?",
    aliases: ["장비 교체 절차는?", "작업 계획서에 무엇을 써?", "롤백 기준은 언제 정해?", "작업 시간대는 어떻게 정해?"],
    prereq: [],
    deeper: [
      { label: "배포와 변경 관리: 빠른 길과 되돌리기", href: "/cs/cloud/deploy-change-management" },
      { label: "SRE로 서버 보기: 안전한 변경", href: "/cs/cloud/linux-sre-metrics-slo-safe-change#change-path" },
    ],
    tiers: {
      basic: {
        text: "영향 범위(어느 서비스가 몇 분 끊길 수 있나), 사전 백업(옛 장비 설정·포트 배선표), 단계별 작업 순서와 예상 시간, 단계마다 확인할 것, 되돌릴 기준과 되돌리는 순서, 승인자와 연락처, 작업 시간대입니다. 되돌릴 기준은 작업 전에 '몇 분 안에 무엇이 안 되면 되돌린다'처럼 숫자로 정해 둡니다.",
      },
      zoom: {
        text: "작업서는 시간 순서로 읽힙니다. 확인이 통과하지 않으면 다음 단계로 가지 않고, 되돌림 기준에 닿으면 바로 되돌립니다.",
        figure: {
          kind: "flow",
          caption: "장비 교체 작업의 흐름",
          steps: [
            { label: "사전: 영향·백업·승인", note: "설정·배선표 백업, 이해관계자 공지" },
            { label: "작업 직전 기준값 기록", note: "경로 수·세션 수·포트 상태 스냅샷", tone: "store" },
            { label: "단계별 작업", note: "한 단계마다 확인 후 다음", tone: "accent" },
            { label: "검증", note: "기준값과 비교, 서비스 시험", tone: "base" },
            { label: "기준 미달이면 되돌림", note: "작업 전에 정한 시간·조건", tone: "warn" },
          ],
          links: ["작업 시간대", "시작", "끝", "판정"],
        },
      },
    },
  },
  {
    id: "redundancy-not-zero",
    layer: "change",
    kind: "원리",
    concept: "이중화와 무중단",
    question: "이중화돼 있으니 한 대를 꺼도 끊김이 없을까?",
    aliases: ["이중화면 무중단이야?", "한쪽을 꺼도 왜 몇 초 끊겨?", "전환 시간은 무엇이 정해?"],
    prereq: ["swap-procedure", "fw-ha-failover"],
    deeper: [{ label: "데이터센터 장애 대응", href: "/cs/gpu/dc-incident-response" }],
    tiers: {
      basic: {
        text: "꼭 그렇지 않습니다. 남은 쪽이 일을 넘겨받기까지 장애 감지와 경로·주소 갱신 시간(라우팅 수렴, STP·묶음 재계산, ARP·MAC 표 갱신)이 걸리고, 세션을 동기화하지 않은 장비는 열린 연결을 잃습니다. 남은 쪽의 설정이 실제로 같은지, 혼자서 전체 부하를 감당하는지도 확인하지 않으면 전환 순간 문제가 드러납니다.",
      },
      deep: {
        text: "그래서 계획된 작업에서는 장비를 그냥 끄지 않고, 먼저 트래픽을 다른 쪽으로 옮긴 뒤(경로 비용을 높이거나 묶음에서 빼기) 끊김 없이 비운 상태에서 작업합니다. 실제 전환에 걸리는 시간과 끊긴 연결 수는 정기 시험으로 재 두고, 그 숫자를 작업서의 영향 범위에 씁니다.",
      },
    },
  },
  {
    id: "rollback-criteria",
    layer: "change",
    kind: "원리",
    concept: "되돌릴 기준",
    question: "변경 뒤 무엇이 보이면 고치려 하지 말고 되돌려야 할까?",
    aliases: ["롤백은 언제 해?", "고칠까 되돌릴까?", "되돌릴 수 없는 변경은?"],
    prereq: ["swap-procedure"],
    deeper: [
      { label: "배포와 변경 관리: 되돌리기", href: "/cs/cloud/deploy-change-management" },
      { label: "SRE로 서버 보기: 단계적 배포", href: "/cs/cloud/linux-sre-metrics-slo-safe-change#staged-rollout" },
    ],
    tiers: {
      basic: {
        text: "작업 전에 정한 기준(오류율·끊긴 서비스·정한 시간 초과)에 닿으면 원인을 몰라도 되돌립니다. 작업 시간 안에서 고치려다 영향이 길어지는 일이 흔하기 때문입니다. 데이터 형식 변경처럼 되돌릴 수 없는 단계는 따로 표시하고, 그 앞에서 한 번 더 확인합니다. 자세한 원리는 링크한 글에 있습니다.",
      },
    },
  },
  {
    id: "firmware-patch",
    layer: "change",
    kind: "실무",
    concept: "패치와 펌웨어 관리",
    question: "서버 OS 패치와 스위치·BMC 펌웨어 업데이트는 어떤 순서와 단위로 적용할까?",
    aliases: ["패치는 언제 적용해?", "펌웨어 업데이트 순서는?", "패치 뒤 재부팅이 필요한지 어떻게 알아?", "자동 업데이트를 켜 둬도 돼?"],
    prereq: ["swap-procedure", "bmc-oob"],
    deeper: [
      { label: "systemd 부팅과 재시작: 패치 하나가 노드를 끊은 순서", href: "/cs/cloud/linux-systemd-boot-change-incidents#change-path" },
      { label: "SRE로 서버 보기: 노드 안 자동화", href: "/cs/cloud/linux-sre-metrics-slo-safe-change#change-path" },
    ],
    tiers: {
      basic: {
        text: "먼저 시험 장비, 그다음 이중화 쌍의 한쪽, 확인 뒤 나머지 순으로 나눠 적용합니다. 펌웨어는 장비 회사가 지원하는 버전 조합과 올리는 순서(예: BMC → BIOS → 컨트롤러)를 따르고, 장비 안에서 자동으로 돌아가는 업데이트는 끄거나 같은 절차로 묶습니다. 무엇이 어떤 버전인지 목록으로 관리해야 다음 패치 대상을 압니다.",
      },
      deep: {
        text: "Linux에서는 업데이트 뒤 재시작이 필요한 서비스와 재부팅이 필요한 커널 변경을 구분해 확인합니다(배포판마다 도구가 다름). 자동 업데이트가 의존 서비스를 재시작해 노드가 끊긴 사례처럼, 패치는 바꾸는 것이 작아 보여도 재시작 범위가 큽니다. 펌웨어는 되돌리기가 안 되거나 어려운 경우가 있어 되돌림 계획 대신 예비 장비를 준비합니다.",
      },
    },
  },
  {
    id: "backup-restore-test",
    layer: "change",
    kind: "실무",
    concept: "백업과 복구 시험",
    question: "백업이 매일 '성공'으로 끝난다. 그것만으로 복구할 수 있다고 말할 수 있을까?",
    aliases: ["백업 성공이면 안심해도 돼?", "복구 시험은 어떻게 해?", "장비 설정도 백업해?", "3-2-1 백업은 무엇이야?"],
    prereq: ["raid-rebuild-risk"],
    deeper: [
      { label: "날짜가 되면 터지는 것: 백업", href: "/cs/cloud/expiry-certs-secrets-backup" },
      { label: "백업 및 재해복구: 복구 시험", href: "/cs/isms-aml/isms-backup-recovery" },
    ],
    tiers: {
      basic: {
        text: "없습니다. 백업 작업의 성공은 파일을 썼다는 뜻일 뿐, 빠진 대상·깨진 파일·복구에 필요한 열쇠나 절차 누락은 실제로 복구해 봐야 드러납니다. 정기적으로 다른 장소에서 복구해 걸린 시간과 데이터 시점을 재고, 망 장비 설정도 변경 때마다 백업합니다. 자세한 사례는 링크한 글에 있습니다.",
      },
    },
  },
];
