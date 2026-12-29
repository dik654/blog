import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import type { ReactNode } from "react";

type VendorKey = "intel-sgx" | "amd-sev" | "intel-tdx" | "arm-cca";

type Evidence = {
  anchor: ReactNode;
  title: string;
  href: string;
  problem: string;
  contribution: string;
  assumptions: string;
  scope: string;
  notClaim: string;
};

type VendorConfig = {
  key: VendorKey;
  label: string;
  title: string;
  lead: string;
  protectedUnit: string;
  actors: readonly (readonly [string, string, string])[];
  lifecycle: readonly (readonly [string, string, string])[];
  identity: string;
  identityBoundary: string;
  claims: readonly string[];
  failures: readonly (readonly [string, string])[];
  evidence: readonly Evidence[];
};

const CONFIG: Record<VendorKey, VendorConfig> = {
  "intel-sgx": {
    key: "intel-sgx",
    label: "Intel SGX",
    title: "인텔 SGX는 프로그램 안에서 격리한 부분의 페이지와 진입 경로, 식별값을 보호한다",
    lead: "급여 프로그램에서 급여를 계산하고 키를 다루는 부분만 인클레이브라는 격리된 공간으로 옮긴다. 바깥의 호스트 프로세스와 운영체제는 여전히 실행 순서와 입출력, 인클레이브 전용 메모리(EPC)를 관리한다. 이들에게 인클레이브의 평문이나 레지스터 상태를 읽을 권한까지 맡기지는 않는다.",
    protectedUnit: "인클레이브의 코드와 데이터, EPC에 놓인 메모리 페이지",
    actors: [
      ["외부 응용 프로그램", "호스트 프로세스", "요청을 받아 인클레이브 안으로 들어가는 호출(ECALL)의 인수를 만들고 바깥으로 나가는 호출(OCALL)의 결과를 돌려준다. 안쪽에서는 외부에서 받은 포인터와 길이를 그대로 믿지 않는다."],
      ["인클레이브", "격리한 코드", "경계 정의 언어(EDL)로 공개한 진입점만 허용하고 내부 상태를 갱신한다. 시스템 호출과 장치 입출력은 이 경계 밖에서 처리한다."],
      ["CPU + EPCM", "페이지 소유권", "CPU는 페이지별 관리 정보(EPCM)를 보고 해당 EPC 페이지의 인클레이브 식별값과 종류, 권한을 확인한다. 페이지를 관리하는 운영체제도 이 권한 없이는 내용을 읽지 못한다."],
      ["검증자", "DCAP 증명 검증", "서명된 증명 보고서(quote)와 보조 검증 자료, 신뢰 컴퓨팅 기반(TCB)의 상태, 측정값, 보고서 데이터를 확인한 뒤 급여 키 지급 여부를 정한다."],
    ],
    lifecycle: [
      ["생성", "ECREATE → EADD → EEXTEND", "페이지의 내용과 위치를 인클레이브 측정값에 반영한다. 초기화 전과 후에 각각 어떤 변경을 허용할지 구별한다."],
      ["진입", "ECALL", "호스트는 EDL에 공개한 진입점으로 포인터와 길이를 보낸다. 인클레이브는 복사 전에 크기와 범위, 가리키는 영역이 겹치는지, 정수 범위를 넘는지 확인하고 내부에 복사한 값도 다시 검사한다."],
      ["외부 호출", "OCALL과 복귀", "입출력 요청에 필요한 최소한의 메시지만 복사한다. 호스트가 볼 수 있는 버퍼에 인클레이브 포인터와 비밀, 상세 오류 정보가 드러나지 않게 한다."],
      ["증명", "보고서 생성과 서명", "MRENCLAVE와 속성, TCB, 이번 요청에 해당하는 보고서 데이터를 기준 정책과 비교한다. 검증을 통과하면 해당 통신 채널에 묶어 비밀을 내준다."],
    ],
    identity: "초기 페이지를 측정한 값인 MRENCLAVE",
    identityBoundary: "MRENCLAVE는 인클레이브의 초기 상태를 식별하는 핵심 값이다. 실행 중에 받은 입력과 OCALL 결과, 부채널에 대한 안전성, 급여 계산이 맞는지는 따로 확인한다.",
    claims: ["인클레이브 측정값과 서명자 및 속성에 관한 정책", "DCAP 증명 보고서의 서명과 보조 검증 자료의 상태", "TCB 보안 버전과 디버그 모드 여부", "이번 요청의 일회용 값과 작업용 공개키를 담은 보고서 데이터"],
    failures: [["허용 범위를 넘는 ECALL 길이", "복사 전에 거부한다. 인클레이브 내부 상태를 확정한 횟수는 0회다."], ["호스트가 돌려준 OCALL 응답이 달라진 경우", "응답 형식과 작업 ID 검증에 실패하면 이전 상태로 되돌린다."], ["예전에 유효했던 증명 보고서", "이번 요청의 일회용 값이 맞지 않아 키 지급은 0회다."], ["EPC 공간 부족", "성능과 가용성 저하를 기록한다. 평문이 노출됐는지는 따로 본다."]],
    evidence: [
      { anchor: <span id="paper-intel-sgx-developer-guide" />, title: "Intel SGX Developer Guide", href: "https://download.01.org/intel-sgx/latest/linux-latest/docs/Intel_SGX_Developer_Guide.pdf", problem: "인클레이브 페이지와 진입점, SDK로 생성하고 실행하는 과정을 일관된 방식으로 설명해야 한다.", contribution: "EPC에 적재하는 인클레이브와 신뢰 범위 안팎을 구분하고 개발 절차를 정리한다.", assumptions: "링크한 리눅스 SGX 안내서와 실제 CPU, SDK, 드라이버의 버전을 고정한다.", scope: "인텔이 SGX 인클레이브 생성과 메모리, 응용 프로그램의 경계를 설명한다.", notClaim: "응용 프로그램의 메모리 안전성과 부채널 방어, 모든 운영체제 경로의 안전성까지 인증하지는 않는다." },
      { anchor: <span id="paper-intel-sgx-dcap" />, title: "Intel SGX Attestation Services", href: "https://www.intel.com/content/www/us/en/developer/tools/software-guard-extensions/attestation-services.html", problem: "원격 검증자는 인클레이브의 식별값과 현재 TCB 상태를 확인해야 한다.", contribution: "ECDSA 서명을 쓰는 SGX DCAP 증명 보고서의 생성과 검증, 보조 검증 자료 서비스를 안내한다.", assumptions: "DCAP과 PCS 보조 자료, TCB 정책의 버전과 검증자의 시계를 고정한다.", scope: "SGX의 ECDSA 기반 증명 서비스와 보고서 검증 범위를 확인할 수 있다.", notClaim: "보고서의 서명만으로는 계산 결과가 맞는지, 비밀을 내줄 권한이 있는지 알 수 없다." },
    ],
  },
  "amd-sev": {
    key: "amd-sev",
    label: "AMD SEV-SNP",
    title: "SEV-SNP는 페이지를 누구에게 배정했는지, 게스트가 그 배정을 수락했는지 확인한다",
    lead: "급여 계산용 가상 머신을 통째로 기밀 게스트로 실행한다. 하이퍼바이저는 CPU와 메모리, 입출력 자원을 배치한다. 이 권한만으로 게스트의 전용 페이지를 다른 게스트 물리 주소(GPA)나 가상 머신에 마음대로 연결할 수는 없다. SEV가 도입한 메모리 암호화, SEV-ES가 더한 레지스터 보호, SNP의 무결성과 소유권 확인을 구분하면 각 세대의 역할이 보인다.",
    protectedUnit: "기밀 가상 머신의 전용 페이지와 CPU 상태",
    actors: [
      ["게스트", "SNP를 지원하는 가상 머신", "전용 페이지와 공유 페이지를 선택하고 PVALIDATE 명령과 게스트 메시지, 증명 보고서를 사용한다."],
      ["하이퍼바이저", "자원 관리자", "중첩 페이지 표와 실행 순서를 관리한다. 역방향 매핑 표(RMP)의 소유자와 게스트 물리 주소에 맞지 않는 연결은 허용되지 않는다."],
      ["CPU와 RMP", "페이지 연결 확인", "주소를 두 단계로 변환할 때 시스템 물리 페이지의 소유자와 GPA, 검증 상태를 함께 확인한다."],
      ["AMD SP", "보안 프로세서의 펌웨어", "게스트를 관리하는 명령과 증명 보고서 생성, 서명 키의 인증 경로에 관여한다."],
    ],
    lifecycle: [
      ["시작", "게스트 실행 정보와 페이지", "펌웨어 명령과 RMP 상태, 시작 시점의 해시값을 같은 게스트 식별값에 연결한다."],
      ["검증", "PVALIDATE", "게스트가 전용 페이지의 현재 주소 연결을 수락한다. 하이퍼바이저가 주소를 연결한 뒤 게스트가 별도로 검증하는 절차다."],
      ["공유", "C 비트와 GHCB 경계", "호스트에 보이는 입출력 값과 게스트 전용 데이터를 구분한다. 게스트에서 빠져나갈 때 쓰는 통신 규약의 필드도 신뢰 범위 밖에서 온 입력으로 보고 검사한다."],
      ["보고", "SNP 게스트의 증명 요청", "검증자는 REPORT_DATA와 측정값, 정책, 보고된 신뢰 컴퓨팅 기반(TCB)을 보조 자료와 대조한다. SNP 펌웨어의 보고서 서명 키는 AMD 인증서로 확인한다. VCEK는 칩 고유 비밀과 TCB_VERSION에서, VLEK는 AMD KDS가 관리하는 클라우드 제공자별 시드에서 파생한다. TCB_VERSION은 부트로더와 PSP OS, SNP 펌웨어의 보안 버전 번호(SVN)와 마이크로코드 패치 수준을 담는다. Turin 계열은 FMC SVN도 포함한다."],
    ],
    identity: "시작 시점의 측정값과 RMP에 기록한 게스트 페이지 상태",
    identityBoundary: "보고서의 측정값은 시작할 때의 게스트를 식별하는 근거다. 이후 응용 프로그램 데이터와 장치 경로, 가용성, 펌웨어의 모든 완화 조치를 적용했는지는 따로 확인한다.",
    claims: ["시작할 때의 측정값과 게스트 정책", "보고된 TCB와 확정된 TCB, 완화 조치 적용 상태", "REPORT_DATA에 묶인 요청의 확인값과 수신자", "VCEK와 VLEK의 인증서, 승인 철회 여부, 펌웨어 호환성"],
    failures: [["RMP에 기록된 페이지 소유자가 다른 경우", "접근이나 검증에 실패한다. 게스트가 상태를 확정한 횟수는 0회다."], ["공유 페이지와 전용 페이지를 혼동한 경우", "입출력 버퍼 종류가 맞지 않으면 거부한다."], ["보고된 TCB가 오래된 경우", "최소 기준보다 낮으면 보고서 서명이 유효해도 거부한다."], ["RMP 상태를 바꾸다 멈춘 경우", "페이지 상태 기록과 대조한다. 확인 없이 페이지를 다시 쓰지 않는다."]],
    evidence: [
      { anchor: <span id="paper-amd-sev-overview" />, title: "AMD Secure Encrypted Virtualization", href: "https://www.amd.com/en/developer/sev.html", problem: "SEV와 SEV-ES, SNP, TIO가 각각 어떤 보호 기능을 더했는지 구별해야 한다.", contribution: "가상 머신별 키와 레지스터 상태 암호화, SNP의 무결성 보호를 설명하고 공식 규격으로 연결한다.", assumptions: "CPU 세대와 펌웨어, 게스트와 하이퍼바이저의 기능 활성화 여부를 배포 명세에 기록한다.", scope: "AMD SEV 제품군이 지원하는 기능과 공식 문서를 확인할 수 있다.", notClaim: "세대마다 암호 방식과 키 개수, SNP 기능은 다를 수 있다. 부채널 위험이나 서비스 거부(DoS)가 사라진다고 보장하지도 않는다." },
      { anchor: <span id="paper-amd-sev-snp-abi-vendor" />, title: "AMD SEV-SNP Firmware ABI 1.59", href: "https://docs.amd.com/v/u/en-US/56860_PUB_SEV_SNP", problem: "호스트와 게스트, 펌웨어가 페이지 상태와 보고서 명령을 같은 기준으로 해석해야 한다.", contribution: "버전별 호출 규약(ABI)에 SNP 명령과 페이지 상태, 게스트 메시지, 증명 보고서와 상태 코드를 정의한다.", assumptions: "2026년 8월 공개된 규격 1.59와 해당 펌웨어의 기능 비트, CPU 계열을 배포 명세에 고정한다.", scope: "SNP 펌웨어의 호출 규약과 보고서, 페이지의 상태 변화를 확인할 수 있다.", notClaim: "운영체제와 가상 머신 관리자의 구현, 작업 코드, 증명 결과를 쓰는 쪽의 정책이 올바른지는 따로 확인한다." },
    ],
  },
  "intel-tdx": {
    key: "intel-tdx",
    label: "Intel TDX",
    title: "인텔 TDX에서는 CPU가 확인한 모듈이 가상 머신과 호스트 사이를 중재한다",
    lead: "급여를 처리하는 운영체제와 응용 프로그램을 함께 신뢰 도메인(TD)이라는 가상 머신 안에서 실행한다. 호스트의 가상 머신 관리자(VMM)가 TD를 만들고 실행 시간을 배정하며 공유 입출력을 맡는다. TD 전용 메모리와 저장된 CPU 상태는 TDX 모듈과 하드웨어 정책으로 보호한다. 모듈 호출 규약(ABI)부터 페이지 관리 표와 전용·공유 주소, 증명 보고서까지 급여 계산을 따라 차례로 살핀다.",
    protectedUnit: "신뢰 도메인 가상 머신의 전용 메모리와 CPU 상태",
    actors: [
      ["TD 게스트", "기밀 가상 머신", "게스트 물리 주소(GPA)를 전용과 공유로 구분한다. 게스트가 모듈을 부르는 명령인 TDCALL로 모듈이나 호스트에 서비스를 요청한다."],
      ["호스트 VMM", "자원 관리자", "호스트 VMM은 CPU 명령인 SEAMCALL로 TDX 모듈의 함수를 호출해 TD 생성과 관리를 요청한다. 실행 순서와 입출력을 맡아도 TD의 내부 상태를 읽도록 신뢰하는 대상에서는 빠진다."],
      ["TDX 모듈", "보호 정책 집행", "SEAM 루트에서 TD를 만들고 진입하거나 빠져나갈 때 적용할 규칙을 집행한다. 관리 정보와 측정 절차도 확인한다."],
      ["CPU 관리 표", "SEPT와 PAMT, 키", "전용 주소를 변환하는 표(SEPT)와 물리 페이지 할당을 기록한 표(PAMT), 키 선택을 함께 확인한다. 서로 다른 도메인의 메모리가 잘못 연결되지 않도록 제한한다."],
    ],
    lifecycle: [
      ["생성", "TDH.MNG / MEM", "호스트가 TD 관리용 TDH.MNG.*와 메모리 관리용 TDH.MEM.* 계열의 SEAMCALL을 사용해 TD 제어 구조와 전용 페이지를 추가하고 측정값을 누적한다."],
      ["초기값 확정", "MR.FINALIZE", "생성 단계의 측정을 끝내고 실행할 대상의 식별값을 확정한다. 이 값은 이후 실행 중에 바뀌는 상태와 구분한다."],
      ["실행", "TD 진입과 복귀", "모듈이 TD의 상태를 저장하고 복원한다. TD에서 빠져나올 때 호스트에 보이는 정보는 최소한으로 줄인다."],
      ["증명", "TDREPORT와 서명된 보고서", "모듈이 만든 보고서(TDREPORT)는 같은 플랫폼에서만 검증할 수 있다. 증명용 인클레이브가 이를 바탕으로 서명한 보고서(quote)를 만들면 원격에서 검증할 수 있다. 검증자는 DCAP 보조 자료와 증명 결과를 쓸 쪽의 정책을 기준으로 TD 측정값, 신뢰 컴퓨팅 기반(TCB), REPORTDATA를 평가한다."],
    ],
    identity: "MRTD와 RTMR의 측정값, TDX 모듈과 TCB의 식별 정보",
    identityBoundary: "초기 측정값을 담는 MRTD와 실행 중 측정값을 누적하는 레지스터(RTMR)는 목적과 갱신 시점이 다르다. 보고서만으로 게스트 프로그램의 계산이 맞는지, 장치가 기밀성을 지키는지 확인할 수는 없다.",
    claims: ["TD를 만들 때와 실행할 때의 측정값 및 속성", "TDX 모듈과 CPU의 TCB 보안 버전", "REPORTDATA에 묶인 요청의 일회용 값과 작업용 공개키", "보고서 보조 자료와 승인 철회 여부, 플랫폼 소유권 정책"],
    failures: [["공유 GPA에서 실행할 코드를 읽으려는 요청", "전용 영역에서만 실행하는 정책과 페이지 종류를 확인해 거부한다."], ["PAMT의 소유자 불일치", "TD 관리 작업을 멈추고 실패 사유를 종류별로 기록한다."], ["오래된 TDX 모듈이나 TCB", "최소 기준보다 낮으면 키 지급은 0회다."], ["TD에서 빠져나오는 일이 지나치게 잦은 경우", "가용성과 처리 시간의 99백분위수(p99)가 나빠진 사실을 기록한다. 지연을 비밀 노출로 해석하지 않는다."]],
    evidence: [
      { anchor: <span id="paper-intel-tdx-module" />, title: "Intel TDX Documentation", href: "https://www.intel.com/content/www/us/en/developer/tools/trust-domain-extensions/documentation.html", problem: "버전마다 모듈 구조와 ABI, 이전 절차와 증명에 관한 문서가 달라져 공식 자료의 위치를 확인해야 한다.", contribution: "2026년에 기준으로 삼은 모듈 구조와 ABI 문서, 소스 코드, 보안 지침과 증명 문서로 연결한다.", assumptions: "선택한 모듈과 SEAM 로더, CPU, 펌웨어, 게스트의 버전을 명세에 기록한다.", scope: "인텔 TDX의 공식 구조와 버전별 문서를 확인할 수 있다.", notClaim: "수시로 바뀌는 최신 문서가 현재 배포한 모듈과 일치한다거나 모든 위협을 막을 수 있다고 단정할 수 없다." },
      { anchor: <span id="paper-intel-tdx-attestation" />, title: "Intel TDX Module and DCAP surface", href: "https://www.intel.com/content/www/us/en/download/738875/intel-trust-domain-extension-intel-tdx-module.html", problem: "호스트와 TD 사이에서 정책을 집행하는 주체와 증거를 전달하는 경로를 확인해야 한다.", contribution: "SEAM에서 실행되는 모듈, 공유 GPA, 보호된 주소 변환 정보와 TD 보고서 및 서명된 보고서의 역할을 설명하고 소스 코드로 연결한다.", assumptions: "해당 버전의 소스와 재현 가능한 빌드, DCAP 라이브러리와 보조 검증 자료를 고정한다.", scope: "TDX 모듈이 중재하는 구조와 증명의 기본 동작에 관한 제조사 설명이다.", notClaim: "응용 프로그램이 올바르게 작동하는지와 부채널 방어, 배포 환경에 적용할 증명 정책은 따로 확인한다." },
    ],
  },
  "arm-cca": {
    key: "arm-cca",
    label: "Arm CCA",
    title: "Arm CCA는 Realm world와 granule state를 RME·RMM·GPT로 분리한다",
    lead: "Payroll VM을 Realm으로 실행합니다. Normal world host는 Realm의 자원을 관리하지만 Realm memory를 읽을 수 있는 주체는 아닙니다. EL3의 root firmware, Realm Management Monitor, Granule Protection Table, Realm guest의 RMI/RSI를 나눠 봐야 ‘새 world’라는 설명을 실제 page·call·attestation 경계로 바꿀 수 있습니다.",
    protectedUnit: "Realm과 Realm-owned granule",
    actors: [
      ["NORMAL WORLD", "Host/VMM", "Realm 생성과 resource 요청을 RMI로 전달하지만 Realm private memory의 신뢰 주체는 아닙니다."],
      ["REALM", "Confidential guest", "RSI를 통해 Realm-visible service와 attestation token을 요청합니다."],
      ["RMM", "Realm monitor", "Realm lifecycle·stage-2 translation·measurement와 Realm/host 전환을 중재합니다."],
      ["EL3 + GPT", "Granule owner", "Granule의 world assignment와 transition을 관리하고 access마다 GPC가 현재 state를 확인합니다."],
    ],
    lifecycle: [
      ["DELEGATE", "NS → Realm granule", "Host mapping·cache·device access를 정리한 뒤 granule을 Realm ownership으로 전환합니다."],
      ["CREATE", "RMI lifecycle", "Realm descriptor·translation·REC(Realm Execution Context)를 구성하고 measured content를 고정합니다."],
      ["RUN", "REC entry / RSI", "Realm execution과 host service request를 구분하고 shared buffer를 untrusted protocol로 검증합니다."],
      ["TOKEN", "CCA attestation", "Realm token과 platform token의 challenge·public-key binding을 함께 appraisal합니다."],
    ],
    identity: "Realm Initial Measurement와 extensible measurement·CCA token",
    identityBoundary: "Realm token과 platform token은 서로 다른 signer·claim을 가지며, challenge binding이 없거나 reference policy가 낡으면 서명이 맞아도 key를 지급할 수 없습니다.",
    claims: ["Realm initial/extensible measurement와 personalization", "RMM·platform TCB claim", "client challenge와 Realm attestation public key binding", "CCA platform token·Realm token의 issuer와 algorithm"],
    failures: [["Undelegated granule reuse", "Realm create/map 전에 state transition 실패"], ["Stale host mapping or DMA", "Delegate precondition과 SMMU/device policy 실패로 deny"], ["Token challenge mismatch", "Freshness 실패로 key release 0회"], ["RMM update drift", "Reference manifest·RMM version mismatch로 canary 중단"]],
    evidence: [
      { anchor: <span id="paper-arm-cca-rme" />, title: "Arm Confidential Compute Architecture", href: "https://www.arm.com/architecture/security-features/arm-confidential-compute-architecture", problem: "Memory page를 여러 security world 사이에서 동적으로 소유시키는 hardware boundary가 필요합니다.", contribution: "RME, Root·Realm world, RMM과 GPT가 resource management와 access right를 분리하는 current architecture entry를 제공합니다.", assumptions: "2026-11-02에 확인한 Arm CCA 설명과 실제 platform firmware·SMMU implementation을 구분합니다.", scope: "RME의 world·granule·GPT access-control 직관을 뒷받침합니다.", notClaim: "Architecture page가 특정 RMM build·token verifier·device isolation 구현을 인증하지 않습니다." },
      { anchor: <span id="paper-arm-rmm-architecture" />, title: "Arm Realm Management Monitor Specification · latest", href: "https://support.arm.com/documentation/den0137/latest/", problem: "Realm lifecycle·RMI/RSI·measurement·attestation semantics를 interoperable하게 정의해야 합니다.", contribution: "RMM architecture, Realm state와 CCA platform/Realm token binding을 규정합니다.", assumptions: "배포 시 latest 별칭을 그대로 믿지 않고 실제 DEN0137 revision과 대응 RME·CCA token revision을 manifest에 고정합니다.", scope: "RMM lifecycle·measurement·attestation token 구조의 vendor specification입니다.", notClaim: "특정 firmware build의 correctness, side-channel·availability·application policy를 인증하지 않습니다." },
    ],
  },
};

