export default function PowerLimitExperiment() {
  return (
    <div id="power-limit-experiment" className="space-y-5 scroll-mt-20">
      <h3 className="text-xl font-semibold">전력 한도를 낮춘 뒤 무엇을 비교할까요?</h3>
      <p>
        전력 한도를 낮춘 GPU가 계속 요청을 처리하는 것은 자연스러운 동작입니다.
        지원하는 장치는 허용 전력에 맞춰 성능 상태를 조절합니다. 계산이 많은 작업과
        메모리 전송을 기다리는 작업은 영향을 받는 정도가 달라, 전력 감소율만으로
        처리량 감소율을 계산할 수 없습니다. 같은 모델과 입력으로 응답 시간,
        완료한 요청 수, 오류와 입력 전력을 함께 재야 합니다.
      </p>
      <p>
        먼저 GPU UUID, 요청한 전력 한도와 실제 적용된 한도, 기본·최소·최대 한도를 저장합니다.
        <code> nvidia-smi -q -d POWER,TEMPERATURE,CLOCK,PERFORMANCE </code>
        출력으로 온도와 클록 제한 이유도 확인합니다. 필드 지원 범위는 장치와 드라이버에
        따라 달라집니다. 한도를 바꿀 때는 지원 범위 안의 값을 사용하고, 같은 부하를
        충분히 예열한 뒤 반복 측정합니다. 마지막에는 저장한 설정으로 복구하고 다시 확인합니다.
      </p>
      <p>
        가령 같은 측정 구간의 서버 전체 평균 입력 전력이 500W에서 400W로 줄었다고 가정합니다.
        정상 완료한 요청이 초당 10건에서 9건으로 바뀌었다면, 건당 에너지는 각각 50J와 약 44.4J입니다.
        이 경우 처리량은 10% 줄고 건당 에너지는 약 11.1% 줄지만, p95 응답 시간이
        업무의 허용 시간을 넘으면 그 설정은 채택하기 어렵습니다. GPU 보드 전력과
        서버 전체 입력 전력을 같은 계측값으로 섞으면 이 비교가 성립하지 않습니다.
      </p>
      <p>
        전력 제한 뒤에도 PCIe 오류, GPU 오류 로그, 팬과 전원공급장치 경보를 같은
        시간축으로 확인합니다. 짧은 요청 시험을 통과한 결과는 그 조건의 정상 동작을
        보여 주며, 장시간 부하와 전원 경로 장애 시험은 각각의 기록으로 판단합니다.
        측정 결과를 적을 때는 전력 한도, 장비·드라이버, 모델, 요청 길이와 동시 요청 수를
        함께 남겨 다음 시험과 비교합니다.
      </p>
      <p className="text-sm text-muted-foreground">
        명령과 전력 관리 동작의 근거는 NVIDIA 공식 문서이며, 500W·400W 사례는 설명용 가정입니다.
        {" "}<a href="https://docs.nvidia.com/deploy/nvidia-smi/index.html" className="text-primary underline">NVIDIA System Management Interface</a>
      </p>
    </div>
  );
}
