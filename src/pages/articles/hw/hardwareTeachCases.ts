import type { HardwareTeachCase } from "./HardwareTeachOpening";

export const hardwareTeachCases = {
  gpuComparison: {
    incidentTitle: "연산 수치는 더 높았는데 모델은 시작조차 못 했다",
    incident: [
      "(가정) 후보 A는 표의 연산 수치가 더 높은데 가격까지 낮았다. 그런데 24GB 장치에 22GB weight를 올리고 나서 요청 여덟 개의 상태와 실행 중 임시 공간이 더해지자, 첫 부하 시험부터 메모리가 모자랐다.",
      "이 사건이 묻는 것은 ‘어느 GPU가 가장 빠른가’가 아니다. 같은 workload가 메모리에 들어가고 목표 지연과 처리량을 내면서, 필요한 시간 동안 전력·냉각·지원 경계를 벗어나지 않고 계속 돌 수 있는 후보가 무엇이냐는 물음이다.",
    ],
    pathTitle: "작업은 담기고, 계산하고, 옮기고, 식혀져야 끝난다",
    path: [
      "먼저 볼 것은 고정 data와 요청마다 늘어나는 상태가 한 장치에 들어가는지다. 들어간다면 계산하는 시간과 memory에서 옮기는 시간을 나눠 보고, 장치를 여러 개 쓸 때는 장치 사이 이동을 더한다.",
      "끝으로 wall power와 온도, 오류·교체·지원 조건을 붙인다. 앞 단계가 하나라도 실패하면 peak 연산 수치로 매긴 순위는 실제 선택을 설명해 주지 못한다.",
    ],
    numberTitle: "24GB에서 22GB를 빼도 2GB가 온전히 남는 것은 아니다",
    numbers: [
      "(가정) Weight가 22GB이고 요청당 상태 0.4GB에 동시 요청이 8개라면 상태만 3.2GB다. Weight와 상태를 합치면 벌써 25.2GB인데, 실행 임시 공간과 allocator 여유는 아직 넣지도 않았다.",
      "그러니 이 후보는 속도를 재 보기도 전에 탈락한다. 이어지는 본문에서는 이 실패의 원인에 메모리 용량, 대역폭, 정밀도, 폼팩터, 연결 방식이라는 표준 이름을 붙인다.",
    ],
    steps: [
      { role: "작업이 장치 안에 들어간다", result: "고정 data에 요청별 상태와 임시 공간을 합쳐도 여유가 남는다." },
      { role: "계산과 data 이동이 끝난다", result: "목표 입력에서 처리량과 tail latency를 함께 만족한다." },
      { role: "오래 돌고 고장에서 돌아온다", result: "전력·온도·오류·교체와 지원 조건을 운영 시간 내내 통과한다." },
    ],
    whyParts: [
      "첫 관문은 실행이 되느냐를 가른다. Weight만 들어가고 요청 상태가 들어가지 않으면 빠르기를 재기도 전에 실패한다.",
      "두 번째와 세 번째 관문은 장치가 같아도 workload와 설치 형태에 따라 결과가 달라진다. 그래서 사양표는 후보를 줄이는 데까지만 쓰고, 최종 선택은 실제 부하와 장애 시험에 맡긴다.",
    ],
    terms: [
      { role: "장치 안의 빠른 작업 공간", name: "VRAM·HBM capacity", boundary: "표기 용량과 runtime이 실제로 쓸 수 있는 용량은 다르다." },
      { role: "초당 계산과 byte 이동의 상한", name: "Compute throughput·memory bandwidth", boundary: "Peak 값이 곧 target kernel의 achieved 값은 아니다." },
      { role: "서버에 넣고 계속 운영하는 조건", name: "Form factor·TDP·enterprise support", boundary: "Board 가격만으로는 cooling·교체·downtime 비용을 대신할 수 없다." },
    ],
    next: "용량을 통과한 후보끼리만 같은 입력·정밀도·software에서 처리량, 지연, 전력, 장애 복구를 비교한다.",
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
    incidentTitle: "GPU 네 장이 다 꽂혔지만 두 장은 예상보다 좁은 길을 썼다",
    incident: [
      "(가정) 데스크톱 보드에 GPU 네 장을 장착했다. OS에는 네 장이 모두 보였으나 두 슬롯은 다른 장치와 길을 나눠 쓰느라 실제 전송 폭이 줄었고, 장시간 부하 중에 한 장만 원격으로 격리하거나 전원을 다시 넣을 방법도 없었다.",
      "서버와 데스크톱의 차이를 CPU 이름이나 생김새에서만 찾으면 이 사건은 설명되지 않는다. 작업에 필요한 장치 수와 memory 통로, 장애 때 접근하는 길, 부품 하나를 교체한 뒤 되돌리는 절차까지 함께 봐야 한다.",
    ],
    pathTitle: "요청은 계산 장치, memory, 확장 통로, 운영 통로를 지난다",
    path: [
      "계산 장치는 processor의 통로를 거쳐 memory와 주변 장치에 닿는다. 여러 장치가 한 통로를 나눠 쓰면 개별 사양이 높아도 동시에 움직이는 순간 막힐 수 있다.",
      "운영 중에는 전면 콘솔 없이도 상태를 읽고 전원을 제어해야 하며, 오류가 난 memory와 drive를 찾아 교체해야 한다. 이 경로가 빠지면 benchmark를 한 번 통과하더라도 서비스 플랫폼은 완성된 것이 아니다.",
    ],
    numberTitle: "장치 네 개가 길을 16개씩 요구하면 64개가 필요하다",
    numbers: [
      "(가정) GPU 네 개가 16 lane씩 요구하면 GPU만으로 64 lane이다. 여기에 고속 NIC와 NVMe도 저마다 길을 요구하므로, CPU의 총 lane 수뿐 아니라 어느 root와 slot에 연결되는지까지 맞아야 한다.",
      "Lane 합계가 맞더라도 모든 장치가 같은 CPU socket 뒤에 몰리면 memory와 network locality가 나빠질 수 있다. 이 현상의 이름과 실제 관측 명령은 다음 본문에서 연다.",
    ],
    steps: [
      { role: "장치를 물리적으로 연결한다", result: "필요한 수의 slot과 전기적 폭, 전원·냉각을 확보한다." },
      { role: "장치가 memory와, 또 서로 통신한다", result: "가까운 processor와 memory를 쓰고 공유 통로를 지나치게 다투지 않는다." },
      { role: "사람이 없는 곳에서 고친다", result: "원격 상태 확인, 전원 제어, 오류 격리, 부품 교체가 가능하다." },
    ],
    whyParts: [
      "부품이 OS에 보인다고 첫 관문이 끝난 것은 아니다. Slot의 실제 폭과 전력·airflow가 설계 조건을 만족해야 한다.",
      "운영 관문은 benchmark에 잘 드러나지 않지만, 장애 시간이 시작되는 순간 전체 비용을 좌우한다. 서버 플랫폼을 살 때 성능과 serviceability를 함께 사는 셈이다.",
    ],
    terms: [
      { role: "주변 장치가 쓰는 확장 통로", name: "PCIe lane·slot topology", boundary: "총 lane 수와 slot별 실제 연결은 다르다." },
      { role: "Processor와 memory의 가까움", name: "NUMA locality", boundary: "장치가 보인다고 해서 local memory path를 쓴다는 뜻은 아니다." },
      { role: "OS 밖에서 관리하는 통로", name: "BMC·out-of-band management", boundary: "원격 접속이 application health 확인과 자동 복구까지 대신하지는 않는다." },
    ],
    next: "플랫폼 선택은 부품 합계로 끝내지 않고 slot별 실제 폭, NUMA 경로, 원격 운영·교체 시험으로 닫는다.",
  },
  serverCpu: {
    incidentTitle: "코어가 많은 CPU를 골랐더니 GPU와 NIC를 다 연결할 길이 없었다",
    incident: [
      "(가정) 8-GPU 서버를 꾸리면서 코어 수가 많은 CPU부터 골랐다. 보드 설계를 펼쳐 보니 GPU와 NIC, NVMe가 요구하는 확장 통로가 모자랐고, 일부 장치는 다른 socket의 memory까지 돌아가야 했다.",
      "GPU 서버의 CPU는 연산 순위만 보고 고를 수 없다. Host가 준비할 data, 장치마다 필요한 통로, memory 채널과 NUMA 배치, firmware·보드 지원이 한 구성 안에서 맞아야 한다.",
    ],
    pathTitle: "Data는 memory에서 CPU 가까운 길을 거쳐 장치로 간다",
    path: [
      "CPU는 data loader를 돌리고 통신을 준비하며, memory 채널에서 읽은 data를 장치가 접근할 수 있는 통로에 놓는다. 장치가 많아지면 통로 수와 어느 socket에 붙었는지가 가장 먼저 제약이 된다.",
      "Memory나 I/O가 막혀 있으면 코어를 더 늘려도 GPU 대기는 줄지 않는다. 반대로 host 작업이 무거울 때는 lane만 넉넉하고 core가 적은 구성이 병목이 된다.",
    ],
    numberTitle: "8 GPU와 2 NIC, 4 NVMe를 직접 연결하면 176 lane이다",
    numbers: [
      "(가정) GPU 8개가 128 lane, NIC 2개가 32 lane, NVMe 4개가 16 lane을 직접 요구해 합계 176 lane이다. switch와 bifurcation으로 나눠 쓸 수는 있지만, 동시에 전송할 때 상위 link가 병목이 될 수 있다.",
      "같은 176-lane 구성을 끝까지 붙들고 lane budget, memory channel, NUMA, 전력·냉각, 라이선스, 운영 기능을 차례로 붙여 나간다.",
    ],
    steps: [
      { role: "Host 작업을 계산한다", result: "Data 준비와 통신 제어 때문에 GPU가 기다리는 일이 없다." },
      { role: "Memory에서 충분히 공급한다", result: "채널 수와 배치가 필요한 host bandwidth를 낸다." },
      { role: "GPU·NIC·drive에 길을 낸다", result: "모든 장치가 필요한 폭과 가까운 root를 얻는다." },
    ],
    whyParts: [
      "코어만 늘리면 host 계산에는 도움이 되지만, memory channel이나 I/O 통로가 막힌 상태는 그대로 남는다.",
      "거꾸로 lane은 넉넉한데 data loader·compression·network control이 CPU를 포화시키면 GPU가 기다린다. 세 자원은 같은 workload를 놓고 맞춰야 한다.",
    ],
    terms: [
      { role: "동시에 실행할 host 계산 자원", name: "Core·thread", boundary: "Core 수만큼 application scaling이 따라온다는 보장은 없다." },
      { role: "DRAM을 병렬로 읽는 통로", name: "Memory channel", boundary: "지원하는 채널 수와 실제 population·achieved bandwidth는 따로 본다." },
      { role: "주변 장치를 연결하는 예산", name: "PCIe lane budget", boundary: "CPU 표의 lane 합계만 보고 OEM topology를 확정할 수는 없다." },
    ],
    next: "최종 선택은 CPU SKU만으로 끝내지 않고 OEM 보드의 block diagram, 실제 topology·memory bandwidth, host workload 결과로 검증한다.",
  },
  nvme: {
    incidentTitle: "처음 10초는 빨랐지만 8TB를 다 저장할 때까지 속도가 버티지 못했다",
    incident: [
      "(가정) 어느 drive가 짧은 읽기 시험에서 7GB/s를 냈다. 그런데 8TB checkpoint를 계속 쓰자 내부 정리와 온도 제한이 시작되면서 속도가 떨어지고 꼬리 지연이 길어졌다.",
      "NVMe를 깊게 본다는 것은 광고에 적힌 처리량을 외우는 일이 아니다. 요청이 queue에 들어가 flash에 기록되고 내부 주소 변환과 garbage collection을 거쳐, 전원 장애 뒤에도 남는 완료가 되는 시점이 언제인지 추적하는 일이다.",
    ],
    pathTitle: "요청은 줄에 서고, 주소가 바뀌고, 작은 쓰기가 큰 지우기를 만든다",
    path: [
      "Host가 낸 요청은 제출 줄에 들어가 controller의 처리를 거친 뒤 완료 줄로 돌아온다. Flash는 덮어쓰기를 못 하기 때문에 새 위치에 쓰고, 나중에 살아 있는 data를 옮긴 다음 큰 block을 지운다.",
      "따라서 짧은 burst와 지속 쓰기, 평균과 p99, 사용자 byte와 실제 media write를 나눠 봐야 한다. 전원 차단과 firmware·온도 상태도 같은 workload에서 확인한다.",
    ],
    numberTitle: "7GB/s가 유지돼도 8TB에는 약 19분이 걸린다",
    numbers: [
      "(가정) 8,000GB를 7GB/s로 나누면 약 1,143초, 곧 19분이다. 지속 속도가 3GB/s로 내려가면 약 44분이 걸려 checkpoint 목표가 완전히 달라진다.",
      "이 계산에는 filesystem metadata와 동시 read, 보호 복사 비용이 아직 빠져 있다. 다음 본문에서 queue, NAND page·block, FTL, endurance, power-loss protection을 연다.",
    ],
    steps: [
      { role: "Host 요청을 줄에 넣는다", result: "요청 크기와 동시성이 controller가 처리할 수 있는 범위 안에 든다." },
      { role: "새 위치에 기록하고 낡은 공간을 정리한다", result: "지속 부하에서도 내부 정리 비용과 온도가 안정을 유지한다." },
      { role: "완료와 장애 뒤 보존을 알린다", result: "Flush·전원 보호와 firmware 오류 처리가 application의 약속과 맞는다." },
    ],
    whyParts: [
      "Flash는 제자리 덮어쓰기가 안 되므로 media는 host가 쓴 byte보다 더 많이 움직일 수 있다. 짧은 시험에서는 빈 공간과 cache가 이 비용을 가려 버린다.",
      "완료 queue에 응답이 왔더라도 application이 요구한 durability가 무엇인지는 따로 확인해야 한다. 전원을 끊은 뒤 data와 mapping이 함께 남는지 시험한다.",
    ],
    terms: [
      { role: "여러 요청과 완료를 병렬로 다루는 줄", name: "NVMe submission·completion queue", boundary: "설정한 depth와 실제로 유지된 depth는 다르다." },
      { role: "논리 주소를 flash 위치로 바꾸는 층", name: "FTL·garbage collection", boundary: "사용자 write 양과 media write 양은 같지 않다." },
      { role: "전원 상실 중 진행 중 data를 지키는 장치", name: "Power-loss protection", boundary: "기능이 있다는 것과 filesystem·application의 durability 약속은 따로 확인한다." },
    ],
    next: "구매 판단의 근거는 burst 최대값이 아니라 precondition을 거친 뒤의 sustained curve, p99, 온도·media error, 장애 복구 결과다.",
  },
  storageComparison: {
    incidentTitle: "가장 빠른 공간에 둔 마지막 저장점이 node와 함께 사라졌다",
    incident: [
      "(가정) 학습 속도를 높이려고 dataset과 checkpoint를 계산 node의 빠른 저장 공간에 함께 두었다. 반복 read는 빨라졌지만 node가 고장 나자 마지막 checkpoint까지 사라져 전날 상태로 돌아갔다.",
      "저장 방식을 속도 하나로만 비교하면 이 선택은 맞아 보인다. 그러나 data를 어떤 단위로 읽는지, 여러 client가 함께 보는지, 어떤 장애 뒤까지 남아야 하는지, 실제로 restore할 수 있는지를 먼저 정해야 한다.",
    ],
    pathTitle: "Data마다 가까움, 공유, 오래 남음의 우선순위가 다르다",
    path: [
      "다시 만들 수 있는 읽기 복사본은 계산 가까이에 둬도 된다. 여러 worker가 같은 이름과 완료 상태를 봐야 하는 data에는 공동 공간이 필요하고, 장기 원본은 version과 lifecycle을 중심으로 보존한다.",
      "저장 방식 하나가 세 역할을 다 맡을 수도 있지만, 그래도 약속과 비용은 하나씩 따로 검증해야 한다. 경계는 이름이 아니라 실패했을 때 무엇이 남고 누가 다시 만드느냐로 긋는다.",
    ],
    numberTitle: "8TB를 120초 안에 저장하려면 payload만 66.7GB/s다",
    numbers: [
      "(가정) 8,000GB를 120초로 나누면 약 66.7GB/s다. 보호 복사와 metadata, 다른 작업의 read를 넣기 전의 application payload 기준선이 이 값이다.",
      "Local 한 대가 이 수치를 내더라도 node loss 뒤에 restore가 안 되면 checkpoint 계층으로는 실패다. 다음 본문에서 block·file·object와 local·shared 역할에 표준 이름을 붙인다.",
    ],
    steps: [
      { role: "반복해서 빠르게 읽는다", result: "사라져도 원본에서 다시 만들 수 있는 복사본을 가까이 둔다." },
      { role: "여러 작업자가 같은 상태를 본다", result: "공동 이름과 완료 시점을 일관되게 공개한다." },
      { role: "장애 뒤에도 원본을 남긴다", result: "Version·보호·복구 절차를 갖춰 약속한 기간 동안 보존한다." },
    ],
    whyParts: [
      "가까운 복사본은 read 시간을 줄여 주지만 그 node와 failure domain을 함께 쓴다. 그래서 잃어도 되는 data만 맡긴다.",
      "공유와 장기 보존은 namespace·commit·복구의 약속이 서로 다르다. 한 제품이 둘 다 제공하더라도 성공 응답과 장애 뒤 보존은 따로 검증한다.",
    ],
    terms: [
      { role: "다시 만들 수 있는 가까운 복사본", name: "Local cache·staging", boundary: "유일한 원본이나 마지막 checkpoint를 여기에 두지 않는다." },
      { role: "여러 client가 보는 공동 파일 공간", name: "Shared·parallel filesystem", boundary: "공유 namespace가 있다고 모든 workload의 성능과 durability가 보장되는 것은 아니다." },
      { role: "Key와 version으로 오래 남기는 원본", name: "Object storage", boundary: "File rename·POSIX locking을 주는 interface와는 다르다." },
    ],
    next: "같은 workload를 정상·degraded·rebuild 상태에서 돌리고 마지막 complete 세대를 읽어 내야 비교가 끝난다.",
  },
  memory: {
    incidentTitle: "용량은 충분했는데 한 채널의 반복 오류가 서버를 멈췄다",
    incident: [
      "(가정) 필요한 2TB를 맞추려고 구성이 서로 다른 module을 섞었다. 부팅은 됐지만 한 채널에서 수정 가능한 오류가 계속 늘었고, 교체 시점을 놓친 끝에 수정할 수 없는 오류가 나면서 작업이 중단됐다.",
      "Memory를 용량과 속도 숫자로만 보면 이 사건은 절반만 보인다. CPU가 실제로 여는 채널 수, module 종류와 속도 하향, 오류를 검출·수정하는 범위, firmware가 기록한 위치까지 함께 봐야 한다.",
    ],
    pathTitle: "주소 하나는 controller, channel, module, 오류 검사를 지난다",
    path: [
      "Processor의 memory controller는 요청 주소를 여러 channel과 module에 나눠 보낸다. 채널 population이 비대칭이면 일부 통로만 붐비고 지원 속도가 내려갈 수 있다.",
      "읽어 온 bit에는 오류 검사 정보가 붙는다. 고칠 수 있는 오류라도 증가 추세와 물리 위치를 남겨야 하고, 고칠 수 없는 오류가 난 뒤에는 해당 page·module·node를 격리하고 교체해야 한다.",
    ],
    numberTitle: "8채널에 module 16개면 채널당 두 개다",
    numbers: [
      "(가정) 8채널에 module 16개를 균등하게 놓으면 채널당 두 개다. 한 채널을 비우고 다른 두 채널에 세 개씩 꽂으면 총용량은 같아도 bandwidth와 지원 속도 조건이 달라진다.",
      "다음 본문은 이 물리 배치에 DDR, ECC, RDIMM, rank라는 이름을 붙이고 inventory·EDAC·BMC 오류를 연결한다.",
    ],
    steps: [
      { role: "주소를 여러 통로에 나눈다", result: "Processor가 channel과 module 배치에 맞춰 요청을 보낸다." },
      { role: "Bit를 읽고 오류를 검사한다", result: "고칠 수 있는 오류는 수정하고 위치와 증가 추세를 기록한다." },
      { role: "고장 범위를 격리하고 교체한다", result: "Page·module·node를 분리한 뒤 같은 부하로 다시 검증한다." },
    ],
    whyParts: [
      "총용량이 같아도 channel population이 다르면 bandwidth와 지원 속도가 달라진다. Module을 아무 slot에나 더 꽂으면 성능과 지원 조합이 함께 바뀐다.",
      "오류 수정 기능이 고장을 없애 주지는 않는다. 수정 오류가 되풀이되면 더 큰 실패의 전조일 수 있으므로, 물리 위치와 시간 추세를 보고 교체를 판단한다.",
    ],
    terms: [
      { role: "DRAM 접근을 병렬로 나누는 길", name: "Memory channel", boundary: "CPU가 지원하는 수와 실제로 균등하게 채운 population은 다르게 본다." },
      { role: "서버용 buffer를 가진 module", name: "RDIMM", boundary: "UDIMM과 임의로 섞어 쓰거나 세대·rank 조건을 무시해서는 안 된다." },
      { role: "일부 bit 오류를 검출·수정하는 방식", name: "ECC", boundary: "모든 multi-bit·chip·bus 오류를 복구해 준다는 뜻은 아니다." },
    ],
    next: "승인은 용량 합계가 아니라 vendor population rule, 실제 속도·NUMA bandwidth, 오류 주입·교체 절차로 닫는다.",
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
