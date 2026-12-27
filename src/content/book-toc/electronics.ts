import type { CategoryBook } from "./types";

/** category-reading-paths의 네 읽기 경로를 한 권씩, 경로 안의 각 단계를 한 장씩 옮겼다. */
export const ELECTRONICS_BOOK: CategoryBook = {
  category: "circuits",
  title: "전자공학",
  description: "회로를 따라 전류를 계산한 뒤 실리콘 안에서 전하가 움직이는 길을 살핀다. 그 길을 여닫는 소자에서 출발해 프로그램이 센서 신호를 읽는 데까지 따라간다.",
  goals: [
    { goal: "저항을 하나 바꿨을 때 다른 저항의 전력이 왜 커지는지 알고 싶다", volume: "circuit" },
    { goal: "실리콘에 전하가 흐를 영역을 만들고 연결하는 과정을 알고 싶다", volume: "material" },
    { goal: "전압으로 전류를 조절할 때 드는 전력을 구하고 싶다", volume: "device" },
    { goal: "장치가 센서 값을 제때 읽고 고장 뒤에 다시 작동하는지 확인하고 싶다", volume: "firmware" },
  ],
  volumes: [
    {
      id: "circuit",
      title: "회로",
      question: "한쪽 저항을 바꾸면 왜 다른 쪽 전류까지 달라질까?",
      howToRead: [
        "12 V 전원과 저항 세 개를 그린다. 전류가 갈라지는 지점의 전압을 구하고 각 저항이 내는 열을 비교한다.",
        "저항과 축전기를 이은 회로에서는 5 V를 한 번 걸 때와 계속 흔들 때를 비교한다. 마지막에는 출력을 일부 되돌려 보낸다.",
      ],
      guides: [
        { kind: "article", route: "circuits/lumped-circuit-and-conservation", label: "12 V 전원에서 갈라지는 두 길" },
      ],
      parts: [
        {
          id: "circuit-signal",
          title: "전류와 신호",
          summary: "전압과 전류를 함께 구한 뒤 입력이 바뀔 때 출력이 얼마나 늦게 따라오는지 잰다.",
          chapters: [
            {
              id: "circuit-balance",
              title: "갈림길과 전력",
              opening: "practice",
              summary: "오른쪽 저항을 절반으로 줄인다. 두 갈래가 함께 지나는 첫 저항에서 전력이 얼마나 늘어나는지 계산한다.",
              source: {
                kind: "list",
                main: [
                  "circuits/lumped-circuit-and-conservation",
                  "circuits/resistance-and-power-dissipation",
                ],
              },
            },
            {
              id: "circuit-response",
              title: "시간과 신호",
              requires: ["circuit-balance"],
              summary: "축전기를 충전하는 데 걸리는 시간으로 신호가 얼마나 작아지고 늦어지는지 구한다. 되먹임 회로에서는 이 지연이 안정성에 미치는 영향을 본다.",
              source: {
                kind: "list",
                main: [
                  "circuits/storage-elements-and-transients",
                  "circuits/steady-state-and-impedance",
                  "circuits/frequency-shaping-and-bode",
                  "circuits/feedback-gain-and-stability",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "material",
      title: "반도체",
      question: "실리콘 위에 전류가 흐를 자리를 어떻게 만들고 연결할까?",
      howToRead: [
        "같은 온도와 부피에서 순수한 실리콘과 다른 원자를 조금 섞은 실리콘을 비교한다.",
        "단면에 창의 폭과 원자가 퍼진 거리를 따로 표시한다. 배선을 잇고 나면 신호가 늦어지는 시간과 출하할 수 있는 칩 수도 따져 본다.",
      ],
      guides: [
        { kind: "article", route: "semiconductors/bands-and-doping", label: "실리콘 1 cm³ 안에서 움직일 수 있는 전하" },
      ],
      parts: [
        {
          id: "silicon-process",
          title: "실리콘과 제조 공정",
          summary: "원자를 섞어 전자와 정공의 수를 바꾼다. 얇은 막에 창을 내면 원자를 넣을 곳을 고를 수 있다.",
          chapters: [
            {
              id: "carrier-count",
              title: "전자와 정공",
              opening: "big-picture",
              summary: "전류를 만드는 전자와 빈자리를 센다. 다른 원자를 섞었을 때 둘 중 하나가 늘면 다른 하나는 왜 줄어드는지 살핀다.",
              source: { kind: "list", main: ["semiconductors/bands-and-doping"] },
            },
            {
              id: "wafer-to-die",
              title: "웨이퍼에서 칩까지",
              requires: ["carrier-count"],
              summary: "막을 열고 원자를 퍼뜨린 뒤 전극과 배선을 잇는다. 창의 위치 오차와 배선 지연을 계산하고 결함을 피해 남을 칩 수를 추정한다.",
              source: {
                kind: "list",
                main: [
                  "semiconductors/wafer-and-planar-process",
                  "semiconductors/lithography-and-resolution",
                  "semiconductors/doping-and-thermal-budget",
                  "semiconductors/interconnect-and-rc-delay",
                  "semiconductors/yield-defect-and-packaging",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "device",
      title: "소자",
      question: "전압을 조금 바꿔 어떻게 전류의 크기와 방향을 조절할까?",
      howToRead: [
        "전자와 정공이 각각 많은 두 영역을 붙인다. 전압을 거는 방향에 따라 전류가 얼마나 달라지는지 비교한다.",
        "절연층 너머의 전압으로 표면에 전자를 모은다. 전자가 만든 길을 따라 전류를 구하고 출력을 바꿀 때와 유지할 때 드는 전력을 나눈다.",
      ],
      guides: [
        { kind: "article", route: "devices/pn-junction-and-rectification", label: "같은 접합에 방향을 바꿔 건 0.5 V" },
      ],
      parts: [
        {
          id: "charge-control",
          title: "전압과 전하",
          summary: "맞닿은 두 영역의 경계에서 출발해 절연층 아래에 전자가 모여 만드는 통로까지 살핀다.",
          chapters: [
            {
              id: "junction-current",
              title: "접합 전류",
              opening: "practice",
              summary: "p형과 n형을 붙이면 전하가 퍼지며 장벽이 생긴다. 외부 전압으로 장벽을 낮추거나 높여 전류를 비교한다.",
              source: { kind: "list", main: ["devices/pn-junction-and-rectification"] },
            },
            {
              id: "field-switch",
              title: "전기장으로 여닫는 통로",
              requires: ["junction-current"],
              summary: "표면 전하로 통로를 만들고 양끝 전압에 따라 전류가 어떻게 달라지는지 본다. 스위치가 소비하는 전력에 누설 전력도 더한다.",
              source: {
                kind: "list",
                main: [
                  "devices/mos-capacitor-and-inversion",
                  "devices/mosfet-regions-and-transfer",
                  "devices/switching-energy-and-leakage",
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "firmware",
      title: "임베디드",
      question: "프로그램이 센서 값을 제때 읽고 새 버전이 실패해도 다시 읽으려면 무엇이 필요할까?",
      howToRead: [
        "RP2040에서 핀 하나를 고르는 주소와 비트를 찾는다. 센서 신호를 접수한 때와 값을 다 읽은 때를 시간표에 따로 적는다.",
        "여러 작업이 동시에 준비되는 순간부터 마감까지 시간을 센다. 프로그램을 교체할 때도 정상 작동을 가리는 기준으로 센서 읽기를 쓴다.",
      ],
      guides: [
        { kind: "article", route: "embedded/mcu-memory-map-and-registers", label: "프로그램에서 GPIO 5번까지" },
      ],
      parts: [
        {
          id: "embedded-time",
          title: "센서와 프로그램",
          summary: "핀의 전기 신호가 프로그램에서 쓸 수 있는 값이 되기까지 시간을 센다. 교체한 프로그램도 같은 일을 해내는지 확인한다.",
          chapters: [
            {
              id: "sensor-read",
              title: "센서 읽기",
              opening: "practice",
              summary: "핀을 제어하고 센서의 알림을 받는다. 언제 표본을 남기고 네 바이트를 읽는 데 얼마나 걸리는지 따진다.",
              source: {
                kind: "list",
                main: [
                  "embedded/mcu-memory-map-and-registers",
                  "embedded/interrupts-and-latency-budget",
                  "embedded/timers-and-sampling",
                  "embedded/serial-buses-and-tradeoffs",
                ],
              },
            },
            {
              id: "deadline-recovery",
              title: "마감과 복구",
              requires: ["sensor-read"],
              summary: "제어와 기록 작업 사이에 센서 읽기를 마칠 수 있는지 검사한다. 새 프로그램이 센서를 못 읽으면 이전 버전으로 돌아간다.",
              source: {
                kind: "list",
                main: [
                  "embedded/scheduling-and-real-time",
                  "embedded/firmware-update-and-recovery",
                ],
              },
            },
          ],
        },
      ],
    },
  ],
};
