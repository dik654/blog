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
      title="Private page와 shared page의 보안 성질은 서로 다르다"
      description="Host와 I/O를 하려면 명시적인 shared buffer가 필요하며, 그 경계에서 다시 검증·암호화해야 합니다."
      steps={[
        ["PRIVATE", "TEE private memory", "CPU package 밖에서는 암호화되고 ownership·translation policy로 host 접근을 제한합니다."],
        ["CACHE", "CPU 내부 평문", "실행하려면 cache/register에서 평문이 되므로 microarchitecture·side channel 위험은 남습니다."],
        ["SHARED", "Host-visible buffer", "Network·disk I/O를 위해 공유한 bytes는 untrusted input/output으로 취급합니다."],
        ["VERIFY", "Copy·validate·commit", "Length·schema·counter를 검증하고 private state는 성공 뒤 한 번만 갱신합니다."],
      ]}
    />
  );
}

export function AttestationViz() {
  return (
    <FlatFlow
      id="rats-attestation-flow"
      title="Evidence를 검증한 뒤에도 relying party의 authorization이 한 단계 더 남는다"
      description="RATS의 Attester·Verifier·Relying Party를 분리하면 ‘서명이 맞다’와 ‘secret을 줘도 된다’를 혼동하지 않습니다."
      steps={[
        ["CHALLENGE", "Relying Party", "예측하기 어려운 nonce와 요청 context를 보냅니다."],
        ["EVIDENCE", "Attester", "Measurement·TCB claim·nonce binding을 attestation key로 보호합니다."],
        ["APPRAISE", "Verifier", "Signature·endorsement·reference value·freshness 정책으로 attestation result를 만듭니다."],
        ["AUTHORIZE", "Relying Party", "Result와 업무 정책을 함께 적용해 payroll key release·deny·review를 결정합니다."],
      ]}
    />
  );
}
