import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "lib.rs를 고치면 새 루트가 생긴다",
    body: "프로젝트 v1의 주소 C_root1은 그대로다. lib.rs를 고친 v2에는 새 주소 C_root2가 붙는다. 두 주소는 각각 한 버전을 가리킨다.",
  },
  {
    label: "IPNS에서 유효한 레코드를 고른다",
    body: "같은 공개 키에서 나온 이름으로 seq 7과 seq 8을 찾았다. 서명과 유효 기간을 확인하고 통과한 후보 중 순번이 높은 쪽을 고른다.",
  },
  {
    label: "DNSLink에서 같은 경로를 얻는다",
    body: "_dnslink.docs.example의 TXT 레코드가 /ipfs/C_root2를 가리킨다. 경로를 정할 권한은 DNS 영역 운영자에게 있고 DNS 보안 설정도 따로 확인해야 한다.",
  },
  {
    label: "블록을 받아 CID와 대조한다",
    body: "IPNS나 DNSLink로 얻은 결과는 파일을 가리키는 경로다. 제공자에게서 받은 루트는 C_root2와 대조하고, 하위 블록도 각각의 CID와 대조한다.",
  },
];

export default function ResolutionViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <div role="group" aria-label="IPNS와 DNSLink에서 같은 루트로 가는 두 경로와 검증 절차" className="w-full max-w-md space-y-2 text-center text-sm leading-6 [overflow-wrap:anywhere]">
          <div className="grid grid-cols-2 gap-2">
            {["C_root1", "C_root2"].map((root, i) => (
              <div key={root} className={i ? "rounded-lg border border-primary bg-primary/5 py-1" : "rounded-lg border py-1"}>
                <p>프로젝트 v{i + 1}</p>
                <code>{root}</code>
                <p className="text-xs">{i ? "새 주소" : "기존 주소"}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className={`rounded-lg border px-1 py-2 ${step === 1 ? "border-primary bg-primary/10" : ""}`}>
              <b>IPNS</b>
              <p className="font-mono">/ipns/k51…</p>
              <p className="text-xs">공개 키로 만든 이름</p>
              <p className="mt-1">seq 7 · seq 8</p>
              <p className="text-xs">{step > 0 ? "서명과 만료 확인 후 8 선택" : "두 후보 확인 전"}</p>
            </div>
            <div className={`rounded-lg border px-1 py-2 ${step === 2 ? "border-primary bg-primary/10" : ""}`}>
              <b>DNSLink</b>
              <p className="font-mono">docs.example</p>
              <p className="text-xs">_dnslink TXT</p>
              <p className="mt-1 font-mono text-xs">{step >= 2 ? "dnslink=/ipfs/C_root2" : "조회 전"}</p>
            </div>
          </div>
          <div className="grid grid-cols-2" aria-hidden="true">
            <span>{step > 0 ? "↘" : "·"}</span><span>{step >= 2 ? "↙" : "·"}</span>
          </div>
          <p className="font-mono font-bold">{step ? "/ipfs/C_root2" : "경로 확인 전"}</p>
          <div className={`rounded-lg border p-2 ${step === 3 ? "border-primary bg-primary/10" : ""}`}>
            <p>{step === 3 ? "루트와 하위 블록 수신 → CID 검증" : "제공자에게 요청하기 전"}</p>
            <p className="text-xs">각 블록의 해시값이 CID와 맞는지 확인한다.</p>
          </div>
        </div>
      )}
    </StepViz>
  );
}
