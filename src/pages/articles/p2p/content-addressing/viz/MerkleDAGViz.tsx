import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "루트에 하위 블록의 주소를 적는다",
    body: "프로젝트 루트에 hello가 든 raw 블록과 src 디렉터리의 CID가 들어 있다. 화살표는 상위 블록에서 하위 블록으로 이어지는 링크다.",
  },
  {
    label: "lib.rs 한 바이트를 고친다",
    body: "lib.rs를 v1에서 v2로 고치면 해시값이 바뀌어 C_lib2가 생긴다. 이 단계에서는 새 파일의 주소만 구했고 기존 src에는 아직 C_lib1이 적혀 있다.",
  },
  {
    label: "src와 루트에 새 주소를 넣는다",
    body: "src에 C_lib2를 넣으면 C_src2가 생긴다. 루트에 C_src2를 넣으면 루트 주소도 C_root2로 바뀐다.",
  },
  {
    label: "두 루트가 같은 hello 블록을 가리킨다",
    body: "새 루트도 기존 raw 블록의 CID를 그대로 쓴다. 버전 사이에 같은 블록을 공유하면 중복 저장을 줄일 수 있다.",
  },
];

function Block({ name, cid, active }: { name: string; cid: string; active: boolean }) {
  return (
    <div className={`rounded-lg border px-1 py-2 ${active ? "border-primary bg-primary/10 font-bold" : "bg-muted/20"}`}>
      <p>{name}</p>
      <code className="font-semibold">{cid}</code>
    </div>
  );
}

export default function MerkleDAGViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <div role="group" aria-label="lib.rs에서 src를 거쳐 루트까지 바뀌는 주소와 같은 주소를 쓰는 readme" className="w-full max-w-sm text-center text-sm leading-6">
          <div className="mx-auto w-1/2">
            <Block name="프로젝트 루트" cid={step >= 2 ? "C_root2" : "C_root1"} active={step === 0 || step === 2} />
          </div>
          <div aria-hidden="true" className="mx-auto h-3 w-1/2 border-x border-t" />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p aria-hidden="true">↓</p>
              <Block name="readme" cid="bafk…4yeq" active={step === 3} />
              <p className="mt-2 font-mono">raw hello</p>
              <p className="text-xs">{step === 3 ? "두 버전이 공유" : "변경 없음"}</p>
            </div>
            <div>
              <p aria-hidden="true">↓</p>
              <Block name="src" cid={step >= 2 ? "C_src2" : "C_src1"} active={step === 2} />
              <p>{step === 1 ? "연결 전" : "↓"}</p>
              <Block name={step ? "lib.rs v2" : "lib.rs v1"} cid={step ? "C_lib2" : "C_lib1"} active={step === 1} />
            </div>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">C_root, C_src, C_lib는 CID를 줄여 쓴 이름이다.</p>
        </div>
      )}
    </StepViz>
  );
}
