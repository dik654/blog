import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "URL로 파일을 요청한다",
    body: "https://files.example/readme.txt에 요청하면 오늘은 hello, 내일은 hello!가 올 수 있다. 서버의 주소는 그대로여도 응답은 바뀐다.",
  },
  {
    label: "CID로 받을 내용을 정한다",
    body: "이 예에서 원본은 hello 다섯 글자를 담은 raw 바이트다. CID에 들어 있는 SHA-256 해시값이 비교 기준이다.",
  },
  {
    label: "두 제공자의 응답을 나란히 놓는다",
    body: "제공자 A와 B가 각각 응답했다고 하자. CID를 알아도 제공자를 찾을 수 있는지, 실제로 응답하는지는 별개의 문제다.",
  },
  {
    label: "받은 바이트를 CID와 대조한다",
    body: "받은 바이트의 SHA-256 해시값이 CID에 든 값과 같을 때만 받아들인다. 이 검사로 작성자, 내용의 진실성, 악성 코드 유무까지 확인할 수는 없다.",
  },
];

export default function AddressingCompareViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <div role="group" aria-label="같은 파일을 요청해 받은 두 응답을 CID와 대조하는 과정" className="w-full max-w-md space-y-2 text-center text-sm leading-6">
          <div className="rounded-lg border bg-muted/30 py-2">
            <p className="font-mono [overflow-wrap:anywhere]">files.example/readme.txt</p>
            <p className="text-xs">같은 위치에서도 응답은 바뀔 수 있다</p>
          </div>
          <div className={step >= 1 ? "rounded-lg border border-primary bg-primary/5 py-2" : "rounded-lg border border-dashed py-2 text-muted-foreground"}>
            <div>raw CIDv1 · <code>bafk…4yeq</code></div>
            <b>기댓값은 UTF-8로 쓴 hello의 해시값</b>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {["hello", "hello!"].map((reply, i) => (
              <div key={reply} className="min-w-0">
                <p>제공자 {i ? "B" : "A"}</p>
                <p className="rounded-lg border bg-muted/30 py-1 font-mono text-base">
                  {step < 2 ? "응답 전" : "hello"}{i && step >= 2 ? <strong className="text-rose-700 dark:text-rose-300">!</strong> : null}
                </p>
                <div className={step >= 3 ? "" : "text-muted-foreground"}>
                  <p aria-hidden="true">↓</p>
                  <p className="text-xs">SHA-256 대조</p>
                  <p className={step < 3 ? "border-t pt-1" : i ? "border-t-2 border-dashed border-rose-600 pt-1" : "border-t-2 border-emerald-600 pt-1"}>
                    <b>{step < 3 ? "확인 전" : i ? "불일치 · 거부" : "일치 · 수락"}</b>
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">CID는 검증 기준이고 파일을 찾고 받는 과정은 별도다.</p>
        </div>
      )}
    </StepViz>
  );
}
