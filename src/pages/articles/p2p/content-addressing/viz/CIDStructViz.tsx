import StepViz from "@/components/ui/step-viz";

const STEPS = [
  {
    label: "첫 글자 b를 보고 base32를 읽는다",
    body: "멀티베이스 접두사 b는 이진 CID를 base32로 적었다는 표시다. 이진 CID 안에는 이 글자가 들어 있지 않다.",
  },
  {
    label: "0x01은 버전 1을 뜻한다",
    body: "부호 없는 가변 길이 정수를 최소 길이로 읽는다. 예약된 버전 0x02·0x03이나 필요 이상으로 길게 적은 정수는 거부한다.",
  },
  {
    label: "0x55는 raw 코덱을 가리킨다",
    body: "내용 형식 코드(multicodec)를 보면 바이트를 어떤 형식으로 읽을지 알 수 있다. 여기서는 hello의 바이트를 그대로 읽는다.",
  },
  {
    label: "0x12와 0x20 다음에 해시값이 온다",
    body: "0x12는 sha2-256, 0x20은 해시값이 32바이트라는 뜻이다. 정확히 32바이트를 읽고 뒤에 더 남는 바이트가 있으면 거부한다.",
  },
];

const CID = "bafkreibm6jg3ux5qumhcn2b3flc3tyu6dmlb4xa7u5bf44yegnrjhc4yeq";

const PARTS = [
  { label: "01", sub: "버전 CIDv1", step: 1 },
  { label: "55", sub: "코덱 raw", step: 2 },
  { label: "12", sub: "함수 sha2-256", step: 3 },
  { label: "20", sub: "길이 32바이트", step: 3 },
  { label: "2cf24dba…38b9824", sub: "hello의 해시값", step: 3 },
];

export default function CIDStructViz() {
  return (
    <StepViz steps={STEPS}>
      {(step) => (
        <div role="group" aria-label="hello의 CIDv1 문자열을 이진 필드로 분해한 결과" className="w-full max-w-md text-sm">
          <p className="rounded-lg border p-2 font-mono leading-6 [overflow-wrap:anywhere]">
            <strong className="rounded bg-primary px-1 text-primary-foreground">b</strong>{CID.slice(1)}
          </p>
          <p className="my-3 text-center">↓ b를 떼고 base32를 풀어 16진수로 표시</p>
          <ol className="space-y-1">
            {PARTS.map((part) => (
              <li key={part.label} aria-current={step === part.step ? "step" : undefined}
                className={`flex min-w-0 flex-wrap items-center justify-between gap-1 rounded-lg border p-2 ${
                  step === part.step ? "border-primary bg-primary/10 font-bold" : step > part.step ? "bg-muted/30" : "border-dashed text-muted-foreground"
                }`}>
                <code>{part.label}</code>
                <span>{part.sub}</span>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-xs">마지막 세 칸이 멀티해시다. 함수 코드와 길이, 해시값이 이어진다.</p>
        </div>
      )}
    </StepViz>
  );
}
