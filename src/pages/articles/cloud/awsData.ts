import type { CloudCertificationArticleData } from "./CloudCertificationArticle";
import {
  awsClfDepth,
  awsDeveloperCloudOpsDepth,
  awsSaaDepth,
} from "./cloudEngineeringDepth";

export const awsClfData: CloudCertificationArticleData = {
  engineeringDepth: awsClfDepth,
  sections: [
    { id: "overview", level: "S", title: "1. 서비스 이름은 알았는데 책임자를 반대로 골랐다", bridge: "외운 이름이 상황 판단으로 이어지지 않았다. 그래서 고객 요청 하나를 놓고 책임과 역할부터 나눈다.", paragraphs: [
      "(가정) 모의 문제에서 저장 서비스 이름은 정확히 떠올리고도, 공개된 객체의 접근 정책을 공급자가 고쳐야 한다는 보기를 골랐다. 하드웨어 보안은 누구 몫이고 고객이 만든 데이터·권한 설정은 누구 몫인지 가르지 못한 탓이다.",
      "CLF-C02의 서비스가 유난히 많아 보이는 것도 같은 까닭이다. 모든 이름을 같은 깊이로 외우기보다, 요청 하나가 실행·저장·네트워크를 거쳐 비용과 지원까지 가는 동안 단계마다 누가 무엇을 정하는지 먼저 그려야 한다.",
    ] },
    { id: "black-box", level: "B", title: "2. 문제 문장에 숨은 요구·책임·서비스 범주·비용 단서", bridge: "시험 문제를 네 단서로 쪼개 봤다. 다음은 65문항에 시간을 어떻게 나눌지 숫자로 잡을 차례다.", paragraphs: [
      "‘누가 패치하는가’라고 물으면 공유 책임을, ‘사용량이 갑자기 늘어난다’고 하면 탄력성을 떠올린다. ‘파일을 키로 저장한다’는 객체 저장의 단서이고 ‘예산을 넘기기 전에 알린다’는 비용 관리의 단서다. 제품명보다 이 역할이 먼저다.",
      "그런 다음 같은 역할의 서비스 가운데 관리 범위와 사용 사례가 맞는 것을 고른다. 보안 탐지 서비스와 방화벽, 비용 계산기와 실제 비용 분석 도구는 비슷해 보여도 쓰는 시점과 받는 입력이 다르다.",
    ] },
    { id: "case", level: "0", title: "3. 90분에 65문항, 한 문항에 약 83초", bridge: "시험 시간을 셈해 봤으니, 이제 문항 수와 영역 비중이 공부 순서를 어떻게 정하는지 볼 차례다.", paragraphs: [
      "공식 안내를 보면 CLF-C02에는 점수에 반영되는 50문항과 반영되지 않는 15문항이 섞여 있다. 90분이면 5,400초이니 65로 나눠 한 문항에 평균 약 83초를 쓸 수 있는데, 어느 문항이 미채점인지는 알 길이 없다.",
      "그러니 모든 문항을 같은 태도로 푼다. 1차에서는 역할 단서가 선명한 문제부터 확정하고, 긴 문장을 읽고도 선택지 두 개로 좁히지 못하면 표시만 해 두고 넘어갔다가 마지막에 돌아온다.",
    ] },
    { id: "picture", level: "1", title: "4. 네 시험 영역을 한 회사의 도입 순서로", bridge: "문항을 넘기는 속도는 잡았다. 이번에는 공부할 네 영역을 따로 노는 목록이 아니라 도입 흐름 하나로 잇는다.", paragraphs: [
      "회사는 클라우드가 어떤 가치를 주고 왜 옮겨야 하는지부터 따진다. 그다음에야 계정·데이터와 규정의 책임을 정하고 실행·저장·네트워크 서비스를 조합하며, 마지막에는 사용량과 청구, 지원 경로를 운영하게 된다.",
      "이 순서를 따라가면 Well-Architected, 공유 책임, 리전과 가용 영역, EC2·Lambda·S3·RDS·VPC, 비용 도구와 Support가 모두 한 그림 안에 놓인다.",
    ] },
    { id: "need", level: "2", title: "5. 비슷한 서비스는 무엇을 받고 언제 쓰는가", bridge: "네 영역이 한 흐름으로 이어졌다. 남은 일은 오답을 만드는 가까운 서비스끼리 가르는 것이다.", paragraphs: [
      "AWS Pricing Calculator는 배포 전에 예상 구성을 넣어 비용을 추정하는 도구다. 이미 생긴 비용과 사용 추세를 분석할 때는 Cost Explorer를 쓰고, 정한 한도에 가까워지면 알려 주는 일은 Budgets가 맡는다. 셋은 입력 시점이 서로 다르다.",
      "CloudWatch는 지표·로그·경보로 워크로드를 관측한다. 계정에서 누가 어떤 API 작업을 했는지는 CloudTrail에 남는다. 이름에 똑같이 Cloud가 붙었어도 답하는 질문이 다른 것이다.",
    ] },
    { id: "names", level: "3", title: "6. 네 영역과 대표 서비스의 이름", bridge: "역할과 시점을 먼저 본 뒤에야 공식 영역 이름과 꼭 구분해야 할 서비스군을 붙였다.", paragraphs: [
      "공식 영역은 클라우드 개념 24%, 보안과 규정 준수 30%, 클라우드 기술과 서비스 34%, 청구·요금·지원 12%다. 기술과 보안만 합쳐도 64%라서 이 두 영역을 마지막으로 미루지 않는다.",
      "서비스는 역할별로 묶는다. 실행은 EC2·Lambda·ECS, 저장은 S3·EBS·EFS, 데이터베이스는 RDS·DynamoDB이고, 네트워크에는 VPC·Route 53·CloudFront, 보안에는 IAM·KMS·Shield·WAF, 관측과 감사에는 CloudWatch·CloudTrail이 들어간다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 역할 단서에서 정답까지, 한 문제를 좁혀 보면", bridge: "시험 지도 위에서 배포 전 월 비용을 알고 싶다는 문제 하나를 끝까지 판정해 봤다.", paragraphs: [
      "눈여겨볼 말은 ‘배포 전’과 ‘예상한다’다. 아직 사용 기록이 없으니 과거 추세를 보는 도구는 먼저 탈락하고, 사용량과 구성을 입력해 추정하는 도구가 남는다.",
      "고른 뒤에는 다른 보기가 왜 틀렸는지도 한 줄씩 적어 둔다. Cost Explorer는 실제 기록을 분석하고, Budgets는 한도를 경보하며, Billing 콘솔은 청구를 확인하는 곳이라는 차이를 남기면 된다.",
    ] },
    { id: "source", level: "5", title: "8. 공식 가이드의 기준은 영역 비중과 과제 문장", bridge: "문제 푸는 절차에 이어, AWS가 공개한 실제 범위와 공부표를 맞춰 봤다.", paragraphs: [
      "공식 가이드는 네 영역의 비중과 과제마다 알아야 할 지식·기술을 제시한다. 서비스 목록의 순서나 위치가 중요도를 뜻하지 않는다고도 밝히고 있어서, 목록 위에서부터 차례로 외우는 방법에는 근거가 없다.",
      "기술과 개념 목록은 전부를 담은 것이 아니고 바뀔 수 있다. 접수하기 전에 최신 PDF와 범위 내·범위 밖 서비스 목록을 다시 확인한다.",
    ] },
    { id: "comparison", level: "6", title: "9. 자주 틀리는 쌍은 한 문장 선택 규칙으로", bridge: "공식 범위가 어떤 성격인지 확인했으니 마지막 복습에서 비교할 핵심 쌍을 모았다.", paragraphs: [
      "리전은 지리적으로 배치하는 단위이고, 가용 영역은 한 리전 안에서 장애를 분리하는 단위다. 저장소로 넘어가면 S3는 객체, EBS는 한 실행 자원에 붙는 블록, EFS는 공유 파일을 맡는다.",
      "Security Group은 자원 경계의 상태 기반 규칙이라, 들어온 요청을 기억해 두었다가 그 응답은 규칙을 다시 묻지 않고 내보낸다. 서브넷 경계의 Network ACL은 요청을 기억하지 않는 양방향 규칙이어서 들어오는 규칙과 나가는 규칙을 각각 맞춰야 응답까지 통과한다.",
      "Reserved Instances와 Savings Plans는 적용 대상과 유연성을 따로 확인하고, Spot은 중단될 수 있음을 받아들이는 작업에 쓴다. 가격을 깎아 준다는 공통점만으로 같은 답이라 여기지 않는다.",
    ] },
    { id: "limits", level: "7", title: "10. 덤프 암기 대신 공식 연습과 오답 규칙", bridge: "비교 규칙까지 손에 넣었다면 시험 직전에 무엇을 반복하고 무엇을 믿지 않을지가 남는다.", paragraphs: [
      "실제 시험 문항을 빼냈다는 덤프는 최신인지, 정확한지 검증하기 어려운 데다 개념의 빈틈까지 가린다. 범위는 AWS 공식 연습 자료와 가이드의 과제 문장으로 확인하고, 틀린 이유는 역할·시점·책임의 규칙으로 고쳐 둔다.",
      "합격선은 환산 점수 700이고 영역마다 따로 통과할 필요는 없다. 그렇다고 비중이 낮은 영역을 버릴 일은 아니어서, 큰 영역을 먼저 끝내되 작은 영역의 확실한 기본 문제도 놓치지 않는다.",
    ] },
  ],
  overviewFlow: { title: "한 회사가 AWS를 쓰고 운영하는 순서", steps: [
    { actor: "도입 이유", movement: "탄력성·민첩성·고가용성과 이전 방식을 판단한다.", receives: "클라우드 개념 24%" },
    { actor: "보호와 구축", movement: "책임을 나누고 실행·저장·망 서비스를 고른다.", receives: "보안 30% + 기술 34%" },
    { actor: "비용과 지원", movement: "예상·실제·경보를 나누고 지원 경로를 고른다.", receives: "청구·요금·지원 12%" },
  ] },
  numericCase: { title: "CLF-C02 시간 장부", steps: [
    { label: "전체", value: "65문항", detail: "50 scored + 15 unscored" },
    { label: "시간", value: "90분", detail: "5,400초" },
    { label: "평균", value: "약 83초", detail: "문항당 5,400 ÷ 65" },
  ] },
  decision: { title: "CLF에서 자주 갈리는 역할", question: "문제가 묻는 시점과 입력 자료는 무엇일까?", options: [
    { signal: "배포 전에 구성과 사용량으로 월 비용을 추정한다.", choose: "AWS Pricing Calculator", why: "아직 실제 청구 기록이 없는 계획 단계다." },
    { signal: "지난 3개월 서비스별 비용 추세를 분석한다.", choose: "AWS Cost Explorer", why: "이미 생긴 비용과 사용 기록을 본다." },
    { signal: "월 100달러에 가까워지면 알림을 받는다.", choose: "AWS Budgets", why: "정한 임계와 실제·예상 비용을 비교해 알려 준다." },
  ] },
  terms: { title: "CLF 문제를 읽는 세 기준", items: [
    { term: "공유 책임", description: "보안하고 운영할 층을 서비스 종류에 따라 AWS와 고객이 나눠 맡는 원칙이다.", example: "EC2 운영체제 패치는 고객이, 물리 호스트는 AWS가 맡는다.", boundary: "고객에게 남는 설정과 데이터 책임은 서비스마다 다르다." },
    { term: "탄력성", description: "수요에 맞춰 자원을 늘리고 줄여 필요한 용량에 가깝게 맞추는 성질이다.", example: "점심 요청에 실행 자원을 2대에서 6대로 늘린다.", boundary: "고가용성이나 비용 절감까지 저절로 보장하지는 않는다." },
    { term: "사용량 기반 과금", description: "고른 서비스의 측정 단위와 사용량만큼 비용을 내는 방식이다.", example: "실행 시간·저장량·요청 수·전송량이 청구 항목이 된다.", boundary: "직접 장비를 두는 것보다 언제나 싸다는 뜻은 아니다." },
  ] },
  algorithm: { title: "CLF 선택지 좁히기", input: ["문제 문장", "요구 동사", "시점", "책임 주체"], steps: [
    { code: "동사 = 문제에서_요구한_행동을_표시한다()", note: "예상·분석·경보·보호·배포를 구분한다." },
    { code: "영역 = 개념 | 보안 | 기술 | 비용 중_하나로_분류", note: "서비스 후보군부터 줄인다." },
    { code: "역할이_다른_선택지를_지운다()", note: "같은 접두어보다 입력과 출력을 본다." },
    { code: "관리_책임과_시점을_대입한다()", note: "배포 전인지 운영 뒤인지 구분한다." },
    { code: "남은_보기의_경계를_한_문장으로_검증한다()", note: "다른 보기가 왜 틀렸는지도 말해 본다." },
  ], output: "정답 + 나머지 보기의 탈락 이유", repeatUntil: "공식 연습에서 틀린 문제를 역할 규칙으로 설명할 수 있을 때까지 반복한다." },
  examScope: { title: "CLF-C02 공식 영역", asOf: "AWS 공식 CLF-C02 Exam Guide, 2026년 10월 확인", domains: [
    { name: "Cloud Concepts", weight: "24%", focus: "가치, 설계 원칙, 이전, 클라우드 경제를 설명한다." },
    { name: "Security and Compliance", weight: "30%", focus: "공유 책임, 거버넌스, 접근 관리와 보안 자원을 구분한다." },
    { name: "Cloud Technology and Services", weight: "34%", focus: "배포·운영, 글로벌 인프라, 실행·저장·망·DB·분석 서비스의 역할을 고른다." },
    { name: "Billing, Pricing, and Support", weight: "12%", focus: "요금 모델, 예산·비용 도구와 기술 지원 자원을 구분한다." },
  ] },
  sources: [
    { source: "AWS · CLF-C02 Exam Guide", excerpt: "34% of scored content", application: "서비스 영역의 비중이 가장 크되 보안 30%와 함께 우선 공부한다는 판단의 근거다.", citation: "AWS Certified Cloud Practitioner Exam Guide (CLF-C02)", href: "https://docs.aws.amazon.com/pdfs/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.pdf", note: "문항 구성, 합격 점수와 네 영역 비중을 밝힌 AWS 공식 PDF다." },
    { source: "AWS · CLF-C02 Technologies and Concepts", excerpt: "non-exhaustive and is subject to change", application: "서비스 목록을 고정된 출제 문제표로 여기지 않고, 최신 가이드와 역할 이해를 함께 확인한다.", citation: "AWS, CLF-C02 Technologies and Concepts", href: "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-technologies-concepts.html", note: "시험에 나올 수 있는 기술과 개념을 제시하되, 전부를 담은 것은 아니라고 밝히는 공식 목록이다." },
  ],
  review: [
    "Pricing Calculator·Cost Explorer·Budgets를 시점으로 가르면 어떻게 될까? (답: 5·7절)",
    "기술과 보안 영역을 함께 먼저 공부하는 이유는 무엇일까? (답: 6절)",
    "서비스 목록을 위에서부터 외우는 데 공식 근거가 없는 까닭은? (답: 8절)",
  ],
};

export const awsSaaData: CloudCertificationArticleData = {
  engineeringDepth: awsSaaDepth,
  sections: [
    { id: "overview", level: "S", title: "1. 가장 화려한 구조가 ‘최소 운영’ 조건에서 탈락했다", bridge: "기술로는 가능해도 문제에 붙은 수식어를 채우지 못한 셈이다. 그래서 요구를 네 축과 실패 범위로 바꾸는 일부터 시작한다.", paragraphs: [
      "(가정) 쇼핑몰을 두 지역에 분산하고 여러 데이터 계층을 붙인 보기를 골랐다. 장애에는 강해 보였지만, 문제는 한 지역 안의 건물 장애만 견디면서 운영 인력과 비용을 최소화하라고 했다. 서비스를 더 얹은 것이 오히려 오답이 됐다.",
      "설계 문제에서는 가능한 구조와 가장 맞는 구조를 구분해야 한다. 보안·복원력·성능·비용 조건을 빠짐없이 숫자와 실패 범위로 바꾼 뒤, 조건을 만족하지 못하는 후보부터 지워 나간다.",
    ] },
    { id: "black-box", level: "B", title: "2. 요구를 네 축과 실패 범위로 바꾸기", bridge: "문장에 붙은 수식어 하나가 선택을 바꾼다. 이제 작은 쇼핑몰의 수치로 설계 제약을 고정해 보자.", paragraphs: [
      "먼저 누가 무엇에 접근하는지, 어떤 장애를 견뎌야 하는지, 지연과 처리량은 얼마인지, 수요 모양과 예산은 어떤지 적는다. 데이터 손실과 중단 시간도 따로 표시해 둔다.",
      "그다음에는 정적 콘텐츠, 상태 없는 API, 주문 데이터, 비동기 작업을 나눈다. 부품마다 관리형 서비스를 우선 검토하되, 연결 지점에서는 권한과 장애가 어디로 번지는지도 본다.",
    ] },
    { id: "case", level: "0", title: "3. 평소 100·피크 1천 요청, 손실 목표 15분", bridge: "요구가 숫자가 됐다. 그렇다면 큰 서버 한 대는 왜 답에서 밀릴까?", paragraphs: [
      "(가정) 쇼핑몰은 평소 초당 100건, 행사 때 1천 건을 받고 정적 파일은 500GB다. 주문은 최대 15분치까지만 잃어도 되고(RPO, 복구 시점 목표 15분), 60분 안에 복구해야 한다(RTO, 복구 시간 목표 60분). 운영 인원은 두 명이다.",
      "큰 서버 한 대에 로컬 데이터베이스를 얹으면 평소에는 단순하지만 서버나 장소 하나의 장애가 곧 전체 중단이다. 행사가 끝나도 큰 용량 비용이 남는 데다 패치·백업·전환까지 두 명이 모두 떠안아야 한다.",
    ] },
    { id: "picture", level: "1", title: "4. 요청 경로와 실패 경계를 한 그림에", bridge: "서버 한 대의 병목은 확인했다. 남은 일은 사용자 요청과 비동기 작업을 갈라놓는 것이다.", paragraphs: [
      "정적 파일은 사용자 가까이의 엣지 캐시에서 내보내고, 동적 요청은 부하 분산 장치를 거쳐 둘 이상의 장애 단위에 있는 상태 없는 앱으로 보낸다. 주문 데이터는 관리형 다중 장소 데이터베이스에 둔다.",
      "메일·이미지 처리처럼 당장 끝나지 않아도 되는 작업은 큐에 넣어 요청과 분리한다. 그러면 작업자가 잠시 느려져도 앞 요청까지 함께 쓰러지지 않고, 실패한 항목은 다시 처리할 수 있다.",
    ] },
    { id: "need", level: "2", title: "5. 결합을 줄인 대가: 새 지연과 중복", bridge: "큐는 요청과 작업을 떼어 놓았다. 그 선택에서 치르는 대가까지 같은 사례로 확인한 셈이다.", paragraphs: [
      "큐는 짧은 트래픽 폭증을 쌓아 두고 작업자에게 처리할 시간을 벌어 주는 대신 장애를 흡수한다. 하지만 메시지가 늦거나 두 번 전달될 수 있으므로, 같은 입력을 다시 받아도 결과가 망가지지 않게 작업을 만들어야 한다.",
      "캐시도 원본의 부하와 지연을 줄여 주지만 오래된 값을 보여 줄 수 있다. 그래서 데이터가 얼마나 자주 바뀌는지, 오래된 값을 얼마 동안 허용할지에 맞춰 만료와 무효화 방식을 정한다.",
    ] },
    { id: "names", level: "3", title: "6. 설계 부품에 AWS 이름 붙이기", bridge: "역할과 대가를 먼저 본 뒤에 이름을 붙였다. 시험에서 자주 조합되는 서비스들이다.", paragraphs: [
      "정적 객체는 S3, 엣지 전달은 CloudFront, 이름 해석은 Route 53, 부하 분산은 ELB, 가상 서버 확장은 EC2 Auto Scaling이 맡을 수 있다. 컨테이너 쪽 후보는 ECS·EKS이고 함수는 Lambda다.",
      "관계형 데이터는 RDS·Aurora, 키값은 DynamoDB, 캐시는 ElastiCache를 놓고 비교하며 큐에는 SQS, 알림 배포에는 SNS가 올라온다. 키 관리는 KMS, 비밀의 수명 관리는 Secrets Manager, 접근 정책은 IAM의 몫이다.",
    ] },
    { id: "mechanism", level: "4", title: "7. SAA 문제는 제약표와 탈락표로 푼다", bridge: "서비스 이름이 역할에 연결됐으니, 행사 쇼핑몰의 보기를 차례로 줄일 수 있다.", paragraphs: [
      "문제가 명시한 요구를 네 축으로 적고, ‘운영 인원 두 명’이나 ‘행사 뒤 축소’처럼 숨은 운영 조건도 함께 표시한다. 요구 하나라도 못 맞추는 보기는 먼저 탈락이다.",
      "남은 보기끼리는 관리 범위와 전체 비용을 비교한다. 답을 고른 뒤에도 단일 장애점, 데이터 복구, 최소 권한은 마지막으로 다시 확인한다.",
    ] },
    { id: "source", level: "5", title: "8. 공식 영역 넷: 보안·복원력·성능·비용", bridge: "풀이 절차가 섰다. 학습 시간은 AWS가 공개한 비중에 맞춰 나눈다.", paragraphs: [
      "SAA-C03은 안전한 구조 30%, 복원력 있는 구조 26%, 고성능 구조 24%, 비용 최적화 구조 20%로 나뉜다. 합치면 100%인데, 한 영역만 따로 통과하는 방식은 아니다.",
      "공식 가이드는 목표 후보를 설명하면서 1년 정도의 AWS 설계 경험을 든다. 경험이 적다면 서비스 비교표를 읽는 데서 멈추지 말고 콘솔이나 IaC로 요청 경로와 장애 전환을 직접 만들어 보자.",
    ] },
    { id: "comparison", level: "6", title: "9. 정답을 가르는 대표 비교축", bridge: "공식 영역까지 확인했다. 여기 모은 비교는 시험 직전에 같은 축으로 반복해 볼 것들이다.", paragraphs: [
      "다중 가용 영역은 같은 리전 안의 고가용성을 위한 것이고, 읽기 복제본은 주로 읽기 확장에 쓰면서 별도의 복구 선택지가 된다. 백업의 목적은 과거 시점 복구에, 복제의 목적은 현재 상태를 다른 곳에 유지하는 데에 크게 기운다. 사설 자원이 나가는 출구는 NAT Gateway, 들어오는 요청의 앞문은 Load Balancer다.",
      "SQS는 작업을 보관해 두고 소비자가 가져가게 하며, SNS는 한 메시지를 여러 구독자에게 밀어낸다. 순서 있는 스트림 처리에는 Kinesis가 맞는다. 셋 다 메시징이라고 해서 같은 문제에 쓰지는 않는다.",
    ] },
    { id: "limits", level: "7", title: "10. 그림만 외우지 말고 실패를 직접 넣어 보기", bridge: "대표 비교축까지 잡았다. 마지막으로 정한 것은 합격과 설명에 함께 남길 실습 기준이다.", paragraphs: [
      "정적 사이트만 만드는 실습으로는 부족하다. 두 가용 영역의 앱, 사설 데이터, 최소 권한, 경보를 코드로 만든 뒤 앱 하나를 내려 상태 검사가 그것을 제외하는지 확인한다. 큐 작업은 두 번 보내도 결과가 중복되지 않게 만든다.",
      "시험 문제가 가이드의 전체 목록을 그대로 되풀이하지는 않는다. 바뀌는 서비스 기능보다 요구 → 역할 → 제약 → 선택의 순서를 연습하고, 시험 전에는 최신 범위를 다시 확인해야 한다.",
    ] },
  ],
  overviewFlow: { title: "요구에서 설계 선택까지", steps: [
    { actor: "요구 분해", movement: "보안·복원력·성능·비용과 실패 범위를 숫자로 적는다.", receives: "탈락 조건" },
    { actor: "역할 조합", movement: "정적·동적·데이터·비동기 부품에 관리형 후보를 붙인다.", receives: "두세 개 구조 후보" },
    { actor: "교환 검증", movement: "운영 부담·단일 장애점·전체 비용으로 마지막 후보를 고른다.", receives: "선택 이유와 한계" },
  ] },
  numericCase: { title: "행사 쇼핑몰 요구", steps: [
    { label: "평소", value: "100 req/s", detail: "낮은 유휴 비용 필요" },
    { label: "행사", value: "1,000 req/s", detail: "10배 피크 확장" },
    { label: "데이터", value: "RPO 15분", detail: "주문 손실 상한" },
    { label: "복구", value: "RTO 60분", detail: "서비스 중단 상한" },
  ] },
  decision: { title: "비슷한 AWS 선택지 가르기", question: "문제의 핵심은 고가용성, 읽기 확장, 비동기 완충 가운데 무엇일까?", options: [
    { signal: "한 가용 영역이 고장 난 뒤에도 관계형 쓰기를 계속해야 한다.", choose: "다중 AZ 배포", why: "같은 리전의 독립 장애 단위에 동기식 대기 복구 경로를 둔다." },
    { signal: "읽기 요청이 쓰기보다 훨씬 많아 데이터베이스가 막힌다.", choose: "읽기 복제본", why: "읽기 부하를 분산하되 복제 지연과 전환 조건은 따로 확인한다." },
    { signal: "행사 때 후처리 작업이 순간적으로 10배 늘어난다.", choose: "큐 + 자동 확장 작업자", why: "앞 요청과 작업 속도를 분리하고 재시도를 흡수한다." },
  ] },
  terms: { title: "SAA 설계의 세 핵심 이름", items: [
    { term: "단일 장애점", description: "그 부품 하나가 멈추면 전체 기능이 함께 멈추는 지점이다.", example: "한 가용 영역에 앱 한 대와 로컬 DB만 둔 구조가 그렇다.", boundary: "복제본 수만 늘려서는 공통 설정 오류가 함께 퍼지는 일을 막지 못할 수 있다." },
    { term: "느슨한 결합", description: "한 부품이 느려지거나 고장 나도 다른 부품이 곧바로 함께 멈추지 않도록 경계를 두는 방식이다.", example: "주문 뒤의 메일 작업을 SQS에 넣어 요청과 분리한다.", boundary: "지연·중복·순서 처리라는 새 비용이 생긴다." },
    { term: "관리형 서비스", description: "패치·복제·확장 같은 운영 일부를 AWS가 맡는 서비스다.", example: "RDS 다중 AZ를 쓰면 데이터베이스 복구 운영이 줄어든다.", boundary: "데이터 모델·권한·복구 목표와 비용 책임은 고객에게 남는다." },
  ] },
  algorithm: { title: "SAA 사례 문제 풀이", input: ["문제 문장", "보안 요구", "RPO/RTO", "부하 모양", "운영·비용 조건"], steps: [
    { code: "필수_제약 = 문장의_숫자와_최상급을_표시한다()", note: "최소 운영·가장 저렴·즉시 같은 표현을 놓치지 않는다." },
    { code: "워크로드 = 정적 | 동적 | 데이터 | 비동기로_나눈다", note: "부품마다 맡는 역할을 갈라 둔다." },
    { code: "각_보기에서_필수_제약_위반을_먼저_찾는다()", note: "하나라도 어기면 탈락이다." },
    { code: "남은_보기의_운영_부담과_전체_비용을_비교한다()", note: "관리형 서비스에 드는 값과 전송·대기 비용까지 넣는다." },
    { code: "단일_장애점·최소_권한·복구_경로를_재검사한다()", note: "마지막으로 숨은 실패를 확인한다." },
  ], output: "요구를 모두 만족하는 구조 + 다른 보기의 탈락 이유", repeatUntil: "새 사례에서도 서비스명이 아니라 제약만으로 보기를 둘까지 줄일 수 있을 때까지 반복한다." },
  examScope: { title: "SAA-C03 공식 영역", asOf: "AWS 공식 SAA-C03 Exam Guide, 2026년 10월 확인", domains: [
    { name: "Design Secure Architectures", weight: "30%", focus: "접근, 워크로드, 데이터 보호를 설계한다." },
    { name: "Design Resilient Architectures", weight: "26%", focus: "느슨한 결합, 다중 계층, 복구 경로를 설계한다." },
    { name: "Design High-Performing Architectures", weight: "24%", focus: "저장·컴퓨팅·DB·망의 성능 요구에 맞는 자원을 고른다." },
    { name: "Design Cost-Optimized Architectures", weight: "20%", focus: "사용량과 운영 요구를 만족하는 비용 구조를 고른다." },
  ] },
  sources: [
    { source: "AWS · SAA-C03 Exam Guide", excerpt: "secure, resilient, high-performing, and cost-optimized", application: "모든 사례를 네 설계 축으로 분해하고, 한 축의 최고값만 보고 고르지 않는 기준으로 쓴다.", citation: "AWS Certified Solutions Architect – Associate Exam Guide (SAA-C03)", href: "https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03.html", note: "목표 역할, 문항 구성, 합격 점수와 네 영역 비중을 밝힌 AWS 공식 가이드다." },
    { source: "AWS Well-Architected Framework", excerpt: "stable and efficient systems", application: "기능 요구를 채운 뒤 운영·보안·안정성·성능·비용의 교환을 검토하는 설계 틀로 쓴다.", citation: "AWS, The pillars of the Well-Architected Framework", href: "https://docs.aws.amazon.com/wellarchitected/2025-02-25/framework/the-pillars-of-the-framework.html", note: "SAA 설계 판단의 바탕이 되는 AWS 공식 아키텍처 원칙이다." },
  ],
  review: [
    "SAA 문제에서 기술로는 가능한 보기가 최선의 보기와 다른 이유는 무엇일까? (답: 1·7절)",
    "큐가 피크를 흡수하면서 새로 만드는 비용은 무엇일까? (답: 5절)",
    "다중 AZ와 읽기 복제본을 같은 답으로 볼 수 없는 이유는 무엇일까? (답: 9절)",
  ],
};

export const awsDeveloperCloudOpsData: CloudCertificationArticleData = {
  engineeringDepth: awsDeveloperCloudOpsDepth,
  sections: [
    { id: "overview", level: "S", title: "1. 배포는 성공했는데 새 버전의 오류를 아무도 되돌리지 못했다", bridge: "코드를 전달하는 일과 운영에서 복구하는 일이 같은 변경에서 갈라졌다. 어느 역할의 판단이 비었는지 따라가 보자.", paragraphs: [
      "(가정) 새 코드가 빌드와 배포를 통과했다. 그러나 오류율이 오르자 애플리케이션 팀은 경보와 rollback 권한을 몰랐고, 운영 팀은 변경된 API 호출과 필요한 권한을 알지 못해 복구가 늦어졌다.",
      "개발과 운영이 서로 다른 시스템을 보는 것은 아니다. 코드는 빌드 결과물이 되어 환경에 배포되고, 실행되는 동안 지표와 로그를 남기다가, 실패하면 이전 상태로 돌아간다. 두 역할이 갈리는 곳은 이 경로에서 직접 맡는 결정이다.",
    ] },
    { id: "black-box", level: "B", title: "2. 변경이 지나는 길: 코드·빌드·배포·관측·복구", bridge: "공통 변경 경로를 봤으니, 하루 배포 횟수와 실패율을 넣어 두 역할의 질문을 나눠 보자.", paragraphs: [
      "개발자는 SDK 호출, 이벤트 처리, 권한, 비밀과 오류 처리를 코드에 넣고, 운영자는 자원 배치, 설정, 배포 자동화, 지표·로그·경보와 백업을 관리한다. 최소 권한과 재현 가능한 변경은 두 역할 모두 알아야 한다.",
      "실패한 API 호출을 코드와 서비스 설정에서 좁히는 일은 DVA 문제에 많고, 여러 자원의 이상을 관측 자료와 운영 절차에서 좁히는 일은 SOA 문제에서 비중이 크다.",
    ] },
    { id: "case", level: "0", title: "3. 하루 10회 배포, 실패 1회를 10분 안에 되돌리기", bridge: "같은 변경에서 개발과 운영의 수치를 잡았다. 이제 한 파이프라인 안에서 책임을 나눌 차례다.", paragraphs: [
      "(가정) 팀은 하루 10번 배포하는데 그중 1번이 사용자 오류율을 높인다. 목표는 5분 안에 이상을 알고 10분 안에 이전 버전으로 되돌리는 것이며, 5분과 10분은 모두 문제 배포를 시작한 시각부터 잰다(가정). 빌드 산출물과 설정은 버전으로 추적한다.",
      "이 목표를 지키려면 개발자는 상태 확인 경로와 안전한 설정 읽기, 같은 이벤트의 중복 처리를 구현해야 하고, 운영자는 단계 배포, 오류율 경보와 자동 중단·되돌리기를 구성해야 한다. 한쪽만 준비해서는 지키기 어렵다.",
    ] },
    { id: "picture", level: "1", title: "4. 코드 경로와 운영 경로는 배포 지점에서 만난다", bridge: "책임을 한 변경에 붙였다. 다음은 지금 하는 일의 동사로 시험 선택을 좁히는 것이다.", paragraphs: [
      "SDK로 객체와 메시지를 다루고 함수·API를 구현하며 코드 수준 오류를 고치는 일이 많다면 개발 경로가 가깝다. 계정·망·용량·백업을 구성하고 경보에서 복구 절차를 실행하는 쪽이라면 운영 경로다.",
      "둘 다 해야 하는 작은 팀은 어떻게 할까? 먼저 채용 공고에서 더 자주 요구하는 시험을 고르고, 다른 경로의 공통 영역은 실습으로 메우면 된다. 두 시험을 동시에 시작해 용어만 넓히지는 않는다.",
    ] },
    { id: "need", level: "2", title: "5. 재시도와 자동화가 중복 피해를 만들 때", bridge: "두 역할의 갈림길을 정했다. 양쪽이 공통으로 반드시 이해해야 할 실패 처리가 남았다.", paragraphs: [
      "일시 오류 뒤에 재시도하면 성공률은 높아지지만 같은 결제나 메시지를 두 번 처리할 수 있다. 그래서 작업에 고유 키를 두고 이미 끝난 결과는 다시 쓰지 않도록 멱등성을 설계한다.",
      "자동 배포도 잘못된 설정을 빠르게 퍼뜨릴 수 있기는 마찬가지다. 작은 비율에 먼저 배포하고, 사용자 지표가 나빠지면 중단하며, 이전 산출물과 설정으로 돌아갈 경로를 둔다.",
    ] },
    { id: "names", level: "3", title: "6. 개발·배포·관측·복구에 시험 이름 붙이기", bridge: "공통 실패 처리를 봤다. 이번에는 두 시험의 공식 영역을 역할에 붙인다.", paragraphs: [
      "새로 준비한다면 DVA-C03을 기준으로 본다. AWS 서비스를 이용한 개발, 보안, 시험과 배포, 문제 해결과 최적화를 다루는 시험이고 AI 보조 개발 도구 사용도 포함한다. 기존 범위를 따로 확인할 사람은 2026년 11월 30일까지 DVA-C02를 응시하는 경우뿐이다.",
      "SOA-C03의 현행 명칭은 AWS Certified CloudOps Engineer – Associate다. 관측·분석·개선, 신뢰성과 연속성, 배포·프로비저닝·자동화, 보안·규정, 네트워크와 콘텐츠 전달을 운영자 관점에서 다룬다.",
    ] },
    { id: "mechanism", level: "4", title: "7. 업무 기록으로 둘 중 하나 고르기", bridge: "공식 범위를 붙였으니, 최근 한 달의 작업을 시험 선택으로 바꾸는 절차를 만들어 보자.", paragraphs: [
      "최근 한 달의 작업 20개에서 동사를 뽑는다. 구현·SDK·이벤트·코드 디버깅이 많으면 DVA 쪽 점수를 올리고, 구성·감시·용량·백업·복구·망 진단이 많으면 SOA 쪽에 점수를 준다.",
      "점수가 비슷할 때는 지원 공고의 필수 항목과, 실습으로 증명하기 어려운 빈칸을 본다. 어느 쪽이든 먼저 하나를 끝내고 공통 실습은 다음 시험에 다시 쓴다.",
    ] },
    { id: "source", level: "5", title: "8. DVA-C03은 개발 30%와 보안 26%만으로 절반을 넘는다", bridge: "개인 업무로 경로를 골랐다. 이제 학습 시간을 DVA의 공식 비중에 맞춘다.", paragraphs: [
      "DVA-C03의 공식 영역은 AWS 서비스를 이용한 개발 30%, 보안 26%, 시험과 배포 22%, 문제 해결과 최적화 22%다. 코드 작성만 준비하면 권한·비밀·배포와 관측에 큰 빈칸이 남는다.",
      "실습도 함수 하나로 끝내지 않고 이벤트 입력, 데이터 쓰기, 최소 권한, 실패 재시도, 로그와 배포를 한 경로로 연결한다. 오류를 일부러 내고 SDK 예외와 서비스 로그를 함께 본다.",
    ] },
    { id: "comparison", level: "6", title: "9. SOA-C03은 관측·신뢰성·자동화가 각각 22%", bridge: "DVA의 무게 중심을 봤다. SOA의 공식 비중은 운영 실습과 맞대어 본다.", paragraphs: [
      "SOA-C03의 영역은 관측·로깅·분석·개선 22%, 신뢰성과 비즈니스 연속성 22%, 배포·프로비저닝·자동화 22%, 보안과 규정 16%, 네트워크와 콘텐츠 전달 18%다.",
      "그래서 CloudWatch 대시보드를 만드는 데서 멈추지 않고 경보 → 진단 → 조치 → 검증을 연습한다. 백업은 만든 뒤 실제로 복원해 보고, IaC 변경 계획과 드리프트도 확인한다. 한국어 시험을 보려면 아래 종료 일정부터 확인해야 한다.",
    ] },
    { id: "limits", level: "7", title: "10. 자격 이름보다 실제로 설명할 수 있는 변경 경로를 남긴다", bridge: "두 시험의 범위를 나눴다. 남은 것은 취업 자료에 남길 공동 실습을 정하는 일이다.", paragraphs: [
      "작은 이벤트 API를 코드로 배포하고, 워크로드 역할로 데이터에 접근하며, 중복 메시지를 안전하게 처리한다. 그리고 단계 배포 중에 오류율을 올려 자동으로 중단시키고 이전 버전으로 돌아오는 기록을 남긴다.",
      "이 실습 하나로 DVA 쪽에서는 코드·SDK·보안·배포를, SOA 쪽에서는 지표·경보·자동화·복구를 설명할 수 있다. 시험에 합격한 뒤에도 지원 직무에 가까운 부분은 더 깊게 확장한다.",
    ] },
  ],
  overviewFlow: { title: "한 변경을 보는 두 역할", steps: [
    { actor: "개발 경로", movement: "SDK·이벤트·권한·오류 처리를 코드와 테스트에 넣는다.", receives: "배포 가능한 산출물" },
    { actor: "공동 배포", movement: "단계별로 새 버전을 내고 사용자 지표를 확인한다.", receives: "승격 또는 자동 중단" },
    { actor: "운영 경로", movement: "지표·로그·백업과 망을 보고 복구하고 개선한다.", receives: "검증된 운영 상태" },
  ] },
  numericCase: { title: "하루 배포의 복구 목표", steps: [
    { label: "배포", value: "10회/일", detail: "작은 변경을 자주 전달" },
    { label: "실패", value: "1회", detail: "오류율 상승 가정" },
    { label: "탐지", value: "5분", detail: "사용자 지표 경보" },
    { label: "복구", value: "10분", detail: "이전 버전 전환" },
  ] },
  decision: { title: "DVA와 SOA 선택", question: "최근 업무에서 어떤 동사를 더 자주 썼을까?", options: [
    { signal: "구현·SDK 호출·이벤트 처리·코드 디버깅이 많다.", choose: "DVA-C03", why: "애플리케이션이 AWS 서비스를 사용하는 코드 경로가 중심이다." },
    { signal: "구성·관측·용량·백업·복구·망 진단이 많다.", choose: "SOA-C03", why: "배포된 클라우드 환경의 운영 경로가 중심이다." },
    { signal: "두 역할을 모두 맡고 지원 공고도 섞여 있다.", choose: "공고 빈도 높은 하나부터", why: "공통 실습을 만든 뒤 두 번째 시험에 재사용한다." },
  ] },
  terms: { title: "개발과 운영을 잇는 세 개념", items: [
    { term: "멱등성", description: "같은 요청이나 메시지를 여러 번 처리해도 최종 결과가 한 번 처리한 것과 같게 만드는 성질이다.", example: "같은 결제 이벤트 ID가 다시 오면 기존 결과를 돌려준다.", boundary: "모든 외부 부수 효과가 자동으로 중복 제거되지는 않는다." },
    { term: "단계 배포", description: "새 버전을 일부 트래픽이나 자원에 먼저 내고 지표가 좋을 때 범위를 넓히는 방식이다.", example: "10% 요청에서 오류율을 본 뒤 100%로 올린다.", boundary: "표본이 작거나 경보가 틀리면 문제를 놓칠 수 있다." },
    { term: "드리프트", description: "선언한 구성과 실제 실행 중인 자원 상태가 달라진 상태다.", example: "화면에서 연 포트가 IaC 파일에는 없다.", boundary: "차이가 모두 오류는 아니지만 검토되지 않은 차이는 재배포 때 사라질 수 있다." },
  ] },
  algorithm: { title: "DVA-C03과 SOA-C03 중 먼저 볼 시험 고르기", input: ["최근 작업 20개", "지원 공고 20개", "구현 경험", "운영 경험"], steps: [
    { code: "동사 = 최근_작업에서_행동을_뽑는다()", note: "제품 이름보다 구현·배포·관측·복구를 센다." },
    { code: "DVA_점수 = 구현 + SDK + 이벤트 + 코드_디버깅", note: "개발 경로의 빈도를 더한다." },
    { code: "SOA_점수 = 구성 + 관측 + 백업 + 복구 + 망_진단", note: "운영 경로 쪽 빈도의 합" },
    { code: "if 비슷함: 공고_빈도와_경험_빈칸으로_결정", note: "채용 목표와 부족한 증거를 우선한다." },
    { code: "공통_실습 = 이벤트_API + 단계_배포 + 경보 + 복구", note: "첫 시험 뒤 두 번째 경로에 재사용한다." },
  ], output: "첫 시험 + 공통 실습 + 다음 시험으로 넘길 항목", repeatUntil: "목표 직무가 바뀌거나 최근 업무 비중이 달라질 때 다시 계산한다." },
  examScope: { title: "두 Associate 시험의 공식 무게 중심", asOf: "AWS 공식 DVA-C03·SOA-C03 Exam Guide, 2026년 11월 2일 확인 (DVA-C02는 2026-11-30 마지막 응시)", domains: [
    { name: "DVA · Development", weight: "30%", focus: "서비스 API와 애플리케이션 기능을 구현하고 AI 보조 개발 도구를 활용한다." },
    { name: "DVA · Security/Test/Optimize", weight: "70%", focus: "보안 26%, 시험·배포 22%, 문제 해결·최적화 22%를 함께 본다." },
    { name: "SOA · Observe/Reliability/Automation", weight: "66%", focus: "관측·개선, 연속성, 프로비저닝·자동화가 각각 22%다." },
    { name: "SOA · Security/Network", weight: "34%", focus: "보안·규정 16%, 네트워크·전달 18%를 운영 관점에서 다룬다." },
  ] },
  currentNotice: {
    label: "2026년 시험 버전·언어 일정",
    body: "DVA-C03 등록은 2026년 10월 27일 열렸고 실제 시험 제공은 12월 1일 시작한다. DVA-C02는 11월 30일이 마지막 응시일이다. 새로 시작한다면 DVA-C03 가이드를 기준으로 하고, 이미 C02를 준비했다면 남은 일정과 변경 비교표를 확인한다. 한국어 SOA-C03 시험은 2026년 11월 19일 이후 폐지되므로 이후 응시자는 영어 준비 시간을 따로 잡아야 한다.",
    href: "https://aws.amazon.com/blogs/training-and-certification/register-now-updated-developer-associate-and-solutions-architect-professional-exams/",
    linkLabel: "AWS의 DVA-C03 전환·한국어 시험 안내 확인",
  },
  sources: [
    { source: "AWS · DVA-C03 Exam Guide", excerpt: "Development with AWS Services", application: "SDK·이벤트·서비스 통합과 AI 보조 개발을 중심으로 보안·시험·배포·문제 해결을 함께 준비하는 범위로 쓴다.", citation: "AWS Certified Developer – Associate Exam Guide (DVA-C03)", href: "https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html", note: "DVA-C03의 대상 역할과 30%·26%·22%·22% 네 영역 비중을 밝힌 AWS 공식 가이드다." },
    { source: "AWS · SOA-C03 Exam Guide", excerpt: "Monitoring, Logging, Analysis, Remediation", application: "관측 화면 암기를 넘어 탐지·진단·조치·검증의 운영 고리를 준비하는 근거로 쓴다.", citation: "AWS Certified CloudOps Engineer – Associate Exam Guide (SOA-C03)", href: "https://docs.aws.amazon.com/pdfs/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.pdf", note: "명칭이 바뀐 SOA-C03의 대상 역할과 다섯 영역 비중을 밝힌 AWS 공식 PDF다." },
  ],
  review: [
    "DVA와 SOA가 모두 배포와 보안을 다루면서도 다른 시험인 이유는 무엇일까? (답: 1·2절)",
    "재시도가 성공률을 높이면서 중복 피해를 만들 수 있는 것은 왜일까? (답: 5절)",
    "최근 작업의 제품명이 아니라 동사를 세야 하는 까닭은? (답: 7절)",
  ],
};
