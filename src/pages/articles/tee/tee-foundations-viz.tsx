type Step = readonly [string, string, string];

function FlatFlow({
  id,
  title,
  description,
  steps,
}: {
  id: string;
  title: string;
  description: string;
  steps: readonly Step[];
}) {
  return (
    <figure
      data-viz={id}
      data-viz-canvas
      className="not-prose my-8 min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card"
    >
      <figcaption className="border-b border-border/70 p-4 sm:p-6">
        <p className="text-sm font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">{description}</p>
      </figcaption>
      <div className="grid min-w-0 gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([eyebrow, heading, body]) => (
          <div key={eyebrow} className="min-w-0 bg-background p-4 sm:p-5">
            <p className="text-[11px] font-bold tracking-[0.12em] text-primary">{eyebrow}</p>
            <p className="mt-2 break-keep text-sm font-semibold text-foreground">{heading}</p>
            <p className="mt-2 break-words text-xs leading-5 text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function HardwareBoundaryViz() {
  return (
    <FlatFlow
      id="hardware-security-boundary"
      title="급여 파일의 키를 주기 전에 네 가지를 확인한다"
      description="암호화와 별개로 무결성, 최신성, 복구 절차까지 확인한다."
      steps={[
        ["위협", "누구를 믿지 않을까?", "호스트 운영체제와 가상 머신 관리자, 메모리 관찰자를 가정한다. 프로그램 오류와 부채널은 따로 본다."],
        ["보호", "무엇을 막을까?", "부팅 때 서명을 확인하고 메모리를 암호화한다. 누가 접근할 수 있는지도 정한다."],
        ["탐지", "무엇을 확인할까?", "측정값과 사건 기록, 원격 증명 자료로 실제 상태를 판정한다."],
        ["복구", "실패하면 어떻게 할까?", "키를 주지 않고 이전 펌웨어로 되돌리는 일을 막는다. 정상 이미지로 복구하고 감사 기록을 남긴다."],
      ]}
    />
  );
}

export function MeasuredBootViz() {
  return (
    <FlatFlow
      id="measured-boot-pcr"
      title="이벤트 로그에는 항목을 적고 PCR에는 순서대로 해시값을 쌓는다"
      description="검증자는 서명된 보고서의 PCR 값과 로그로 다시 계산한 값을 대조하고 각 항목을 승인 기준과 비교한다."
      steps={[
        ["항목 1", "펌웨어", "펌웨어의 바이트열에서 구한 해시값과 설명을 로그에 적고 PCR에 이 값을 누적한다."],
        ["항목 2", "부트로더", "직전 PCR 값 뒤에 새 해시값을 붙여 다시 해시를 계산한다. 순서가 달라지면 최종값도 보통 달라진다."],
        ["항목 3", "커널", "보안 부팅의 서명 허용 여부와 별개로 실제로 선택한 커널을 측정한다."],
        ["판정", "기록과 정책 비교", "보고서의 서명과 일회용 값, 로그 재계산 결과와 기준값, 신뢰 컴퓨팅 기반(TCB)의 상태를 함께 확인한다."],
      ]}
    />
  );
}

export function TeeMemoryViz() {
  return (
    <FlatFlow
      id="tee-memory-boundary"
      title="급여 기록과 입출력 자료가 놓이는 곳을 구분한다"
      description="장치와 공유한 자료는 검증한다. 외부에 보내는 값도 공개 범위를 정하고 필요한 암호화를 적용한다."
      steps={[
        ["저장", "전용 메모리", "CPU 패키지 밖의 자료는 암호화한다. 소유권과 주소 변환 규칙으로 호스트의 접근을 제한한다."],
        ["계산", "CPU 안의 평문", "계산할 때는 캐시와 레지스터에 평문이 놓인다. CPU의 내부 동작에서 정보가 드러날 수 있는 부채널은 별도로 살핀다."],
        ["입출력", "공유 버퍼", "호스트가 볼 수 있는 공간을 거쳐 네트워크나 디스크와 통신한다. 이 영역에서 받은 자료는 검증해야 한다."],
        ["반영", "복사본 검사", "전용 버퍼로 가져온 자료의 길이와 형식, 순번을 확인한다. 계산에 성공하면 급여 기록을 한 번만 바꾼다."],
      ]}
    />
  );
}

export function AttestationViz() {
  return (
    <FlatFlow
      id="rats-attestation-flow"
      title="실행 환경이 보낸 보고서가 키 지급 결정으로 이어진다"
      description="원격 증명 절차(RATS)에서는 보고서 작성과 평가, 지급 권한 판단을 구분한다."
      steps={[
        ["요청", "키 관리 서비스", "급여 앱에 이번 요청의 정보와 미리 짐작하기 어려운 일회용 값을 보낸다."],
        ["보고", "증명자", "실행 환경의 측정값과 신뢰 컴퓨팅 기반(TCB)의 상태, 일회용 값을 한데 담아 증명 키로 서명한다."],
        ["평가", "검증자", "서명과 보증 자료, 기준값을 확인한다. 자료가 이번 요청과 연결됐는지도 살펴 증명 결과를 보낸다."],
        ["결정", "키 관리 서비스", "결과에 업무 정책을 적용한다. 급여 키를 지급하거나 거부하고, 추가 확인이 필요하면 검토를 요청한다."],
      ]}
    />
  );
}