function VendorFlow({ config }: { config: VendorConfig }) {
  return (
    <figure data-viz={`${config.key}-boundary`} data-viz-canvas className="not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card">
      <figcaption className="border-b border-border/70 p-4 sm:p-6">
        <p className="text-sm font-semibold">{config.label}에서 급여 계산을 나눠 맡은 네 주체</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">자원을 관리하는 쪽과 평문을 볼 수 있는 쪽을 구별한다.</p>
      </figcaption>
      <div className="grid min-w-0 gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
        {config.actors.map(([tag, title, body]) => (
          <div key={tag} className="min-w-0 bg-background p-4 sm:p-5">
            <p className="text-[11px] font-bold tracking-[0.12em] text-primary">{tag}</p>
            <p className="mt-2 break-keep text-sm font-semibold">{title}</p>
            <p className="mt-2 break-words text-xs leading-5 text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

export default function VendorTeeArticle({ vendor, overviewViz, architectureViz, lifecycleViz, commitViz, measurementViz, releaseViz }: { vendor: VendorKey; overviewViz?: ReactNode; architectureViz?: ReactNode; releaseViz?: ReactNode; lifecycleViz?: ReactNode; commitViz?: ReactNode; measurementViz?: ReactNode }) {
  const config = CONFIG[vendor];
  return (
    <article className="min-w-0 space-y-14 [overflow-wrap:anywhere]">
      <section id="overview" className="space-y-6">
        <p className="text-sm font-semibold text-primary">{config.label} · 보호 단위부터</p>
        <h2 className="text-3xl font-bold tracking-tight">{config.title}</h2>
        {overviewViz}
        <p className="text-lg leading-8 text-foreground/90">{config.lead}</p>
        <aside className="rounded-lg border border-border p-4 text-sm leading-6"><strong>보호 범위에 {config.protectedUnit}까지 포함한다.</strong> 위협 모델과 신뢰 컴퓨팅 기반(TCB), 메모리 보호 조건, 원격 증명 구조(RATS)에 참여하는 주체의 역할을 바탕으로 이 장치가 페이지와 호출을 관리하고 측정값을 확인해 비밀을 내주는 과정을 살핀다.</aside>
        <VendorFlow config={config} />
        <ContentBoundary article={config.key} />
      </section>

      <section id="architecture" className="space-y-6">
        <p className="text-sm font-semibold text-primary">01 · 역할 분담</p>
        <h2 className="mt-2 text-2xl font-bold">자원을 관리하는 쪽과 보호된 영역에서 실행하는 쪽을 구분한다</h2>
        {architectureViz}
        <p>
            관리 프로그램은 메모리 페이지를 할당하고 가상 CPU의 실행 순서를 정한다. 그렇다고 보호된 내용을 읽거나 임의의 식별값에 다시 연결할 권한까지 얻는 것은 아니다. 페이지에 접근하거나 상태를 바꿀 때마다 현재 소유자와 주소, 상태, 버전을 확인한다. 실패를 모두 일시적인 오류로 보고 무조건 다시 시도하면 예전 요청을 엉뚱한 페이지나 작업에 적용할 수 있다.
          </p>
        <div className="grid gap-3 md:grid-cols-2">
          {config.actors.map(([tag, title, body]) => <div key={tag} className="rounded-lg border border-border p-4"><p className="text-xs font-bold tracking-wide text-primary">{tag}</p><p className="mt-2 font-semibold">{title}</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></div>)}
        </div>
      </section>

      <section id="memory-lifecycle" className="space-y-6">
        <p className="text-sm font-semibold text-primary">02 · 메모리와 호출 순서</p>
        <h2 className="mt-2 text-2xl font-bold">입력을 받은 뒤 상태와 출력을 어떤 순서로 확정할까</h2>
        {lifecycleViz}
        <ol className="grid gap-3 md:grid-cols-2">
          {config.lifecycle.map(([tag, title, body], index) => <li key={tag} className="rounded-lg border border-border p-4"><p className="text-xs font-bold text-primary">{String(index + 1).padStart(2, "0")} · {tag}</p><p className="mt-2 font-semibold">{title}</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></li>)}
        </ol>
        {commitViz}
        <p><strong>입력 복사 → 범위와 형식 확인 → 보호된 영역에서 계산 → 내부 상태 확정 → 필요한 출력만 복사</strong> 순서를 지킨다. 제한 시간이 지나거나 처리가 중단되면 어느 단계에서 멈췄는지 작업 ID, 페이지 식별값과 세대, 결과의 해시값과 함께 기록한다. 재시작한 뒤 이 기록으로 같은 작업을 두 번 반영하거나 엉뚱한 페이지를 다시 쓰는 일을 막는다.</p>
      </section>

      <section id="measurement-attestation" className="space-y-6">
        <p className="text-sm font-semibold text-primary">03 · 측정과 증명</p>
        <h2 className="mt-2 text-2xl font-bold">측정값과 업무 권한을 따로 확인한다</h2>
        {measurementViz}
        <p><strong>먼저 {config.identity}부터 확인한다.</strong> {config.identityBoundary}</p>
        <ExplainedFormula
          question="페이지의 내용이 같아도 주소와 순서, 종류가 달라지면 측정값이 달라지는 이유는 뭘까?"
          idea={<>직전 해시값 뒤에 측정 종류와 주소, 페이지의 해시값을 차례로 붙이고 전체의 해시값을 구한다. 이 식은 네 제품에서 순서와 주소가 측정에 반영되는 방식을 이해하기 위한 공통 모형이다. 실제 바이트 표현은 각 제품 규격을 따른다.</>}
          formula={String.raw`D_i=H\!\left(D_{i-1}\,\|\,t_i\,\|\,a_i\,\|\,H(P_i)\right)`}
          mobileFormula={String.raw`\begin{aligned}D_i=H\!\big(&D_{i-1}\,\|\,t_i\,\|\,a_i\\&\|\,H(P_i)\big)\end{aligned}`}
          annotatedFormula={String.raw`D_i=H\!\left(\underbrace{D_{i-1}}_{\text{직전 값}}\,\|\,\underbrace{t_i}_{\text{측정 종류}}\,\|\,\underbrace{a_i}_{\text{주소}}\,\|\,\underbrace{H(P_i)}_{\text{내용 해시}}\right)`}
          operations={[
          { expression: String.raw`D_{i-1}`, annotation: ["직전 값을 넣어 측정 순서를 반영한다"] },
          { expression: String.raw`t_i\,\|\,a_i`, annotation: ["측정 종류와 주소를 함께 넣는다", "내용이 같아도 이 두 값에 따라 D가 달라진다"] },
          { expression: String.raw`H(P_i)`, annotation: ["페이지 내용의 해시값", "실제 표현 방식은 제품마다 다르다"] },
        ]}
          terms={[
            { symbol: "D_i", name: "누적 측정값", description: "i번째 항목까지 순서대로 계산해 얻은 식별용 해시값이다." },
            { symbol: "t_i", name: "측정 종류", description: "코드나 데이터, 설정처럼 제조사가 정한 측정 항목의 종류다." },
            { symbol: "a_i", name: "측정 주소", description: "페이지 위치나 번호처럼 메모리 배치를 식별값에 반영하는 값이다." },
            { symbol: "P_i", name: "측정한 바이트열", description: "이번에 측정한 페이지나 설정의 바이트열이다." },
            { symbol: "H", name: "해시 함수", description: "규격에서 정한 방식으로 바이트열을 만들고 암호학적 해시 함수를 적용한다." },
          ]}
          assumptions={["실제 구현에서는 제조사 규격에 맞춰 측정 순서와 0을 채우는 방식, 각 필드의 바이트 표현을 정한다.", "빌드 명세와 검증자에 같은 실행 파일과 메모리 배치, 알고리즘 버전을 적용한다.", "해시 함수에 충돌 저항성이 있어도 실행의 정확성과 최신성, TCB 상태는 별도로 확인한다."]}
          interpretation="페이지 내용이 같아도 측정 종류 t_i와 주소 a_i, 순서 중 하나가 달라지면 해시 함수에 넣는 값이 달라진다. 초기 측정값이 같아도 실행 중의 입력과 외부 처리 결과, 부채널 위험은 별도 근거로 확인한다."
        />
        <div className="grid gap-3 md:grid-cols-2">{config.claims.map((claim, index) => <div key={claim} className="rounded-lg border border-border p-4 text-sm"><span className="font-semibold text-primary">확인 {index + 1}</span><p className="mt-2 leading-6 text-muted-foreground">{claim}</p></div>)}</div>
        {config.evidence.map((item, index) => <div key={item.title}>{item.anchor}<CitationBlock source={item.title} citeKey={index + 1} href={item.href}><p><strong>문제:</strong> {item.problem}</p><p><strong>기여:</strong> {item.contribution}</p><p><strong>전제:</strong> {item.assumptions}</p><p><strong>근거 범위:</strong> {item.scope}</p><p><strong>하지 않는 주장:</strong> {item.notClaim}</p></CitationBlock></div>)}
      </section>

      <section id="release-gate" className="space-y-6">
        <p className="text-sm font-semibold text-primary">04 · 배포 전 시험</p>
        <h2 className="mt-2 text-2xl font-bold">실패할 때 비밀을 내주지 않는지 확인한다</h2>
        {releaseViz}
        <div className="overflow-hidden rounded-lg border border-border"><div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] bg-muted/40 px-4 py-3 text-xs font-semibold"><span>시험 상황</span><span>기대하는 판정</span></div>{config.failures.map(([fault, oracle]) => <div key={fault} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-3 border-t border-border px-4 py-3 text-sm"><span className="font-medium">{fault}</span><span className="text-muted-foreground">{oracle}</span></div>)}</div>
        <p>기존 버전과 후보 버전에 같은 작업 이미지와 플랫폼 펌웨어, 호스트 커널, 검증자, 기준 명세, 일회용 값 묶음을 쓴다. 그래야 후보 버전에서 바꾼 부분이 결과에 미친 영향을 비교할 수 있다.</p>
        <p>정상 입력과 실패해야 할 입력을 모두 다시 실행한다. 허가 없이 비밀을 내준 건수는 반드시 0건이어야 한다. 상태와 측정값, 실패 이유, 처리 시간의 중앙값(p50)과 99백분위수(p99), 복구 시간도 비교한다. 안전 조건을 어기면 성능이 좋아져도 이전 실행 파일과 정책으로 되돌린다.</p>
      </section>
    </article>
  );
}
