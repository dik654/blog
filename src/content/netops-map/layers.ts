import type { MapLayer, PracticeStep } from "./types.ts";

/**
 * 네트워크·서버 운영 지도의 칸. 배열 순서가 화면 순서이며, 서버 한 대를 네트워크에 붙여 서비스에 올리고
 * 지켜보다 고치는 순서의 열세 칸 뒤에 옆 갈래 한 칸(데이터센터·AI로 이어지는 길)을 둡니다.
 * 카드 목록은 여기 적지 않습니다. 카드는 자기 파일의 `layer` 필드로 칸을 정합니다.
 */
export const MAP_LAYERS: readonly MapLayer[] = [
  {
    id: "switching",
    title: "L2 스위칭 (MAC·VLAN·STP·LACP)",
    short: "L2 스위칭",
    summary: "같은 망 안에서 스위치가 MAC 주소로 프레임을 보내고, VLAN으로 망을 나누고, 루프를 막고, 링크를 묶습니다.",
    scene: "같은 스위치에 꽂은 서버끼리 안 닿거나, 케이블 하나를 더 꽂았더니 망 전체가 느려질 때",
    parts: [
      { id: "forward", title: "프레임을 보내는 법", note: "스위치는 무엇을 보고 어느 포트로 내보내나" },
      { id: "vlan", title: "VLAN으로 나누기", note: "포트를 VLAN에 넣고, 스위치 사이로 여러 VLAN을 실어 나르려면" },
      { id: "loop", title: "루프 막기", note: "선을 두 겹으로 깔면 왜 망이 멈추고, 무엇이 한 줄을 막나" },
      { id: "bundle", title: "링크 묶기", note: "선 두 개를 하나처럼 쓰면 무엇이 빨라지고 무엇은 그대로인가" },
      { id: "access", title: "포트·무선 접근 통제", note: "아무 장비나 꽂거나 무선으로 붙어도 망에 들어오지 못하게 하려면" },
    ],
  },
  {
    id: "addressing",
    title: "주소와 ARP (서브넷·마스크·게이트웨이)",
    short: "주소와 ARP",
    summary: "IP 주소와 마스크가 '같은 망인가'를 정하고, ARP가 그 IP를 실제로 보낼 MAC 주소로 바꿉니다.",
    scene: "새 서버에 주소를 넣었는데 일부만 닿거나, 망을 몇 개로 나눌지 계산할 때",
  },
  {
    id: "routing",
    title: "라우팅 (경로표·OSPF·BGP)",
    short: "라우팅",
    summary: "다른 망으로 가는 패킷은 경로표에서 가장 길게 맞는 경로를 골라 다음 장비로 넘깁니다.",
    scene: "같은 망 밖으로만 안 나가거나, 경로가 여러 개일 때 실제로 어느 쪽을 타는지 확인할 때",
  },
  {
    id: "transport",
    title: "전송과 패킷 크기 (TCP·UDP·MTU)",
    short: "전송과 크기",
    summary: "TCP는 세 번 주고받아 연결을 열고, 한 번에 실을 수 있는 크기(MTU)가 경로 전체에서 맞아야 큰 데이터가 지나갑니다.",
    scene: "ping은 되는데 서비스 포트가 안 열리거나, 작은 요청은 되고 큰 응답에서 멈출 때",
  },
  {
    id: "firewall",
    title: "방화벽·NAT·VPN (정책·세션·주소 변환·이중화·터널)",
    short: "방화벽·NAT",
    summary: "규칙으로 무엇을 통과시킬지 정하고, 지나간 연결을 기억해 응답을 들여보내고, 주소를 바꿔 안팎을 잇고, 떨어진 망을 암호화한 터널로 붙입니다.",
    scene: "포트를 열었다는데 연결이 안 되거나, 방화벽을 이중화한 뒤 전환 시험을 하거나, 지점과 재택 사용자를 VPN으로 붙일 때",
    parts: [
      { id: "policy", title: "정책 읽기", note: "규칙 한 줄에는 무엇이 들어가고, 여러 줄은 어떤 순서로 맞춰 보나" },
      { id: "state", title: "연결을 기억하는 방화벽", note: "응답은 왜 따로 열지 않아도 들어오고, 그 기억이 어긋나면" },
      { id: "nat", title: "주소 바꾸기", note: "안쪽 서버를 밖에 열거나 여러 대가 주소 하나로 나갈 때" },
      { id: "narrow", title: "열었는데 안 될 때", note: "허용 규칙이 있는데도 안 되면 어떤 순서로 좁히나" },
      { id: "ha", title: "방화벽 이중화", note: "한 대가 죽으면 다른 한 대가 무엇을 이어받나" },
      { id: "vpn", title: "VPN으로 잇기", note: "떨어진 사무실이나 집의 노트북을 암호화된 터널로 안쪽 망에 붙이려면" },
    ],
  },
  {
    id: "balancing",
    title: "부하 분산 (VIP·상태 검사·L4와 L7)",
    short: "부하 분산",
    summary: "주소 하나(VIP) 뒤에 서버 여러 대를 두고, 살아 있는 서버에만 연결을 나눠 줍니다.",
    scene: "서버를 여러 대로 늘려 한 주소로 받거나, 한 대를 빼고 작업하거나, 앞단에서 TLS를 풀 때",
  },
  {
    id: "services",
    title: "망의 기본 서비스 (DHCP·DNS·NTP·인증서)",
    short: "기본 서비스",
    summary: "주소를 나눠 주고(DHCP), 이름을 주소로 바꾸고(DNS), 시계를 맞추고(NTP), 상대가 맞는지 인증서로 확인합니다.",
    scene: "새 서버가 주소를 못 받거나, 주소를 바꿨는데 일부만 옛 서버로 가거나, 시간이 어긋나 인증이 실패할 때",
  },
  {
    id: "server",
    title: "서버 올리기 (BMC·RAID·네트워크 저장소·초기 보안)",
    short: "서버 올리기",
    summary: "랙에 올린 서버의 하드웨어를 확인하고, 원격 관리와 디스크 묶음을 정하고, 네트워크 저장소를 붙이고, OS를 깔아 첫 보안 설정을 합니다.",
    scene: "새 서버를 받아 OS를 깔고 서비스에 넣기 전, 디스크 구성·저장소 연결·원격 관리 접속을 정할 때",
    parts: [
      { id: "hw", title: "하드웨어와 원격 관리", note: "받은 서버를 어떤 순서로 확인하고, OS가 멈춰도 어떻게 손을 대나" },
      { id: "disk", title: "로컬 디스크", note: "디스크 여러 개를 어떻게 묶고 나누나" },
      { id: "netstore", title: "네트워크 저장소 붙이기", note: "망 너머의 저장소를 파일이나 디스크로 붙이면 무엇이 달라지나" },
      { id: "os", title: "OS와 첫 보안", note: "서비스 망에 붙이기 전에 무엇을 잠그나" },
    ],
  },
  {
    id: "linux",
    title: "Linux 살피기 (부하·메모리·디스크·SSH·systemd)",
    short: "Linux 살피기",
    summary: "서버 안에서 CPU·메모리·디스크·접속·서비스 상태를 명령으로 읽고 어느 자원이 문제인지 가립니다.",
    scene: "느리다·접속이 안 된다·서비스가 재부팅 뒤 안 떴다는 말을 듣고 서버에 들어갔을 때",
  },
  {
    id: "automation",
    title: "운영 자동화 (스크립트·비밀·일괄 작업·예약 실행)",
    short: "운영 자동화",
    summary: "여러 장비에 같은 작업을 스크립트로 돌릴 때, 명령 실행·비밀 다루기·부분 실패·겹친 실행을 안전하게 처리합니다.",
    scene: "장비 100대에 설정을 한꺼번에 넣거나, 매일 도는 점검 스크립트를 만들 때",
    parts: [
      { id: "batch", title: "여러 대에 한꺼번에", note: "일부만 실패했을 때 어디까지 됐는지 알고 다시 돌리려면" },
      { id: "secret", title: "명령과 비밀", note: "스크립트가 명령을 부르고 비밀번호를 다룰 때 새는 길" },
      { id: "schedule", title: "예약 실행", note: "정해진 시각에 돌리고, 앞 실행이 안 끝났을 때는" },
    ],
  },
  {
    id: "watch",
    title: "지켜보기 (지표·SNMP·syslog·지연·QoS)",
    short: "지켜보기",
    summary: "장비와 서버의 상태를 주기적으로 묻고, 이벤트를 받아 모으고, 정한 선을 넘으면 사람을 부릅니다.",
    scene: "평소 무엇을 몇 분마다 볼지 정하거나, 사용률은 낮은데 끊긴다는 말을 듣거나, 통화가 백업에 밀릴 때",
    alsoSee: ["percentile"],
  },
  {
    id: "change",
    title: "바꾸기 (작업 계획·검증·되돌리기·패치·백업)",
    short: "바꾸기",
    summary: "장비 교체·설정 변경·패치를 영향 범위·백업·검증·되돌릴 기준까지 정한 뒤 정해진 시간에 하고, 백업은 복구로 확인합니다.",
    scene: "스위치·방화벽을 교체하거나 운영 중인 망의 설정을 바꿀 작업 계획을 쓸 때",
  },
  {
    id: "troubleshoot",
    title: "고장 좁히기 (범위·물리·주소·경로·정책·이름)",
    short: "고장 좁히기",
    summary: "증상의 범위부터 정하고 아래층(선·포트)에서 위층(이름·앱)으로 한 칸씩 올라가며 원인을 좁히고 기록합니다.",
    scene: "'인터넷이 안 된다', '포트는 켜졌는데 안 된다'는 연락을 받았을 때",
    parts: [
      { id: "order", title: "좁히는 순서", note: "증상마다 어느 층부터 보고, 어디서 멈추나" },
      { id: "tools", title: "패킷을 직접 보기", note: "어디서 패킷을 잡고, 경로의 어느 구간이 느린지 어떻게 보나" },
      { id: "record", title: "기록", note: "끝난 뒤 무엇을 남겨야 다음에 빨라지나" },
    ],
  },
  {
    id: "dc-path",
    title: "데이터센터·AI로 이어지는 길 (spine-leaf·overlay·가상화·관리망·K8s)",
    short: "데이터센터·AI",
    summary: "랙이 많아지면 망 구조와 트래픽 방향이 바뀌고, 가상 머신·GPU 서버·컨테이너 플랫폼은 그 위에 따로 망을 둡니다.",
    scene: "랙과 서버가 늘어 스위치 구성을 다시 짜거나, 가상화·GPU·컨테이너 서버를 기존 망에 붙일 때",
    side: true,
    alsoSee: ["rdma", "rdma-check", "pfc-dcqcn", "k8s-vs-slurm", "rail-optimized-wiring"],
    parts: [
      { id: "fabric", title: "패브릭 구조", note: "랙이 늘어나면 스위치를 어떻게 잇고, 트래픽은 어느 방향으로 흐르나" },
      { id: "overlay", title: "패브릭 위의 경로", note: "L3로 짠 패브릭 위에서 경로를 알리고 L2 망을 얹으려면" },
      { id: "virt", title: "가상 서버의 망", note: "서버 한 대에 가상 머신 여러 대를 올리면 망과 자원은 어떻게 나뉘나" },
      { id: "separate", title: "망 나누기", note: "GPU 서버와 컨테이너 플랫폼은 망을 몇 갈래로 두나" },
    ],
  },
];

