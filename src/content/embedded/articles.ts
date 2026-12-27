import type { Article } from "../types";

export const embeddedArticles: Article[] = [
  {
    slug: "mcu-memory-map-and-registers",
    title: "주소 한 칸이 GPIO 출력을 바꾸는 방법",
    subcategory: "embedded-hardware",
    sections: [
  {
    "id": "overview",
    "title": "1. 한 번의 쓰기가 칩 바깥의 신호를 바꾼다"
  },
  {
    "id": "outside",
    "title": "2. 주소와 값이 들어가 핀의 상태가 되기까지"
  },
  {
    "id": "case",
    "title": "3. 5번을 고르는 값 0x20과 그 값을 받는 주소"
  },
  {
    "id": "picture",
    "title": "4. 저장할 값·핀 기능·출력 허용의 준비 순서"
  },
  {
    "id": "why",
    "title": "5. 동작과 핀을 나눠 적는 까닭은?"
  },
  {
    "id": "names",
    "title": "6. 레지스터·메모리 맵·비트 마스크라는 이름"
  },
  {
    "id": "map",
    "title": "7. 기준 주소에 오프셋을 더한 동작 주소"
  },
  {
    "id": "mask",
    "title": "8. 같은 GPIO5 마스크를 SET과 CLR에 쓴다"
  },
  {
    "id": "mux",
    "title": "9. 기능 선택과 출력 허용은 따로 맞춘다"
  },
  {
    "id": "source-init",
    "title": "10. gpio_init(5)는 출력부터 끄고 낮은 값을 준비한다"
  },
  {
    "id": "source-direction",
    "title": "11. 출력 허용 함수가 계산하는 같은 0x20"
  },
  {
    "id": "source-output",
    "title": "12. gpio_put(5,true)가 0x20을 쓰는 자리"
  },
  {
    "id": "race",
    "title": "13. 한 비트 쓰기는 충돌을 줄일 뿐 핀의 주인은 못 정한다"
  },
  {
    "id": "readback",
    "title": "14. 출력 래치 읽기와 핀 입력 읽기의 차이"
  }
],
    component: () => import("@/pages/articles/embedded/mcu-memory-map-and-registers"),
  },
  {
    slug: "interrupts-and-latency-budget",
    title: "인터럽트가 와도 마감 시각을 놓치는 이유",
    subcategory: "embedded-hardware",
    sections: [
  {
    "id": "overview",
    "title": "1. 센서의 알림에서 쓸 수 있는 값까지"
  },
  {
    "id": "outside",
    "title": "2. 마감 전에 끝나야 하는 입력 변화"
  },
  {
    "id": "case",
    "title": "3. 일곱 구간의 합, 493 µs"
  },
  {
    "id": "picture",
    "title": "4. 사건 기록과 대기 기록은 왜 따로일까"
  },
  {
    "id": "why",
    "title": "5. 짧은 접수, 긴 읽기"
  },
  {
    "id": "names",
    "title": "6. 기록·대기·접수의 실제 이름"
  },
  {
    "id": "route",
    "title": "7. GPIO2 에지에서 코어의 대기 요청까지"
  },
  {
    "id": "handler",
    "title": "8. ISR은 20 µs, 읽기 300 µs는 바깥에서"
  },
  {
    "id": "source-enable",
    "title": "9. 콜백 등록이 먼저, 사건 허용은 나중"
  },
  {
    "id": "source-dispatch",
    "title": "10. 소거 다음에 오는 사용자 콜백"
  },
  {
    "id": "budget",
    "title": "11. 완료 시각 493 µs, 남는 시간 507 µs"
  },
  {
    "id": "stress",
    "title": "12. 같은 코드가 마감을 놓치는 때"
  },
  {
    "id": "limits",
    "title": "13. 에지 비트 하나가 증명하지 못하는 것"
  }
],
    component: () => import("@/pages/articles/embedded/interrupts-and-latency-budget"),
  },
  {
    slug: "timers-and-sampling",
    title: "10 ms마다 읽은 값이 원래 신호와 다를 수 있는 이유",
    subcategory: "embedded-hardware",
    sections: [
  {
    "id": "overview",
    "title": "1. 시간표대로 남긴 값만으로는 원래 움직임을 다 알 수 없다"
  },
  {
    "id": "outside",
    "title": "2. 바뀌는 전압이 시각과 숫자의 목록이 되기까지"
  },
  {
    "id": "case",
    "title": "3. 10 ms 간격에서 두 신호가 똑같이 남기는 2.65·1.341·0.841 V"
  },
  {
    "id": "picture",
    "title": "4. 목표 시각과 실제 읽기, 저장된 값 따로 보기"
  },
  {
    "id": "why",
    "title": "5. 늦은 처리 시각에 다음 약속을 붙이면 어떻게 될까"
  },
  {
    "id": "names",
    "title": "6. 시간표, 한 번 읽기, 겹침의 이름"
  },
  {
    "id": "timer",
    "title": "7. RP2040 타이머의 1 µs 눈금으로 10 ms는 10000칸"
  },
  {
    "id": "adc",
    "title": "8. 알람이 울려도 ADC가 값을 잡는 시간은 따로 든다"
  },
  {
    "id": "rate",
    "title": "9. 10 ms 간격은 초당 100개, 절반 경계는 50 Hz"
  },
  {
    "id": "alias",
    "title": "10. 100 Hz 눈금에서 70 Hz 코사인이 30 Hz와 같아지는 이유"
  },
  {
    "id": "source-clock",
    "title": "11. 다음 목표의 기준은 지연의 부호가 고른다"
  },
  {
    "id": "source-sample",
    "title": "12. adc_read는 시작 비트를 쓰고 완료를 기다린다"
  },
  {
    "id": "source-model",
    "title": "13. 원문의 복원 조건에 100·30·70 Hz를 넣으면"
  },
  {
    "id": "limits",
    "title": "14. 주기와 변환 시각, 입력 대역을 함께 확인하기"
  }
],
    component: () => import("@/pages/articles/embedded/timers-and-sampling"),
  },
  {
    slug: "serial-buses-and-tradeoffs",
    title: "센서 네 바이트를 읽는 세 버스의 실제 비용",
    subcategory: "embedded-hardware",
    sections: [
  {
    "id": "overview",
    "title": "1. 네 바이트를 얻으려면 앞뒤 거래도 끝나야 한다"
  },
  {
    "id": "outside",
    "title": "2. 센서와 위치를 넣고, 네 바이트나 실패를 받는다"
  },
  {
    "id": "case",
    "title": "3. 네 결과를 위한 63칸"
  },
  {
    "id": "picture",
    "title": "4. 같은 장치를 고른 채 방향만 바꾸기"
  },
  {
    "id": "why",
    "title": "5. 장치 선택과 수신 확인은 왜 뺄 수 없을까"
  },
  {
    "id": "names",
    "title": "6. 공유 선·방향 변경·응답의 이름"
  },
  {
    "id": "i2c",
    "title": "7. I²C: 두 선을 공유하고 거래마다 넣는 주소·응답"
  },
  {
    "id": "count",
    "title": "8. 400 kHz에서 일곱 묶음은 최소 157.5 µs"
  },
  {
    "id": "source-spec",
    "title": "9. 규격의 방향 비트와 응답 역할에 맞춘 일곱 묶음"
  },
  {
    "id": "source-write",
    "title": "10. SDK로 위치 한 바이트를 보내고 거래 이어 두기"
  },
  {
    "id": "source-read",
    "title": "11. 같은 주소에서 네 번 읽고 마지막에 끝내기"
  },
  {
    "id": "spi",
    "title": "12. SPI: 선택 선과 클록 모드, 그리고 더 적은 클록"
  },
  {
    "id": "uart",
    "title": "13. UART 8N1은 네 바이트에 40비트가 흐른다"
  },
  {
    "id": "choice",
    "title": "14. 가장 짧은 클록 시간만으로는 버스를 못 고른다"
  }
],
    component: () => import("@/pages/articles/embedded/serial-buses-and-tradeoffs"),
  },
  {
    slug: "scheduling-and-real-time",
    title: "CPU가 한가해도 작업 마감을 놓치는 이유",
    subcategory: "embedded-software",
    sections: [
  {
    "id": "overview",
    "title": "1. CPU가 한가한 시간에도 센서 결과는 늦게 나올 수 있다"
  },
  {
    "id": "outside",
    "title": "2. 준비된 일과 끝낼 시각을 넣으면 나오는 실행 순서"
  },
  {
    "id": "case",
    "title": "3. 제어 1 ms 뒤 센서 2 ms를 실행하면 3 ms에 끝난다"
  },
  {
    "id": "picture",
    "title": "4. 준비된 작업 중 앞선 일을 고르고, 잠든 일은 기다린다"
  },
  {
    "id": "why",
    "title": "5. 전체 일의 양과 특정 결과가 필요한 시각은 따로 센다"
  },
  {
    "id": "names",
    "title": "6. 반복 간격·실행량·마감과 준비 상태의 이름"
  },
  {
    "id": "tasks",
    "title": "7. 주기와 마감이 서로 다른 세 작업"
  },
  {
    "id": "timeline",
    "title": "8. 모두 0 ms에 준비되면 센서는 3 ms에 끝난다"
  },
  {
    "id": "utilization",
    "title": "9. 46%는 평균 CPU 몫이지 마감 보증이 아니다"
  },
  {
    "id": "blocking",
    "title": "10. 로그가 자원을 2 ms 더 잡고 있으면 센서는 5 ms에 끝난다"
  },
  {
    "id": "source-selection",
    "title": "11. 실제 커널이 고르는 것은 비어 있지 않은 가장 높은 우선순위 목록이다"
  },
  {
    "id": "source-wake",
    "title": "12. 다음 목표는 현재 완료 시각에 10을 더한 값이 아니다"
  },
  {
    "id": "source-inherit",
    "title": "13. 로그의 우선순위를 1에서 2로 올려도 남은 2 ms는 필요하다"
  },
  {
    "id": "limits",
    "title": "14. 실제 보장은 실행 시간과 대기 시간을 구별해 확인한다"
  }
],
    component: () => import("@/pages/articles/embedded/scheduling-and-real-time"),
  },
  {
    slug: "firmware-update-and-recovery",
    title: "새 펌웨어가 실패해도 이전 버전으로 돌아오는 방법",
    subcategory: "embedded-software",
    sections: [
  {
    "id": "overview",
    "title": "1. 새 프로그램이 고장 나도 이전 프로그램으로 돌아오려면"
  },
  {
    "id": "outside",
    "title": "2. 새 파일과 현재 상태로 고르는 다음 버전"
  },
  {
    "id": "case",
    "title": "3. v2가 센서를 못 읽으면 확정 대신 v1 복귀"
  },
  {
    "id": "picture",
    "title": "4. 옛 파일을 지키는 자리와 새 파일의 시험 순서"
  },
  {
    "id": "why",
    "title": "5. 두 자리만으로 모자라는 이유: 검사와 진행 기록"
  },
  {
    "id": "names",
    "title": "6. 보관 자리·시험·확정·되돌리기의 이름"
  },
  {
    "id": "layout",
    "title": "7. 4 MiB 안에 두 이미지와 복구 공간 잡기"
  },
  {
    "id": "verify",
    "title": "8. v2를 다 받은 뒤의 무결성·출처 확인"
  },
  {
    "id": "trial",
    "title": "9. 한 번 시험하고 실제 기능을 본 뒤에 확정하는 v2"
  },
  {
    "id": "power",
    "title": "10. 전원이 끊긴 자리마다 다른 복귀 경로"
  },
  {
    "id": "source-state",
    "title": "11. 실제 상태 표로 보는 v2 시험과 미확정 재시작"
  },
  {
    "id": "source-api",
    "title": "12. 이미지 묶음 0의 시험 표시와 정상 앱의 확정"
  },
  {
    "id": "source-copy",
    "title": "13. 한 조각 교체: 새 내용 보관, 옛 내용 이동, 새 내용 배치"
  },
  {
    "id": "security-policy",
    "title": "14. 정상 복귀와 오래된 취약 버전 차단, 함께 정할 일"
  },
  {
    "id": "limits",
    "title": "15. 제품의 플래시·부팅·보안 조건에 맞춰야 할 설계"
  }
],
    component: () => import("@/pages/articles/embedded/firmware-update-and-recovery"),
  },
];
