import type { CloudCertificationArticleData } from "./CloudCertificationArticle";
import {
  azureAi200Depth,
  azureArchitectDevopsDepth,
  azureAz104Depth,
  azureAz900Depth,
} from "./cloudEngineeringDepth";

export const azureAz900Data: CloudCertificationArticleData = {
  engineeringDepth: azureAz900Depth,
  // 절 머리 그림은 azure-az900-fast-study.tsx의 sectionLead에 있다.
  sections: [
    { id: "overview", level: "S", title: "1. 만든 자원이 엉뚱한 구독에서 비용을 늘렸다", bridge: "기술 서비스만 보다가 계층과 통제를 놓친 셈이다. 자원 하나가 놓이는 자리에서 출발해 정책과 비용까지 따라가 보자.", paragraphs: [
      "(가정) 실습에 쓸 자원을 만들었는데, 놓인 곳이 팀이 보던 구독이 아니라 개인 구독이었다. 기능은 정상이니 며칠 동안 눈치채지 못했고, 예산 경보와 삭제 잠금까지 다른 범위에 있던 탓에 비용은 계속 늘었다.",
      "Azure 이름을 외운다고 이런 일이 막히지는 않는다. 자원이 어느 위치와 계층에 속하는지, 실행·망·저장 가운데 어떤 역할을 맡는지, 신원·정책·비용·관측은 어느 범위에서 적용되는지를 한 장면에서 이어 볼 수 있어야 한다.",
    ] },
    { id: "black-box", level: "B", title: "2. 자원을 둘러싼 틀: 위치·계층·정책·관측", bridge: "Azure 자원을 둘러싼 네 경계가 보였다. 이제 작은 팀의 자원 수와 예산으로 내려가 보자.", paragraphs: [
      "자원은 리전과 가용 영역이라는 위치에 놓이고, 관리는 리소스 그룹·구독·관리 그룹의 계층 안에서 이뤄진다. 누가 접근할지는 신원과 역할이 정하며, 배치와 운영의 규칙은 Policy와 잠금, 태그가 돕는다.",
      "배포했다고 끝나는 것은 아니어서 비용과 사용량, 상태와 성능을 계속 봐야 한다. 다만 Advisor의 권고, Service Health가 알리는 공급자 사건, Monitor가 모으는 워크로드 지표와 로그는 저마다 답하는 질문이 다르다.",
    ] },
    { id: "case", level: "0", title: "3. 두 팀, 자원 20개, 월 예산 100만원", bridge: "작은 조직의 숫자가 손에 잡혔다. 남은 일은 자원을 어느 상자에 넣고 규칙을 어디에 붙일지 정하는 것이다.", paragraphs: [
      "(가정) 개발팀과 운영팀이 자원을 10개씩 쓰고, 전체 월 예산은 100만원이다. 팀마다 리소스 그룹을 따로 묶고 team·environment 태그를 붙여 두면 비용과 권한을 팀별로 볼 수 있다.",
      "그렇다고 태그만으로 접근이 막히지는 않는다. 권한을 정하는 것은 역할 할당이고, 허용할 구성 규칙을 평가하는 것은 Policy다. 뜻하지 않은 삭제나 변경은 잠금이라는 별도 장치가 막는다.",
    ] },
    { id: "picture", level: "1", title: "4. 테넌트에서 자원까지, 겹쳐 놓은 상자", bridge: "태그·권한·정책을 구분한 위에, 관리 범위가 상위에서 아래로 닿는 구조까지 얹었다.", paragraphs: [
      "신원은 Microsoft Entra 테넌트에 있다. 구독 여러 개는 관리 그룹으로 묶을 수 있는데, 구독은 청구와 할당량을 가르는 경계이고 그 안에 리소스 그룹과 개별 자원이 놓인다.",
      "상위 범위에 붙인 역할이나 Policy는 아래의 여러 자원에 영향을 줄 수 있다. 편리한 만큼 실수가 번지는 범위도 넓으므로, 개발·운영의 구분과 민감도에 맞춰 경계를 나눈다.",
    ] },
    { id: "need", level: "2", title: "5. 권고·강제·보호·관측: 비슷한 도구 가르기", bridge: "계층을 본 뒤라면 이름이 가까운 관리 서비스도 각자 답하는 질문으로 가를 수 있다.", paragraphs: [
      "Advisor는 비용·보안·안정성·성능 등을 살펴 개선할 점을 알려 주는 도구다. 자원이 규칙을 따르는지 평가하는 일은 Policy의 몫이며, 설정에 따라서는 막거나 고치기까지 한다. Resource Lock은 실수로 지우거나 바꾸는 것을 막는다.",
      "Service Health가 다루는 것은 Azure 서비스·리전의 문제와 계획된 유지 관리이고, Azure Monitor가 다루는 것은 내 자원의 지표·로그·경보다. ‘상태’라는 말만 보고 둘을 섞으면 안 된다.",
    ] },
    { id: "names", level: "3", title: "6. 세 공식 영역과 대표 서비스의 이름", bridge: "역할을 먼저 나눠 둔 덕에 공식 영역 이름과 Azure 서비스 이름을 붙일 자리가 생겼다.", paragraphs: [
      "공식 영역의 비중은 클라우드 개념 25~30%, Azure 아키텍처와 서비스 35~40%, Azure 관리와 거버넌스 30~35%다. 4분의 1보다 작은 영역이 하나도 없으니 한 축을 버리는 전략은 위험하다.",
      "서비스는 역할로 묶는다. 실행은 Virtual Machines·App Service·Functions·컨테이너, 망은 VNet·VPN Gateway·ExpressRoute·DNS, 저장은 Blob·Files·Disks다. 신원에는 Entra ID, 권한에는 Azure RBAC, 배포에는 ARM·Bicep, 관측에는 Azure Monitor가 온다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 문제 문장에서 역할과 범위부터 찾기", bridge: "시험 지도 위에서 잘못된 리전 배포를 막는 문제의 판단 과정을 따라갔다.", paragraphs: [
      "문제의 동사는 ‘배포를 막는다’이고 범위는 여러 구독이다. 필요한 것은 비용 권고나 삭제 보호가 아니라, 구성 규칙을 상위 범위에 적용하는 도구다.",
      "남는 답은 관리 그룹에 적용할 수 있는 Azure Policy다. 나머지에는 탈락 이유를 함께 적어 둔다. Advisor는 권고에 그치고, Lock은 삭제·변경 보호이며, RBAC는 누가 무엇을 할지를 정한다.",
    ] },
    { id: "source", level: "5", title: "8. 2026년 7월 기준 공식 가이드의 세 영역", bridge: "문제 푸는 절차가 생겼다면, 학습표는 Microsoft가 공개한 실제 범위에 맞춰야 한다.", paragraphs: [
      "공식 가이드가 구체적으로 나열한 항목은 공유 책임, 클라우드 모델·서비스 유형, 리전·가용 영역과 자원 계층, 실행·망·저장·신원, 그리고 비용·Policy·ARM·관측이다.",
      "가이드는 영문 시험이 먼저 바뀌고 번역판은 약 8주 뒤에 갱신될 수 있다고 안내한다. 그러니 한국어로 응시할 때도 영어 최신 가이드의 변경표를 확인해야 한다.",
    ] },
    { id: "comparison", level: "6", title: "9. 시험 직전, 가까운 개념을 한 축에 놓기", bridge: "공식 범위가 갱신되는 방식까지 확인했고, 자주 헷갈리는 쌍은 선택 규칙으로 묶었다.", paragraphs: [
      "리소스 그룹은 자원의 수명과 관리를 한데 묶고, 구독은 청구·할당량·권한 범위를 가르는 큰 경계이며, 관리 그룹은 여러 구독에 거버넌스를 적용한다. Availability Set과 Availability Zone도 같은 말이 아니다.",
      "Public Endpoint를 쓰면 인터넷 주소에서 서비스에 닿고, Private Endpoint는 VNet 안에 사설 주소를 만든다. VPN Gateway가 공용 인터넷 위에 암호화된 터널을 놓는 것과 달리, ExpressRoute는 공용 인터넷을 거치지 않는 통신사 기반의 사설 연결이다.",
    ] },
    { id: "limits", level: "7", title: "10. AZ-900 합격 다음은 AZ-104 실습", bridge: "기초 비교 규칙은 여기서 닫힌다. 남은 것은 이를 취업용 증거로 바꾸는 다음 단계다.", paragraphs: [
      "AZ-900은 설명 능력을 확인하는 기초 시험이라, 포털에서 한 번 눌러 본 경험만으로는 운영 역량을 증명하기 어렵다. 가상망·사설 서브넷·관리 ID·저장소·경보를 Bicep이나 CLI로 만들고 삭제와 복구까지 기록해 두자.",
      "관리자 직무라면 다음 글의 AZ-104로 이어 간다. 설계자가 목표여도 AZ-305와 Solutions Architect Expert 경로는 AZ-104 수준의 실제 구성 능력을 바탕으로 삼는다.",
    ] },
  ],
  overviewFlow: { title: "Azure 자원 한 묶음의 생애", steps: [
    { actor: "위치와 계층", movement: "리전·영역과 관리 그룹·구독·리소스 그룹을 정한다.", receives: "배치와 관리 범위" },
    { actor: "서비스와 보호", movement: "실행·망·저장에 신원·RBAC·Policy를 붙인다.", receives: "허용된 자원 상태" },
    { actor: "운영과 비용", movement: "Monitor·Service Health·Cost Management로 상태를 본다.", receives: "경보·권고·예산 판단" },
  ] },
  numericCase: { title: "두 팀의 자원 관리", steps: [
    { label: "개발팀", value: "10개", detail: "dev 리소스 그룹" },
    { label: "운영팀", value: "10개", detail: "prod 리소스 그룹" },
    { label: "전체 예산", value: "100만원", detail: "태그·예산·경보로 추적" },
  ] },
  decision: { title: "Azure 관리 도구 가르기", question: "원하는 결과는 권고, 규칙 강제, 삭제 보호 가운데 무엇인가?", options: [
    { signal: "비용과 안정성에서 고칠 항목을 추천받고 싶다.", choose: "Azure Advisor", why: "현재 구성과 사용을 분석해 개선점을 알려 준다." },
    { signal: "허용하지 않은 리전의 새 배포를 막고 싶다.", choose: "Azure Policy", why: "자원 구성 규칙을 범위에 적용하고 준수를 평가한다." },
    { signal: "운영 데이터베이스를 실수로 삭제하지 못하게 해야 한다.", choose: "Resource Lock", why: "권한이 있는 사용자에게도 삭제·변경 보호를 추가한다." },
  ] },
  terms: { title: "AZ-900의 세 핵심 이름", items: [
    { term: "구독", description: "Azure 자원의 청구·할당량과 접근 범위를 나누는 관리 경계다.", example: "개발과 운영 비용을 별도 구독으로 나눈다.", boundary: "사용자 신원의 디렉터리인 Entra 테넌트와 같은 말이 아니다." },
    { term: "Azure Policy", description: "자원이 조직이 정한 구성 규칙을 따르는지 평가하고, 설정에 따라 거부하거나 수정하는 거버넌스 도구다.", example: "허용 리전 밖의 새 자원 배포를 거절한다.", boundary: "사용자에게 작업 권한을 주는 RBAC 역할은 아니다." },
    { term: "Azure Monitor", description: "Azure와 애플리케이션의 지표·로그·추적을 모아 분석하고 경보하는 서비스다.", example: "VM CPU와 웹 오류율이 기준을 넘으면 알린다.", boundary: "Azure 공급자 사건만 알려 주는 Service Health와는 범위가 다르다." },
  ] },
  algorithm: { title: "AZ-900 보기 좁히기", input: ["문제 동사", "적용 범위", "현재 또는 미래 시점", "책임 주체"], steps: [
    { code: "역할 = 배포 | 보호 | 권고 | 관측 | 비용 중_하나로_분류", note: "제품명보다 문제의 동사가 먼저다." },
    { code: "범위 = 자원 | 리소스_그룹 | 구독 | 관리_그룹", note: "몇 자원에 영향을 줄지 확인한다." },
    { code: "비슷한_보기의_출력을_비교한다()", note: "권고·거부·잠금·경보를 구분한다." },
    { code: "공유_책임과_서비스_유형을_대입한다()", note: "고객과 Microsoft의 책임이 어디서 갈리는지 확인한다." },
    { code: "나머지_보기의_탈락_이유를_한_문장으로_쓴다()", note: "오답 노트가 그대로 비교 규칙이 된다." },
  ], output: "정답 + 범위 + 탈락 규칙", repeatUntil: "공식 Practice Assessment의 오답을 역할로 설명할 수 있을 때까지 반복한다." },
  examScope: { title: "AZ-900 공식 영역", asOf: "Skills measured as of July 20, 2026", domains: [
    { name: "Describe cloud concepts", weight: "25–30%", focus: "공유 책임, 클라우드 모델, 이점과 IaaS·PaaS·SaaS를 설명한다." },
    { name: "Describe Azure architecture and services", weight: "35–40%", focus: "위치·자원 계층, 실행·망·저장·신원과 보안을 설명한다." },
    { name: "Describe Azure management and governance", weight: "30–35%", focus: "비용, 태그, Policy·Lock, ARM·Bicep와 관측 도구를 설명한다." },
  ] },
  sources: [
    { source: "Microsoft Learn · AZ-900 Study Guide", excerpt: "Skills measured as of July 20, 2026", application: "세 영역 비중과 최신 변경일을 고정해, 오래된 강의의 범위를 그대로 따르지 않는 기준으로 삼는다.", citation: "Microsoft Learn, Study guide for Exam AZ-900", href: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900", note: "AZ-900의 대상, 합격 기준, 최신 영역 비중과 세부 과제를 밝힌 공식 가이드다." },
    { source: "Microsoft Learn · Shared responsibility", excerpt: "you own your data and identities", application: "서비스 층이 바뀌어도 고객에게 남는 데이터·계정·접근 책임을 문제에 적용한다.", citation: "Microsoft Learn, Shared responsibility in the cloud", href: "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility", note: "IaaS·PaaS·SaaS별 고객과 Microsoft의 책임을 비교한 공식 문서다." },
  ],
  review: [
    "Advisor·Policy·Resource Lock의 출력은 어떻게 다를까? (답: 5·7절)",
    "구독과 Entra 테넌트를 같은 상자로 볼 수 없는 이유는 무엇일까? (답: 4·9절)",
    "AZ-900 뒤 관리자 취업 준비에 어떤 실습을 더해야 할까? (답: 10절)",
  ],
};

export const azureAz104Data: CloudCertificationArticleData = {
  engineeringDepth: azureAz104Depth,
  sections: [
    { id: "overview", level: "S", title: "1. VM은 도는데 사설 저장소에 닿지 않는다", bridge: "포털에 초록 불이 켜져 있어도 첫 실패가 어디인지는 알 수 없다. 그래서 요청 하나를 범위부터 복구까지 따라가 본다.", paragraphs: [
      "(가정) VM은 `running`이고 저장소의 사설 연결도 만들어 두었다. 그런데 애플리케이션이 공개 주소를 해석한 뒤 timeout이 났고, 역할·DNS·경로·방화벽 중 무엇부터 봐야 할지 몰랐던 관리자는 규칙만 넓혔다.",
      "AZ-104에서 중요한 것은 메뉴가 어디 있는지가 아니라 이런 사건을 재현해서 좁혀 가는 능력이다. 지금의 신원과 범위에서 시작해 저장 접근, 실행 상태, 가상망 경로, 지표와 복구 증거를 차례로 모으면 처음 어긋난 곳이 드러난다.",
    ] },
    { id: "black-box", level: "B", title: "2. 범위·배치·연결·상태를 한꺼번에 맞추는 일", bridge: "다섯 영역이 한 환경 안에서 만난다. 그렇다면 규모는 얼마나 될까? 이어서 자원 12개와 복구 시간이라는 수를 넣는다.", paragraphs: [
      "관리자는 먼저 관리 그룹·구독·리소스 그룹에 사용자와 정책을 붙인다. 그 위에 저장소와 실행 자원을 배치하고 VNet·서브넷·NSG·DNS·부하 분산으로 경로를 낸 뒤, 배포가 끝나면 지표·로그·경보와 백업을 구성한다.",
      "문제가 생겼을 때는 원하는 설정만 들여다봐서는 안 된다. 실제로 적용된 역할과 유효 보안 규칙·경로, 상태 검사, 최근의 제어 작업까지 보는데, 선언한 상태와 실행 중인 상태가 다른 것이 원인인 경우가 잦기 때문이다.",
    ] },
    { id: "case", level: "0", title: "3. 두 리소스 그룹의 자원 12개와 30분 복구", bridge: "관리할 규모와 복구 목표가 정해졌다. 남은 질문은 자원의 수명과 권한 범위를 어떻게 묶느냐다.", paragraphs: [
      "(가정) web 리소스 그룹에 자원 8개, data 그룹에 4개, 모두 12개가 있다. 웹 앱은 두 영역에 배치하고, VM은 백업한 뒤 30분 안에 복원하는 연습을 한다. 개발자는 web만 바꿀 수 있고 data는 읽기만 해야 한다.",
      "이때 구독 전체에 Contributor를 주면 요구보다 넓어진다. web 범위에는 필요한 변경 역할을, data 범위에는 읽기 역할을 붙이고 운영 비상 권한은 따로 둔 다음, 실제 역할 할당을 해석해 예상과 같은지 확인한다.",
    ] },
    { id: "picture", level: "1", title: "4. 만든 순서가 문제를 푸는 순서가 된다", bridge: "권한 범위까지 숫자 사례에 붙였다. 이제 구축 순서를 진단 지도와 연결해 본다.", paragraphs: [
      "구축은 리소스 그룹과 신원 경계를 만드는 데서 시작해 주소 공간·서브넷·보안 규칙을 두는 것으로 이어진다. 그다음 저장소와 실행 자원을 연결하고 이름 해석·부하 분산을 붙이며, 진단 설정과 경보, 백업은 마지막에 켠다.",
      "접속이 안 된다고 이 순서를 거꾸로 밟으며 무작정 지워서는 안 된다. DNS → 유효 경로 → 유효 NSG → 대상 상태 → 앱 설정과 로그 순으로 짚어 가며 처음 실패한 지점을 찾아야 한다.",
    ] },
    { id: "need", level: "2", title: "5. 포털·CLI·Bicep은 무엇이 다를까", bridge: "구축 순서와 진단 순서가 섰다. 도구를 나눠 쓰는 까닭을 알았으니, 다음은 공식 영역에 이름을 붙일 차례다.", paragraphs: [
      "셋은 같은 자원을 서로 다른 방식으로 다룬다. 지금 상태와 선택지를 살필 때는 포털이 편하고 반복 작업과 조회를 자동화할 때는 CLI·PowerShell이 맞는데, Bicep·ARM 템플릿은 원하는 자원 상태를 선언해 두고 검토한 뒤 다시 배포할 수 있게 해 준다.",
      "한 방식만 손에 익혀 두면 문제를 풀다가 막힌다. 그러니 포털에서 만든 자원을 내보내 구조를 읽어 보고, Bicep을 고쳐 배포하고, CLI로 실제 속성과 유효 경로를 확인하는 연습까지 해야 한다.",
    ] },
    { id: "names", level: "3", title: "6. 다섯 공식 영역의 이름", bridge: "영역 이름과 대표 작업이 학습 순서에 놓였다. 이 이름들이 실제 장애 하나에서는 어떻게 이어질까?", paragraphs: [
      "공식 비중은 신원과 거버넌스 20~25%, 저장소 15~20%, 컴퓨팅 자원 20~25%, 가상 네트워크 15~20%, 관측과 유지 관리 10~15%다. 신원과 컴퓨팅이 가장 크지만, 네트워크와 저장을 빼면 실제 환경이 이어지지 않는다.",
      "실습은 영역별 축으로 묶는다. Entra 사용자·그룹과 Azure RBAC·Policy, Blob·Files와 SAS·방화벽, VM·VMSS·Container Apps·App Service·Bicep, VNet·NSG·Bastion·Private Endpoint·DNS·Load Balancer, Monitor·Network Watcher·Backup·Site Recovery가 그 다섯 축이다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 장애 하나를 유효 상태에서 좁히기", bridge: "웹 앱이 저장소에 닿지 않는 상황을 한 줄씩 진단해 봤다. 공식 가이드도 이런 일을 요구할까?", paragraphs: [
      "진단은 앱이 쓰는 관리 ID와 역할 할당 범위를 확인하는 데서 출발한다. 이어 저장소 방화벽과 사설 끝점, DNS가 같은 경로를 가리키는지 본 다음 NSG와 유효 경로, 저장소 로그를 차례로 확인한다.",
      "고칠 때도 네트워크 전체를 공개해 버리면 안 된다. 처음 실패한 관문의 설정만 최소한으로 바꿔 같은 요청으로 다시 검증하고, 그 변경은 Bicep과 운영 기록에도 반영한다.",
    ] },
    { id: "source", level: "5", title: "8. 공식 가이드는 해석과 문제 해결까지 요구한다", bridge: "Microsoft가 적은 과제와 이 글의 실습표가 맞물린다. 그럼 시험 직전에는 무엇을 비교해 두면 좋을까?", paragraphs: [
      "AZ-104 공식 가이드의 과제에는 역할 할당 해석, ARM·Bicep 수정과 배포, 네트워크 연결 문제 해결, 지표·로그 해석, 백업과 장애 조치가 들어 있다. 생성 버튼이 어디 있는지만 외워서는 이 범위를 덮을 수 없다.",
      "가이드는 응시자가 운영체제, 네트워크, 서버와 가상화에 익숙하고 PowerShell·CLI·포털·Bicep·Entra ID를 다뤄 본 경험이 있어야 한다고 설명한다. 기초가 모자라면 네트워크와 운영체제 실습으로 채운다.",
    ] },
    { id: "comparison", level: "6", title: "9. 헷갈리는 설정 쌍은 결과로 비교한다", bridge: "오답이 잦은 설정 쌍을 결과로 묶었다. 남은 것은 시험 직전에 되풀이할 최소 실습이다.", paragraphs: [
      "SAS는 저장소 데이터에 제한된 접근을 위임하는 반면, 액세스 키는 저장소 계정 전체를 여는 강한 비밀이다. Service Endpoint는 서비스로 가는 경로를 Azure 백본으로 최적화하되 공개 끝점을 그대로 쓰고, Private Endpoint는 VNet 안에 사설 IP를 만든다.",
      "Availability Set은 한 데이터센터 안에서 장애 도메인(전원과 네트워크 스위치를 함께 쓰는 하드웨어 묶음)과 업데이트 도메인(계획된 유지 관리 때 함께 재시작되는 묶음)에 VM을 나누는 분산이고, Availability Zone은 리전 안의 물리적으로 분리된 위치다. 복구 도구도 갈리는데, Azure Backup은 복원 사본에, Site Recovery는 워크로드 복제와 장애 조치에 무게가 있다.",
    ] },
    { id: "limits", level: "7", title: "10. 4주 압축 학습: 만들고 끊고 복구하기", bridge: "네 주 동안 구축·파괴·복구를 한 묶음으로 돌리는 것이 이 지도의 마지막 칸이다. 시험 범위가 바뀌었는지는 접수 전에 다시 확인한다.", paragraphs: [
      "1주에는 신원·구독·Policy와 저장소를, 2주에는 VM·App Service·Bicep을, 3주에는 VNet·NSG·사설 끝점·DNS를 다루고 4주에는 Monitor·Backup·Site Recovery와 모의 문제를 돌린다. 매주 설정 일부를 끊었다가 복구해 본다.",
      "Microsoft role-based 자격은 매년 만료되는데, 무료 온라인 평가로 갱신할 수 있다. 자격을 딴 뒤에도 바뀐 공식 가이드와 실제 관리 작업은 계속 따라가야 한다.",
    ] },
  ],
  overviewFlow: { title: "Azure 환경 한 묶음을 운영하는 순서", steps: [
    { actor: "범위와 자원", movement: "신원·RBAC·Policy를 잡은 뒤 저장소와 컴퓨팅을 배치한다.", receives: "관리 가능한 환경" },
    { actor: "연결과 보호", movement: "VNet·NSG·DNS·사설 끝점으로 요청이 지날 길을 낸다.", receives: "허용된 통신" },
    { actor: "관측과 복구", movement: "지표·로그·백업·장애 조치로 결과를 검증하기", receives: "운영 증거" },
  ] },
  numericCase: { title: "12개 자원의 관리 범위", steps: [
    { label: "web 그룹", value: "8개", detail: "개발자 변경 허용" },
    { label: "data 그룹", value: "4개", detail: "개발자 읽기만 허용" },
    { label: "복구", value: "30분", detail: "VM 복원 연습 목표" },
  ] },
  decision: { title: "AZ-104에서 가까운 기능 가르기", question: "접근을 위임하는 일인지, 경로를 사설화하는 일인지, 복구를 자동 전환하는 일인지 구분해 봤는가?", options: [
    { signal: "외부 업체에 Blob 하나를 1시간만 읽게 한다.", choose: "범위와 만료를 좁힌 SAS", why: "계정 키 전체를 넘기지 않고도 제한된 데이터 접근을 위임할 수 있다." },
    { signal: "웹 앱이 저장소의 VNet 사설 주소로만 접근한다.", choose: "Private Endpoint + 사설 DNS", why: "서비스 접점을 사설 IP로 만들고, 이름도 그 주소를 가리키게 한다." },
    { signal: "지역 장애 때 VM 워크로드를 보조 지역으로 넘긴다.", choose: "Azure Site Recovery", why: "복제와 장애 조치 계획을 운영하는 도구이기 때문이다." },
  ] },
  terms: { title: "AZ-104 운영의 세 핵심 이름", items: [
    { term: "유효 권한", description: "여러 범위의 역할 할당과 거부 조건을 합친 뒤 주체에게 실제로 적용되는 접근 결과다.", example: "개발자에게는 web Contributor와 data Reader가 함께 적용된다.", boundary: "포털에 보이는 역할 이름 하나만으로는 전체 결과를 판단할 수 없다." },
    { term: "유효 경로", description: "시스템 경로·사용자 정의 경로·게이트웨이 전파가 합쳐져 인터페이스에 실제로 적용되는 경로다.", example: "저장소 사설 주소의 다음 홉이 VNet 안인지 확인한다.", boundary: "경로가 있어도 NSG·DNS·서비스 권한에서 막힐 수 있다." },
    { term: "관리 ID", description: "Azure 자원에 Entra ID 신원을 주어, 비밀 키 파일 없이도 다른 자원에 접근하게 하는 기능이다.", example: "App Service가 관리 ID로 Blob Storage 역할을 쓴다.", boundary: "신원만 만들어서는 권한이 생기지 않으므로 역할을 할당해야 한다." },
  ] },
  algorithm: { title: "App Service에서 Storage 접속 실패 진단", input: ["앱 관리 ID", "Storage 역할", "Private Endpoint", "사설 DNS", "NSG·경로"], steps: [
    { code: "주체 = 앱의_관리_ID가_활성인지_확인한다()", note: "코드가 실제로 쓰는 신원이 무엇인지부터 확인한다." },
    { code: "권한 = 대상_범위의_역할_할당을_해석한다()", note: "읽기·쓰기 같은 데이터 작업 권한을 본다." },
    { code: "주소 = 앱에서_저장소_DNS를_조회한다()", note: "사설 끝점 IP가 나와야 한다." },
    { code: "경로와_NSG의_유효_상태를_확인한다()", note: "선언한 규칙보다 인터페이스에 실제로 적용된 결과를 본다." },
    { code: "저장소_방화벽과_로그에서_첫_거절을_찾는다()", note: "서비스 쪽 경계까지 확인하는 셈이다." },
    { code: "최소_수정_뒤_Bicep과_기록을_맞춘다()", note: "임시로 연 공개 설정은 남기지 않는다." },
  ], output: "첫 실패 관문 + 최소 수정 + 재현 가능한 구성", repeatUntil: "같은 요청이 통과하고 공개 경로 없이도 유지될 때까지 되풀이한다." },
  examScope: { title: "AZ-104 공식 영역", asOf: "Skills measured as of April 17, 2026", domains: [
    { name: "Manage identities and governance", weight: "20–25%", focus: "Entra 사용자·그룹, RBAC, 구독·Policy·Lock·태그·비용 관리" },
    { name: "Implement and manage storage", weight: "15–20%", focus: "접근, 중복·암호화, Blob·Files, 수명과 복구 설정 관리" },
    { name: "Deploy and manage compute", weight: "20–25%", focus: "Bicep·ARM, VM·VMSS, 컨테이너와 App Service 배포" },
    { name: "Implement virtual networking", weight: "15–20%", focus: "VNet·경로·NSG·Bastion·끝점·DNS·부하 분산 구성과 진단" },
    { name: "Monitor and maintain resources", weight: "10–15%", focus: "Monitor·Network Watcher, Backup과 Site Recovery 운영" },
  ] },
  sources: [
    { source: "Microsoft Learn · AZ-104 Study Guide", excerpt: "implementing, managing, and monitoring", application: "서비스 설명을 외우기보다 구성·해석·진단·복구를 실습 중심으로 준비하는 기준이 된다.", citation: "Microsoft Learn, Study guide for Exam AZ-104", href: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104", note: "AZ-104의 대상 역할, 최신 영역 비중과 세부 과제를 밝힌 공식 가이드다." },
    { source: "Microsoft Learn · Azure Administrator Associate", excerpt: "expire unless they are renewed", application: "합격을 끝으로 보지 않고, 무료 갱신 평가와 최신 기술 학습까지 일정에 넣게 된다.", citation: "Microsoft Learn, Azure Administrator Associate", href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/", note: "자격 취득 조건과 갱신 주기를 안내하는 Microsoft 공식 자격 페이지다." },
  ],
  review: [
    "AZ-104를 포털 메뉴 암기만으로 준비하기 어려운 까닭은 무엇일까? (답: 1·8절)",
    "Private Endpoint를 만들고도 저장소 연결이 실패할 수 있는 이유는 무엇일까? (답: 7절)",
    "Backup과 Site Recovery는 중심 목적이 어떻게 다를까? (답: 9절)",
  ],
};

export const azureArchitectDevopsData: CloudCertificationArticleData = {
  engineeringDepth: azureArchitectDevopsDepth,
  sections: [
    { id: "overview", level: "S", title: "1. 복구 구조는 맞았는데 배포 한 번에 두 지역이 함께 망가졌다", bridge: "구조를 설계하는 쪽과 변경을 전달하는 쪽의 빈칸은 서로 달랐다. 같은 사건에서 두 역할이 내릴 결정을 나눠 본다.", paragraphs: [
      "(가정) 두 지역에 복구 가능한 구조를 만들었는데, 같은 pipeline이 잘못된 설정을 두 지역에 동시에 배포해 버렸다. 구조를 고른 사람은 배포 ring과 승인 단계를 정하지 않았고, 전달을 맡은 사람은 지역별 복구 목표를 몰랐다.",
      "그래서 상위 자격 경로를 난도 순서만 보고 고르면 곤란하다. 요구를 신원·데이터·복구와 인프라 구조로 바꾸는 판단을 맡을지, 변경을 빌드·시험·승인·배포·관측·rollback하는 판단을 맡을지부터 정해야 한다.",
    ] },
    { id: "black-box", level: "B", title: "2. 설계는 무엇을 만들지, DevOps는 변경이 어떻게 흐를지", bridge: "두 역할의 경계가 잡혔다. 이제 한 서비스의 복구 목표와 배포 목표를 숫자로 정해 본다.", paragraphs: [
      "설계자는 사업 요구를 받아 신원·거버넌스·관측, 저장, 연속성, 인프라의 선택으로 바꾼다. DevOps 엔지니어가 잇는 것은 작업 추적과 소스 관리, 빌드·릴리스 파이프라인, 보안, 관측 피드백이다.",
      "설계가 좋아도 변경 경로가 불안하면 배포할 때 장애가 난다. 거꾸로 파이프라인이 빨라도 잘못된 데이터·복구 구조를 자동화하면 실패만 빠르게 퍼진다. 두 역할은 결과를 공유하지만 시험이 중심에 두는 질문은 다르다.",
    ] },
    { id: "case", level: "0", title: "3. 30분 복구와 하루 20회 배포를 한 서비스에 두면", bridge: "설계 목표와 전달 목표를 수치로 잡았다. 다음은 어느 문제를 누가 먼저 풀지다.", paragraphs: [
      "(가정) 주문 서비스는 지역 장애가 나도 30분 안에 돌아와야 하고, 배포는 하루에 20회 한다. 새 버전은 먼저 트래픽의 10%만 받아 5분 동안 오류율을 살핀 뒤에 전체로 넓힌다.",
      "30분 복구를 맞추려면 데이터를 어떻게 복제하고 네트워크를 어떻게 넘길지 정해야 하는데, 이것이 설계 판단이다. 10% 단계 배포와 자동 중단, 산출물 추적은 전달 체계 쪽 판단이며, 실제 팀에서 둘은 같은 지표와 운영 절차 위에서 만난다.",
    ] },
    { id: "picture", level: "1", title: "4. 상위 시험의 입구는 지금 가진 경험", bridge: "같은 사례에서 두 책임을 갈랐다. 선행 능력 없이 상위 시험부터 외우면 어떤 빈칸이 생길까?", paragraphs: [
      "AZ-305는 네트워크·가상화·신원·보안·연속성·데이터에 Azure 관리 경험까지 갖췄다고 전제한다. Solutions Architect Expert 자격을 얻으려면 Azure Administrator Associate 자격도 있어야 한다.",
      "AZ-400이 요구하는 것은 Azure 관리와 개발 가운데 한쪽의 강한 경험과 다른 쪽에 대한 이해, 그리고 GitHub와 Azure DevOps를 써 본 경험이다. YAML 구문만 외워서는 프로세스·보안·관측을 판단하는 문제를 놓친다.",
    ] },
    { id: "need", level: "2", title: "5. 제품 이름보다 교환 관계를 더 많이 묻는 이유", bridge: "선행 능력은 확인했다. 최선의 서비스 하나를 외우는 것보다 조건에 맞춰 고르는 일이 왜 중요한지 살핀다.", paragraphs: [
      "지역 복제를 늘리면 복구는 빨라질 수 있지만 비용과 데이터 주권, 일관성까지 관리할 것이 늘어난다. 중앙 정책을 강하게 걸 때도 마찬가지여서, 준수는 쉬워지는 대신 팀의 배포 속도가 느려지고 예외를 처리하는 비용이 늘 수 있다.",
      "파이프라인에 승인 단계를 더하면 위험은 줄일 수 있어도 리드 타임이 길어진다. 그러니 자동 시험과 작은 배포, 관측으로 필요한 통제를 앞쪽으로 당기고 승인 범위는 위험도에 따라 다르게 둔다.",
    ] },
    { id: "names", level: "3", title: "6. AZ-305·AZ-400, 그리고 폐지된 AZ-204", bridge: "역할과 교환 관계를 먼저 봤다. 이제 현행 시험과 폐지된 시험의 경계를 공식 이름으로 정리한다.", paragraphs: [
      "AZ-305의 정식 이름은 Designing Microsoft Azure Infrastructure Solutions다. 신원·거버넌스·관측, 데이터 저장, 비즈니스 연속성, 인프라 솔루션 설계를 다루며, Azure Administrator Associate와 함께 Solutions Architect Expert 자격으로 이어진다.",
      "AZ-400은 Designing and Implementing Microsoft DevOps Solutions 시험으로, 프로세스·소스 관리·빌드와 릴리스·보안·관측을 다룬다. AZ-400 합격만으로는 DevOps Engineer Expert 자격이 나오지 않는다. Azure Administrator Associate나 Azure Developer Associate 중 하나가 선행 자격이다.",
      "Developing Solutions for Microsoft Azure였던 AZ-204는 2026년 7월 31일 폐지됐으므로 지금 새로 준비한다면 AZ-104가 현실적인 선행 경로다. AI-200이 선행 자격으로 인정되는지는 공식 자격 페이지가 아직 갱신되지 않았으니 접수 전에 확인해야 한다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 목표 공고에서 상위 경로 고르기", bridge: "시험의 현행 상태를 정리했다. 공고에 적힌 책임 문장을 선택 절차로 바꿔 보자.", paragraphs: [
      "공고에 recommend·design·business continuity·governance가 거듭 나오면 AZ-305 쪽에 점수를 더 준다. 반대로 pipeline·source control·release·security scanning·instrumentation이 자주 보이면 AZ-400 쪽이다.",
      "그다음에는 선행 경험과 자격 조건을 빼고 무엇이 모자라는지 확인한다. 설계 경로라면 AZ-104 실습과 자격을 먼저 마치고, DevOps 경로라면 작은 애플리케이션 하나를 GitHub·Azure DevOps 파이프라인으로 실제로 배포해 본다.",
    ] },
    { id: "source", level: "5", title: "8. AZ-305에서 가장 큰 영역은 인프라 설계 30~35%", bridge: "경로를 고르는 절차가 생겼다. 이번에는 AZ-305의 공식 비중에 설계 사례를 맞춰 본다.", paragraphs: [
      "AZ-305의 영역 비중은 신원·거버넌스·관측 25~30%, 데이터 저장 20~25%, 비즈니스 연속성 15~20%, 인프라 30~35%다. 인프라 영역에는 컴퓨팅·애플리케이션·마이그레이션·네트워크 설계가 들어간다.",
      "공부할 때는 서비스 기능을 외우는 데서 멈추지 말고 요구 조건과 제약, 고른 구조, 포기한 대안과 그 교환을 설계 기록으로 남긴다. 복구 목표와 데이터 요구는 숫자로 적는다.",
    ] },
    { id: "comparison", level: "6", title: "9. AZ-400의 절반 이상은 빌드·릴리스 파이프라인", bridge: "AZ-305의 무게 중심은 확인했다. AZ-400의 공식 비중을 나란히 놓고 실습 우선순위를 정한다.", paragraphs: [
      "AZ-400의 비중은 프로세스와 소통 10~15%, 소스 관리 10~15%, 빌드·릴리스 파이프라인 50~55%, 보안·규정 10~15%, 관측 전략 5~10%다. 파이프라인이 절반을 넘지만, 전달이 어떤 조건에서 이뤄지는지는 나머지 영역이 정한다.",
      "실습은 한 저장소에서 브랜치 보호, 빌드 캐시, 시험, 산출물 서명, 환경 승인, 비밀 관리, 단계 배포, 관측 피드백을 차례로 잇는 식이 좋다. 성공한 실행 한 번보다는 실패하고 멈추고 되돌리는 모습을 보여 준다.",
    ] },
    { id: "limits", level: "7", title: "10. AZ-204 자료는 기술 참고로만, 현행 자격 표시는 금물", bridge: "두 현행 상위 시험을 비교했다. 마지막으로 오래된 자료를 어디까지 다시 써도 안전한지 선을 긋는다.", paragraphs: [
      "AZ-204의 Functions·App Service·Cosmos DB·Blob·Entra ID·Key Vault·메시징 범위는 애플리케이션 실습에 도움이 된다. 다만 시험 예약과 자격 경로 정보는 폐지 전 자료라서 최신 로드맵으로 쓰지 않는다. AI 백엔드가 목표라면 별도 AI-200 글의 현행 범위를 따른다.",
      "시험과 자격은 계속 바뀐다. 접수 직전에 Microsoft Learn의 공식 study guide와 자격 prerequisites를 다시 확인하고, 확인한 날짜를 학습 노트에 남긴다.",
    ] },
  ],
  overviewFlow: { title: "같은 변경을 보는 두 상위 경로", steps: [
    { actor: "설계 결정", movement: "요구를 신원·데이터·복구·인프라 구조와 교환 관계로 바꾼다.", receives: "AZ-305 경로" },
    { actor: "전달 결정", movement: "소스에서 출발해 안전하게 빌드·시험·배포하고 되돌리는 흐름을 만든다.", receives: "AZ-400 경로" },
    { actor: "운영 피드백", movement: "복구 시간·오류율·리드 타임을 보고 두 결정을 다시 고친다.", receives: "실제 직무 증거" },
  ] },
  numericCase: { title: "주문 서비스의 설계·전달 목표", steps: [
    { label: "복구 목표", value: "30분", detail: "지역 장애 뒤 RTO" },
    { label: "배포 빈도", value: "20회/일", detail: "작은 변경의 흐름" },
    { label: "첫 노출", value: "10%", detail: "5분 오류율 관찰" },
    { label: "확대", value: "100%", detail: "기준 통과 뒤 승격" },
  ] },
  decision: { title: "Azure 상위 시험 고르기", question: "지원하는 직무는 구조를 추천하는 일일까, 변경 흐름을 설계하는 일일까?", options: [
    { signal: "신원·데이터·복구·네트워크 구조를 추천하고 그 교환 관계를 설명한다.", choose: "AZ-104 → AZ-305", why: "관리 실무를 바탕에 두고 인프라 설계와 Expert 자격 조건을 함께 맞춘다." },
    { signal: "소스·빌드·릴리스·보안 검사·관측 피드백을 설계한다.", choose: "AZ-400", why: "Azure 관리나 개발의 강한 경험 위에서 전달 체계를 다룬다. Expert 자격에는 AZ-104 등 선행 Associate 자격이 필요하다." },
    { signal: "오래된 공고나 강의가 AZ-204를 요구한다.", choose: "현행 여부부터 재확인", why: "AZ-204는 폐지됐으니 기술 요구와 자격 요구를 따로 본다." },
  ] },
  terms: { title: "상위 경로의 세 핵심 이름", items: [
    { term: "비즈니스 연속성", description: "장애가 난 동안에도 중요한 업무를 허용 범위 안에서 이어 가거나 정해진 시간에 복구하는 능력이다.", example: "지역 장애 뒤 주문 서비스를 30분 안에 보조 지역에서 연다.", boundary: "기술을 복제했다고 사람·절차·외부 의존성까지 저절로 복구되지는 않는다." },
    { term: "지속적 전달", description: "검증된 변경을 언제든 반복 가능하고 안전한 절차로 운영 환경에 보낼 수 있게 유지하는 방식이다.", example: "하루 20회 빌드하고, 10% 단계 배포를 거쳐 자동으로 승격한다.", boundary: "모든 변경을 승인 없이 곧바로 운영에 내보낸다는 뜻은 아니다." },
    { term: "계측 전략", description: "배포와 운영을 판단할 때 쓸 지표·로그·추적과 피드백 경로를 미리 설계하는 일이다.", example: "5분 동안의 오류율을 보고 새 버전 승격을 멈춘다.", boundary: "자료를 많이 모으기보다 결정에 쓰이는 신호와 보관 경계를 챙기는 쪽이 중요하다." },
  ] },
  algorithm: { title: "AZ-305와 AZ-400 중 경로 고르기", input: ["지원 공고", "현재 Azure 관리 경험", "현재 개발·파이프라인 경험", "자격 선행 조건"], steps: [
    { code: "책임_동사 = 공고에서_설계와_전달_동사를_센다()", note: "recommend·design 무리와 pipeline·release 무리를 따로 센다." },
    { code: "if 설계_동사_우세: AZ_104_준비도를_확인한다()", note: "Expert 자격의 선행 자격과 관리 실무를 본다." },
    { code: "if 전달_동사_우세: 관리_또는_개발_강점을_확인한다()", note: "GitHub와 Azure DevOps 실습의 빈칸도 함께 본다." },
    { code: "폐지_시험은_현행_후보에서_제외한다()", note: "AZ-204 기술 자료는 참고로만 남긴다." },
    { code: "대표_실습에_복구·단계_배포·관측을_함께_넣는다()", note: "두 역할이 만나는 결과가 드러난다." },
  ], output: "현행 시험 경로 + 선행 조건 + 포트폴리오 실습", repeatUntil: "공식 가이드 변경일이나 목표 직무가 바뀌면 다시 확인한다." },
  examScope: { title: "AZ-305와 AZ-400 공식 영역", asOf: "AZ-305: April 17, 2026 · AZ-400: July 27, 2026", domains: [
    { name: "AZ-305 · Identity/Governance/Monitoring", weight: "25–30%", focus: "인증·권한·비밀, 거버넌스, 관측 구조를 추천한다." },
    { name: "AZ-305 · Data/Continuity/Infrastructure", weight: "70–75%", focus: "저장 20~25%, 연속성 15~20%, 인프라 30~35%를 설계한다." },
    { name: "AZ-400 · Build and release pipelines", weight: "50–55%", focus: "패키지·시험·배포·환경·릴리스의 자동화를 설계하고 구현한다." },
    { name: "AZ-400 · Process/Source/Security/Instrumentation", weight: "45–50%", focus: "흐름과 소통, 소스 전략, 보안·규정, 관측 피드백을 잇는다." },
  ] },
  sources: [
    { source: "Microsoft Learn · AZ-305 Study Guide", excerpt: "Design infrastructure solutions", application: "서비스 구현보다 요구를 신원·데이터·연속성·인프라 권고로 바꾸는 설계 경로의 근거로 쓴다.", citation: "Microsoft Learn, Study guide for Exam AZ-305", href: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-305", note: "AZ-305의 대상 역할, 최신 영역 비중, 설계 과제를 밝힌 공식 가이드다." },
    { source: "Microsoft Learn · AZ-400 Study Guide", excerpt: "build and release pipelines", application: "파이프라인에 절반 이상의 우선순위를 두되 프로세스·소스·보안·관측도 함께 준비하는 근거로 쓴다.", citation: "Microsoft Learn, Study guide for Exam AZ-400", href: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-400", note: "AZ-400의 대상 역할과 2026년 7월 기준 영역 비중을 밝힌 공식 가이드다." },
  ],
  review: [
    "AZ-305와 AZ-400은 같은 서비스 변경을 어느 지점에서 다르게 볼까? (답: 2절)",
    "Solutions Architect Expert에 AZ-104 계열 자격이 필요한 이유와 공식 조건은 무엇일까? (답: 4·6절)",
    "AZ-204 강의를 기술 참고로는 써도 현행 자격 경로로는 쓸 수 없는 이유는 무엇일까? (답: 1·10절)",
  ],
};

export const azureAi200Data: CloudCertificationArticleData = {
  engineeringDepth: azureAi200Depth,
  sections: [
    { id: "overview", level: "S", title: "1. 모델은 답했는데 사용자는 40초 동안 빈 화면을 봤다", bridge: "AI 호출 한 번은 성공했는데 백엔드 전체는 실패한 셈이다. 그렇다면 요청 하나는 실행·자료·비동기 작업·운영 신호를 어떤 길로 지날까?", paragraphs: [
      "(가정) 모델 API는 3초 만에 답했는데, 애플리케이션이 벡터 검색 재시도와 긴 후처리를 같은 요청 안에서 기다리다가 40초 뒤 timeout이 났다. 비밀은 이미지에 들어 있었고 어느 구간이 느렸는지 보여 줄 trace도 없었다.",
      "이 사건은 모델 호출법만 알아서는 고칠 수 없다. 컨테이너가 요청을 받아 자료를 찾고 오래 걸리는 일은 메시지로 넘겨야 하며, 비밀·설정·권한과 분산 추적까지 붙여 끝까지 운영해야 하니 살펴볼 경로가 훨씬 넓다.",
    ] },
    { id: "black-box", level: "B", title: "2. 요청 하나가 지나는 네 구간", bridge: "시험의 네 영역이 요청 하나에 묶였다. 이제 요청 100건을 넣으면 각 부품이 얼마씩 맡는지 보자.", paragraphs: [
      "사용자 요청은 App Service·Container Apps·AKS 같은 실행 환경에 들어온다. 애플리케이션은 Cosmos DB나 PostgreSQL에서 자료와 벡터를 찾고 Redis 캐시를 확인하며, 오래 걸리는 일은 Service Bus나 Event Grid로 넘긴다.",
      "사건에 반응하는 자리에는 Functions가 있고, 비밀과 설정은 Key Vault와 App Configuration이 나눠 관리한다. 여기에 OpenTelemetry 추적과 로그·지표를 함께 남기면 어느 경계에서 늦었거나 실패했는지 찾을 수 있다.",
    ] },
    { id: "case", level: "0", title: "3. 분당 100건은 어디로 갈까", bridge: "한 요청이 지나는 길 전체를 훑었으니, 작은 숫자를 놓고 병목과 운영 판단을 고정해 보자.", paragraphs: [
      "(가정) 문서 검색 API에 분당 100건이 들어온다. 60건은 Redis에서 바로 찾고 나머지 40건은 PostgreSQL의 pgvector나 Cosmos DB 벡터 검색으로 보내는데, 이 40건 가운데 문서 갱신 5건은 큐에 넣어 응답 경로에서 떼어 낸다.",
      "캐시에서 60건이 맞았다는 것만으로는 성공이라 말할 수 없다. 벡터 검색 40건의 지연, 큐 5건의 재시도와 실패 보관, 전체 요청의 추적 연결, 비밀 노출 여부까지 같은 실행 기록에서 확인해야 한다.",
    ] },
    { id: "picture", level: "1", title: "4. 제품명보다 막힌 칸으로 고르기", bridge: "숫자 사례가 네 갈래로 나뉘었다. 그런데 비슷해 보이는 서비스는 어떤 신호로 가를까?", paragraphs: [
      "HTTP 요청을 오래 붙잡지 않으면서 작업을 확실히 보관해야 한다면 메시지 큐를 본다. 사건을 여러 구독자에게 알리고 필터링·재시도까지 해야 하면 이벤트 전달 쪽이고, 사건에 맞춰 짧은 계산을 돌릴 때는 Functions가 후보에 오른다.",
      "벡터 검색 역시 제품 이름만 보고 고르지 않는다. 기존 거래 자료·질의·일관성 요구, 인덱스와 비용 단위, 연결 수와 지연을 먼저 적어 놓고, 그 조건으로 Cosmos DB·PostgreSQL·Redis가 맡을 역할을 좁힌다.",
    ] },
    { id: "need", level: "2", title: "5. 기능은 맞는데 서비스가 깨지는 이유", bridge: "서비스를 고르는 기준까지 섰다. 자격 범위는 왜 보안·관측·문제 해결까지 뻗어 있을까?", paragraphs: [
      "컨테이너가 떠 있더라도 환경 변수와 비밀이 섞여 있으면 교체와 권한 관리가 어렵다. 큐를 두었어도 중복 처리 규칙과 배달 못 한 메시지의 보관 규칙이 없으면, 주문 같은 작업이 사라지거나 두 번 실행될 수 있다.",
      "로그를 아무리 많이 모아도 한 요청의 실행·검색·큐 처리를 이어 보지 못하면 첫 실패를 찾기 어렵다. 그래서 관리 ID·Key Vault, 재시도·죽은 편지 큐, OpenTelemetry trace ID와 KQL 조회를 한 경로에 붙인다.",
    ] },
    { id: "names", level: "3", title: "6. 자격 이름과 네 공식 영역", bridge: "이름 없이 그렸던 요청 경로에 Microsoft가 쓰는 시험 영역과 서비스 이름이 붙었다.", paragraphs: [
      "현행 자격 이름은 Microsoft Certified: Azure AI Cloud Developer Associate, 시험은 AI-200이다. 2026년 10월 7일 기준 비중은 컨테이너 솔루션 20~25%, Azure 데이터 서비스를 쓴 AI 솔루션 30~35%, Azure 서비스 연결·사용 20~25%, 보안·관측·문제 해결 20~25%다.",
      "영역마다 들어가는 서비스도 정해져 있다. 컨테이너에는 ACR·App Service·Container Apps·AKS, 데이터에는 Cosmos DB·PostgreSQL·Azure Managed Redis, 연결에는 Service Bus·Event Grid·Functions, 운영에는 Key Vault·App Configuration·OpenTelemetry·KQL이 속한다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 첫 실패 관문을 찾는 순서", bridge: "공식 이름이 붙은 요청 경로 위에서라면, 시험 보기를 풀 때나 실무 장애를 볼 때나 같은 진단 순서를 쓸 수 있다.", paragraphs: [
      "먼저 배포된 컨테이너 revision과 환경 설정부터 확인한다. 관리 ID에는 비밀과 데이터에 필요한 권한만 남기고, 캐시 miss가 난 뒤의 벡터 질의는 지연과 비용 단위를 확인한다.",
      "오래 걸리는 작업은 큐에 넣고 메시지 ID로 중복을 막은 다음, trace ID로 입구부터 데이터·큐까지 이어 살핀다. 실패한 메시지는 죽은 편지 큐와 로그를 보며 원인을 바로잡고 다시 처리한다.",
    ] },
    { id: "source", level: "5", title: "8. 공식 가이드가 전제하는 경험", bridge: "진단 절차가 갖춰졌으니, 현재 가이드가 실제로 요구하는 선수 능력과 세부 과제에 맞춰 보자.", paragraphs: [
      "공식 가이드가 요구하는 경험은 Azure 및 외부 SDK, 데이터 관리, 관측과 문제 해결, 메시징과 이벤트, 벡터 데이터베이스, Python, 컨테이너 애플리케이션이다. 모델 API를 부르는 튜토리얼 하나만으로는 이 범위를 덮지 못한다.",
      "자료 쪽 구현 항목도 구체적이다. Cosmos DB의 RU·인덱스·일관성·change feed, PostgreSQL의 스키마·pgvector·연결 최적화, Redis의 만료·무효화와 벡터 인덱스까지 밝혀 두었다.",
    ] },
    { id: "comparison", level: "6", title: "9. 폐지된 AZ-204와 무엇이 다른가", bridge: "현재 시험이 어디까지 묻는지 확인했다. 남은 일은 오래된 개발 강의와 현행 경로가 겹치는 곳과 갈리는 곳을 나누는 것이다.", paragraphs: [
      "AZ-204 자료에서 배운 Functions·App Service·Cosmos DB·Key Vault·메시징은 여전히 기초 기술로 쓸 수 있다. 다만 AI-200은 컨테이너 운영과 벡터 검색, AI 자료 경로를 더 분명하게 중심에 놓는다.",
      "따라서 AZ-204 강의를 끝냈다는 이유만으로 AI-200 준비가 끝난 것은 아니다. 공식 가이드의 네 영역마다 직접 만든 산출물과 실패 복구 기록이 있는지 다시 확인한다.",
    ] },
    { id: "limits", level: "7", title: "10. 작은 AI 백엔드의 실패 기록 남기기", bridge: "현행 경로와 오래된 자료의 경계가 정해졌다. 취업 포트폴리오에는 최소한 어떤 증거를 남기면 될까?", paragraphs: [
      "분당 100건 사례를 Container Apps나 AKS에 배포하고 Redis 캐시·벡터 검색·Service Bus·Key Vault·OpenTelemetry를 한 요청에 연결한다. 그런 다음 비밀 권한 제거, 잘못된 인덱스, 죽은 편지 메시지 같은 장애를 주입해 복구 전후의 지연과 로그를 남긴다.",
      "시험 범위는 바뀔 수 있고 Preview 기능도 널리 쓰이면 나올 수 있다. 접수 직전에는 공식 가이드의 변경일과 언어별 갱신 차이를 확인하고, 실습 비용과 자원 삭제 절차도 적어 둔다.",
    ] },
  ],
  overviewFlow: { title: "AI 요청 한 건의 Azure 백엔드 경로", steps: [
    { actor: "실행", movement: "컨테이너가 요청을 받고 관리 ID로 설정과 비밀을 읽는다.", receives: "인증된 요청" },
    { actor: "자료와 사건", movement: "캐시·벡터 저장소를 조회한 뒤 느린 일은 큐로 넘긴다.", receives: "검색 결과와 작업 ID" },
    { actor: "운영", movement: "추적·로그·지표로 첫 실패를 찾아 안전하게 다시 처리한다.", receives: "복구 가능한 실행 기록" },
  ] },
  numericCase: { title: "분당 요청 100건의 처리 장부", steps: [
    { label: "전체 요청", value: "100건/분", detail: "컨테이너 입구" },
    { label: "캐시 적중", value: "60건", detail: "Redis에서 바로 응답" },
    { label: "벡터 조회", value: "40건", detail: "Cosmos DB 또는 PostgreSQL" },
    { label: "비동기 갱신", value: "5건", detail: "Service Bus로 분리" },
  ] },
  decision: { title: "AI-200 서비스 선택 신호", question: "지금 요청에서 막히는 것은 보관·배포·검색 가운데 어느 쪽일까?", options: [
    { signal: "오래 걸리는 갱신을 응답에서 분리해 실패 메시지를 보관한다.", choose: "Service Bus", why: "작업을 큐에 저장하고 재시도·죽은 편지 처리까지 운영한다." },
    { signal: "새 container image를 10% 요청에 먼저 내보낸 뒤 관찰한다.", choose: "Container Apps revision", why: "revision별로 트래픽과 환경 설정을 나눠 단계 배포한다." },
    { signal: "거래 자료와 embedding을 함께 질의하고 메타데이터로 거른다.", choose: "PostgreSQL + pgvector", why: "관계형 조건과 벡터 유사도 검색을 같은 자료 모델에서 다룬다." },
  ] },
  terms: { title: "AI-200 백엔드의 세 핵심 이름", items: [
    { term: "컨테이너 revision", description: "코드와 설정이 고정된 배포 버전을 따로 실행하고 트래픽을 나눌 수 있는 단위다.", example: "새 버전에 요청 10%만 보내 오류율을 확인한다.", boundary: "데이터 스키마와 외부 서비스까지 자동으로 이전하는 단위는 아니다." },
    { term: "벡터 검색 경로", description: "질문을 embedding으로 바꾸고 인덱스에서 가까운 자료를 찾아 메타데이터 조건과 함께 반환하는 흐름이다.", example: "40건의 cache miss를 문서 종류로 거른 뒤 유사도 순으로 찾는다.", boundary: "벡터가 가깝다고 사실에 맞는 답이나 접근 권한이 자동으로 보장되지는 않는다." },
    { term: "운영 가능성 고리", description: "추적·로그·지표로 실패를 찾고, 구성·코드·메시지를 고친 뒤 같은 요청으로 다시 확인하는 과정이다.", example: "trace ID로 늦은 벡터 질의를 찾아 인덱스를 고친 뒤 지연을 비교한다.", boundary: "관측 자료를 모으기만 해서는 경보 기준과 복구 절차가 생기지 않는다." },
  ] },
  algorithm: { title: "AI 검색 요청 한 건의 진단", input: ["배포 revision", "관리 ID", "요청 100건/분", "캐시·벡터 저장소", "작업 큐", "trace ID"], steps: [
    { code: "revision과_환경_설정을_확인한다()", note: "어느 코드와 설정이 요청을 받았는지 고정한다." },
    { code: "관리_ID의_비밀·데이터_권한을_확인한다()", note: "키 파일보다 실제 주체와 최소 권한을 본다." },
    { code: "if 캐시_miss: 벡터_질의의_인덱스·RU·지연을_기록한다()", note: "40건의 자료 경로는 따로 측정한다." },
    { code: "if 긴_작업: Service_Bus에_작업_ID와_함께_넣는다()", note: "응답 시간과 갱신 시간을 떼어 놓고 중복을 막는다." },
    { code: "trace_ID로_실행·자료·큐_구간을_잇는다()", note: "첫 실패와 가장 긴 구간이 여기서 드러난다." },
    { code: "최소_수정_뒤_같은_100건을_다시_보낸다()", note: "복구 전후의 지연·실패·비용을 비교한다." },
  ], output: "첫 실패 관문 + 최소 수정 + 복구 전후 운영 기록", repeatUntil: "오류·지연·죽은 편지 메시지가 목표 안에 들고 비밀 노출이 없을 때까지 반복한다." },
  examScope: { title: "AI-200 공식 영역", asOf: "Skills measured as of October 7, 2026 · page updated October 15, 2026", domains: [
    { name: "Develop containerized solutions", weight: "20–25%", focus: "ACR image와 App Service·Container Apps·AKS 배포, 확장과 문제 해결을 다룬다." },
    { name: "Develop AI solutions using data services", weight: "30–35%", focus: "Cosmos DB·PostgreSQL·Redis의 질의·인덱스·벡터 검색과 성능을 다룬다." },
    { name: "Connect to and consume Azure services", weight: "20–25%", focus: "Service Bus·Event Grid의 사건 흐름과 Azure Functions를 구현한다." },
    { name: "Secure, monitor, troubleshoot", weight: "20–25%", focus: "Key Vault·App Configuration, OpenTelemetry와 KQL로 보호하고 진단한다." },
  ] },
  sources: [
    { source: "Microsoft Learn · AI-200 Study Guide", excerpt: "Develop AI solutions by using Azure data management services", application: "네 영역의 비중과 컨테이너·벡터 자료·메시징·보안·관측 세부 항목을 학습표에 그대로 대응해 본다.", citation: "Microsoft Learn, Study guide for Exam AI-200", href: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-200", note: "AI-200의 대상 역할, 합격 기준과 2026년 10월 7일 기준 기술 범위를 밝힌 공식 가이드다." },
    { source: "Microsoft Learn · Azure AI Cloud Developer Associate", excerpt: "back-end services, scalable architectures, and the full development lifecycle", application: "포트폴리오를 모델 호출 한 부분에 그치지 않고 요구·개발·배포·보안·관측까지 이어지게 만드는 근거가 된다.", citation: "Microsoft Learn, Azure AI Cloud Developer Associate", href: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-cloud-developer-associate/", note: "현행 자격 이름, 역할, 시험 시간·언어와 공식 AI-200 연결을 안내하는 자격 페이지다." },
  ],
  review: [
    "모델 API 사용법만으로는 AI-200을 준비할 수 없는 이유는 무엇일까? (답: 1·8절)",
    "분당 100건 중 캐시 miss 40건과 갱신 5건은 각각 어떤 다른 경로를 지날까? (답: 3·7절)",
    "AZ-204 자료를 재사용하더라도 AI-200 범위를 다시 확인해야 하는 이유는 무엇일까? (답: 9절)",
  ],
};
