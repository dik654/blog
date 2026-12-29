import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import type { ReactNode } from "react";

type PlatformKey = "op-tee" | "oasis" | "phala" | "dstack";
type Row = readonly [string, string, string];
type Citation = { anchor: ReactNode; title: string; href: string; problem: string; contribution: string; assumptions: string; scope: string; notClaim: string };
type Config = {
  key: PlatformKey; label: string; title: string; lead: string; reused: string;
  actors: readonly Row[]; sequence: readonly Row[];
  formulaQuestion: string; formulaIdea: string; formula: string; mobileFormula: string; annotatedFormula: string;
  operations: readonly { expression: string; annotation: string | readonly string[] }[];
  terms: readonly { symbol: string; name: string; description: string }[];
  assumptions: readonly string[]; interpretation: string;
  failures: readonly (readonly [string, string])[]; citations: readonly Citation[];
};

const CONFIG: Record<PlatformKey, Config> = {
  "op-tee": {
    key: "op-tee", label: "OP-TEE", title: "OP-TEE가 급여 토큰 요청을 받아 저장하기까지",
    lead: "일반 영역(Normal World)의 급여 프로그램이 보안 영역(Secure World)의 신뢰 응용 프로그램(TA)에 토큰 계산을 요청한다. 보안 영역에 도착한 입력도 검사해야 한다. 영역을 오가는 호출(SMC), TA 식별값(UUID)으로 연 세션, 명령 ID, 공유 버퍼, TA의 권한과 키를 보관하는 곳을 차례로 살핀다.",
    reused: "트러스트존(TrustZone)의 두 영역과 신뢰 컴퓨팅 기반(TCB), 전용·공유 메모리와 증명을 바탕으로 OP-TEE 코어와 TA, 요청을 보내는 클라이언트가 어떻게 상호작용하는지 살핀다.",
    actors: [["클라이언트", "일반 영역의 앱", "실행에 필요한 연결 정보인 컨텍스트와 세션을 열고 공유 메모리로 인수를 보낸다. TA는 클라이언트의 메모리와 명령을 그대로 신뢰하지 않는다."], ["드라이버와 모니터", "영역 전환", "리눅스 드라이버는 SMC 호출 규약에 따라 요청을 전달한다. TA가 이 업무를 허용할지는 따로 판단한다."], ["OP-TEE 코어", "보안 커널", "스레드와 세션, TA의 메모리 연결, 공유 메모리, 저장소 서비스를 중재한다."], ["사용자 TA", "작업에 필요한 최소 권한", "UUID와 명령 규칙에 따라 급여 업무를 수행한다. 코어 안에서 실행하는 의사 TA(Pseudo TA)보다 낮은 권한으로 동작한다."]],
    sequence: [["연결", "Initialize → OpenSession", "TA의 UUID와 로그인 방식, 인수의 종류를 확인하고 세션을 식별할 정보를 만든다."], ["호출", "명령과 공유 메모리", "명령 ID와 크기, 입출력 방향, 시작 위치, 참조 영역의 겹침을 검사한다. 검사를 통과한 복사본만 TA의 상태를 바꾸는 데 쓴다."], ["상태 확정", "암호 연산과 보안 저장소", "키를 가리키는 핸들과 객체의 허용 용도, 트랜잭션 결과를 확인한 뒤 저장할 상태를 한 번만 갱신한다."], ["종료", "CloseSession → Finalize", "핸들과 공유 메모리 연결, TA 상태를 정리한다. 응답을 기다리다 제한 시간이 지나면 작업 ID로 처리 기록을 대조해 같은 명령을 두 번 반영하지 않는다."]],
    formulaQuestion: "명령이 보안 영역에 도착했어도 언제 거부해야 할까?", formulaIdea: "영역 전환에 성공해도 업무를 실행할 권한은 따로 확인한다. 세션과 명령, 메모리와 키 정책이 모두 맞을 때만 결과를 반영한다.", formula: String.raw`A=S\land C\land M\land K`,
    mobileFormula: String.raw`A=S\land C\land M\land K`,
    annotatedFormula: String.raw`\underbrace{A}_{\text{확정}}=\underbrace{S}_{\text{세션}}\land\underbrace{C}_{\text{명령}}\land\underbrace{M}_{\text{메모리}}\land\underbrace{K}_{\text{키 권한}}`,
    operations: [
          { expression: String.raw`S\land C\land M\land K`, annotation: ["보안 영역 진입과 업무 허가는 별개다", "네 가지 조건을 모두 확인하고 모두 1일 때 반영한다", "버퍼 정보나 키 용도가 맞지 않으면 0이다"] },
        ],
    terms: [{ symbol: "S", name: "세션 식별", description: "요청이 열린 컨텍스트의 TA UUID와 클라이언트 식별값에 맞으면 참이다." }, { symbol: "C", name: "명령 정책", description: "TA의 현재 상태에서 명령 ID와 호출 순서를 허용하면 참이다." }, { symbol: "M", name: "메모리 검사", description: "공유 인수의 종류와 방향, 시작 위치, 길이와 참조 범위의 겹침이 규칙에 맞으면 참이다." }, { symbol: "K", name: "키 사용 권한", description: "키 핸들과 목적, 사용 범위와 수명 주기 정책이 이 요청을 허용하면 참이다." }, { symbol: "A", name: "결과 반영 여부", description: "네 조건이 모두 참일 때만 암호 연산이나 저장 결과를 확정한다." }],
    assumptions: ["네 조건은 같은 세션에서 같은 세대의 명령을 기준으로 평가한다.", "알 수 없는 인수나 오래된 핸들, 빠진 정책이 있으면 허용하지 않는다.", "SMC 호출에 성공해도 A=1인지는 따로 확인한다."], interpretation: "TA 세션이 올바르더라도 출력 전용 버퍼를 입력으로 쓰려고 하면 M=0이다. 키의 용도가 맞지 않으면 K=0이다. 어느 경우든 결과를 반영하지 않는다.",
    failures: [["잘못된 UUID 또는 만료된 세션", "명령을 실행하기 전에 거부한다. TA 상태 확정은 0회다."], ["공유 버퍼의 길이나 방향 불일치", "복사와 범위 검사 단계에서 오류 종류를 알려 준다."], ["저장 중 전원 차단", "이전 객체와 새 객체 가운데 하나만 온전히 보여야 한다."], ["의사 TA에 과도한 권한 부여", "사용자 TA를 기준으로 신뢰 범위와 권한의 차이를 확인하고 배포를 멈춘다."]],
    citations: [
      { anchor: <span id="paper-optee-core" />, title: "OP-TEE Core architecture", href: "https://optee.readthedocs.io/en/latest/architecture/core.html", problem: "일반 영역과 보안 영역을 넘나드는 호출, 스레드와 공유 메모리를 다루는 과정을 확인해야 한다.", contribution: "SMC와 FF-A를 통한 진입, 스레드 처리, 공유 메모리 등록과 해제 경로를 설명한다.", assumptions: "OP-TEE 버전과 플랫폼, SMC 또는 FF-A 전송 방식을 고정한다.", scope: "OP-TEE 코어에서 영역을 전환하고 공유 메모리를 관리하는 과정을 다룬다.", notClaim: "TA의 업무 권한과 모든 플랫폼 펌웨어의 안전성까지 인증하지는 않는다." },
      { anchor: <span id="paper-optee-globalplatform" />, title: "OP-TEE GlobalPlatform API", href: "https://optee.readthedocs.io/en/latest/architecture/globalplatform_api.html", problem: "클라이언트와 TA가 컨텍스트와 세션, 명령을 같은 순서로 다뤄야 한다.", contribution: "TEE 클라이언트 API와 내부 API를 UUID 기반 세션 및 명령 처리 순서와 연결한다.", assumptions: "2026-11-02에 확인한 최신 문서에서 지원하는 API 버전과 OP-TEE 확장을 구분한다. 배포할 때는 해당 버전의 문서도 별도로 고정한다.", scope: "클라이언트가 TA에 연결할 때의 세션과 인터페이스를 설명한다.", notClaim: "인수의 의미가 올바른지, 응용 프로그램이 정확하게 작동하는지는 별도로 확인한다." },
      { anchor: <span id="paper-optee-storage" />, title: "OP-TEE Secure Storage", href: "https://optee.readthedocs.io/en/latest/architecture/secure_storage.html", problem: "일반 영역에 저장하더라도 비밀 객체의 기밀성과 무결성을 지키고 변경 사항을 한꺼번에 반영해야 한다.", contribution: "REE 파일 시스템(REE FS)과 RPMB의 보안 저장 방식, 갱신을 한꺼번에 반영하는 목표를 설명한다.", assumptions: "배포별로 저장 방식, HUK와 SSK의 키 파생 방식, 과거 상태로의 복귀 방지 범위와 OP-TEE 버전을 고정한다.", scope: "OP-TEE의 보안 저장소 구조를 다룬다.", notClaim: "REE FS만으로 최신성을 보장하거나 키 수명 주기 정책을 대신할 수는 없다." },
    ],
  },
  oasis: {
    key: "oasis", label: "Oasis", title: "Oasis에서 급여 거래의 순서와 실행 결과, 저장과 키 지급을 따로 확인한다",
    lead: "기밀 실행 환경인 사파이어(Sapphire)에서 급여 거래 한 건을 처리한다. 합의 계층이 거래 순서를 정한 기록, 실행자들이 같은 상태 루트를 계산한 기록, 저장 노드가 그 루트에 해당하는 데이터를 보관한다는 기록, 키 관리자가 확인된 실행 환경에 키를 내준 기록은 서로 구별해야 한다.",
    reused: "CometBFT 합의와 상태 머신 복제(SMR), 신뢰 실행 환경(TEE)의 증명과 머클 루트를 바탕으로 Oasis의 실행 환경과 루트 해시 서비스, 키 관리자를 연결해 본다.",
    actors: [["합의", "순서와 등록 정보", "합의 계층은 실행 환경과 위원회, 정책과 거래 순서를 관리한다. 기밀 실행에 쓰는 평문을 직접 처리하지는 않는다."], ["ParaTime", "계산 위원회", "정해진 순서의 입력으로 같은 규칙에 따라 상태를 바꾼다. 실행 전후의 상태 루트와 메시지를 묶어 결과를 제출한다."], ["저장", "MKVS 저장 확인서", "MKVS는 실행 환경의 상태를 루트 해시 하나로 요약하는 키·값 저장소다. 저장 노드는 확정된 루트에 대응하는 데이터를 보관하고 서명한 확인서를 낸다."], ["키 관리", "에포크별 키 정책", "증명으로 확인한 실행 환경 식별값과 정책에 따라 상태 암호화 키를 제공한다. 키를 쓰는 기간인 에포크와 키 교체를 관리한다."]],
    sequence: [["순서 결정", "합의한 거래 묶음", "라운드와 실행 환경 ID, 입력 루트와 거래 목록을 고정해 계산 위원회에 전달한다."], ["실행", "상태 변경", "같은 입력과 같은 실행 환경 버전에서 출력 루트와 메시지를 계산한다."], ["결과 확정", "실행자가 제출한 값과 저장 확인서", "루트 해시 서비스가 실행자가 제출한 결과 요약값과 저장 확인서를 검증하고 불일치가 있는지 살핀다."], ["키 지급", "키 관리자 정책", "증명한 실행 환경과 에포크, 정책이 맞을 때만 비공개 상태를 여는 키를 제공한다. 상태를 읽어 계산하려면 이 키가 필요하다. 여기서는 별도 확인 기록이 있어서 마지막에 설명했지만 시간상으로 결과 확정 뒤에 키를 준다는 뜻은 아니다."]],
    formulaQuestion: "두 실행자가 같은 라운드를 계산했는지 비교하려면 무엇을 함께 묶어야 할까?", formulaIdea: "라운드의 식별 정보와 입력 루트, 출력 루트, 내보낼 메시지의 해시값을 묶어 다시 해시를 계산한다. 이 요약값으로 상태 변화와 합의 계층에 전달할 결과를 함께 비교한다.", formula: String.raw`C=H(r\,\|\,R_{in}\,\|\,R_{out}\,\|\,H(M))`,
    mobileFormula: String.raw`\begin{aligned}C=H(&r\,\|\,R_{in}\,\|\,R_{out}\\&\|\,H(M))\end{aligned}`,
    annotatedFormula: String.raw`C=H(\underbrace{r}_{\text{라운드}}\,\|\,\underbrace{R_{in}\,\|\,R_{out}}_{\text{실행 전후 루트}}\,\|\,\underbrace{H(M)}_{\text{메시지 해시}})`,
    operations: [
      { expression: String.raw`R_{in}\,\|\,R_{out}`, annotation: ["라운드와 입력 루트를 같게 둔다","급여를 계산한 뒤의 출력 루트도 함께 넣는다"] },
      { expression: String.raw`H(M)`, annotation: ["보낼 메시지의 해시값까지 넣는다","R_out이 같아도 M이 다르면 C가 달라진다","결과가 다르면 불일치 처리 절차로 넘긴다"] },
    ],
    terms: [{ symbol: "r", name: "실행 라운드", description: "같은 ParaTime에서 실행 위치를 식별하는 라운드와 실행 환경 정보다." }, { symbol: "R_{in}", name: "입력 루트", description: "실행하기 전 MKVS 상태를 요약한 루트다." }, { symbol: "R_{out}", name: "출력 루트", description: "정해진 규칙대로 상태를 바꾼 뒤의 루트다." }, { symbol: "M", name: "실행 환경의 메시지", description: "합의 계층에 처리를 요청할 메시지를 순서대로 모은 것이다." }, { symbol: "C", name: "결과 요약값", description: "실행자들의 결과를 비교하고 루트 해시 서비스가 받아들일지 판단할 때 쓰는 값(커밋먼트)을 단순화한 모형이다." }],
    assumptions: ["실제 Oasis의 커밋먼트 표현과 서명, 위원회의 승인 정족수는 정해 둔 버전의 프로토콜과 소스 코드를 따른다.", "실행자들은 같은 실행 파일과 라운드 입력, 키 에포크를 사용한다.", "루트가 같아도 체인 밖의 처리 결과와 TEE의 부채널 방어는 따로 확인한다."], interpretation: "R_out이 같아도 M이 다르면 합의 계층에서 처리할 내용이 달라질 수 있다. 같은 결과로 승인하지 않고 예비 실행자가 참여하는 불일치 처리 절차로 넘긴다.",
    failures: [["실행자들의 출력 불일치", "결과를 확정하지 않고 불일치 처리에 예비 실행자를 부른다."], ["저장 확인서 누락", "해당 루트의 데이터를 사용할 수 있는지 확인할 때까지 결과 확정을 보류한다."], ["실행 환경의 인클레이브 식별값 불일치", "키 관리자의 키 지급은 0건이다."], ["에포크 전환 중 재시도", "라운드와 에포크, 정책 기록을 대조해 기한이 지난 키 요청은 거부한다."]],
    citations: [
      { anchor: <span id="paper-oasis-runtime" />, title: "Oasis Runtime Layer", href: "https://docs.oasis.io/core/runtime/", problem: "합의 계층과 실행 환경이 계산과 저장에서 맡는 책임을 구분해야 한다.", contribution: "여러 실행자가 같은 작업을 계산하고 결과의 불일치를 찾는 절차, 저장 확인서와 실행 환경의 메시지를 설명한다.", assumptions: "Oasis의 프로토콜과 실행 환경 버전, 위원회 설정을 고정한다.", scope: "Oasis의 합의 계층과 실행 환경이 나눠 맡는 일을 다룬다.", notClaim: "모든 ParaTime이 기밀 실행을 제공하지는 않는다. 루트가 같아도 외부 처리가 정확히 한 번 이뤄졌다고 보장할 수 없다." },
      { anchor: <span id="paper-oasis-roothash" />, title: "Oasis Root Hash service", href: "https://docs.oasis.io/core/consensus/services/roothash/", problem: "실행자가 제출한 결과 요약값을 합의 상태에서 검증하고 보관해야 한다.", contribution: "ExecutorCommit 거래와 실행 환경의 루트 및 메시지 관련 매개변수를 정의한다.", assumptions: "인용한 서비스 API와 네트워크 설정을 고정한다.", scope: "루트 해시 서비스가 제출값을 처리하는 절차와 필요한 최소 실행 상태를 다룬다.", notClaim: "실행 로직과 TEE의 기밀성, 저장한 데이터의 가용성까지 모두 인증하지는 않는다." },
      { anchor: <span id="paper-oasis-keymanager" />, title: "Oasis Key Manager", href: "https://docs.oasis.io/core/consensus/services/keymanager/", problem: "어느 인클레이브에 기밀 실행용 키를 제공할지 정책으로 정해야 한다.", contribution: "키 관리자의 실행 정책과 상태, 실행 환경 식별값에 따른 접근 제어를 설명한다.", assumptions: "SGX 키 관리자와 정책 문서, 에포크와 네트워크 버전을 고정한다.", scope: "Oasis의 키 관리자들이 협력하는 방식과 적용할 정책을 다룬다.", notClaim: "인클레이브 한 곳이 손상된 경우와 향후 CHURP의 보장 범위, 응용 프로그램 접근 제어는 별도로 평가한다." },
    ],
  },
  phala: {
    key: "phala", label: "2024년의 Phala 구조", title: "Phala에서 작업자 등록과 키 지급, 계약 실행과 외부 처리를 따로 확인한다",
    lead: "2024년 Phala 공식 기술 명세에 나온 급여용 Phat Contract 요청을 작업자 한 대가 처리하는 예다. 체인에 등록한 정보로 어떤 작업자인지 확인하고, 증명으로 어떤 코드와 신뢰 컴퓨팅 기반(TCB)에서 키를 만들었는지 살핀다. 키 분배는 게이트키퍼가 맡는다. 계약이 HTTP 요청을 보냈다면 그 외부 결과는 합의 상태와 별도로 기록한다.",
    reused: "SGX와 증명, ECDH 키 교환, 같은 요청의 재처리 방지와 외부 작업의 중복 반영 방지를 바탕으로 살핀다. 여기서는 2024년 공식 명세에 남은 pRuntime과 작업자, 게이트키퍼와 계약의 관계를 다룬다. 이후 Phala 문서는 dstack 중심으로 바뀌었으므로 당시 구조가 현재에도 그대로 적용된다고 볼 수 없다.",
    actors: [["체인", "등록부와 메시지", "작업자 식별값과 접속 주소, 계약 배정, 암호화한 메시지와 일회용 번호를 기록한다."], ["작업자", "TEE 안의 pRuntime", "증명 자료와 신원 확인용 키, ECDH 키를 갖춘 계산 노드다. 계약에 들어온 요청을 실행한다."], ["게이트키퍼", "키 관리 주체", "작업자와 게이트키퍼가 사용하는 키의 계층을 관리하고 키를 쓰는 기간인 에포크에 맞춰 배포를 중재한다."], ["Phat Contract", "체인 밖에서 실행하는 기밀 앱", "비공개 상태를 계산한다. HTTP 호출이나 서명처럼 외부에 영향을 주는 일은 별도로 기록한다."]],
    sequence: [["등록", "작업자 증명", "서명된 증명 보고서(quote)와 측정값, TCB와 신원 확인용 키를 검증한 뒤 작업자를 체인 등록부에 올린다."], ["분배", "게이트키퍼의 키 지급", "허용된 작업자와 계약, 에포크에 맞는 키 자료만 암호화해 제공한다."], ["호출", "발신자와 수신자, 일회용 번호와 입력", "클라이언트의 서명과 대상 계약, 일회용 번호, 암호문을 검증해 작업자 한 대의 실행 한 번에 연결한다."], ["확정", "상태와 외부 처리 기록", "계약의 상태 루트와 HTTP 호출이나 체인 거래의 시도를 따로 기록한다. 같은 작업을 구별하는 멱등성 키로 두 기록을 대조한다."]],
    formulaQuestion: "작업자 한 대가 여러 계약을 실행하면 키와 메시지의 사용 범위를 어떻게 나눌까?", formulaIdea: "해당 에포크의 비밀값에서 키를 파생할 때 작업자와 계약의 식별값, 용도를 함께 넣는다. 서로 다른 대상에 같은 키를 쓰지 않기 위해서다.", formula: String.raw`\begin{aligned}c&=\text{worker}\,\|\,\text{contract}\,\|\,\text{purpose}\\K&=\operatorname{KDF}(S_e,c)\end{aligned}`,
    mobileFormula: String.raw`\begin{aligned}c&=\text{worker}\\&\quad\|\,\text{contract}\\&\quad\|\,\text{purpose}\\K&=\operatorname{KDF}(S_e,c)\end{aligned}`,
    annotatedFormula: String.raw`\begin{aligned}c&=\underbrace{\text{worker}\,\|\,\text{contract}\,\|\,\text{purpose}}_{\text{키를 쓸 대상과 용도}}\\K&=\operatorname{KDF}(\underbrace{S_e}_{\text{에포크 비밀값}},c)\end{aligned}`,
    operations: [
      { expression: String.raw`\text{worker}\,\|\,\text{contract}\,\|\,\text{purpose}`, annotation: ["증명으로 확인한 작업자와 계약, 용도를 묶는다","순서와 길이가 분명한 바이트열로 바꾼다"] },
      { expression: String.raw`\operatorname{KDF}(S_e,c)`, annotation: ["에포크의 비밀값에서 조건별로 키를 만든다","한 조건만 달라도 다른 키를 얻는다","지난 에포크나 잘못된 대상에는 지급하지 않는다"] },
    ],
    terms: [{ symbol: "S_e", name: "에포크 비밀값", description: "게이트키퍼의 키 계층에서 해당 에포크의 출발점으로 쓰는 비밀값이다." }, { symbol: "worker", name: "작업자 식별값", description: "증명과 등록부에서 같은 작업자를 식별하는 공개 정보다." }, { symbol: "contract", name: "계약 식별값", description: "작업자 한 대 안에서도 호출할 대상을 구별하는 정보다." }, { symbol: "purpose", name: "사용 목적", description: "상태와 통신 채널, 서명처럼 키의 용도를 구분하는 표시다." }, { symbol: "c", name: "키를 파생할 조건", description: "작업자와 계약, 용도를 순서와 길이가 모호하지 않도록 바이트열로 바꾼 값이다." }, { symbol: "K", name: "용도가 정해진 키", description: "해당 에포크와 작업자, 계약, 용도에 한해 쓰는 파생 키다." }],
    assumptions: ["실제 Phala 키 계층과 알고리즘, 교체 방식은 정해 둔 버전의 구현과 명세를 따른다.", "식별값과 바이트열을 정해진 방식으로 표현해 서로 다른 조건이 같은 입력이 되지 않게 한다.", "키 파생 함수(KDF)만으로는 작업자가 손상됐는지, 계약 코드가 올바른지, 외부 서비스가 정직하게 응답하는지 보장할 수 없다."], interpretation: "계약이나 용도 중 하나만 달라져도 키를 파생할 조건이 달라진다. 지난 에포크나 다른 작업자, 다른 계약을 가리키는 메시지에는 같은 키를 주지 않는다. 키를 다음 세대로 옮기려면 그 절차를 정책에 명시해야 한다.",
    failures: [["클라이언트가 이미 쓴 일회용 번호", "호출 전에 거부한다. 상태 확정과 외부 처리 모두 0건이다."], ["등록하지 않았거나 등록 정보가 오래된 작업자", "키 분배와 계약 배정을 거부한다."], ["지정한 계약이 다른 경우", "해당 범위의 키를 내주지 않고 메시지 처리도 허용하지 않는다."], ["HTTP 요청을 보낸 뒤 응답 제한 시간 초과", "외부 처리 여부를 알 수 없으면 기록과 대조한다. 확인 없이 다시 보내지 않는다."]],
    citations: [
      { anchor: <span id="paper-phala-entities" />, title: "Phala Blockchain Entities · pinned legacy specification", href: "https://github.com/Phala-Network/phala-docs/blob/f64960997c1dbcf912e1d5295f75eeb151add2ba/tech-specs/blockchain/blockchain-entities.md", problem: "클라이언트와 작업자, 게이트키퍼의 역할과 메시지에 담긴 식별값을 구별해야 한다.", contribution: "각 주체의 역할과 작업자 및 게이트키퍼의 공개키, 호출에 들어가는 발신자(from), 수신자(to)와 일회용 번호(nonce)를 설명한다.", assumptions: "2024년 공식 문서의 f6496099 버전과 당시 배포한 실행 환경 및 체인의 버전을 고정한다.", scope: "당시 Phala의 구성 주체와 메시지, 작업자 등록 방식을 다룬다.", notClaim: "이후 dstack 기반 Phala Cloud의 구조나 작업자 코드와 증명 검증자, 키 교체가 올바르게 동작하는지까지 인증하지는 않는다." },
      { anchor: <span id="paper-phala-key-hierarchy" />, title: "Phala Secret Key Hierarchy · pinned legacy specification", href: "https://github.com/Phala-Network/phala-docs/blob/f64960997c1dbcf912e1d5295f75eeb151add2ba/tech-specs/blockchain/secret-key-hierarchy.md", problem: "여러 작업자와 계약의 신원 확인용 키, 통신용 키와 상태용 키를 구분해야 한다.", contribution: "작업자와 게이트키퍼의 신원 확인용 키와 통신, 키 계층에 관한 당시 공식 설계를 설명한다.", assumptions: "2024년 공식 문서의 f6496099 버전에 나온 키 알고리즘과 교체 절차, pRuntime의 범위를 따른다.", scope: "당시 Phala의 키 계층과 주체 사이의 통신을 다룬다.", notClaim: "이후 dstack의 키 관리 구조나 TEE 한 곳의 손상 위험, 운영 의사 결정과 응용 프로그램의 권한 부여 문제는 다루지 않는다." },
    ],
  },
  dstack: {
    key: "dstack", label: "dstack", title: "dstack은 compose manifest·CVM measurement·KMS key·RA-TLS endpoint를 한 workload identity로 묶는다",
    lead: "Payroll Docker Compose를 confidential VM으로 배포하는 한 흐름을 따라갑니다. TDX quote가 유효하다는 사실만으로 임의의 compose image·environment·KMS·gateway에 key를 내주면 안 됩니다. Manifest hash와 OS/event measurement, fresh report data, key purpose, endpoint certificate를 같은 app identity에 연결해야 합니다.",
    reused: "TDX/SEV-SNP quote·RATS·HKDF·artifact provenance의 공통 정본을 재사용하고 dstack VMM/guest-agent/KMS/gateway 연결만 소유합니다.",
    actors: [["VMM", "CVM lifecycle", "Pinned guest image와 manifest로 CVM을 생성하지만 application secret을 평문으로 소유하지 않습니다."], ["GUEST AGENT", "Workload API", "Container에 quote·key derivation interface를 제공하고 request를 current CVM identity에 결속합니다."], ["KMS", "Policy-gated root", "Quote·OS/app measurement·governance policy를 평가한 뒤 scoped application key를 제공합니다."], ["GATEWAY", "RA-TLS endpoint", "Attested application identity와 TLS endpoint를 묶고 routing·certificate lifecycle을 관리합니다."]],
    sequence: [["MANIFEST", "Compose + image identity", "Canonical compose·image digest·boot args·policy revision에서 app identity를 만듭니다."], ["BOOT", "CVM + event measurement", "TDX/SEV-SNP evidence와 OS/RTMR event log를 manifest에 연결합니다."], ["RELEASE", "KMS appraisal", "Fresh quote·TCB·allowed app/OS/KMS·purpose를 통과한 instance에만 key를 제공합니다."], ["SERVE", "RA-TLS + storage", "Endpoint certificate·disk key·migration generation을 app identity와 묶고 rotation receipt를 남깁니다."]],
    formulaQuestion: "같은 app의 storage key를 instance 교체 뒤 재현하면서도 다른 app·purpose와 분리하려면?", formulaIdea: "KMS root에서 canonical app identity, purpose와 epoch를 HKDF context로 사용합니다. Instance identity와 migration policy를 context에 넣을지는 threat model에 따라 명시합니다.", formula: String.raw`\begin{aligned}c&=\text{app\_id}\,\|\,\text{purpose}\,\|\,e\\K_{app}&=\operatorname{HKDF}(K_{root},c)\end{aligned}`,
    mobileFormula: String.raw`\begin{aligned}c&=\text{app\_id}\,\|\,\text{purpose}\,\|\,e\\K_{app}&=\operatorname{HKDF}(K_{root},c)\end{aligned}`,
    annotatedFormula: String.raw`\begin{aligned}c&=\underbrace{\text{app\_id}}_{\text{compose·image identity}}\,\|\,\underbrace{\text{purpose}}_{\text{disk·TLS 용도}}\,\|\,\underbrace{e}_{\text{key 세대}}\\K_{app}&=\underbrace{\operatorname{HKDF}(K_{root},c)}_{\text{policy 통과 뒤 파생}}\end{aligned}`,
    operations: [
      { expression: String.raw`\text{app\_id}\,\|\,\text{purpose}\,\|\,e`, annotation: ["compose manifest로 만든 app_id에","용도와 rotation epoch를 붙입니다"] },
      { expression: String.raw`\operatorname{HKDF}(K_{root},c)`, annotation: ["quote·measurement를 통과한 instance만","KMS root에서 이 context key를 받습니다","instance 교체 뒤에도 같은 app이면 재현"] },
    ],
    terms: [{ symbol: "K_{root}", name: "KMS root key", description: "Policy-gated KMS가 보호하는 derivation root입니다." }, { symbol: "app_id", name: "Application identity", description: "Canonical compose·image·OS/event policy에서 만든 workload identity입니다." }, { symbol: "purpose", name: "Key purpose", description: "Disk·TLS·application secret 등 사용 영역을 분리합니다." }, { symbol: "e", name: "Epoch", description: "Rotation·revocation·migration policy가 정한 key generation입니다." }, { symbol: "c", name: "Derivation context", description: "App identity·purpose·epoch을 canonical하게 직렬화한 context입니다." }, { symbol: "K_{app}", name: "Application key", description: "App·purpose·epoch scope에서만 지급하는 derived key입니다." }],
    assumptions: ["HKDF input serialization·root-key custody·policy version을 고정합니다.", "Verifier가 quote freshness·TCB·app/OS measurement·governance allowlist를 먼저 통과시킵니다.", "Deterministic derivation은 unauthorized rollback·clone·key exfiltration을 자동 막지 않습니다."], interpretation: "app_id·purpose·epoch 중 하나가 달라지면 다른 key가 나옵니다. 동일 app migration에서 key를 유지하려면 허용된 source/target identity와 epoch transition을 policy와 receipt로 명시해야 합니다.",
    failures: [["Compose/image hash drift", "Quote가 valid해도 app policy mismatch로 release 0"], ["Reused quote/report data", "Freshness 실패와 no key"], ["Wrong purpose or epoch", "다른 derived key 또는 deny, silent fallback 금지"], ["KMS success 후 guest crash", "Request ID·generation으로 release receipt reconcile"]],
    citations: [
      { anchor: <span id="paper-dstack-getting-started" />, title: "dstack Getting Started", href: "https://docs.phala.com/dstack/getting-started", problem: "Container app을 CVM·KMS·guest agent·gateway로 연결해야 합니다.", contribution: "dstack-vmm, gateway, KMS, guest-agent와 image build architecture를 설명합니다.", assumptions: "2026-11-02에 확인한 docs/repository release와 TDX host requirements를 고정합니다.", scope: "dstack component topology와 deployment entry입니다.", notClaim: "Tutorial 설정이 production hardening·governance·all-TEE portability를 보장하지 않습니다." },
      { anchor: <span id="paper-dstack-design" />, title: "dstack Whitepaper and design documents", href: "https://docs.phala.com/dstack/design-documents/whitepaper", problem: "OS image·KMS·gateway·governance를 hardware quote 너머의 trust path로 묶어야 합니다.", contribution: "dstack OS/KMS/gateway, published executable digest와 on-chain authorization 설계를 설명합니다.", assumptions: "Deployed contract·binary·image·TEE backend revision을 receipt에 고정합니다.", scope: "dstack trust-path design과 stated architecture입니다.", notClaim: "문서가 source reproducibility·contract governance·TEE compromise resistance를 자동 증명하지 않습니다." },
    ],
  },
};