/**
 * 지도 맨 위 "처음이면 이 순서로". 서버 한 대를 망에 붙여 서비스에 올리고 고치기까지 일이 벌어지는 순서입니다.
 * 감사는 모든 칸이 적어도 한 단계에 나오는지 확인합니다.
 */
export const PRACTICE_FLOW: readonly PracticeStep[] = [
  { label: "연결한다", note: "케이블을 꽂고 스위치가 프레임을 보내기까지", layers: ["switching"] },
  { label: "나눈다", note: "VLAN과 서브넷으로 망을 가르고 주소를 정하고 나눠 준다", layers: ["switching", "addressing", "services"] },
  { label: "길을 정한다", note: "다른 망으로 가는 경로와 연결이 열리는 과정", layers: ["routing", "transport"] },
  { label: "막고 연다", note: "방화벽 정책과 NAT, 떨어진 망을 잇는 VPN, 서버 앞의 부하 분산", layers: ["firewall", "balancing"] },
  { label: "서버를 올린다", note: "하드웨어·디스크·네트워크 저장소·OS·첫 보안 설정과 서버 안 살피기", layers: ["server", "linux", "services"] },
  { label: "자동화한다", note: "여러 장비에 같은 작업을 안전하게", layers: ["automation"] },
  { label: "지켜본다", note: "주기 점검·지표·로그·경보", layers: ["watch"] },
  { label: "바꾼다", note: "교체·변경 작업과 되돌리기", layers: ["change"] },
  { label: "고장을 좁힌다", note: "범위부터 아래층에서 위층으로", layers: ["troubleshoot", "dc-path"] },
];
