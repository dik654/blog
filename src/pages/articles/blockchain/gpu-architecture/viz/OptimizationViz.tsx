import { Arrow, GpuFlow, GpuNode } from "./GpuArchitectureVizPrimitives";

export default function OptimizationViz() {
  return (
    <GpuFlow
      title="가장 오래 걸린 구간을 찾고 한 조건씩 바꾼다"
      description="같은 커널에서 명령 수, 메모리 전송량과 활성 워프 수를 측정한다. 병목으로 의심되는 조건을 하나 바꾼 뒤 계산 결과와 실행 시간을 다시 확인한다."
    >
      <div className="grid min-w-0 items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <GpuNode
          title="프로파일러로 측정"
          detail="커널 시간과 대기 원인, 전송량"
          tone="host"
        />
        <Arrow label="분류" />
        <GpuNode
          title="병목 후보"
          detail="연산, 지연, 대역폭"
          tone="risk"
        />
        <Arrow label="한 조건 변경" />
        <GpuNode
          title="실행 결과 확인"
          detail="같은 입력과 올바른 출력"
          tone="compute"
        />
      </div>
      <div className="mt-5 grid min-w-0 gap-3 sm:grid-cols-3">
        <GpuNode
          title="메모리 요청 묶기"
          detail="전송당 실제로 쓴 바이트 수"
          tone="memory"
        />
        <GpuNode
          title="점유율 조정"
          detail="대기 중 실행할 워프가 쓸 자원"
          tone="control"
        />
        <GpuNode
          title="커널 합치기"
          detail="호출과 HBM 왕복 횟수 줄이기"
          tone="compute"
        />
      </div>
    </GpuFlow>
  );
}