function PlatformViz({ config }: { config: Config }) {
  return <figure data-viz={`${config.key}-runtime-boundary`} data-viz-canvas className="not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card"><figcaption className="border-b border-border/70 p-4 sm:p-6"><p className="text-sm font-semibold">{config.label}의 네 책임 주체</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Resource control·protected execution·key authorization·external effect를 한 상자로 합치지 않습니다.</p></figcaption><div className="grid gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-4">{config.actors.map(([tag,title,body])=><div key={tag} className="min-w-0 bg-background p-4 sm:p-5"><p className="text-[11px] font-bold tracking-[0.12em] text-primary">{tag}</p><p className="mt-2 break-keep text-sm font-semibold">{title}</p><p className="mt-2 break-words text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div></figure>;
}

function PlatformRoles({ config }: { config: Config }) {
  return <figure data-viz={`${config.key}-runtime-boundary`} data-viz-canvas className="not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card"><figcaption className="border-b border-border/70 p-4 sm:p-6"><p className="text-sm font-semibold">{config.label}에서 역할을 나눠 맡는 네 주체</p><p className="mt-1 text-xs leading-5 text-muted-foreground">자원을 관리하는 쪽과 보호된 영역에서 실행하는 쪽, 키 사용을 허용하는 쪽과 외부 처리를 맡는 쪽을 구분한다.</p></figcaption><div className="grid gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-4">{config.actors.map(([tag,title,body])=><div key={tag} className="min-w-0 bg-background p-4 sm:p-5"><p className="text-[11px] font-bold tracking-[0.12em] text-primary">{tag}</p><p className="mt-2 break-keep text-sm font-semibold">{title}</p><p className="mt-2 break-words text-xs leading-5 text-muted-foreground">{body}</p></div>)}</div></figure>;
}

export default function PlatformTeeArticle({ platform, slots }: { platform: PlatformKey; slots?: { beforeOverview?: ReactNode; beforeSequence?: ReactNode; beforeFormula?: ReactNode; beforeRelease?: ReactNode } }) {
  const config = CONFIG[platform];
  const illustrated = Boolean(slots?.beforeOverview);
  return (
    <article className={illustrated ? "min-w-0 space-y-14 [overflow-wrap:anywhere]" : "space-y-14"}>
      <section id="overview" className="space-y-6">
        {illustrated ? (
          <>
            <p className="text-sm font-semibold text-primary">{config.label} · 보호 경계부터</p>
            <h2 className="text-3xl font-bold tracking-tight">{config.title}</h2>
          </>
        ) : (
          <header className="space-y-3"><p className="text-sm font-semibold text-primary">{config.label} · 보호 경계부터</p><h2 className="text-3xl font-bold tracking-tight">{config.title}</h2></header>
        )}
        {slots?.beforeOverview}
        <p className="text-lg leading-8 text-foreground/90">{config.lead}</p>
        <aside className="rounded-lg border border-border p-4 text-sm leading-6">{config.reused}</aside>
        {illustrated ? <PlatformRoles config={config} /> : <PlatformViz config={config} />}
        <ContentBoundary article={config.key} />
      </section>
      <section id="execution-boundary" className="space-y-6">
        {illustrated ? (
          <>
            <p className="text-sm font-semibold text-primary">01 · 처리 경계</p>
            <h2 className="mt-2 text-2xl font-bold">요청에서 상태 확정과 외부 처리까지 기록을 따라간다</h2>
          </>
        ) : (
          <header><p className="text-sm font-semibold text-primary">01 · Execution boundary</p><h2 className="mt-2 text-2xl font-bold">요청이 들어와 state와 외부 effect가 생길 때까지 receipt를 잇는다</h2></header>
        )}
        {slots?.beforeSequence}
        <div className="grid gap-3 md:grid-cols-2">{config.sequence.map(([tag,title,body],i)=><div key={tag} className="rounded-lg border border-border p-4"><p className="text-xs font-bold text-primary">{String(i+1).padStart(2,"0")} · {tag}</p><p className="mt-2 font-semibold">{title}</p><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p></div>)}</div>
        {illustrated ? (
          <><p><strong>실행 대상 확인 → 입력 범위 검사 → 보호된 영역에서 실행 → 내부 상태 확정 → 외부 처리 결과 기록</strong> 순서를 지킨다. 제한 시간이 지났다고 곧바로 실패로 단정하거나 성공 응답만 보고 외부 처리를 되풀이하면 안 된다. 시도별 ID와 세대, 입력과 출력의 해시값, 소유자를 기록하고 재시작할 때 처리 결과와 대조한다.</p></>
        ) : (
          <><p>공통 원칙은 <strong>identity 확인 → bounded input 검증 → protected execution → private state commit → external effect receipt</strong>입니다. Timeout을 곧 실패로 단정하거나 성공 응답만 보고 effect를 재실행하지 않고, attempt ID·generation·input/output digest·owner를 저장해 restart 뒤 reconcile합니다.</p></>
        )}
      </section>
      <section id="identity-key" className="space-y-6">
        {illustrated ? (
          <>
            <p className="text-sm font-semibold text-primary">02 · 식별값과 키</p>
            <h2 className="mt-2 text-2xl font-bold">{platform === "op-tee" ? "세션과 명령, 메모리와 키 권한을 검사한다" : platform === "oasis" ? "두 실행자의 상태 루트와 메시지를 함께 비교한다" : "작업자와 계약, 용도에 따라 쓸 키를 나눈다"}</h2>
          </>
        ) : (
          <header><p className="text-sm font-semibold text-primary">02 · Identity와 key</p><h2 className="mt-2 text-2xl font-bold">측정값과 key 지급 조건을 구별한다</h2></header>
        )}
        {slots?.beforeFormula}
        <ExplainedFormula question={config.formulaQuestion} idea={config.formulaIdea} formula={config.formula} mobileFormula={config.mobileFormula} annotatedFormula={config.annotatedFormula} operations={config.operations} terms={config.terms} assumptions={config.assumptions} interpretation={config.interpretation}/>
        {config.citations.map((item,i)=><div key={item.title}>{item.anchor}<CitationBlock source={item.title} citeKey={i+1} href={item.href}><p><strong>문제:</strong> {item.problem}</p><p><strong>기여:</strong> {item.contribution}</p><p><strong>전제:</strong> {item.assumptions}</p><p><strong>근거 범위:</strong> {item.scope}</p><p><strong>하지 않는 주장:</strong> {item.notClaim}</p></CitationBlock></div>)}
      </section>
      <section id="release-gate" className="space-y-6">
        {illustrated ? (
          <>
            <p className="text-sm font-semibold text-primary">03 · 배포 전 시험</p>
            <h2 className="mt-2 text-2xl font-bold">{platform === "op-tee" ? "만료된 세션과 저장 중 전원 차단을 시험한다" : platform === "oasis" ? "결과가 다르거나 저장 확인서가 없으면 확정을 보류한다" : "지난 요청과 응답을 받지 못한 외부 호출을 시험한다"}</h2>
          </>
        ) : (
          <header><p className="text-sm font-semibold text-primary">03 · Failure와 release gate</p><h2 className="mt-2 text-2xl font-bold">오래된 identity와 중간 crash를 다시 실행한다</h2></header>
        )}
        {slots?.beforeRelease}
        <div className="overflow-hidden rounded-lg border border-border">
          <div className="grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] bg-muted/40 px-4 py-3 text-xs font-semibold">
            <span>{illustrated ? "시험 상황" : "실패 주입"}</span>
            <span>{illustrated ? "기대하는 결과" : "기대 oracle"}</span>
          </div>
          {config.failures.map(([fault,oracle])=><div key={fault} className="grid grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-3 border-t border-border px-4 py-3 text-sm"><span className="font-medium">{fault}</span><span className="text-muted-foreground">{oracle}</span></div>)}
        </div>
        {illustrated ? (
          <><p>기존 버전과 후보 버전에서 작업과 입력 묶음, 실행 환경 버전, 정책과 시계를 같게 맞춘다. 외부 서비스 응답도 같은 방식으로 모사해 변경에 따른 차이만 비교한다.</p><p>허가 없이 키를 지급하거나 외부 처리를 실행한 사례는 반드시 0건이어야 한다. 상태 루트와 처리 기록, 실패 사유, 복구 시간, 처리 시간의 중앙값(p50)과 99백분위수(p99)를 비교한다. 시험에 실패하면 실행 환경과 이미지, 정책, 키 세대와 저장소 스냅샷을 이전 버전으로 되돌린다.</p></>
        ) : (
          <><p>기존 버전과 후보 버전에는 같은 workload, 입력 묶음, runtime version, policy와 clock을 사용합니다. 외부 서비스도 같은 stub으로 고정해 변경 효과만 비교합니다.</p><p>허가되지 않은 key 지급과 외부 효과는 반드시 0건이어야 합니다. 상태 root, 처리 영수증, 실패 이유, 복구 시간과 p50·p99를 함께 비교합니다. 실패하면 이전 runtime과 image, policy, key generation과 storage snapshot으로 되돌립니다.</p></>
        )}
      </section>
    </article>
  );
}
