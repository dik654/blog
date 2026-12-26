import SceneShell from "./SceneShell";

const SCENES = [
  {
    label: "요약 하나", summary: "마지막 상태만 전달",
    note: "고정된 크기의 요약 q(X) 하나만 넘기는 방식이다. 디코더는 이 요약에서 시작해 번역을 끝낼 때까지 원문의 각 위치를 직접 다시 읽지 못한다.",
  },
  {
    label: "위치별 상태", summary: "필요한 비율을 매번 계산",
    note: "어텐션은 두 위치의 상태를 모두 보관한다. 지금 필요한 내용과 얼마나 잘 맞는지 점수를 매긴 뒤 위치마다 가중치를 정한다. 여기서는 각각 0.25와 0.75다.",
  },
  {
    label: "문맥 벡터", summary: "(0.5, 0) + (0, 3) = (0.5, 3)",
    note: "두 상태에 가중치를 곱해 더하면 이번 출력에 쓸 문맥 벡터가 된다. 다음 토큰을 고를 때는 가중치도 달라질 수 있다. 원인을 따지려면 점수와 실제로 더한 값, 이후 디코더의 계산까지 살펴야 한다.",
  },
] as const;

export default function BottleneckAttentionBridgeViz() {
  return (
    <SceneShell
      eyebrow="고정된 요약과 어텐션"
      title="원문 두 위치에서 얼마씩 읽어 올까?"
      description="원문을 읽은 인코더 상태가 h₁=(2,0), h₂=(0,4)라고 하자(가정). 두 방식 모두 인코더가 읽고 디코더가 쓴다."
      ariaLabel="마지막 요약만 전달하는 방식과 두 위치를 가중합해 문맥 벡터를 만드는 방식"
      scenes={SCENES}
      render={(active) => (
        <div className="grid grid-cols-2 gap-2 text-center text-sm tabular-nums">
          <div className={`rounded-md border p-2 ${active === 0 ? "border-dashed" : "border-primary"}`}>h₁ = (2, 0)</div>
          <div className="rounded-md border border-primary p-2">h₂ = (0, 4)</div>
          {[["0.25", "(0.5, 0)"], ["0.75", "(0, 3)"]].map(([weight, part], i) => (
            <div key={weight}>
              <p className="py-1 text-primary">{active > 0 ? "↓ × " + weight : i === 0 ? "직접 조회 없음" : "↓ 마지막 상태"}</p>
              <p className="rounded-md border px-1 py-2">{active === 0 ? (i === 0 ? "—" : "요약 q(X)") : active === 1 ? "가중치 적용 전" : part}</p>
            </div>
          ))}
          <p className="col-span-2">↓ 디코더가 받는 정보</p>
          <strong className="col-span-2 rounded-md border border-primary bg-primary/5 px-1 py-2 text-primary">
            {active === 0 ? "한 번 받은 요약 q(X)" : active === 1 ? "0.25h₁ + 0.75h₂" : "문맥 벡터 (0.5, 3)"}
          </strong>
        </div>
      )}
    />
  );
}
