import type { HardwareTeachCase } from "./HardwareTeachOpening";

export const hardwareTeachCases = {
  gpuComparison: {
    incidentTitle: "GPU의 연산 수치는 높았는데 왜 첫 요청부터 막혔을까?",
    incident: [
      "(가정) 후보 A는 사양표에 나온 연산 속도가 더 빠르고 가격도 낮았다. 24 GB 카드에 모델 가중치 22 GB를 올리는 데도 성공했다. 그런데 요청 여덟 개에 필요한 기록과 임시 계산 공간까지 잡으려 하니 첫 부하 시험부터 메모리가 모자랐다.",
      "이 작업을 맡길 카드를 고르려면 세 가지를 따져야 한다. 작업에 필요한 자료가 모두 들어가는지, 정해진 시간에 원하는 양을 처리하는지, 필요한 시간 동안 전력과 냉각 능력, 지원 범위 안에서 계속 돌아가는지다.",
    ],
    pathTitle: "한 작업을 마치려면 무엇이 필요할까?",
    path: [
      "가중치처럼 크기가 고정된 자료와 요청이 늘 때마다 커지는 기록을 한 장에 모두 담을 수 있는지 본다. 담을 수 있으면 계산 시간과 메모리에서 자료를 옮기는 시간을 나눠 잰다. 카드를 여러 장 쓰면 카드 사이에서 옮기는 시간도 더한다.",
      "마지막으로 전원에서 실제로 끌어 쓰는 전력과 온도, 오류와 부품 교체, 지원 조건을 확인한다. 이 중 하나라도 충족하지 못하면 사양표에서 연산 속도가 가장 빠른 카드도 쓰기 어렵다.",
    ],
    numberTitle: "24 GB 카드에서 2 GB가 남아도 여덟 요청은 들어가지 않는다",
    numbers: [
      "(가정) 가중치 22 GB를 올리면 표기 용량 중 2 GB가 남는다. 그런데 요청 하나에 필요한 기록이 0.4 GB라면 8개를 동시에 처리할 때 기록만 3.2 GB다. 가중치와 기록을 더하면 벌써 25.2 GB다. 임시 계산 공간과 메모리를 나눠 쓸 때 필요한 여유는 아직 빼고 계산한 값이다.",
      "이 후보는 속도를 재기 전에 용량에서 걸린다. 뒤에서는 메모리 용량과 대역폭, 계산 정밀도와 카드 장착 형태, 연결 방식으로 나눠 다른 후보도 살펴본다.",
    ],
    steps: [
      { role: "자료를 카드에 담는다", result: "고정된 자료와 요청별 기록, 임시 공간을 모두 합쳐도 자리가 남아야 한다." },
      { role: "계산하고 자료를 옮긴다", result: "목표한 입력에서 처리량을 채우고 오래 걸리는 요청도 정해진 시간에 마쳐야 한다." },
      { role: "오래 돌리고 고장에 대비한다", result: "운영 시간 내내 전력과 온도, 오류 허용 기준을 지키고 교체와 지원을 받을 수 있어야 한다." },
    ],
    whyParts: [
      "먼저 용량을 확인하면 시험 자체가 가능한지 알 수 있다. 가중치만 들어가고 요청의 기록을 담을 수 없다면 속도를 비교할 수 없다.",
      "같은 장치라도 맡길 작업과 설치 형태에 따라 처리 시간과 복구 조건이 달라진다. 사양표로 후보를 좁힌 뒤 실제 부하를 걸고 장애에서 복구하는 과정을 확인한다.",
    ],
    terms: [
      { role: "장치 안에 자료를 놓을 공간", name: "그래픽 메모리 용량(VRAM·HBM capacity)", boundary: "제품에 적힌 용량과 실행 환경이 실제로 쓸 수 있는 용량에는 차이가 있다." },
      { role: "초당 계산량과 옮길 수 있는 바이트 수의 상한", name: "연산 처리량과 메모리 대역폭", boundary: "사양표의 최대치와 실제 커널을 실행해 얻은 값은 다를 수 있다." },
      { role: "장착하고 계속 운영할 조건", name: "장착 형태와 열 설계 전력(TDP), 기업용 지원", boundary: "카드 가격에 냉각과 교체 비용, 운영 중단으로 생기는 손실은 들어 있지 않다." },
    ],
    next: "용량을 충족한 후보끼리 입력과 정밀도, 소프트웨어를 맞춘 뒤 처리량과 지연 시간, 전력과 장애 복구를 비교한다.",
  },
  acceleratorVendor: {
    incidentTitle: "한 장치에서 통과한 모델이 다른 장치에서는 연산 하나 때문에 멈췄다",
    incident: [
      "(가정) 같은 모델과 입력으로 두 가속기를 비교했다. 메모리와 peak 수치는 양쪽 다 넉넉했는데, 후보 B의 compiler가 특정 연산을 지원하지 않아 그 연산이 host로 되돌아갔고 전체 지연은 표에서 예상한 것보다 길어졌다.",
      "가속기 비교는 칩 한 개의 숫자를 나란히 놓는 것으로 끝나지 않는다. 모델의 연산이 software에서 실제 kernel로 내려가 memory와 장치 사이 통로를 거치고, 서버에 장착·냉각·교체되는 데까지 이어져야 한다.",
    ],
    pathTitle: "같은 모델을 네 관문에 차례로 통과시킨다",
    path: [
      "첫 관문은 필요한 data와 중간 상태를 담는 공간이다. 다음은 실제 연산 지원과 compiler 경로, 그다음은 장치 안팎의 이동이고, 마지막이 보드·서버·전력·지원 생태계다.",
      "어느 관문에서든 fallback이나 수동 변환이 생기면 그 비용을 최종 처리량과 운영 시간에 넣는다. 지원된다는 표시가 있다고 목표 workload가 끝까지 돈다는 뜻은 아니어서, 둘을 따로 본다.",
    ],
    numberTitle: "100개 연산 중 하나가 fallback된다고 비용도 전체의 1%인 것은 아니다",
    numbers: [
      "(가정) 반복 구간의 연산 100개 가운데 하나가 host로 돌아가면서 반복마다 8ms를 더 쓴다고 하자. 나머지 가속기 연산이 12ms라면 총 20ms이므로, 개수로는 1%인 연산이 지연의 40%를 차지한다.",
      "그래서 지원 연산 목록과 compiler log를 실제 model trace에 대조해야 한다. 이어지는 본문은 이 경로에 memory, link, form factor, software ecosystem이라는 이름을 붙인다.",
    ],
    steps: [
      { role: "모델의 연산을 받아들인다", result: "모든 연산이 지원되거나 허용된 변환 경로를 가진다." },
      { role: "Data를 장치 안팎으로 옮긴다", result: "Memory와 장치 사이 통로가 반복 구간을 막지 않는다." },
      { role: "서버와 운영 환경에 들어간다", result: "전력·냉각·배포 도구·교체와 지원 범위가 맞는다." },
    ],
    whyParts: [
      "연산 지원에 빈 곳이 있으면 host fallback이나 graph 분할이 생기고, memory와 link가 아무리 빨라도 전체 경로는 끊긴다.",
      "거꾸로 compiler가 모든 연산을 지원하더라도 장치 사이 이동과 server integration 비용이 크면 규모를 늘렸을 때 목표를 놓친다.",
    ],
    terms: [
      { role: "모델을 장치 실행물로 바꾸는 층", name: "Compiler·runtime ecosystem", boundary: "지원 목록과 실제 graph의 compile·fallback log는 따로 본다." },
      { role: "장치 안팎의 data 통로", name: "Memory hierarchy·scale-up/scale-out link", boundary: "명목 bandwidth가 end-to-end latency까지 보장하지는 않는다." },
      { role: "실제 서버에 통합되는 모양", name: "Form factor·platform qualification", boundary: "카드 사양의 범위와 OEM 시스템이 지원하는 조합의 범위는 같지 않다." },
    ],
    next: "Peak 표는 후보를 만드는 자료일 뿐이고, 채택 여부는 동일 모델의 compile log·정확도·end-to-end 지연이 정한다.",
  },
  serverVsDesktop: {
    incidentTitle: "GPU 네 장을 모두 인식했지만 두 장은 전송 폭이 줄었다",
    incident: [
      "데스크톱 보드에 GPU 네 장을 꽂았다고 가정한다. 운영체제는 네 장을 모두 인식했다. 그런데 슬롯 두 개가 다른 장치와 통로를 나눠 써서 실제 전송 폭이 줄었다. 오래 작업하다 카드 한 장에 문제가 생겨도 그 카드만 원격으로 분리하거나 전원을 다시 넣을 수 없었다.",
      "CPU 이름이나 겉모습만으로는 차이를 알기 어렵다. 작업에 쓸 장치 수와 메모리 통로부터 확인한다. 장애가 나면 어디로 접속하고 어떤 부품을 교체하며 어떻게 작업을 재개할지도 확인한다.",
    ],
    pathTitle: "계산에 쓰는 연결과 장애 때 쓸 관리 경로를 따로 확인한다",
    path: [
      "계산 장치는 CPU에 연결된 통로로 메모리와 주변 장치에 접근한다. 각 장치가 따로 쓸 때는 빨라도 동시에 같은 통로에 데이터를 보내면 병목이 생길 수 있다.",
      "관리자는 장비 앞에 가지 않고도 상태를 읽고 전원을 제어할 수 있어야 한다. 오류가 난 메모리나 드라이브를 찾아 교체할 방법도 필요하다. 성능 시험 한 번으로는 이 조건들을 확인할 수 없다.",
    ],
    numberTitle: "GPU 네 장에 16레인씩 배정하려면 64레인이 필요하다",
    numbers: [
      "GPU 한 장에 PCIe 레인 16개가 필요하다고 가정한다. 네 장이면 GPU에만 64개가 든다. 고속 네트워크 카드(NIC)와 NVMe 저장 장치에 쓸 레인도 따로 센다. CPU에서 어디로 연결이 갈라지고 어떤 슬롯까지 이어지는지도 표시한다.",
      "레인 총수가 충분해도 모든 장치가 CPU 소켓 하나에 몰리면 다른 소켓에서 메모리와 네트워크 장치를 오가는 비용이 커질 수 있다. 뒤에서 이 구조의 이름과 실제 연결을 확인하는 명령을 살펴본다.",
    ],
    steps: [
      { role: "장치를 꽂는다", result: "슬롯 수와 실제 전송 폭, 전원과 냉각이 요구 조건을 충족하는지 본다." },
      { role: "여러 장치가 동시에 자료를 옮긴다", result: "가까운 CPU와 메모리를 쓰는지, 같은 통로에 전송이 몰리는지 확인한다." },
      { role: "현장에 가지 않고 상태를 확인한다", result: "원격에서 전원을 제어하고 고장 난 장치를 분리한 뒤 현장에서 부품을 교체할 수 있는지 본다." },
    ],
    whyParts: [
      "운영체제에서 장치를 찾은 뒤에도 슬롯의 실제 전송 폭을 확인해야 한다. 부하를 오래 걸 때는 전력 공급과 냉각 공기의 흐름도 살핀다.",
      "성능 시험만으로는 정비에 드는 시간을 알기 어렵다. 장애가 났을 때 얼마나 빨리 부품을 찾아 교체하고 다시 가동할 수 있는지에 따라 중단 비용이 달라진다.",
    ],
    terms: [
      { role: "주변 장치에 이어지는 확장 통로", name: "PCIe 레인과 슬롯 배치", boundary: "레인 총수만으로 슬롯별 실제 연결을 알 수 없다." },
      { role: "CPU와 메모리의 거리", name: "NUMA 지역성", boundary: "장치를 인식해도 가까운 메모리를 쓴다는 보장은 없다." },
      { role: "운영체제 밖의 관리 경로", name: "BMC와 대역 외 관리", boundary: "원격 접속과 별도로 응용 프로그램의 상태를 확인하고 자동 복구 절차를 마련해야 한다." },
    ],
    next: "슬롯의 실제 전송 폭과 메모리 경로를 확인한 뒤 원격 관리와 부품 교체를 시험한다.",
  },
  serverCpu: {
    incidentTitle: "코어는 많아도 GPU와 네트워크 카드를 모두 연결할 수 없었다",
    incident: [
      "GPU 8장으로 서버를 꾸릴 때 코어 수가 많은 CPU부터 골랐다고 가정한다. 보드의 배선도를 보니 GPU와 네트워크 카드(NIC), NVMe 저장 장치를 연결할 통로가 모자랐다. 몇몇 장치는 다른 CPU 소켓의 메모리까지 돌아가야 했다.",
      "CPU가 데이터를 얼마나 빨리 준비하는지부터 살핀다. 같은 장비에서 장치마다 필요한 통로와 메모리 채널 수, CPU와 메모리의 위치에 따른 접근 비용(NUMA)도 확인한다. 보드와 펌웨어가 이 배치를 지원해야 한다.",
    ],
    pathTitle: "메모리에서 GPU까지 데이터가 지나는 경로를 따라간다",
    path: [
      "CPU는 데이터를 읽어 오는 프로그램을 실행하고 장치 간 통신을 준비한다. 메모리 채널에서 읽은 데이터를 장치가 가져갈 수 있게 한다. 장치가 늘면 통로가 충분한지, 각 장치가 어느 소켓에 연결됐는지가 중요해진다.",
      "메모리나 입출력에서 막히면 코어를 더 써도 GPU가 기다리는 시간은 줄지 않는다. 반대로 CPU가 맡는 작업이 많으면 레인이 충분해도 코어 부족으로 처리가 늦어진다.",
    ],
    numberTitle: "GPU 8장과 네트워크 카드 2장, NVMe 4개를 직접 연결하려면 176레인이 필요하다",
    numbers: [
      "GPU 8장에 128레인, NIC 2장에 32레인, NVMe 4개에 16레인이 든다고 가정한다. 직접 연결하려면 합계 176레인이 필요하다. 레인을 나눠 연결하거나 스위치를 쓸 수도 있다. 스위치에서는 여러 장치가 동시에 자료를 보내면 상위 통로에 전송이 몰릴 수 있다.",
      "이 구성을 기준으로 필요한 레인 수와 메모리 채널, NUMA 배치를 확인한다. 이어서 전력과 냉각, 소프트웨어 이용료와 운영 기능도 살핀다.",
    ],
    steps: [
      { role: "CPU가 데이터를 준비한다", result: "데이터를 읽고 통신을 제어하느라 GPU가 기다리지 않는지 본다." },
      { role: "메모리에서 자료를 읽는다", result: "장착한 메모리 모듈의 수와 배치로 필요한 대역폭이 나오는지 측정한다." },
      { role: "장치까지 데이터를 보낸다", result: "GPU, NIC와 저장 장치가 필요한 전송 폭을 확보하고 가까운 PCIe 루트에 연결됐는지 본다." },
    ],
    whyParts: [
      "CPU가 계산하느라 바쁠 때는 코어를 늘리면 도움이 된다. 메모리 채널이나 입출력 통로가 이미 포화됐다면 그 문제는 그대로 남는다.",
      "레인이 넉넉해도 CPU가 파일 읽기, 압축과 네트워크 제어에 매달리면 GPU가 기다린다. 같은 작업에서 코어와 메모리 채널, 레인 수를 함께 맞춘다.",
    ],
    terms: [
      { role: "CPU에서 동시에 계산하는 자원", name: "코어와 스레드", boundary: "코어 수를 늘린 비율만큼 프로그램이 빨라진다는 보장은 없다." },
      { role: "DRAM을 병렬로 읽는 통로", name: "메모리 채널", boundary: "지원하는 채널 수와 실제로 모듈을 꽂은 채널 수, 실측 대역폭을 구분한다." },
      { role: "주변 장치를 연결하는 통로의 수", name: "PCIe 레인 수", boundary: "CPU 사양표의 레인 총수만으로 장비 제조사의 배선을 알 수 없다." },
    ],
    next: "장비 제조사가 제공한 보드 연결도를 실제 장치 배치와 대조한다. 메모리 대역폭과 CPU가 맡는 작업의 성능을 측정한 뒤 제품을 고른다.",
  },
  nvme: {
    incidentTitle: "처음 10초는 빨랐지만 8 TB를 다 쓸 때까지 속도가 유지되지 않았다",
    incident: [
      "짧은 읽기 시험에서 초당 7 GB를 낸 저장 장치가 있다고 가정한다. 학습 상태를 담은 8 TB짜리 체크포인트를 계속 쓰자 장치가 내부 공간을 정리하기 시작했다. 온도까지 올라 속도가 제한되자 일부 요청은 완료까지 훨씬 더 오래 걸렸다.",
      "짧은 읽기 시험만으로 지속 쓰기 성능이나 데이터 보존 여부를 알 수 없다. 요청이 대기열에 들어간 뒤 플래시 메모리의 어느 위치에 기록되는지 따라가 보자. 주소 변환과 빈 공간 정리를 거치고 전원이 끊긴 뒤에도 데이터가 남는 시점을 확인해야 한다.",
    ],
    pathTitle: "쓸 때는 새 칸을 찾고 지울 때는 여러 칸을 한꺼번에 비운다",
    path: [
      "컴퓨터가 보낸 요청을 제출 대기열에 넣으면 장치의 제어기가 처리한 뒤 완료 대기열에 결과를 남긴다. 플래시는 이미 쓴 자리를 바로 덮어쓸 수 없다. 새 자리에 쓰고 나중에 아직 쓰는 데이터만 다른 곳으로 옮긴 뒤 큰 블록을 통째로 지운다.",
      "짧은 순간의 속도와 지속해서 쓸 때의 속도를 나눠 잰다. 평균 지연과 99백분위수(p99), 프로그램이 쓴 양과 실제 저장 매체에 쓴 양도 구분한다. 같은 작업에서 전원 차단의 영향과 펌웨어, 온도 상태도 확인한다.",
    ],
    numberTitle: "초당 7 GB를 계속 써도 8 TB를 저장하는 데 약 19분이 걸린다",
    numbers: [
      "십진 단위로 8 TB는 8,000 GB다. 쓰기 속도가 초당 7 GB로 유지된다고 가정하면 8,000을 7로 나눈 약 1,143초, 곧 19분이 걸린다. 속도가 초당 3 GB까지 떨어지면 약 44분이 걸려 체크포인트 저장 목표를 다시 살펴야 한다.",
      "이 계산에는 파일 시스템의 메타데이터와 동시에 읽는 데이터, 보호용 복사본에 드는 비용이 빠져 있다. 대기열과 NAND 플래시의 페이지와 블록, 주소 변환 계층(FTL), 쓰기 내구성과 전원 상실 보호를 함께 살핀다.",
    ],
    steps: [
      { role: "요청을 대기열에 넣는다", result: "요청의 크기와 동시에 보내는 수를 제어기가 감당할 수 있는지 본다." },
      { role: "새 위치에 쓰고 낡은 공간을 비운다", result: "오래 써도 내부 정리에 드는 시간과 온도가 안정적인지 본다." },
      { role: "완료 뒤 데이터 보존을 확인한다", result: "남은 데이터를 기록하는 플러시, 전원 보호와 펌웨어의 오류 처리가 프로그램이 요구하는 조건에 맞는지 확인한다." },
    ],
    whyParts: [
      "플래시에서 빈 공간을 만들려면 아직 쓰는 데이터를 옮겨야 한다. 그래서 프로그램이 쓴 양보다 저장 매체가 실제로 쓰는 양이 더 클 수 있다. 짧은 시험에서는 빈 공간과 캐시가 많아 이 비용이 드러나지 않는다.",
      "완료 대기열에서 응답을 읽은 시점과 프로그램이 요구하는 보존 조건을 충족한 시점을 구분한다. 전원이 끊긴 뒤에도 데이터와 주소표가 함께 남는지 시험한다.",
    ],
    terms: [
      { role: "여러 요청과 완료 결과를 나눠 처리하는 두 줄", name: "NVMe 제출 대기열과 완료 대기열", boundary: "설정한 대기열 깊이와 실제로 처리 중이던 요청 수는 다를 수 있다." },
      { role: "논리 주소를 플래시 위치로 바꾸고 빈 공간을 만드는 기능", name: "주소 변환 계층(FTL)과 공간 회수", boundary: "사용자가 쓴 양과 실제 매체에 쓴 양은 다를 수 있다." },
      { role: "전원이 끊길 때 처리 중인 데이터를 지키는 기능", name: "전원 상실 보호", boundary: "파일 시스템과 프로그램이 요구한 보존 조건을 충족했는지는 따로 확인해야 한다." },
    ],
    next: "실제 작업과 같은 부하를 미리 가한 뒤 지속 전송 속도와 지연 시간의 99백분위수, 온도와 매체 오류, 장애 복구 결과를 비교한다.",
  },
  storageComparison: {
    incidentTitle: "학습 서버가 고장 나자 가장 최근에 저장한 진행 기록도 사라졌다",
    incident: [
      "학습 속도를 높이려고 학습 데이터와 진행 기록인 체크포인트를 계산 서버의 빠른 저장 장치에 함께 뒀다고 가정한다. 같은 데이터를 반복해서 읽는 시간은 줄었다. 그런데 서버가 고장 나자 가장 최근 체크포인트까지 사라져 전날 상태부터 다시 학습해야 했다.",
      "저장 장치를 고르기 전에 데이터를 어떤 크기로 읽는지, 여러 컴퓨터가 같은 데이터를 보는지부터 확인한다. 어느 정도의 장애까지 견뎌야 하는지, 실제로 자료를 복원할 수 있는지도 정한다.",
    ],
    pathTitle: "자주 읽는 자료와 오래 보관할 자료는 두는 곳이 다르다",
    path: [
      "원본에서 다시 만들 수 있는 읽기용 복사본은 계산 서버 가까이에 둬도 된다. 여러 작업자가 같은 이름으로 자료를 찾고 저장이 끝났는지 함께 확인해야 하면 공동 공간이 필요하다. 오래 보관할 원본은 버전별로 언제까지 남길지 정한다.",
      "한 저장소가 세 역할을 모두 맡을 수도 있다. 그래도 각 역할에 필요한 보장과 비용은 따로 확인한다. 실제 고장이 나면 무엇이 남고 누가 어떤 자료를 다시 만들어야 하는지 살핀다.",
    ],
    numberTitle: "8 TB를 120초 안에 쓰려면 초당 약 66.7 GB를 저장해야 한다",
    numbers: [
      "8 TB, 곧 8,000 GB를 120초로 나누면 초당 약 66.7 GB다. 프로그램이 보내는 데이터만 센 값이다. 보호용 복사본과 메타데이터, 다른 작업에서 읽는 양까지 포함하면 필요한 전송량은 더 커진다.",
      "한 서버에서 이 속도를 내더라도 서버를 잃었을 때 자료를 복원하지 못하면 체크포인트를 맡길 수 없다. 블록과 파일, 객체 단위로 저장하는 방식과 각 서버가 따로 쓰거나 함께 쓰는 방식의 차이를 살펴본다.",
    ],
    steps: [
      { role: "같은 자료를 여러 번 읽는다", result: "원본을 바탕으로 다시 만들 수 있는 복사본을 계산 서버 가까이에 둔다." },
      { role: "여러 작업자가 같은 상태를 확인한다", result: "자료 이름과 저장이 완료된 시점을 모두에게 일관되게 알린다." },
      { role: "장애가 나도 원본을 남긴다", result: "버전 관리와 보호, 복원 절차를 마련해 약속한 기간 동안 자료를 보관한다." },
    ],
    whyParts: [
      "가까운 복사본은 읽는 시간을 줄여 주지만 서버가 고장 나면 함께 잃을 수 있다. 그래서 사라져도 다시 만들 수 있는 자료를 둔다.",
      "여러 컴퓨터가 자료를 공유할 때는 이름과 저장 완료 시점이 중요하다. 오래 보존할 때는 장애 뒤 복구 절차도 필요하다. 한 제품으로 두 역할을 맡겨도 성공 응답과 복구 결과는 따로 검증한다.",
    ],
    terms: [
      { role: "다시 만들 수 있는 가까운 복사본", name: "로컬 캐시와 임시 저장 공간", boundary: "하나뿐인 원본이나 마지막 체크포인트를 여기에만 두지 않는다." },
      { role: "여러 컴퓨터가 함께 쓰는 파일 공간", name: "공유 파일 시스템과 병렬 파일 시스템", boundary: "같은 이름을 쓴다고 모든 작업의 성능과 데이터 보존이 보장되지는 않는다." },
      { role: "키와 버전으로 원본을 오래 보관하는 곳", name: "객체 저장소", boundary: "일반 파일의 이름 변경이나 POSIX 잠금과 동작 방식이 다르다." },
    ],
    next: "정상일 때와 일부 장치가 고장 났을 때, 데이터를 재구축할 때 같은 작업을 실행한다. 저장이 끝난 마지막 버전을 실제로 복원해 읽을 수 있는지 확인한다.",
  },
  memory: {
    incidentTitle: "용량은 충분했지만 한 채널에서 오류가 반복되다 서버가 멈췄다",
    incident: [
      "서버에 필요한 2 TB를 채우려고 구성이 서로 다른 메모리 모듈을 섞었다고 가정한다. 부팅은 됐다. 그런데 한 채널에서 바로잡을 수 있는 오류가 계속 늘었다. 교체 시기를 놓친 끝에 고칠 수 없는 오류가 나서 작업이 멈췄다.",
      "용량과 속도만 봐서는 원인을 좁히기 어렵다. CPU가 실제로 쓰는 채널 수와 모듈 종류, 장착 뒤 속도가 내려갔는지를 확인한다. 어떤 오류까지 찾아서 고칠 수 있는지와 펌웨어가 어느 위치에 오류를 기록했는지도 살핀다.",
    ],
    pathTitle: "메모리에서 값을 읽고 오류를 확인하기까지",
    path: [
      "CPU 안의 메모리 제어기는 요청한 주소에 따라 여러 채널과 모듈에 일을 나눈다. 모듈을 한쪽에 몰아 꽂으면 일부 통로만 붐비고 지원하는 속도가 낮아질 수 있다.",
      "데이터를 읽을 때 검사 정보로 오류를 찾는다. 고친 오류도 발생한 위치와 시간에 따른 증가 추세를 기록한다. 고칠 수 없는 오류가 생기면 영향받은 메모리 페이지나 모듈, 서버를 격리하고 고장 난 부품을 교체한다.",
    ],
    numberTitle: "모듈 16개를 8채널에 고르게 꽂으면 채널당 두 개가 된다",
    numbers: [
      "8채널에 같은 용량의 모듈 16개를 고르게 놓으면 채널마다 두 개가 들어간다. 한 채널을 비우고 그 두 개를 다른 두 채널에 하나씩 더 꽂으면 두 채널에 세 개씩 들어간다. 총용량은 같아도 대역폭과 지원 속도가 달라질 수 있다.",
      "세 개를 꽂는 배치는 계산을 위한 가정이다. 실제로 채널마다 몇 개를 꽂을 수 있는지는 보드 문서를 따른다. 이어서 DDR, ECC, RDIMM과 랭크가 이 배치에서 어떤 역할을 하는지 살펴본다. 장치 목록과 운영체제의 오류 기록(EDAC), 관리 제어기(BMC)의 보고도 대조한다.",
    ],
    steps: [
      { role: "주소별로 요청을 나눈다", result: "CPU가 채널과 모듈의 배치에 맞춰 요청을 보낸다." },
      { role: "데이터를 읽고 검사한다", result: "고칠 수 있는 오류를 바로잡고 발생 위치와 증가 추세를 기록한다." },
      { role: "고장 난 부분을 분리한다", result: "영향받은 페이지, 모듈 또는 서버를 격리한다. 부품을 바꾸고 같은 부하로 다시 시험한다." },
    ],
    whyParts: [
      "총용량이 같아도 모듈을 꽂은 위치에 따라 대역폭과 지원 속도가 다르다. 빈 슬롯에 모듈을 하나 더 꽂으면 성능과 제조사가 지원하는 조합이 바뀔 수 있다.",
      "지금 읽은 값의 오류를 고쳤어도 부품 문제는 남을 수 있다. 같은 위치에서 오류가 자주 되풀이되면 더 큰 고장의 신호일 수 있다. 언제 어디서 얼마나 늘었는지 보고 교체 시기를 정한다.",
    ],
    terms: [
      { role: "DRAM에 병렬로 접근하는 통로", name: "메모리 채널", boundary: "CPU가 지원하는 수와 실제로 모듈을 고르게 꽂은 채널 수를 구분한다." },
      { role: "명령과 주소 신호를 받아 다시 보내는 모듈", name: "RDIMM", boundary: "UDIMM과 임의로 섞지 않는다. 세대와 랭크 조건도 지킨다." },
      { role: "일부 비트 오류를 찾아 고치는 방식", name: "ECC", boundary: "여러 비트나 칩 전체, 통신 버스에서 생긴 모든 오류를 복구할 수는 없다." },
    ],
    next: "제조사의 장착 규칙과 실제 속도, NUMA 배치별 대역폭을 확인한다. 시험 환경에서는 오류를 재현하고 고장 부품을 교체하는 절차도 검증한다.",
  },
  powerCooling: {
    incidentTitle: "정상일 때는 버텼는데 feed 하나를 끊자 rack이 통째로 꺼졌다",
    incident: [
      "(가정) Rack의 p95 부하는 10.5kW였고 A/B 두 경로를 합치면 넉넉했다. 그런데 feed 하나를 끊자 허용치가 12kW인 남은 경로에 순간 부하가 몰려 보호 장치가 동작했다.",
      "전력 이중화는 케이블 두 개를 꽂는 것으로 끝나지 않는다. 한 경로가 사라진 뒤에도 남은 breaker·PDU·UPS와 냉각 경로가 같은 workload의 피크를 계속 받아 낼 수 있어야 한다.",
    ],
    pathTitle: "전기는 서버로 들어가고 같은 속도의 열이 되어 빠져나간다",
    path: [
      "전원은 시설 경로를 지나 rack과 서버에 들어온다. 계산과 fan에 쓴 에너지는 거의 전부 열이 되어 공기나 물에 실리고 최종 방출 설비까지 나간다.",
      "한쪽 전기 경로나 fan·pump가 사라지면 두 흐름을 함께 다시 계산한다. 운영 상한을 정하는 것은 정상 상태의 합계가 아니라 가장 약한 남은 경로다.",
    ],
    numberTitle: "12kW에서 10.5kW를 빼면 N−1 여유는 1.5kW다",
    numbers: [
      "(가정) 남은 허용 capacity 12kW와 rack p95 10.5kW의 차이는 1.5kW다. 값이 양수여도 failover 순간에 inrush와 phase 불균형이 있으면 trip할 수 있다.",
      "10.5kW가 지속되면 열도 대략 10.5kW만큼 빼 줘야 한다. 다음 본문에서 A/B feed, PDU·UPS, 공랭·액랭, 열수송 식에 이름을 붙인다.",
    ],
    steps: [
      { role: "시설에서 rack으로 전력을 보낸다", result: "정상 상태와 한 경로가 고장 난 상태의 허용 부하를 모두 지킨다." },
      { role: "서버가 전력을 계산과 fan에 쓴다", result: "Peak와 transient에서도 보호 장치와 PSU의 경계를 넘지 않는다." },
      { role: "생긴 열을 실외로 버린다", result: "Air·water 경로가 inlet과 component 온도를 허용 범위 안에 둔다." },
    ],
    whyParts: [
      "A/B cable이 있어도 upstream이 같으면 독립된 경로가 아니다. 한쪽을 잃은 뒤 남는 최소 허용치로 rack 상한을 다시 계산해야 한다.",
      "냉각도 정상 용량만 봐서는 부족하다. Fan·pump·door·CDU 가운데 하나가 빠진 뒤 잔열이 어느 경로로 가는지를 전력 부하와 같은 시간창에서 본다.",
    ],
    terms: [
      { role: "Rack에 전력을 나누고 재는 장치", name: "PDU·busway", boundary: "Outlet 합계와 upstream breaker·phase의 허용치는 다르다." },
      { role: "전원 중단 사이를 버티는 경로", name: "UPS·A/B feed", boundary: "plug가 두 개라고 failure domain이 저절로 독립되는 것은 아니다." },
      { role: "Air 또는 water로 열을 옮기는 설비", name: "CRAH·RDHx·DLC·CDU", boundary: "열을 물로 옮긴다는 점이 같다고 RDHx와 cold-plate DLC를 같은 구성으로 보지는 않는다." },
    ],
    next: "전력·온도·throttle·유효 작업량을 같은 시각에 재고, feed·fan·pump 고장을 주입해 승인한다.",
  },
  siteReadiness: {
    incidentTitle: "서버는 도착했는데 엘리베이터와 바닥에서 반입이 멈췄다",
    incident: [
      "(가정) Rack과 서버 발주는 끝났는데 포장 상태의 하중과 크기가 반입용 엘리베이터의 한계를 넘었다. 설치실 바닥의 국부 하중 승인과 냉각수 연결 도면도 revision이 서로 달라 장비는 창고에서 기다렸다.",
      "Site readiness는 장비가 도착한 다음에 훑는 체크리스트가 아니다. 반입 경로, 정적·이동 하중, 전기 회로, 열 제거와 배관·통신 경로를 같은 배치안과 도면 revision 위에서 발주 전에 닫는 일이다.",
    ],
    pathTitle: "장비는 하역장에서 최종 rack까지 물리 경로를 지나간다",
    path: [
      "포장된 장비는 문과 회전 반경, 엘리베이터를 지나 rack에 고정된다. 그 자리에 전원과 network, air 또는 water가 닿고 유지보수 공간까지 남아야 가동할 수 있다.",
      "구간마다 숫자를 쥔 담당자가 다르므로 한 revision의 도면과 hold point로 이어 두어야 한다. 승인되지 않은 항목은 현장 재량으로 넘기지 않고 반입·통전 중지 조건으로 삼는다.",
    ],
    numberTitle: "Rack 네 개가 다 맞아도 경로 한 곳의 허용 하중이 작으면 설치할 수 없다",
    numbers: [
      "(가정) Rack 하나의 설치 중량이 1,800kg인데 엘리베이터 허용 하중이 1,600kg이면, 최종 바닥이 충분해도 그 경로로는 반입할 수 없다.",
      "분해해서 반입하거나 다른 경로를 쓰면 포장·조립·보증과 일정이 달라진다. 다음 본문에서 냉각 방식, 전력, 바닥 하중, 고정 조건을 실제 문서로 연결한다.",
    ],
    steps: [
      { role: "장비를 건물 안으로 옮긴다", result: "포장 크기와 중량이 문, 회전 반경, 승강 경로를 통과한다." },
      { role: "정해진 자리에 고정하고 연결한다", result: "바닥·rack 고정과 전원·network·냉각 접점이 같은 도면에 맞는다." },
      { role: "부하를 올려 현장 조건을 검수한다", result: "전기·열·누수·경보와 유지보수 공간을 실제 부하에서 확인한다." },
    ],
    whyParts: [
      "최종 설치 위치의 하중만 보면 반입 경로의 rolling load와 순간 집중 하중을 놓친다. 장비는 그 자리까지 갈 수 있어야 한다.",
      "전기 문서와 냉각 문서의 revision이 다르면 같은 rack population을 놓고 계산한 것인지 알 길이 없다. 변경이 한 건이라도 생기면 모든 현장 산출물을 다시 승인받는다.",
    ],
    terms: [
      { role: "반입·설치 전에 멈춰 확인하는 지점", name: "Site survey·hold point", boundary: "체크 표시 하나가 담당자·revision·측정 증거를 대신하지는 않는다." },
      { role: "전력 경로를 한 선으로 보이는 도면", name: "Single-line diagram(SLD)", boundary: "Rack outlet 표만으로는 upstream 보호와 이중화를 설명할 수 없다." },
      { role: "배관·계측·제어를 연결한 도면", name: "P&ID", boundary: "배관 위치도만으로는 유량·밸브·sensor와 failover까지 닫을 수 없다." },
    ],
    next: "최종 gate를 여는 것은 구두 확인이 아니다. SLD·rack elevation·P&ID·반입 동선이 같은 revision이고 담당자 서명이 있어야 한다.",
  },
  network: {
    incidentTitle: "링크는 UP이었는데 실제 전송은 기대치의 4분의 1이었다",
    incident: [
      "(가정) 양쪽 포트 화면에는 연결됨이라고 떴지만, 400Gb/s로 설계한 경로가 100Gb/s로 협상돼 있었다. 그와 함께 CRC 오류와 재전송이 늘면서 애플리케이션의 p99가 길어졌다.",
      "서버 네트워크는 케이블 속도 하나로 설명할 수 없다. 한 workload의 message가 host 통로와 NIC, 여러 switch와 queue를 지나 상대 process에서 완료되기까지 어디서 기다렸고 어디서 다시 보내졌는지를 봐야 한다.",
    ],
    pathTitle: "Message는 포장되고, 길을 고르고, 줄을 선 뒤 상대의 확인을 받는다",
    path: [
      "보낼 data는 작은 단위로 나뉘어 interface와 다음 길을 고른다. 여러 flow가 한 출구에 몰리면 queue가 생기고, 오류나 혼잡이 있으면 재전송하거나 속도를 조절한다.",
      "그래서 link rate와 유효 payload, 평균과 tail, 정상 상태와 incast·link failure를 분리해서 본다. Application 완료 시각과 port counter는 같은 구간에 놓는다.",
    ],
    numberTitle: "400Gb/s는 선로 표기값으로 초당 50GB다",
    numbers: [
      "400Gb/s를 8로 나누면 50GB/s지만, framing·protocol·흐름 제어와 동시 traffic을 빼기 전의 값이다. 100Gb/s로 협상되면 출발점부터 12.5GB/s로 줄어든다.",
      "다음 본문은 이 경로에 Ethernet, route, queue, oversubscription, goodput이라는 이름을 붙이고 실제 counter로 범위를 좁힌다.",
    ],
    steps: [
      { role: "이름과 주소로 상대를 정한다", result: "요청이 기대한 destination과 return path를 고른다." },
      { role: "Link와 여러 갈래 길을 통과한다", result: "속도·MTU·queue·혼잡과 failure path가 workload를 받아 낸다." },
      { role: "상대 process가 payload를 완료한다", result: "유효 byte·tail latency와 retry를 application 시각으로 확인한다." },
    ],
    whyParts: [
      "Link가 UP이라는 표시는 두 끝이 물리적으로 신호를 주고받는다는 정도의 뜻이다. 속도·경로·MTU가 맞는지, application이 성공하는지는 그 뒤의 관문이다.",
      "Aggregate 처리량 뒤에는 flow 하나의 tail과 incast가 숨을 수 있다. Traffic matrix와 slowest flow를 함께 보지 않으면 distributed workload가 왜 기다리는지 설명할 수 없다.",
    ],
    terms: [
      { role: "Frame을 가까운 상대에게 옮기는 규칙", name: "Ethernet link", boundary: "Link rate와 application goodput은 같지 않다." },
      { role: "목적지에 맞는 다음 길을 고르는 표", name: "Routing table", boundary: "가는 길과 돌아오는 길이 대칭이라는 보장은 없다." },
      { role: "여러 flow가 기다리는 완충 공간", name: "Queue·congestion control", boundary: "Drop이 없다고 해서 tail latency와 head-of-line blocking까지 없는 것은 아니다." },
    ],
    next: "속도 판정은 같은 traffic matrix를 놓고 payload 완료율, p99, CRC·FEC·drop·retransmit을 함께 본다.",
  },
  interconnect: {
    incidentTitle: "GPU 여덟 개 중 한 쌍만 다섯 배 느렸다",
    incident: [
      "(가정) 8-GPU 노드에서 peer copy는 대부분 정상인데 GPU 4와 5 사이만 지연이 다섯 배였다. 두 장치가 직접 연결됐다고 생각했지만 실제 data는 더 먼 host 쪽 경계를 돌아가고 있었다.",
      "장치 이름에 빠른 link가 적혀 있다고 해서 특정 pair가 그 길을 쓴다는 뜻은 아니다. buffer 하나가 출발 장치에서 peer GPU나 network adapter에 닿을 때까지 지나는 실제 topology를 봐야 한다.",
    ],
    pathTitle: "Buffer 하나가 장치 안, 보드 안, host 밖의 경계를 지난다",
    path: [
      "같은 가속기 묶음 안에서 옮기는 길과 host 확장 통로를 지나는 길은 길이가 다르다. 상대가 다른 node에 있으면 network adapter와 fabric 경로가 더해진다.",
      "Scheduler의 rank 배치가 이 물리 경로와 어긋나면 가장 먼 pair가 collective 전체를 기다리게 만든다. 연결이 가능한지, 실제로 어느 경로를 골랐는지, bandwidth가 얼마로 측정되는지는 각각 따로 본다.",
    ],
    numberTitle: "일곱 쌍이 20µs여도 한 쌍이 100µs면 barrier는 그 쌍을 기다린다",
    numbers: [
      "(가정) 동시에 끝나야 하는 전송 여덟 개(GPU 한 쌍마다 하나) 가운데 일곱 개가 20µs이고 하나가 100µs라면, 이 단계는 약 100µs보다 빨리 끝날 수 없다.",
      "평균 pair latency 30µs만 보면 이 병목은 보이지 않는다. 다음 본문은 이 경로에 PCIe, NVLink·NVSwitch, NUMA, GPU–NIC locality라는 이름을 붙인다.",
    ],
    steps: [
      { role: "출발 장치에서 buffer를 읽는다", result: "Peer에 접근할 수 있는지와 장치 안 연결을 확인한다." },
      { role: "보드와 host 경계를 건넌다", result: "Switch·root·socket과 가까운 network adapter를 지난다." },
      { role: "상대 장치에서 완료를 알린다", result: "Pair별 bandwidth·latency를 실제 rank 배치와 대조한다." },
    ],
    whyParts: [
      "한 node 안이라고 모든 GPU pair의 거리가 같지는 않다. Baseboard와 PCIe root, socket 경계를 몇 번 넘는지가 pair마다 다르다.",
      "집단 작업은 가장 먼 pair와 느린 rank를 기다릴 수 있다. 그러니 평균이나 한 pair의 최고값 말고 topology 전체의 matrix를 본다.",
    ],
    terms: [
      { role: "Host 주변 장치를 잇는 계층형 통로", name: "PCIe topology", boundary: "세대별 peak와 특정 slot pair가 실제로 내는 path는 다르다." },
      { role: "GPU끼리 직접 잇는 고속 경로", name: "NVLink·NVSwitch", boundary: "장착돼 있는 것과 해당 process가 실제로 그 경로를 쓴 것은 따로 본다." },
      { role: "GPU와 network adapter의 물리적 가까움", name: "GPU–NIC locality·GPUDirect path", boundary: "가깝게 배치했다고 RDMA 설정과 collective 성공이 저절로 보장되지는 않는다." },
    ],
    next: "Topology matrix를 pairwise transfer와 대조한 다음, rank 배치와 node 밖 collective 결과까지 이어 본다.",
  },
  rdma: {
    incidentTitle: "포트는 ACTIVE였는데 두 node 사이 memory transfer는 시작도 못 했다",
    incident: [
      "(가정) 두 network adapter의 link 상태는 모두 ACTIVE였다. 그런데 한쪽이 고른 주소 종류가 다른 쪽 설정과 달라 연결이 만들어지지 않았고, 상위 library는 느린 socket 경로로 물러났다.",
      "Remote memory access는 ‘CPU를 쓰지 않는 빠른 network’라는 한 문장으로 끝나지 않는다. CPU가 memory 범위와 권한, queue를 준비해 두면 adapter가 그 계약 안에서 data를 옮기고 완료를 알리는 경로다.",
    ],
    pathTitle: "먼저 memory를 등록하고 열쇠와 주소, 줄과 완료 위치를 맞춘다",
    path: [
      "보내고 받을 memory의 범위를 고정하고 접근 권한을 나타내는 값을 만든다. 두 endpoint가 주소와 route를 합의하고 나면 작업을 queue에 넣고 adapter의 완료 기록을 읽는다.",
      "Loss와 congestion 정책은 host 바깥의 fabric까지 맞아야 한다. Port가 켜진 것, verbs transfer가 성공한 것, GPU collective가 그 경로를 고른 것은 서로 다른 세 단계다.",
    ],
    numberTitle: "Link 400Gb/s와 payload 0Gb/s가 동시에 관측될 수 있다",
    numbers: [
      "(가정) 물리 link는 400Gb/s로 올라왔어도 주소가 어긋나 첫 요청이 연결 전에 실패하면 application payload는 0이다. 그래서 nominal rate는 정상이라는 증거로 쓰지 않는다.",
      "다음 본문에서 등록된 memory, key, queue pair, completion, GID, RoCEv2에 이름을 붙이고 명령 출력에서 실패 경계를 찾는다.",
    ],
    steps: [
      { role: "Memory 범위와 접근 권한을 등록한다", result: "Adapter가 접근해도 되는 주소와 그 수명을 고정한다." },
      { role: "두 끝의 주소와 작업 줄을 연결한다", result: "같은 network mode·route에서 send/read/write를 제출한다." },
      { role: "Adapter의 완료와 오류를 읽는다", result: "Payload 결과와 함께 retry·congestion·fallback을 확인한다." },
    ],
    whyParts: [
      "Data movement에서 CPU copy를 줄여도 CPU의 control 책임까지 없어지지는 않는다. 등록·key·queue의 수명과 오류 복구는 여전히 host software가 관리한다.",
      "Host 두 대의 설정이 맞더라도 fabric의 loss·congestion 정책이 다르면 tail과 pause가 커질 수 있다. 그래서 endpoint와 switch의 evidence를 함께 본다.",
    ],
    terms: [
      { role: "NIC가 직접 접근하도록 고정한 memory", name: "Memory registration·MR key", boundary: "Key의 권한이나 수명이 잘못되면 link 상태가 어떻든 실패한다." },
      { role: "작업을 제출하고 완료를 받는 쌍", name: "Queue Pair·Completion Queue", boundary: "Queue가 만들어졌다고 peer 연결과 payload 성공까지 된 것은 아니다." },
      { role: "Ethernet 위에서 동작하는 RDMA 방식", name: "RoCEv2·GID", boundary: "Port ACTIVE와 올바른 GID·route·loss policy는 따로 확인한다." },
    ],
    next: "2-node verbs가 같은 device·port·주소로 통과한 다음에야 NCCL transport와 application 성능으로 올라간다.",
  },
  collective: {
    incidentTitle: "열다섯 rank는 도착했는데 하나가 달라 모두가 기다렸다",
    incident: [
      "(가정) process 16개가 같은 합계 연산에 들어갔다. rank 하나만 buffer 크기나 호출 순서가 달랐는데, 그 때문에 나머지 열다섯 개가 완료를 기다리다 timeout이 났다.",
      "여러 GPU의 공동 연산은 큰 파일 전송과는 다르다. 참여자 모두가 같은 연산·개수·자료형·순서에 합의하고, node 안팎의 실제 경로를 지나 결과를 함께 받아야 끝난다.",
    ],
    pathTitle: "각 참여자의 조각이 이동해 합쳐진 뒤 다시 모두에게 돌아간다",
    path: [
      "한 process의 buffer는 이웃으로 옮겨 가 부분 결과와 합쳐진다. 이 과정이 정해진 순서대로 되풀이되면서 모든 참여자가 최종 결과를 얻는다.",
      "Algorithm은 message 크기와 topology에 따라 길을 바꿀 수 있다. 가장 느린 rank나 socket fallback, rail 하나의 오류가 전체 완료 시간을 정하기도 한다.",
    ],
    numberTitle: "16개 중 한 개가 2초 늦으면 완료도 최소 2초 늦는다",
    numbers: [
      "(가정) rank 15개는 0.2초에 단계 준비를 마치는데 rank 13만 2.2초가 걸리면, 공동 단계는 2.2초 전에 끝날 수 없다. 평균 0.325초라는 값은 사용자가 겪는 대기를 가려 버린다.",
      "다음 본문은 이 계약에 collective, rank, all-reduce, algorithm bandwidth, bus bandwidth라는 이름을 붙인다.",
    ],
    steps: [
      { role: "모든 참여자가 같은 계약으로 들어온다", result: "연산·개수·자료형·호출 순서가 일치한다." },
      { role: "조각을 이웃과 교환해 합친다", result: "Topology와 message 크기에 맞는 경로로 부분 결과를 만든다." },
      { role: "최종 결과를 모두에게 돌려준다", result: "Correctness와 가장 느린 rank의 완료 시간을 확인한다." },
    ],
    whyParts: [
      "참여자 계약이 하나만 어긋나도 network 성능과 상관없이 전체가 멈출 수 있다. bandwidth보다 correctness와 communicator 초기화를 먼저 보는 까닭이다.",
      "Algorithm이 바뀌면 payload가 link를 지나는 횟수도 달라진다. 그러므로 application bandwidth와 물리 link 사용량을 같은 숫자로 읽어서는 안 된다.",
    ],
    terms: [
      { role: "공동 연산에 참여하는 process 번호", name: "Rank·communicator", boundary: "GPU 수와 rank 배치가 늘 일대일이라는 보장은 없다." },
      { role: "모든 입력을 합쳐 모두에게 돌려주는 연산", name: "All-reduce", boundary: "단순 point-to-point 전송의 bandwidth 공식과는 다르다." },
      { role: "GPU topology에 맞춰 collective를 실행하는 library", name: "NCCL", boundary: "Process launcher·scheduler나 fabric 설정 전체를 대신해 주지는 않는다." },
    ],
    next: "1→2→4→전체 node로 넓혀 가면서 correctness, 실제 transport, rank별 시간, wire counter를 함께 승인한다.",
  },
  consumerMoe: {
    incidentTitle: "가중치는 들어갔는데 토큰은 장치 사이에서 기다렸다",
    incident: [
      "(가정) 32GB 소비자 카드 두 장에 60GB model을 나눠 올렸다. Weight는 들어갔지만, MoE layer마다 선택된 expert로 token을 흩었다가 모으는 traffic이 좁은 host 통로에 몰리면서 처리량이 기대에 못 미쳤다.",
      "Memory 용량은 장치 사이 통로, 오류 검출, 냉각, 지원 경계와 별개의 문제다. model을 한 번 load한 성공을 장시간 서비스 승인으로 바꾸려면 계산과 이동, 온도와 오류를 함께 봐야 한다.",
    ],
    pathTitle: "Token은 골라지고, 다른 장치로 흩어지고, 계산을 마친 뒤 다시 모인다",
    path: [
      "token마다 사용할 계산 조각 일부를 고른다. 고른 조각이 다른 장치에 있으면 token data가 host 통로를 건너가고, 결과가 다시 돌아와야 다음 layer로 넘어간다.",
      "용량이 늘어도 이 이동 경로는 넓어지지 않는다. 장시간 부하에서는 memory 안정성, 전력과 온도 제한, 교체·rollback도 비용으로 남는다.",
    ],
    numberTitle: "32GB 두 장은 64GB지만 한 덩어리 64GB는 아니다",
    numbers: [
      "(가정) 60GB weight를 30GB씩 나누면 장치마다 32 − 30 = 2GB만 남는다. Runtime state와 통신 buffer가 2GB를 넘으면 총량 64GB가 있어도 실행은 실패한다.",
      "다음 본문은 이 질문에 MoE routing, all-to-all, PCIe·NVLink, 장시간 안정성 gate를 붙인다.",
    ],
    steps: [
      { role: "Weight와 실행 상태를 두 장치에 나눈다", result: "allocation이 각 장치의 실제 여유 안에 들어간다." },
      { role: "Token을 선택된 계산 조각으로 보낸다", result: "장치 사이 통로가 layer마다 생기는 교환량을 감당한다." },
      { role: "장시간 오류와 온도를 감시한다", result: "정확도·tail·Xid·throttle과 교체 가능성을 통과한다." },
    ],
    whyParts: [
      "총 VRAM은 두 장치에 나뉘어 있으므로 allocation 하나하나와 장치별 workspace가 각자 들어가야 한다. 합계만 보고는 fit을 판정할 수 없다.",
      "MoE는 선택된 expert가 다른 장치에 있으면 통신을 되풀이해서 만든다. 용량을 늘린다고 PCIe path와 board 안정성이 바뀌지는 않는다.",
    ],
    terms: [
      { role: "Token이 일부 계산 조각만 고르는 구조", name: "Mixture of Experts·top-k routing", boundary: "Parameter 총량을 줄이는 것이 아니라 token당 활성 조각을 줄이는 방식이다." },
      { role: "선택된 token을 여러 장치에 흩고 모으는 통신", name: "All-to-all", boundary: "Weight가 fit하더라도 통신 tail이 throughput을 제한할 수 있다." },
      { role: "장치 오류와 clock 저하의 운영 신호", name: "Xid·thermal throttling", boundary: "한 시간 동안 오류가 없었다고 장기 안정성과 보증이 증명되지는 않는다." },
    ],
    next: "용량·정확도·tokens/s·p99만이 아니라 Xid, 온도·throttle, spare·보증 경계까지 같은 run에 기록한다.",
  },
  b300Switchless: {
    incidentTitle: "노드 7의 세 번째 케이블 하나가 다른 peer에 꽂혀 전체 작업이 멈췄다",
    incident: [
      "(가정) 16노드를 케이블로 직접 이어 놓고 보니 모든 port가 UP으로 보였다. 하지만 node 7의 세 번째 port가 예정과 다른 peer에 연결돼 있어 rank 56이 통신을 시작하지 못했다.",
      "중앙 switch를 빼서 없어지는 것은 장비 한 종류뿐이다. 누가 누구와 연결되는지, 어느 길로 보낼지, 끊긴 link를 어떻게 찾아 우회하거나 격리할지는 host 설정과 운영자가 직접 맡는다.",
    ],
    pathTitle: "각 port는 고정된 peer와 주소, 작업의 rank에 연결된다",
    path: [
      "Host의 port마다 물리 cable의 반대쪽, 그리고 같은 논리 rail의 주소와 route가 있어야 한다. 작업 실행기는 rank를 GPU와 해당 통로에 배치한다.",
      "link 하나가 잘못됐을 때 자동 fabric처럼 알아서 가려 주지 않을 수 있다. Port map, 주소표, rank mapping, 통신 log가 같은 node ID로 이어져 있어야 원인을 찾는다.",
    ],
    numberTitle: "16노드에 node당 port 8개면 endpoint 기록만 128개다",
    numbers: [
      "(가정) 16×8=128개 port마다 host, BDF, interface, peer, rail을 기록한다. Cable에는 양 끝이 있으므로 한쪽 inventory만 맞아서는 연결을 승인할 수 없다.",
      "다음 본문에서 이 직접 연결에 RoCEv2, GID, rail, NCCL interface 선택이라는 이름을 붙이고 2→4→16노드 순서로 검증한다.",
    ],
    steps: [
      { role: "각 port의 물리 peer를 고정한다", result: "Cable 양 끝과 node·slot·interface가 원장과 일치한다." },
      { role: "Rail별 주소와 route를 맞춘다", result: "통신 library가 의도한 interface와 peer를 선택한다." },
      { role: "작은 범위에서 전체 작업으로 넓혀 간다", result: "2→4→16노드와 link fault에서 생기는 영향을 기록한다." },
    ],
    whyParts: [
      "path를 학습하거나 우회해 줄 중앙 switch가 없으니 peer 하나를 잘못 꽂으면 topology 자체가 달라진다. Port map은 설계 문서이자 장애 지도인 셈이다.",
      "주소와 route가 맞아도 상위 library가 다른 interface를 고르면 설계한 rail은 쓰이지 않는다. Physical·L3/RDMA·rank evidence를 ID 하나로 잇는다.",
    ],
    terms: [
      { role: "Switch 없이 port 두 개를 직접 잇는 방식", name: "Direct attach·switchless topology", boundary: "Switch 비용이 줄어도 path·우회·telemetry의 책임까지 사라지지는 않는다." },
      { role: "같은 방향의 병렬 network 경로", name: "Rail", boundary: "Rail 이름이 실제 cable·address·rank mapping과 일치해야 한다." },
      { role: "NCCL이 쓸 adapter와 주소를 고르는 설정", name: "HCA·GID selection", boundary: "Link UP만으로는 의도한 transport가 선택됐다고 증명할 수 없다." },
    ],
    next: "Switch 비용과 그 대신 늘어난 운영 비용을 함께 계산하고, link·node fault 뒤의 영향 범위를 받아들일 수 있을 때만 채택한다.",
  },
} satisfies Record<string, HardwareTeachCase>;
