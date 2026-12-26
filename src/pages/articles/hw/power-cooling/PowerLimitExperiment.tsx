export default function PowerLimitExperiment() {
  return (
    <div id="power-limit-experiment" className="space-y-5 scroll-mt-20">
      <h3 className="text-xl font-semibold">전력 한도를 낮춘 뒤 무엇을 비교할까?</h3>
      <p>
        전력 한도를 낮춘 GPU가 요청을 계속 처리하는 것은 자연스러운 동작이다. 이를
        지원하는 장치는 허용 전력에 맞춰 성능 상태를 조절하는데, 계산이 많은 작업과
        메모리 전송을 기다리는 작업은 받는 영향이 달라서 전력이 준 비율만으로는
        처리량이 얼마나 줄지 셈할 수 없다. 그러니 같은 모델과 입력으로 응답 시간,
        완료한 요청 수, 오류와 입력 전력을 함께 재야 한다.
      </p>
      <p>
        먼저 GPU UUID, 요청한 전력 한도와 실제 적용된 한도, 기본·최소·최대 한도를 저장해 둔다.
        <code> nvidia-smi -q -d POWER,TEMPERATURE,CLOCK,PERFORMANCE </code>
        출력에서는 온도와 클록 제한 이유도 볼 수 있다. 어떤 필드가 나오는지는 장치와
        드라이버마다 다르다. 한도는 지원 범위 안의 값으로만 바꾸고, 같은 부하로 충분히
        예열한 다음 반복해서 잰다. 끝나면 저장해 둔 설정으로 되돌리고 다시 확인한다.
      </p>
      <p>
        가령 같은 측정 구간에서 서버 전체의 평균 입력 전력이 500W에서 400W로 줄었다고 가정하자.
        정상 완료한 요청이 초당 10건에서 9건이 되었다면 건당 에너지는 50J에서 약 44.4J로 바뀐다.
        처리량은 10%, 건당 에너지는 약 11.1% 준 셈인데, p95 응답 시간이 업무의 허용
        시간을 넘는다면 그래도 채택하기 어렵다. GPU 보드 전력과 서버 전체 입력 전력을
        같은 계측값처럼 섞으면 이 비교는 성립하지 않는다.
      </p>
      <p>
        전력을 제한한 뒤에도 PCIe 오류, GPU 오류 로그, 팬과 전원공급장치 경보를 같은
        시간축에 놓고 본다. 짧은 요청 시험을 통과했다면 그 조건에서 정상 동작했다는
        것까지만 말할 수 있고, 장시간 부하와 전원 경로 장애는 각자의 시험 기록으로
        판단한다. 결과를 적을 때 전력 한도, 장비·드라이버, 모델, 요청 길이, 동시 요청
        수를 함께 남겨 두면 다음 시험과 비교할 수 있다.
      </p>
      <p className="text-sm text-muted-foreground">
        명령과 전력 관리 동작의 근거는 NVIDIA 공식 문서이고, 500W·400W 사례는 설명용 가정이다.
        {" "}<a href="https://docs.nvidia.com/deploy/nvidia-smi/index.html" className="text-primary underline">NVIDIA System Management Interface</a>
      </p>
    </div>
  );
}
