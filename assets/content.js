window.INTERVIEW_CONTENT = {
  "meta": {
    "title": "바텍 HW 개발 면접 가이드",
    "subtitle": "말할 답변만 남긴 Interview Day Edition",
    "updated": "2026-07-22",
    "strategy": "임베디드 HW → MCU 주변장치 → 인터페이스·검증 → 전원·EMC로 확장",
    "counts": {
      "technical": 83,
      "project": 14,
      "total": 97
    }
  },
  "sections": [
    {
      "id": "today",
      "title": "오늘 볼 것",
      "eyebrow": "Interview Day",
      "description": "면접장에 들어가기 전 마지막으로 확인할 내용입니다.",
      "items": [
        {
          "id": "today-positioning",
          "priority": "A",
          "group": "핵심 정체성",
          "question": "오늘 면접에서 어떤 지원자로 기억되어야 하나요?",
          "answer": "MCU 기반 임베디드 시스템에서 주변장치와 인터페이스를 실제로 동작시켜 본 HW 지원자입니다. STM32·AVR은 직접적인 직무 근거로, FPGA는 타이밍 문제 해결과 검증 역량의 근거로 사용합니다. PCB는 상용 제품 설계 경력이 아니라 회로도부터 제작·측정까지의 흐름을 경험한 근거로만 설명합니다.",
          "keywords": [
            "포지셔닝",
            "임베디드 HW",
            "MCU"
          ]
        },
        {
          "id": "today-answer-rule",
          "priority": "A",
          "group": "답변 방식",
          "question": "모든 답변은 어떤 순서로 말하나요?",
          "answer": "**결론 → 내가 직접 한 일 → 결과·검증 → 바텍 직무 연결** 순서로 말합니다. 모르는 내용은 추측하지 않고, 알고 있는 원리와 데이터시트·회로도·측정으로 확인할 순서를 설명합니다.",
          "keywords": [
            "답변 구조",
            "검증",
            "모르는 질문"
          ]
        },
        {
          "id": "today-final-check",
          "priority": "A",
          "group": "최종 점검",
          "question": "면접 직전 무엇을 확인하나요?",
          "answer": "- 자기소개를 60초 안에 말할 수 있는가\n- STM32·PCB·FPGA 프로젝트를 각각 2분 안에 설명할 수 있는가\n- 본인 역할과 팀 역할을 구분할 수 있는가\n- 포트폴리오 수치의 산출 근거가 있는가\n- SMPS·EMC 경험 부족을 인정하면서 확인 순서를 말할 수 있는가\n- 최근 읽은 책, 통근 계획, 마지막 질문 두 개가 준비됐는가",
          "keywords": [
            "체크리스트",
            "면접 직전"
          ]
        },
        {
          "id": "today-logistics",
          "priority": "A",
          "group": "현장",
          "question": "현장 도착 후 유의할 점은 무엇인가요?",
          "answer": "1층 안내데스크에서 임시출입증을 받고, 면접 시작 20분 전까지 3층 대기장소에 등록합니다. 신분증을 준비하고 휴대 금지 물품을 다시 확인합니다. 답변 원고를 새로 고치지 말고 자기소개와 핵심 키워드만 봅니다.",
          "keywords": [
            "도착",
            "출입증",
            "대기장소"
          ]
        }
      ]
    },
    {
      "id": "core",
      "title": "핵심 답변",
      "eyebrow": "Core Answers",
      "description": "반드시 자연스럽게 말할 수 있어야 하는 대표 답변입니다.",
      "items": [
        {
          "id": "core-introduction",
          "priority": "A",
          "group": "60초 자기소개",
          "question": "자기소개를 해주세요.",
          "answer": "안녕하세요. 회로와 펌웨어를 연결해 실제 장치의 동작을 확인하며 HW에 흥미를 키워 온 지원자입니다. STM32와 AVR 프로젝트에서 GPIO, Timer, Interrupt, SPI·I2C로 센서와 모터, 표시장치를 제어했고, 주변 회로를 구성해 직접 납땜하고 동작을 확인했습니다. FPGA 영상처리 프로젝트에서는 카메라 입력과 LCD 출력 사이의 타이밍 문제를 버퍼 구조와 테스트벤치로 해결했습니다. OrCAD·PSpice·PCB Editor 교육으로 회로도부터 PCB 제작·측정까지의 흐름도 경험했습니다. 바텍에서는 이 임베디드 HW 경험을 바탕으로 MCU 주변 회로와 인터페이스 업무부터 기여하고, 전원과 EMC/Safety까지 역량을 넓히겠습니다.",
          "keywords": [
            "자기소개",
            "60초",
            "STM32",
            "FPGA"
          ]
        },
        {
          "id": "core-motivation",
          "priority": "A",
          "group": "지원동기",
          "question": "왜 바텍 HW 개발 직무에 지원했나요?",
          "answer": "의료영상장비는 기능이 동작하는 것에서 끝나지 않고 환자 안전과 진단 신뢰성을 위해 안정적인 제어와 검증이 중요하다고 생각했습니다. 바텍은 저선량과 고해상도를 함께 추구하는 Green 제품군을 발전시키고, 2026년에는 신규 모델을 포함한 전 제품군의 EU MDR 인증을 완료했습니다. 저는 STM32·AVR에서 주변장치를 통합하고 FPGA에서 영상 데이터의 타이밍 문제를 해결하며 실제 동작을 끝까지 확인해 왔습니다. 이 경험을 바탕으로 MCU 주변 회로와 인터페이스의 안정적인 동작부터 기여하고, 전원과 EMC/Safety까지 담당 범위를 넓히고 싶어 지원했습니다.",
          "keywords": [
            "지원동기",
            "저선량",
            "신뢰성",
            "MDR"
          ]
        },
        {
          "id": "core-fit-gap",
          "priority": "A",
          "group": "직무 적합성",
          "question": "SMPS·EMC 경험이 부족한데 왜 적합하다고 생각하나요?",
          "answer": "독립적인 SMPS 설계와 EMC/Safety 인증 경험이 없는 것은 분명한 공백입니다. 다만 MCU 주변장치 통합, PCB 제작·측정, FPGA 인터페이스 디버깅을 수행하며 문제를 신호와 상태, 타이밍으로 나누어 확인하는 습관을 길렀습니다. 입사 직후에는 MCU 주변장치와 디지털 인터페이스의 동작 확인, 펌웨어와 보드 사이의 문제 분리부터 기여할 수 있습니다. 전원과 인증은 기존 회로와 시험 결과를 정확히 읽고 측정 조건과 변경 결과를 기록하면서 빠르게 확장하겠습니다.",
          "keywords": [
            "SMPS",
            "EMC",
            "공백",
            "성장"
          ]
        },
        {
          "id": "core-board-hw",
          "priority": "A",
          "group": "직무 선택",
          "question": "FPGA 직무가 아니라 왜 보드 HW인가요?",
          "answer": "FPGA 프로젝트가 많지만 제가 가장 흥미를 느낀 부분은 HDL 자체보다 카메라, 메모리, LCD처럼 여러 장치의 신호와 타이밍을 맞추고 실제 시스템을 동작시키는 과정이었습니다. STM32·AVR 프로젝트에서도 센서와 모터, 표시장치를 주변 회로와 연결해 동작을 확인하는 과정에 더 큰 흥미를 느꼈습니다. 그래서 MCU와 주변장치, 인터페이스를 제품 수준에서 다루는 보드 HW를 장기적인 직무 방향으로 정했습니다.",
          "keywords": [
            "FPGA",
            "보드 HW",
            "직무 선택"
          ]
        },
        {
          "id": "core-first-contribution",
          "priority": "A",
          "group": "입사 후 기여",
          "question": "입사 직후 무엇부터 기여할 수 있나요?",
          "answer": "MCU 주변장치와 디지털 인터페이스의 동작 확인, 펌웨어와 보드 사이의 문제 분리, 테스트 조건 구성과 파형 비교부터 기여할 수 있습니다. 전원과 EMC/Safety 업무는 기존 설계 기준과 시험 결과를 학습하면서 측정과 검증부터 담당 범위를 넓히겠습니다.",
          "keywords": [
            "입사 후",
            "기여",
            "인터페이스"
          ]
        },
        {
          "id": "core-pressure",
          "priority": "A",
          "group": "압박 질문",
          "question": "모르는 기술 질문이 나오면 어떻게 답하나요?",
          "answer": "그 부분은 직접 다뤄보지 않아 정확한 수치까지 답하기 어렵습니다. 다만 관련 원리는 제가 이해한 범위에서 설명드릴 수 있습니다. 실제 설계에서는 데이터시트의 전압·전류·타이밍 조건과 레퍼런스 회로를 먼저 확인하고, 회로도와 측정을 통해 검증하겠습니다.",
          "keywords": [
            "모르는 질문",
            "압박",
            "데이터시트"
          ]
        }
      ]
    },
    {
      "id": "projects",
      "title": "프로젝트",
      "eyebrow": "Project Stories",
      "description": "본인 역할과 검증 근거를 중심으로 말하는 프로젝트 꼬리질문입니다.",
      "items": [
        {
          "id": "q-84",
          "number": 84,
          "priority": "A",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "STM32 Mini Elevator에서 본인이 직접 구현한 범위는 무엇입니까?",
          "answer": "1. 입력: 버튼이나 센서를 어떤 GPIO·interrupt 방식으로 받았는지\n2. 상태: 현재 층과 요청을 어떤 상태 로직으로 관리했는지\n3. 출력: motor, LED, 7-Segment를 어떤 peripheral로 제어했는지\n4. 검증: 정상·동시 요청·예외조건을 어떻게 확인했는지\n\n#### 면접 전 사실 확인\n- 정확한 STM32 model\n- Motor driver와 motor 종류\n- Timer·interrupt 사용 위치\n- 전원전압과 주변 회로",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q84",
            "A"
          ]
        },
        {
          "id": "q-85",
          "number": 85,
          "priority": "A",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "Mini Elevator에서 모터 전원과 MCU 전원을 어떻게 구성했습니까?",
          "answer": "실제 회로를 다시 확인한 뒤 답한다. 별도 rail 사용 여부, 공통 GND, driver와 flyback 보호, 기동전류 영향을 설명해야 한다. 기억이 불확실하면 “당시 구성은 자료를 기준으로 정확히 확인하겠습니다”라고 표현 수준을 낮춘다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q85",
            "A"
          ]
        },
        {
          "id": "q-86",
          "number": 86,
          "priority": "A",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "STM32·AVR 프로젝트에서 데이터시트를 보고 해결한 사례는 무엇입니까?",
          "answer": "`필요 기능 → 데이터시트의 pin·전압·timing 확인 → register 또는 HAL 설정 → 파형·실물 동작 확인` 순서로 하나의 구체적인 사례를 준비한다. SPI mode, I2C address, Timer 주기 중 가장 명확한 사례 하나가 좋다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q86",
            "A"
          ]
        },
        {
          "id": "q-87",
          "number": 87,
          "priority": "A",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "FPGA 영상처리에서 화면이 깨진 원인은 무엇이었습니까?",
          "answer": "단일 filter 연산 오류가 아니라 camera 입력, 3×3 window 생성과 LCD 출력 사이의 처리율·timing 차이가 핵심이었다. 입력·buffer·연산·출력 단계로 나누고 testbench로 pixel 흐름을 재현했으며, line buffer와 shift register, double buffering과 frame sync 구조로 해결했다고 설명한다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q87",
            "A"
          ]
        },
        {
          "id": "q-88",
          "number": 88,
          "priority": "A",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "Double buffering이 왜 필요했습니까?",
          "answer": "한 buffer에 다음 frame을 쓰는 동안 다른 buffer에서 이전 frame을 읽어 입력과 출력이 같은 memory 영역을 동시에 충돌하며 접근하지 않도록 하기 위해 사용했다. Buffer 전환 시점과 frame 완료 조건이 정확해야 tearing과 frame mismatch를 막을 수 있다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q88",
            "A"
          ]
        },
        {
          "id": "q-89",
          "number": 89,
          "priority": "B",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "Testbench와 실제 보드 검증은 어떻게 다릅니까?",
          "answer": "Testbench는 입력과 timing 조건을 통제하고 내부 신호를 관찰해 논리 오류를 빠르게 분리할 수 있다. 실제 보드는 clock, I/O timing, 전원·noise와 외부 장치 조건이 포함된다. 두 결과를 비교하면 RTL 논리 문제와 board·interface 문제를 구분하는 데 도움이 된다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q89",
            "B"
          ]
        },
        {
          "id": "q-90",
          "number": 90,
          "priority": "B",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "FPGA의 RTL 경험이 PCB HW 직무에 어떤 도움이 됩니까?",
          "answer": "RTL 경험 자체를 PCB 설계 경험으로 포장하지 않는다. 대신 interface의 timing, 상태 전이, memory-mapped peripheral과 testbench 검증 경험이 MCU 주변 회로와 firmware-board 간 문제를 구조적으로 분리하는 데 도움이 된다고 설명한다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q90",
            "B"
          ]
        },
        {
          "id": "q-91",
          "number": 91,
          "priority": "A",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "PCB 교육은 실무 설계와 무엇이 다르다고 생각합니까?",
          "answer": "교육에서는 정해진 범위에서 schematic부터 제작·측정 흐름을 경험했지만, 상용 제품처럼 요구사항 정의, 부품 수급, 원가, 신뢰성, EMC·Safety와 양산 편차까지 책임진 것은 아닙니다. 이 차이를 알고 있으며, 입사 후에는 기존 설계 기준과 review·시험 결과를 학습해 독립적으로 판단할 수 있는 범위를 넓히겠습니다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q91",
            "A"
          ]
        },
        {
          "id": "q-92",
          "number": 92,
          "priority": "A",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "PCB 제작 후 어떤 node를 무엇으로 측정했습니까?",
          "answer": "포트폴리오와 교육 자료를 다시 확인해 `측정점 → 계측기 → 예상값 → 실제값 → 판정` 형태로 최소 두 사례를 준비한다. 기억나지 않는 수치를 만들어내지 않는다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q92",
            "A"
          ]
        },
        {
          "id": "q-93",
          "number": 93,
          "priority": "B",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "POS기 수리 경험에서 배운 점은 무엇입니까?",
          "answer": "증상 확인, 전원·케이블·커넥터·board 단위 원인 분리, 부품 또는 module 조치, 재시험 순서로 실제 사례 하나를 말한다. 단순히 “고쳤다”가 아니라 관찰한 증거로 범위를 줄인 과정을 강조한다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q93",
            "B"
          ]
        },
        {
          "id": "q-94",
          "number": 94,
          "priority": "A",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "SMPS 설계 경험이 없는데 입사 후 어떻게 따라갈 것입니까?",
          "answer": "독립적으로 SMPS를 설계하고 인증한 경험은 없습니다. 다만 회로이론·전자회로 기반과 PSpice·PCB 제작 흐름을 경험했고, 현재 Buck 동작, switching loop, feedback, ripple, 부품 정격·열과 layout의 관계를 우선적으로 정리하고 있습니다. 입사 후에는 기존 회로와 reference design, 시험 결과를 먼저 정확히 읽고 측정 조건과 변경 결과를 문서화하면서 담당 범위를 넓히겠습니다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q94",
            "A"
          ]
        },
        {
          "id": "q-95",
          "number": 95,
          "priority": "A",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "EMC/Safety 경험이 없는데 무엇을 할 수 있습니까?",
          "answer": "인증 시험을 직접 수행한 경험은 없습니다. 하지만 문제를 source, coupling path, victim으로 나누고 동일 조건에서 변경 전후를 검증해야 한다는 접근은 이해하고 있습니다. MCU·FPGA 프로젝트에서 신호와 timing을 단계별로 분리해 문제를 해결한 경험을 바탕으로, 시험 재현과 측정, 결과 정리부터 빠르게 기여하겠습니다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q95",
            "A"
          ]
        },
        {
          "id": "q-96",
          "number": 96,
          "priority": "A",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "왜 FPGA 직무가 아니라 보드 HW 직무입니까?",
          "answer": "FPGA 프로젝트가 많지만 제가 가장 흥미를 느낀 부분은 HDL 자체보다 여러 장치의 신호와 timing을 맞추고 실제 시스템을 동작시키는 과정이었습니다. STM32·AVR 프로젝트에서 sensor, motor, display와 주변 회로를 연결하고 PCB 제작·측정 흐름을 경험하면서 보드 HW를 장기적인 방향으로 정했습니다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q96",
            "A"
          ]
        },
        {
          "id": "q-97",
          "number": 97,
          "priority": "A",
          "group": "맞춤 프로젝트 꼬리질문",
          "question": "입사 직후 어떤 업무부터 기여할 수 있습니까?",
          "answer": "MCU 주변장치와 digital interface의 동작 확인, firmware와 board 사이의 문제 분리, test condition 구성과 파형 비교부터 기여할 수 있습니다. 전원과 EMC/Safety는 기존 설계 기준과 시험 결과를 학습하면서 측정·검증 업무부터 담당 범위를 넓히겠습니다.",
          "keywords": [
            "맞춤 프로젝트 꼬리질문",
            "Q97",
            "A"
          ]
        }
      ]
    },
    {
      "id": "technical",
      "title": "기술 질문",
      "eyebrow": "HW Fundamentals",
      "description": "회로·전원·MCU·인터페이스·PCB·계측·EMC 핵심 83문제입니다. A부터 확인하세요.",
      "items": [
        {
          "id": "q-1",
          "number": 1,
          "priority": "A",
          "group": "기본 소자와 회로 기초",
          "question": "커패시터란 무엇이며 회로에서 어떤 역할을 합니까?",
          "answer": "커패시터는 두 도체 사이에 전하와 에너지를 저장하는 소자다. 전압이 급격히 변하는 것을 억제하는 성질이 있어 전원 안정화, 디커플링, 필터, 타이밍, AC 결합 등에 사용한다. 이상적인 커패시터의 전류는 `i = C × dv/dt`이므로 전압 변화가 빠를수록 더 큰 전류가 흐른다. DC 정상상태에서는 개방처럼 보이지만 실제 부품에는 ESR과 ESL, 누설전류가 존재한다.\n\n#### 꼬리질문\n- 세라믹·전해·탄탈 커패시터의 차이는 무엇인가?\n- 실제 커패시터가 고주파에서 이상적으로 동작하지 않는 이유는 무엇인가?\n- 정격전압과 온도, DC bias를 왜 확인해야 하는가?",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q1",
            "A"
          ]
        },
        {
          "id": "q-2",
          "number": 2,
          "priority": "A",
          "group": "기본 소자와 회로 기초",
          "question": "디커플링 커패시터를 MCU 전원 핀 가까이에 두는 이유는 무엇입니까?",
          "answer": "MCU 내부 로직이 스위칭할 때 순간 전류가 필요하다. 디커플링 커패시터를 전원 핀과 GND 핀 가까이에 두면 작은 전류 루프 안에서 순간 전류를 공급해 전원 변동과 고주파 노이즈를 줄일 수 있다. 거리가 멀어지면 배선의 기생 인덕턴스와 루프 면적이 커져 고주파에서 효과가 떨어지고 EMI에도 불리하다.\n\n#### 꼬리질문\n- 0.1 μF를 자주 사용하는 이유는 무엇인가?\n- 작은 세라믹 커패시터와 큰 bulk 커패시터의 역할은 어떻게 다른가?\n- 값이 큰 커패시터 하나로 모두 대체할 수 없는 이유는 무엇인가?",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q2",
            "A"
          ]
        },
        {
          "id": "q-3",
          "number": 3,
          "priority": "B",
          "group": "기본 소자와 회로 기초",
          "question": "커패시터를 직렬 또는 병렬로 연결하면 전체 용량은 어떻게 됩니까?",
          "answer": "병렬 연결은 각 커패시터의 용량이 더해진다. 직렬 연결은 저항의 병렬식처럼 역수의 합으로 계산되어 전체 용량이 가장 작은 용량보다 작아진다. 직렬 연결은 내전압 분담 목적으로 사용할 수 있지만 실제로는 누설전류 차이 때문에 전압 분배가 균등하지 않을 수 있어 balancing 저항 등을 검토해야 한다.",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q3",
            "B"
          ]
        },
        {
          "id": "q-4",
          "number": 4,
          "priority": "A",
          "group": "기본 소자와 회로 기초",
          "question": "저항은 회로에서 어떤 역할을 합니까?",
          "answer": "저항은 전류 제한, 전압 분배, 신호 바이어스, pull-up·pull-down, 종단, 전류 감지 등에 사용한다. 부품값뿐 아니라 소비전력 `P = I²R` 또는 `V²/R`, 허용오차, 온도계수와 정격전압도 확인해야 한다.",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q4",
            "A"
          ]
        },
        {
          "id": "q-5",
          "number": 5,
          "priority": "A",
          "group": "기본 소자와 회로 기초",
          "question": "Pull-up과 pull-down 저항을 사용하는 이유는 무엇입니까?",
          "answer": "입력 핀이 구동되지 않을 때 floating 상태가 되면 잡음에 따라 논리값이 불안정해질 수 있다. Pull-up이나 pull-down 저항은 기본 논리 상태를 정해준다. 저항이 너무 작으면 소비전류가 커지고, 너무 크면 누설전류와 배선 커패시턴스의 영향을 많이 받아 전환이 느리거나 노이즈에 약해질 수 있다.",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q5",
            "A"
          ]
        },
        {
          "id": "q-6",
          "number": 6,
          "priority": "B",
          "group": "기본 소자와 회로 기초",
          "question": "전압 분배 회로를 실제 부하에 연결하면 계산값과 달라질 수 있는 이유는 무엇입니까?",
          "answer": "부하의 입력저항이 아래쪽 분배 저항과 병렬로 연결되기 때문이다. 따라서 무부하 분배비만 계산하면 안 되고, 부하 임피던스와 ADC 입력 샘플링 특성까지 포함해 확인해야 한다. 필요하면 저항값을 조정하거나 버퍼를 사용한다.",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q6",
            "B"
          ]
        },
        {
          "id": "q-7",
          "number": 7,
          "priority": "A",
          "group": "기본 소자와 회로 기초",
          "question": "일반 다이오드, 제너 다이오드, TVS 다이오드의 용도 차이는 무엇입니까?",
          "answer": "일반 다이오드는 한 방향으로 전류를 흐르게 해 정류, 역극성 보호, flyback 경로 등에 사용한다. 제너 다이오드는 역방향 항복전압을 이용해 기준전압이나 간단한 클램프에 사용한다. TVS는 ESD나 surge처럼 짧고 큰 과도전압을 빠르게 제한하도록 설계된 보호소자다. 보호 대상과 에너지, 응답속도, 정전용량을 보고 선택해야 한다.",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q7",
            "A"
          ]
        },
        {
          "id": "q-8",
          "number": 8,
          "priority": "A",
          "group": "기본 소자와 회로 기초",
          "question": "모터나 릴레이 코일에 flyback 다이오드를 다는 이유는 무엇입니까?",
          "answer": "인덕터 전류는 순간적으로 끊길 수 없다. 스위치를 끌 때 코일이 큰 역기전력을 만들어 MOSFET이나 MCU를 손상시킬 수 있으므로, flyback 다이오드로 전류가 순환하며 에너지를 소모할 경로를 제공한다. 다이오드 방향과 전류·전압 정격, 해제 속도를 함께 확인한다.",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q8",
            "A"
          ]
        },
        {
          "id": "q-9",
          "number": 9,
          "priority": "A",
          "group": "기본 소자와 회로 기초",
          "question": "BJT와 MOSFET의 차이를 설명해보세요.",
          "answer": "BJT는 base 전류로 collector 전류를 제어하는 전류 구동 소자이고, MOSFET은 gate-source 전압으로 channel을 제어하는 전압 구동 소자다. 전력 스위칭에서는 gate 정상상태 전류가 작고 낮은 `RDS(on)`을 얻을 수 있는 MOSFET이 많이 쓰인다. 다만 gate 충·방전 전류, threshold와 완전한 turn-on 전압의 차이, switching loss를 고려해야 한다.",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q9",
            "A"
          ]
        },
        {
          "id": "q-10",
          "number": 10,
          "priority": "A",
          "group": "기본 소자와 회로 기초",
          "question": "MOSFET을 스위치로 사용할 때 데이터시트에서 무엇을 확인합니까?",
          "answer": "최대 `VDS`, 연속·pulse drain 전류, 실제 gate 전압 조건에서의 `RDS(on)`, gate charge, 허용손실, 열저항, SOA를 확인한다. `VGS(th)`는 조금 전류가 흐르기 시작하는 조건이지 완전히 켜지는 전압이 아니므로, MCU의 3.3 V 출력으로 충분히 켜지는 부품인지 `RDS(on)` 보증 조건을 봐야 한다.",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q10",
            "A"
          ]
        },
        {
          "id": "q-11",
          "number": 11,
          "priority": "B",
          "group": "기본 소자와 회로 기초",
          "question": "RC 저역통과필터의 원리와 시정수는 무엇입니까?",
          "answer": "저항과 커패시터를 이용해 낮은 주파수는 통과시키고 높은 주파수 성분은 감쇠한다. 시정수는 `τ = RC`이며 step 입력에서 커패시터 전압이 최종값의 약 63.2%에 도달하는 시간이다. 차단주파수는 이상적으로 `fc = 1/(2πRC)`다.",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q11",
            "B"
          ]
        },
        {
          "id": "q-12",
          "number": 12,
          "priority": "B",
          "group": "기본 소자와 회로 기초",
          "question": "아날로그 GND와 디지털 GND는 무조건 분리해야 합니까?",
          "answer": "무조건 분리하는 것이 정답은 아니다. 중요한 것은 민감한 아날로그 신호의 return path에 디지털 스위칭 전류가 섞이지 않도록 배치와 전류 경로를 설계하는 것이다. 잘못 분리하면 return current가 긴 우회로를 만들어 오히려 EMI와 신호 무결성이 나빠질 수 있다. 데이터시트와 reference design, board 구조를 기준으로 판단한다.",
          "keywords": [
            "기본 소자와 회로 기초",
            "Q12",
            "B"
          ]
        },
        {
          "id": "q-13",
          "number": 13,
          "priority": "A",
          "group": "전원 회로와 SMPS",
          "question": "LDO와 SMPS의 차이와 장단점을 설명해보세요.",
          "answer": "LDO는 입력과 출력의 전압 차이를 열로 소모하는 선형 레귤레이터라 구조가 단순하고 출력 노이즈가 작지만, 전압 차이와 전류가 크면 효율과 발열이 불리하다. SMPS는 스위칭과 인덕터·커패시터를 이용해 에너지를 변환하므로 효율이 높지만 ripple, EMI, 제어 안정성과 PCB layout이 중요하다. 부하전류, 입력·출력 전압, 노이즈 요구와 열 조건을 보고 선택한다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q13",
            "A"
          ]
        },
        {
          "id": "q-14",
          "number": 14,
          "priority": "A",
          "group": "전원 회로와 SMPS",
          "question": "Buck converter의 기본 동작을 설명해보세요.",
          "answer": "Buck converter는 입력보다 낮은 출력전압을 만드는 강압형 변환기다. 스위치가 켜질 때 입력에서 인덕터와 부하로 에너지가 전달되고, 꺼질 때는 인덕터가 저장한 에너지를 부하에 계속 공급한다. 출력 커패시터는 전압 변동을 줄인다. 이상적인 연속전도모드에서는 출력전압이 대략 입력전압과 duty ratio의 곱으로 결정된다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q14",
            "A"
          ]
        },
        {
          "id": "q-15",
          "number": 15,
          "priority": "B",
          "group": "전원 회로와 SMPS",
          "question": "Boost converter는 어떻게 동작합니까?",
          "answer": "스위치가 켜질 때 인덕터에 에너지를 저장하고, 꺼질 때 인덕터 전압이 입력전압에 더해져 출력으로 전달되면서 입력보다 높은 전압을 만든다. 실제 설계에서는 duty, diode 또는 synchronous switch, switch 전압 스트레스, inrush와 제어 안정성을 확인해야 한다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q15",
            "B"
          ]
        },
        {
          "id": "q-16",
          "number": 16,
          "priority": "A",
          "group": "전원 회로와 SMPS",
          "question": "SMPS에서 인덕터와 출력 커패시터는 각각 어떤 역할을 합니까?",
          "answer": "인덕터는 전류의 급격한 변화를 억제하며 스위칭 주기 동안 에너지를 저장하고 전달한다. 출력 커패시터는 부하에 순간 전류를 공급하고 출력전압 ripple을 줄인다. 인덕턴스와 saturation current, DCR, 커패시터의 용량·ESR·정격을 함께 검토한다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q16",
            "A"
          ]
        },
        {
          "id": "q-17",
          "number": 17,
          "priority": "A",
          "group": "전원 회로와 SMPS",
          "question": "출력 ripple은 왜 생기며 어떻게 줄일 수 있습니까?",
          "answer": "스위칭에 따른 인덕터 전류 변화와 커패시터의 충·방전, ESR·ESL 때문에 ripple이 발생한다. 적절한 인덕터와 출력 커패시터 선정, 낮은 ESR, 올바른 switching loop와 ground layout, 필요 시 후단 필터로 줄일 수 있다. 다만 부품값을 무조건 키우면 transient response와 제어루프 안정성, 기동 특성에 영향을 줄 수 있다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q17",
            "A"
          ]
        },
        {
          "id": "q-18",
          "number": 18,
          "priority": "B",
          "group": "전원 회로와 SMPS",
          "question": "Switching frequency를 높이면 어떤 장단점이 있습니까?",
          "answer": "주파수를 높이면 인덕터와 커패시터를 작게 할 수 있고 응답 대역을 높일 여지가 있다. 반면 switching loss, gate-drive loss와 EMI가 증가하고 layout·부품 특성에 더 민감해질 수 있다. 크기, 효율, 열, EMI 사이의 trade-off다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q18",
            "B"
          ]
        },
        {
          "id": "q-19",
          "number": 19,
          "priority": "A",
          "group": "전원 회로와 SMPS",
          "question": "SMPS의 hot loop란 무엇이며 왜 중요합니까?",
          "answer": "스위칭 순간에 큰 `di/dt` 전류가 흐르는 핵심 루프다. Buck의 경우 입력 커패시터, high-side·low-side switch와 그 사이 연결이 대표적이다. 이 루프 면적이 크면 기생 인덕턴스에 의한 ringing과 방사가 증가하므로 관련 부품을 가깝게 배치하고 굵고 짧게 연결해야 한다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q19",
            "A"
          ]
        },
        {
          "id": "q-20",
          "number": 20,
          "priority": "A",
          "group": "전원 회로와 SMPS",
          "question": "Feedback 배선은 PCB에서 어떻게 다뤄야 합니까?",
          "answer": "Feedback은 출력전압을 판단하는 민감한 신호이므로 noisy switching node와 gate drive에서 떨어뜨리고, 실제 regulation 지점을 조용한 ground reference와 함께 sensing해야 한다. 전력 경로와 섞이거나 switch node와 평행하게 길게 배선하면 노이즈가 유입되어 출력 변동이나 불안정이 생길 수 있다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q20",
            "A"
          ]
        },
        {
          "id": "q-21",
          "number": 21,
          "priority": "B",
          "group": "전원 회로와 SMPS",
          "question": "SMPS 효율을 낮추는 손실에는 무엇이 있습니까?",
          "answer": "MOSFET의 conduction·switching loss, diode 손실, 인덕터의 DCR·core loss, gate-drive와 controller 소비전력, 커패시터 ESR 손실 등이 있다. 부하 조건에 따라 지배적인 손실이 달라지므로 입력·출력 전력과 부품 온도를 측정해 판단한다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q21",
            "B"
          ]
        },
        {
          "id": "q-22",
          "number": 22,
          "priority": "B",
          "group": "전원 회로와 SMPS",
          "question": "부품 정격은 동작값과 같게 선택해도 됩니까?",
          "answer": "동작값과 같은 정격을 선택하면 transient, 공차, 온도와 aging에 대응할 여유가 없다. 최대·최소 입력, surge, ripple current, 온도 derating과 고장조건을 고려해 margin을 둔다. 단, 일률적인 배수보다 회사 설계 규칙과 부품 데이터시트 조건을 따른다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q22",
            "B"
          ]
        },
        {
          "id": "q-23",
          "number": 23,
          "priority": "B",
          "group": "전원 회로와 SMPS",
          "question": "전원 회로의 발열을 어떻게 검토합니까?",
          "answer": "먼저 예상 손실을 계산하고 부품의 열저항과 주변온도로 junction temperature를 추정한다. 이후 실제 worst-case 입력·부하 조건에서 온도를 측정하고, copper area, thermal via, airflow, 부품 변경이나 switching 조건 조정으로 개선한다. 온도 측정값은 방사율과 측정 위치의 영향을 받으므로 조건을 기록한다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q23",
            "B"
          ]
        },
        {
          "id": "q-24",
          "number": 24,
          "priority": "B",
          "group": "전원 회로와 SMPS",
          "question": "Inrush current와 soft-start는 무엇입니까?",
          "answer": "전원을 켤 때 입력·출력 커패시터를 빠르게 충전하면서 큰 돌입전류가 흐를 수 있다. 이는 전원 강하, 커넥터·스위치 스트레스와 보호회로 오동작을 만들 수 있다. Soft-start나 current limit, pre-charge 등으로 출력 상승 속도와 돌입전류를 관리한다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q24",
            "B"
          ]
        },
        {
          "id": "q-25",
          "number": 25,
          "priority": "C",
          "group": "전원 회로와 SMPS",
          "question": "SMPS가 발진하거나 출력이 불안정할 수 있는 이유는 무엇입니까?",
          "answer": "제어루프의 이득과 위상여유 부족, 출력 커패시터·ESR 조건 불일치, feedback 배선 노이즈, 부하·입력 조건 변화 등이 원인이 될 수 있다. 데이터시트 권장 부품과 layout을 먼저 확인하고, 파형과 동작조건을 재현한 뒤 loop 안정성과 부품 조건을 검토한다.",
          "keywords": [
            "전원 회로와 SMPS",
            "Q25",
            "C"
          ]
        },
        {
          "id": "q-26",
          "number": 26,
          "priority": "A",
          "group": "MCU와 주변 회로",
          "question": "MCU가 동작하기 위한 최소 회로에는 무엇이 필요합니까?",
          "answer": "정상 범위의 전원과 핀별 디커플링, reset, clock, boot mode 설정, programming·debug 연결이 기본이다. MCU에 따라 내부 oscillator나 내부 pull-up을 사용할 수 있으므로 데이터시트를 확인해야 한다. 사용하지 않는 핀 처리와 analog reference, regulator capacitor 조건도 함께 본다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q26",
            "A"
          ]
        },
        {
          "id": "q-27",
          "number": 27,
          "priority": "A",
          "group": "MCU와 주변 회로",
          "question": "MCU 데이터시트를 볼 때 어떤 순서로 확인합니까?",
          "answer": "먼저 absolute maximum과 recommended operating condition으로 전원·입력 범위를 확인한다. 그다음 pinout과 alternate function, clock tree, peripheral block, electrical characteristic, timing diagram을 본다. 실제 구현 때는 reference manual과 application note, errata, reference schematic도 함께 확인한다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q27",
            "A"
          ]
        },
        {
          "id": "q-28",
          "number": 28,
          "priority": "A",
          "group": "MCU와 주변 회로",
          "question": "Absolute maximum rating과 recommended operating condition의 차이는 무엇입니까?",
          "answer": "Absolute maximum은 그 값을 넘으면 손상될 수 있다는 한계이지 정상 동작을 보장하는 범위가 아니다. 설계는 recommended operating condition 안에서 해야 하며, logic threshold와 drive current, timing도 해당 조건에서 확인해야 한다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q28",
            "A"
          ]
        },
        {
          "id": "q-29",
          "number": 29,
          "priority": "A",
          "group": "MCU와 주변 회로",
          "question": "GPIO의 push-pull과 open-drain 차이는 무엇입니까?",
          "answer": "Push-pull은 출력단이 high와 low를 모두 능동적으로 구동해 전환이 빠르다. Open-drain은 low만 능동적으로 만들고 high는 외부 pull-up에 맡긴다. 여러 장치가 한 선을 공유하거나 서로 다른 전압으로 level translation할 때 유용하며 I2C가 대표적이다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q29",
            "A"
          ]
        },
        {
          "id": "q-30",
          "number": 30,
          "priority": "A",
          "group": "MCU와 주변 회로",
          "question": "Polling과 interrupt의 차이를 설명해보세요.",
          "answer": "Polling은 CPU가 상태를 반복 확인해 구현이 단순하지만 CPU 시간을 계속 사용한다. Interrupt는 사건이 발생할 때만 ISR이 실행돼 효율적이지만 우선순위, 공유자원, latency와 ISR 실행시간을 관리해야 한다. 주기와 응답시간, 시스템 복잡도를 보고 선택한다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q30",
            "A"
          ]
        },
        {
          "id": "q-31",
          "number": 31,
          "priority": "A",
          "group": "MCU와 주변 회로",
          "question": "Interrupt service routine에서 주의할 점은 무엇입니까?",
          "answer": "ISR은 가능한 짧게 유지하고 오래 걸리는 연산이나 blocking 동작은 main loop 또는 task로 넘긴다. Interrupt flag를 정확히 처리하고 공유 변수의 동시성, `volatile`의 의미와 한계, 우선순위·nested interrupt를 확인해야 한다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q31",
            "A"
          ]
        },
        {
          "id": "q-32",
          "number": 32,
          "priority": "B",
          "group": "MCU와 주변 회로",
          "question": "스위치 입력의 bouncing은 어떻게 처리합니까?",
          "answer": "기계식 접점은 눌리거나 떼질 때 짧은 시간 여러 번 전환될 수 있다. RC와 Schmitt trigger 같은 hardware debounce 또는 timer 기반 software debounce를 적용할 수 있다. 단순 delay는 다른 처리를 막을 수 있으므로 시스템 요구에 맞게 선택한다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q32",
            "B"
          ]
        },
        {
          "id": "q-33",
          "number": 33,
          "priority": "B",
          "group": "MCU와 주변 회로",
          "question": "MCU로 모터를 직접 구동하면 안 되는 이유는 무엇입니까?",
          "answer": "MCU GPIO가 공급할 수 있는 전류가 작고 모터는 기동전류와 inductive kick, noise가 크기 때문이다. MOSFET이나 motor driver, 별도 전원, flyback·snubber와 필요한 보호회로를 사용하고, ground와 전원 return path를 검토해야 한다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q33",
            "B"
          ]
        },
        {
          "id": "q-34",
          "number": 34,
          "priority": "B",
          "group": "MCU와 주변 회로",
          "question": "ADC 입력 회로에서 확인할 항목은 무엇입니까?",
          "answer": "입력전압 범위, reference, 분해능, source impedance, sampling time, anti-aliasing filter와 보호회로를 확인한다. ADC 내부 sample-and-hold capacitor 때문에 source impedance가 너무 높으면 acquisition 시간 안에 정확히 충전되지 않을 수 있다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q34",
            "B"
          ]
        },
        {
          "id": "q-35",
          "number": 35,
          "priority": "B",
          "group": "MCU와 주변 회로",
          "question": "Clock이 안정적이지 않으면 어떤 문제가 생길 수 있습니까?",
          "answer": "CPU와 peripheral timing, baud rate, sampling 정확도에 영향을 줄 수 있다. 외부 crystal을 사용할 때는 load capacitor, 배치, 짧고 대칭적인 배선과 noisy signal 격리가 중요하다. 요구 정확도가 낮다면 내부 oscillator 사용도 가능하지만 허용오차를 확인해야 한다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q35",
            "B"
          ]
        },
        {
          "id": "q-36",
          "number": 36,
          "priority": "B",
          "group": "MCU와 주변 회로",
          "question": "Watchdog timer는 왜 사용합니까?",
          "answer": "Firmware가 deadlock이나 예기치 않은 상태에 빠졌을 때 시스템을 reset해 복구하기 위해 사용한다. 단순히 주기적으로 refresh하는 것이 아니라, 주요 기능이 정상적으로 수행됐을 때만 refresh하도록 설계해야 고장을 가리지 않는다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q36",
            "B"
          ]
        },
        {
          "id": "q-37",
          "number": 37,
          "priority": "B",
          "group": "MCU와 주변 회로",
          "question": "DMA를 사용하는 이유는 무엇입니까?",
          "answer": "DMA는 CPU가 매 byte를 옮기지 않아도 peripheral과 memory 사이 데이터를 전송한다. CPU 부하와 latency를 줄일 수 있지만 buffer ownership, transfer 완료 interrupt, alignment, cache coherency와 error 처리를 고려해야 한다. FPGA mini MCU 프로젝트에서는 UART·SPI 데이터 경로와 CPU 제어 경로를 분리한 경험으로 연결해 설명할 수 있다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q37",
            "B"
          ]
        },
        {
          "id": "q-38",
          "number": 38,
          "priority": "B",
          "group": "MCU와 주변 회로",
          "question": "Memory-mapped I/O란 무엇입니까?",
          "answer": "주변장치의 control·status register를 CPU 주소공간에 배치해 일반 memory access 명령으로 제어하는 방식이다. Firmware는 정해진 주소의 register를 읽고 쓰며 peripheral을 제어한다. 주소 중복, register side effect, 접근 폭과 timing을 명확히 정의해야 한다.",
          "keywords": [
            "MCU와 주변 회로",
            "Q38",
            "B"
          ]
        },
        {
          "id": "q-39",
          "number": 39,
          "priority": "A",
          "group": "UART·SPI·I2C와 인터페이스 회로",
          "question": "UART, SPI, I2C의 차이와 선택 기준을 설명해보세요.",
          "answer": "UART는 clock 선이 없는 비동기 point-to-point 통신으로 단순하다. SPI는 clock과 data 선을 사용하며 속도가 빠르고 full-duplex가 가능하지만 slave마다 chip select가 필요하다. I2C는 두 선으로 여러 장치를 address 기반으로 연결할 수 있지만 open-drain과 pull-up 때문에 속도·bus capacitance 제약이 있다. 장치 수, 거리, 속도, 핀 수, topology와 noise 환경을 보고 선택한다.",
          "keywords": [
            "UART·SPI·I2C와 인터페이스 회로",
            "Q39",
            "A"
          ]
        },
        {
          "id": "q-40",
          "number": 40,
          "priority": "A",
          "group": "UART·SPI·I2C와 인터페이스 회로",
          "question": "UART가 비동기 통신인데도 데이터를 맞게 받을 수 있는 이유는 무엇입니까?",
          "answer": "송수신기가 미리 같은 baud rate와 frame 형식을 설정하고, 수신기는 start bit의 edge를 기준으로 bit 중앙을 sampling한다. 양쪽 clock 오차가 누적되므로 허용오차와 oversampling, frame 길이가 중요하다.",
          "keywords": [
            "UART·SPI·I2C와 인터페이스 회로",
            "Q40",
            "A"
          ]
        },
        {
          "id": "q-41",
          "number": 41,
          "priority": "B",
          "group": "UART·SPI·I2C와 인터페이스 회로",
          "question": "UART 통신이 깨질 때 무엇부터 확인합니까?",
          "answer": "공통 ground, voltage level, TX-RX 교차 연결, baud rate, data bit·parity·stop bit 설정을 먼저 확인한다. 그다음 오실로스코프나 logic analyzer로 idle level, bit period와 frame을 보고 noise, clock 오차, buffer overrun을 분리한다.",
          "keywords": [
            "UART·SPI·I2C와 인터페이스 회로",
            "Q41",
            "B"
          ]
        },
        {
          "id": "q-42",
          "number": 42,
          "priority": "B",
          "group": "UART·SPI·I2C와 인터페이스 회로",
          "question": "SPI의 CPOL과 CPHA는 무엇입니까?",
          "answer": "CPOL은 clock의 idle level, CPHA는 어느 edge에서 데이터를 sampling하고 변경할지를 정한다. Master와 slave의 mode가 다르면 bit가 밀리거나 잘못 읽힌다. 데이터시트 timing diagram에서 setup·hold time과 CS 조건까지 확인해야 한다.",
          "keywords": [
            "UART·SPI·I2C와 인터페이스 회로",
            "Q42",
            "B"
          ]
        },
        {
          "id": "q-43",
          "number": 43,
          "priority": "B",
          "group": "UART·SPI·I2C와 인터페이스 회로",
          "question": "SPI의 장점과 단점은 무엇입니까?",
          "answer": "구조가 단순하고 빠르며 full-duplex 통신이 가능하다는 장점이 있다. 반면 표준화된 address·acknowledge가 없고 slave 수만큼 chip select가 늘어나며, 긴 거리나 noisy cable에는 별도 설계가 필요하다.",
          "keywords": [
            "UART·SPI·I2C와 인터페이스 회로",
            "Q43",
            "B"
          ]
        },
        {
          "id": "q-44",
          "number": 44,
          "priority": "A",
          "group": "UART·SPI·I2C와 인터페이스 회로",
          "question": "I2C에 pull-up 저항이 필요한 이유는 무엇입니까?",
          "answer": "I2C의 SDA와 SCL은 여러 장치가 공유하는 open-drain 구조라 장치는 low만 구동한다. 모든 장치가 선을 놓았을 때 high를 만들기 위해 pull-up 저항이 필요하다. 저항값이 너무 크면 bus capacitance와의 RC 때문에 rise time이 느리고, 너무 작으면 low 구동 전류가 커진다.",
          "keywords": [
            "UART·SPI·I2C와 인터페이스 회로",
            "Q44",
            "A"
          ]
        },
        {
          "id": "q-45",
          "number": 45,
          "priority": "B",
          "group": "UART·SPI·I2C와 인터페이스 회로",
          "question": "I2C의 ACK와 NACK는 무엇입니까?",
          "answer": "8 bit 전송 뒤 9번째 clock에서 수신 측이 SDA를 low로 당기면 ACK, 놓아 high가 되면 NACK다. Address 불일치, 수신 불가, 전송 종료 등 상황에 따라 NACK가 발생할 수 있으므로 firmware에서 timeout과 error 처리가 필요하다.",
          "keywords": [
            "UART·SPI·I2C와 인터페이스 회로",
            "Q45",
            "B"
          ]
        },
        {
          "id": "q-46",
          "number": 46,
          "priority": "B",
          "group": "UART·SPI·I2C와 인터페이스 회로",
          "question": "I2C bus가 low에 고정되면 어떻게 복구하겠습니까?",
          "answer": "어느 장치가 SDA나 SCL을 잡고 있는지 확인하고, 전원·reset 상태와 pull-up을 점검한다. Protocol 상태가 꼬였다면 controller가 SCL pulse를 보내 slave를 진행시키고 STOP 조건을 만드는 bus recovery를 고려할 수 있다. 구체적인 절차는 MCU와 slave 데이터시트를 따른다.",
          "keywords": [
            "UART·SPI·I2C와 인터페이스 회로",
            "Q46",
            "B"
          ]
        },
        {
          "id": "q-47",
          "number": 47,
          "priority": "A",
          "group": "UART·SPI·I2C와 인터페이스 회로",
          "question": "MCU와 외부 장치의 전압 레벨이 다르면 어떻게 합니까?",
          "answer": "먼저 양쪽의 VIH·VIL, 출력전압, absolute maximum과 5 V tolerant 여부를 확인한다. 필요하면 level shifter, resistor divider, transistor 또는 전용 transceiver를 사용한다. I2C처럼 bidirectional open-drain인지 SPI처럼 push-pull인지에 따라 회로가 달라진다.",
          "keywords": [
            "UART·SPI·I2C와 인터페이스 회로",
            "Q47",
            "A"
          ]
        },
        {
          "id": "q-48",
          "number": 48,
          "priority": "B",
          "group": "UART·SPI·I2C와 인터페이스 회로",
          "question": "보드 간 또는 긴 케이블 통신에서 UART·SPI·I2C를 그대로 사용해도 됩니까?",
          "answer": "거리와 속도, ground potential 차이와 noise 환경에 따라 적합하지 않을 수 있다. 긴 거리나 산업 환경에서는 RS-485, CAN, LVDS 같은 differential interface와 termination, ESD 보호를 검토한다. 커넥터 pin 배치와 return path, cable shield도 함께 봐야 한다.",
          "keywords": [
            "UART·SPI·I2C와 인터페이스 회로",
            "Q48",
            "B"
          ]
        },
        {
          "id": "q-49",
          "number": 49,
          "priority": "C",
          "group": "UART·SPI·I2C와 인터페이스 회로",
          "question": "Series termination 저항은 왜 사용합니까?",
          "answer": "빠른 edge가 transmission line을 따라 진행할 때 impedance mismatch로 reflection이 생길 수 있다. Driver 가까이에 series 저항을 두어 source impedance를 맞추고 edge를 완만하게 해 ringing과 EMI를 줄일 수 있다. 신호 주파수만이 아니라 rise·fall time과 배선 길이를 기준으로 판단한다.",
          "keywords": [
            "UART·SPI·I2C와 인터페이스 회로",
            "Q49",
            "C"
          ]
        },
        {
          "id": "q-50",
          "number": 50,
          "priority": "A",
          "group": "Schematic·PCB 설계와 제작",
          "question": "Schematic, netlist, PCB layout의 관계를 설명해보세요.",
          "answer": "Schematic은 회로의 논리적 연결과 부품을 정의한다. Netlist는 그 연결 정보를 PCB tool로 전달하며, PCB layout에서는 실제 footprint, 배치와 배선을 구현한다. Schematic의 pin mapping이나 net name 오류는 layout과 제작 단계까지 전파되므로 초기 검토가 중요하다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q50",
            "A"
          ]
        },
        {
          "id": "q-51",
          "number": 51,
          "priority": "A",
          "group": "Schematic·PCB 설계와 제작",
          "question": "ERC와 DRC의 차이는 무엇입니까?",
          "answer": "ERC는 schematic 단계에서 입력끼리 연결, 미연결 전원 핀과 같은 전기적 규칙 오류를 확인한다. DRC는 PCB에서 trace width·clearance·via·미배선 등 물리적 설계 규칙을 확인한다. 둘 다 통과했다고 회로 기능과 제조 가능성이 자동으로 보장되는 것은 아니므로 별도 review가 필요하다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q51",
            "A"
          ]
        },
        {
          "id": "q-52",
          "number": 52,
          "priority": "A",
          "group": "Schematic·PCB 설계와 제작",
          "question": "PCB에서 placement가 routing보다 중요한 이유는 무엇입니까?",
          "answer": "배치가 전원·신호의 return path와 loop area, 배선 길이, 열과 EMI의 기본 구조를 결정하기 때문이다. 잘못 배치한 뒤 routing만으로 문제를 해결하기 어렵다. 커넥터와 전원 입력, 기능 block, 민감 회로, decoupling 순으로 신호·전류 흐름을 보고 배치한다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q52",
            "A"
          ]
        },
        {
          "id": "q-53",
          "number": 53,
          "priority": "A",
          "group": "Schematic·PCB 설계와 제작",
          "question": "PCB trace width는 어떻게 결정합니까?",
          "answer": "흐르는 전류, 허용 온도 상승, copper thickness, 외층·내층 여부와 제조 규칙을 고려한다. 고전류 전원선은 voltage drop과 발열을 계산하고 충분한 폭과 via 수를 확보한다. 고속 신호는 폭 자체뿐 아니라 stack-up과 reference plane에 따른 impedance도 고려한다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q53",
            "A"
          ]
        },
        {
          "id": "q-54",
          "number": 54,
          "priority": "A",
          "group": "Schematic·PCB 설계와 제작",
          "question": "Return path가 왜 중요합니까?",
          "answer": "신호 전류는 반드시 되돌아오는 경로를 가진다. 빠른 신호의 return current는 일반적으로 reference plane에서 신호 trace 가까운 경로를 따르려 한다. Plane이 끊기거나 slot을 가로지르면 loop area가 커지고 signal integrity와 EMI가 나빠질 수 있다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q54",
            "A"
          ]
        },
        {
          "id": "q-55",
          "number": 55,
          "priority": "B",
          "group": "Schematic·PCB 설계와 제작",
          "question": "Ground plane을 사용하는 이유는 무엇입니까?",
          "answer": "낮은 impedance의 return path를 제공하고, loop area와 ground bounce를 줄이며 신호 impedance를 안정시키는 데 도움이 된다. 단순히 copper를 많이 깐다고 끝나는 것이 아니라 plane 단절, via return path와 고전류 흐름을 함께 봐야 한다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q55",
            "B"
          ]
        },
        {
          "id": "q-56",
          "number": 56,
          "priority": "A",
          "group": "Schematic·PCB 설계와 제작",
          "question": "Decoupling capacitor의 PCB 배치는 어떻게 해야 합니까?",
          "answer": "해당 전원 핀과 GND 핀에 최대한 가깝게 두고, 전원-커패시터-IC-GND의 고주파 전류 루프를 작게 만든다. 연결을 짧고 넓게 하며 가능하면 불필요한 via를 줄인다. 큰 bulk capacitor는 전원 진입부나 load transient가 큰 block 근처에 배치한다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q56",
            "A"
          ]
        },
        {
          "id": "q-57",
          "number": 57,
          "priority": "B",
          "group": "Schematic·PCB 설계와 제작",
          "question": "Crystal 회로의 PCB 배치에서 주의할 점은 무엇입니까?",
          "answer": "MCU와 crystal, load capacitor를 가깝게 두고 배선을 짧고 대칭적으로 한다. 고속 switching signal과 떨어뜨리고, 해당 경로 아래를 다른 신호가 지나지 않도록 reference layout을 따른다. Crystal node는 민감하고 drive가 약하므로 probe 측정도 동작에 영향을 줄 수 있다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q57",
            "B"
          ]
        },
        {
          "id": "q-58",
          "number": 58,
          "priority": "B",
          "group": "Schematic·PCB 설계와 제작",
          "question": "Differential pair를 배선할 때 무엇을 고려합니까?",
          "answer": "목표 differential impedance, 일정한 간격, reference plane 연속성, pair 내 길이 차이와 via·connector 불연속을 관리한다. 두 선이 받는 외부 noise가 비슷해야 receiver에서 common-mode로 제거될 수 있으므로 pair가 함께 이동하도록 한다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q58",
            "B"
          ]
        },
        {
          "id": "q-59",
          "number": 59,
          "priority": "B",
          "group": "Schematic·PCB 설계와 제작",
          "question": "Via를 많이 사용하면 어떤 영향이 있습니까?",
          "answer": "Via는 기생 인덕턴스와 커패시턴스, impedance discontinuity를 만들고 제조비용과 신뢰성에도 영향을 줄 수 있다. 전원·고전류에서는 여러 via를 병렬로 사용해 전류와 열을 분산할 수 있지만, 고속 신호에서는 return via와 구조를 함께 설계해야 한다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q59",
            "B"
          ]
        },
        {
          "id": "q-60",
          "number": 60,
          "priority": "B",
          "group": "Schematic·PCB 설계와 제작",
          "question": "아날로그 신호와 switching node를 PCB에서 어떻게 분리합니까?",
          "answer": "노이즈가 큰 switching node의 copper area와 loop를 작게 하고 민감한 analog·feedback 신호와 거리를 둔다. 두 경로가 평행하게 길게 지나지 않도록 하며, return current가 섞이지 않게 기능 block과 ground 경로를 설계한다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q60",
            "B"
          ]
        },
        {
          "id": "q-61",
          "number": 61,
          "priority": "B",
          "group": "Schematic·PCB 설계와 제작",
          "question": "Gerber 파일은 무엇입니까?",
          "answer": "PCB 제조에 필요한 copper, solder mask, silkscreen 등 layer 정보를 전달하는 표준 출력 형식이다. Drill 파일, board outline, stack-up과 fabrication note 등도 함께 전달한다. 출력 후 viewer로 layer, mirror, drill과 외곽선을 최종 확인해야 한다.",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q61",
            "B"
          ]
        },
        {
          "id": "q-62",
          "number": 62,
          "priority": "A",
          "group": "Schematic·PCB 설계와 제작",
          "question": "PCB 교육에서 실제로 어느 범위까지 했습니까?",
          "answer": "상용 제품을 독립 설계한 경험은 아니며 60시간 교육 과정이었습니다. OrCAD Capture에서 schematic과 ERC, netlist를 확인하고 PCB Editor에서 board setup, placement, routing과 DRC를 수행했습니다. 이후 제작된 보드를 납땜하고 측정하는 흐름까지 경험했습니다. 면접에서는 제공받은 회로와 직접 수행한 부분을 정확히 구분해 설명하겠습니다.\n\n#### 면접 전 사실 확인\n- 직접 결정한 회로·부품값과 교육에서 제공된 부분\n- 사용한 layer 수, trace·clearance rule\n- 측정한 node와 예상값·실제값\n- 발생한 오류와 수정 내용",
          "keywords": [
            "Schematic·PCB 설계와 제작",
            "Q62",
            "A"
          ]
        },
        {
          "id": "q-63",
          "number": 63,
          "priority": "A",
          "group": "계측과 Board Bring-up",
          "question": "멀티미터와 오실로스코프는 각각 언제 사용합니까?",
          "answer": "멀티미터는 DC 전압·전류·저항, continuity처럼 정적 상태를 확인할 때 적합하다. 오실로스코프는 시간에 따른 파형, ripple, clock, overshoot와 protocol timing을 볼 때 사용한다. 측정하려는 현상과 필요한 bandwidth를 기준으로 계측기를 선택한다.",
          "keywords": [
            "계측과 Board Bring-up",
            "Q63",
            "A"
          ]
        },
        {
          "id": "q-64",
          "number": 64,
          "priority": "A",
          "group": "계측과 Board Bring-up",
          "question": "새 PCB에 처음 전원을 넣기 전에 무엇을 확인합니까?",
          "answer": "부품 방향과 납땜 상태, 미실장·bridge, 전원-GND short와 주요 rail 저항을 확인한다. 전원장치의 current limit을 낮게 설정하고 가능하면 block별로 전원을 인가한다. 예상보다 전류가 크면 즉시 차단하고 rail과 발열 부품을 확인한다.",
          "keywords": [
            "계측과 Board Bring-up",
            "Q64",
            "A"
          ]
        },
        {
          "id": "q-65",
          "number": 65,
          "priority": "A",
          "group": "계측과 Board Bring-up",
          "question": "처음 전원을 넣은 뒤 어떤 순서로 확인합니까?",
          "answer": "입력전압과 소비전류를 먼저 보고, 각 power rail과 reset, clock, programming connection을 확인한다. 그다음 MCU boot와 기본 GPIO, peripheral, interface 순으로 범위를 넓힌다. 한 번에 전체 기능을 보지 않고 block별 expected value를 정해 확인한다.",
          "keywords": [
            "계측과 Board Bring-up",
            "Q65",
            "A"
          ]
        },
        {
          "id": "q-66",
          "number": 66,
          "priority": "A",
          "group": "계측과 Board Bring-up",
          "question": "오실로스코프로 전원 ripple을 측정할 때 주의할 점은 무엇입니까?",
          "answer": "긴 ground lead는 큰 loop를 만들어 외부 노이즈를 주워 실제보다 ripple이 크게 보일 수 있다. Ground spring이나 짧은 접지 연결을 사용하고 측정점 가까이에서 측정한다. Probe bandwidth limit, AC coupling 여부, time scale과 부하·입력 조건을 함께 기록한다.",
          "keywords": [
            "계측과 Board Bring-up",
            "Q66",
            "A"
          ]
        },
        {
          "id": "q-67",
          "number": 67,
          "priority": "B",
          "group": "계측과 Board Bring-up",
          "question": "오실로스코프 probe가 회로 동작에 영향을 줄 수 있습니까?",
          "answer": "Probe에는 입력저항과 입력커패시턴스가 있어 민감하거나 고속인 node에 부하를 준다. 특히 crystal, high-impedance feedback와 빠른 edge에서는 파형이나 동작 자체가 달라질 수 있다. 적절한 probe와 짧은 ground, 필요 시 active probe를 사용한다.",
          "keywords": [
            "계측과 Board Bring-up",
            "Q67",
            "B"
          ]
        },
        {
          "id": "q-68",
          "number": 68,
          "priority": "B",
          "group": "계측과 Board Bring-up",
          "question": "파형에 ringing이나 overshoot가 보이면 무엇을 확인합니까?",
          "answer": "먼저 probe ground loop에 의한 측정 artifact인지 확인한다. 실제 현상이라면 impedance mismatch, 긴 배선, return path 단절, 빠른 edge와 기생 L·C를 검토한다. Series termination, layout 개선, 적절한 damping과 drive strength 조절을 고려한다.",
          "keywords": [
            "계측과 Board Bring-up",
            "Q68",
            "B"
          ]
        },
        {
          "id": "q-69",
          "number": 69,
          "priority": "A",
          "group": "계측과 Board Bring-up",
          "question": "Board가 동작하지 않을 때 HW와 FW 문제를 어떻게 구분합니까?",
          "answer": "전원, reset, clock과 boot pin처럼 firmware 이전 조건부터 확인한다. 그다음 debug 연결과 register 설정, GPIO test pattern으로 경계를 만든다. Interface는 MCU pin과 상대 장치 pin을 각각 측정해 신호가 어디까지 정상인지 확인한다. 한 번에 여러 조건을 바꾸지 않고 하나씩 비교한다.",
          "keywords": [
            "계측과 Board Bring-up",
            "Q69",
            "A"
          ]
        },
        {
          "id": "q-70",
          "number": 70,
          "priority": "B",
          "group": "계측과 Board Bring-up",
          "question": "오실로스코프와 logic analyzer의 차이는 무엇입니까?",
          "answer": "오실로스코프는 실제 전압의 analog 파형과 rise time, ringing, noise를 확인하는 데 적합하다. Logic analyzer는 여러 digital channel의 논리 상태와 protocol decode를 길게 관찰하기 좋다. 신호가 왜 잘못된 logic으로 해석되는지는 오실로스코프가, 어떤 transaction에서 오류가 났는지는 logic analyzer가 유리하다.",
          "keywords": [
            "계측과 Board Bring-up",
            "Q70",
            "B"
          ]
        },
        {
          "id": "q-71",
          "number": 71,
          "priority": "B",
          "group": "계측과 Board Bring-up",
          "question": "간헐적인 오류는 어떻게 재현하고 좁혀갑니까?",
          "answer": "발생 조건을 입력전압, 부하, 온도, 동작 순서, cable과 firmware version까지 기록한다. Trigger와 logging을 설정해 오류 전후 상태를 확보하고, subsystem 경계에 test point를 둔다. 조건을 하나씩 바꾸며 재현율과 변경 전후 결과를 비교한다.",
          "keywords": [
            "계측과 Board Bring-up",
            "Q71",
            "B"
          ]
        },
        {
          "id": "q-72",
          "number": 72,
          "priority": "A",
          "group": "EMC·보호회로·Safety",
          "question": "EMC란 무엇입니까?",
          "answer": "장비가 주변에 허용 수준 이상의 전자파 방해를 만들지 않고, 외부 전자파 환경에서도 의도한 기능을 유지하는 능력이다. 방출 emission과 내성 immunity를 모두 포함한다. 의료기기는 오동작이 안전에 영향을 줄 수 있어 기능뿐 아니라 위험관리 관점으로 봐야 한다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q72",
            "A"
          ]
        },
        {
          "id": "q-73",
          "number": 73,
          "priority": "A",
          "group": "EMC·보호회로·Safety",
          "question": "EMC 문제를 source-path-victim으로 설명해보세요.",
          "answer": "노이즈를 만드는 source, 노이즈가 전달되는 coupling path, 영향을 받는 victim으로 나누는 접근이다. 예를 들어 SMPS switch node가 source, PCB trace·공통 impedance·cable이 path, MCU reset이나 analog sensor가 victim이 될 수 있다. 세 요소 중 하나 이상을 줄이는 방향으로 대책을 세운다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q73",
            "A"
          ]
        },
        {
          "id": "q-74",
          "number": 74,
          "priority": "B",
          "group": "EMC·보호회로·Safety",
          "question": "Conducted emission과 radiated emission의 차이는 무엇입니까?",
          "answer": "Conducted emission은 전원선이나 cable을 통해 전도되는 노이즈이고, radiated emission은 회로나 cable에서 공간으로 방사되는 노이즈다. 실제로는 cable의 common-mode current가 안테나처럼 방사되는 등 서로 연결될 수 있다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q74",
            "B"
          ]
        },
        {
          "id": "q-75",
          "number": 75,
          "priority": "B",
          "group": "EMC·보호회로·Safety",
          "question": "Common-mode noise와 differential-mode noise의 차이는 무엇입니까?",
          "answer": "Differential-mode는 두 도체 사이에서 서로 반대 방향으로 흐르는 정상 전류 경로의 노이즈다. Common-mode는 여러 도체에 같은 방향으로 나타나 chassis나 기생 커패시턴스를 통해 돌아가는 노이즈다. 원인과 경로가 달라 필터와 layout 대책도 달라진다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q75",
            "B"
          ]
        },
        {
          "id": "q-76",
          "number": 76,
          "priority": "A",
          "group": "EMC·보호회로·Safety",
          "question": "ESD 문제가 발생하면 어떤 순서로 대응하겠습니까?",
          "answer": "시험 위치, 극성, 전압과 오동작 증상을 기록해 재현한다. ESD current가 connector에서 어디로 흐르는지 path를 보고, TVS 위치와 return path, chassis·ground 연결, reset·통신선의 취약점을 측정한다. 보호소자를 connector 가까이에 배치하고 discharge path를 짧게 만들며, filter·series 저항·shield와 firmware recovery를 검토한다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q76",
            "A"
          ]
        },
        {
          "id": "q-77",
          "number": 77,
          "priority": "B",
          "group": "EMC·보호회로·Safety",
          "question": "TVS 다이오드는 PCB 어디에 배치해야 합니까?",
          "answer": "외부 과도전압이 board 내부로 퍼지기 전에 우회되도록 connector나 유입 지점 가까이에 배치한다. 보호 대상까지의 경로보다 TVS와 return 경로가 짧고 낮은 impedance가 되게 한다. Signal bandwidth와 TVS capacitance, standoff·clamp voltage도 확인한다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q77",
            "B"
          ]
        },
        {
          "id": "q-78",
          "number": 78,
          "priority": "B",
          "group": "EMC·보호회로·Safety",
          "question": "Ferrite bead와 일반 인덕터의 차이는 무엇입니까?",
          "answer": "Ferrite bead는 주로 고주파 noise 에너지를 impedance와 손실로 감쇠하는 데 사용한다. 일반 power inductor는 에너지 저장과 전류 평활이 주요 목적이다. Bead도 DC current에 따라 impedance가 변하고 포화·발열할 수 있으므로 impedance curve와 정격을 확인한다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q78",
            "B"
          ]
        },
        {
          "id": "q-79",
          "number": 79,
          "priority": "B",
          "group": "EMC·보호회로·Safety",
          "question": "Shielding만 추가하면 EMC 문제가 해결됩니까?",
          "answer": "항상 그렇지는 않다. Shield의 재질, 접속 방식, seam과 cable termination이 잘못되면 효과가 작고, 근본적인 source와 current path가 남는다. 먼저 source와 coupling path를 파악하고 layout, filter, grounding, edge rate 개선과 함께 적용한다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q79",
            "B"
          ]
        },
        {
          "id": "q-80",
          "number": 80,
          "priority": "B",
          "group": "EMC·보호회로·Safety",
          "question": "Creepage와 clearance의 차이는 무엇입니까?",
          "answer": "Clearance는 두 도체 사이의 공기 중 최단거리이고, creepage는 절연물 표면을 따라가는 최단거리다. 요구 거리는 동작전압, 과전압 category, 오염도, 재료군과 적용 안전규격에 따라 달라진다. 임의의 숫자를 외우기보다 제품 규격과 절연 요구를 확인해야 한다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q80",
            "B"
          ]
        },
        {
          "id": "q-81",
          "number": 81,
          "priority": "A",
          "group": "EMC·보호회로·Safety",
          "question": "의료기기 HW에서 Safety를 고려한다는 것은 무엇입니까?",
          "answer": "정상 동작뿐 아니라 single fault condition에서도 환자와 사용자가 허용할 수 없는 위험에 노출되지 않도록 설계하고 검증하는 것이다. 절연, 누설전류, 접지, 온도, 과전류 보호와 부품 정격을 검토하고, 시험 결과와 설계 변경을 위험관리·문서화 과정과 연결해야 한다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q81",
            "A"
          ]
        },
        {
          "id": "q-82",
          "number": 82,
          "priority": "B",
          "group": "EMC·보호회로·Safety",
          "question": "IEC 60601-1과 IEC 60601-1-2를 어떻게 이해하고 있습니까?",
          "answer": "IEC 60601-1은 의료용 전기기기의 기본 안전과 필수 성능에 관한 일반 요구사항이고, IEC 60601-1-2는 EMC 요구사항을 다룬다. 직접 인증 시험을 수행한 경험은 없으므로 세부 limit를 외웠다고 말하기보다, 제품의 위험과 필수 성능을 기준으로 설계·시험·개선을 반복하는 체계로 이해하고 있다고 답한다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q82",
            "B"
          ]
        },
        {
          "id": "q-83",
          "number": 83,
          "priority": "A",
          "group": "EMC·보호회로·Safety",
          "question": "EMC 시험에서 실패했다면 어떤 순서로 디버깅하겠습니까?",
          "answer": "먼저 실패한 시험, 주파수, 동작 mode와 재현 조건을 고정한다. 그다음 source-path-victim으로 나누어 clock·switch node·전원 ripple, cable current와 민감 신호를 측정한다. Filter, decoupling, layout, shield, cable과 edge rate 대책을 한 번에 하나씩 적용하고 동일 조건에서 변경 전후를 비교해 문서화한다.",
          "keywords": [
            "EMC·보호회로·Safety",
            "Q83",
            "A"
          ]
        }
      ]
    },
    {
      "id": "company",
      "title": "회사·직무",
      "eyebrow": "Vatech Fit",
      "description": "회사 이해와 면접 마무리에 필요한 공개 정보만 담았습니다.",
      "items": [
        {
          "id": "company-role",
          "priority": "A",
          "group": "공고",
          "question": "바텍 HW 개발 직무의 핵심 업무는 무엇인가요?",
          "answer": "- 전원 회로(SMPS), MCU 및 주변 회로 설계\n- 전장 시스템 구조와 인터페이스 회로 설계\n- EMC/Safety 인증 시험 대응과 설계 개선\n\n필요 역량은 전원 변환, 디지털·전력 회로, MCU 주변장치 인터페이스, OrCAD·AutoCAD 등 설계 도구에 대한 이해입니다. MCU·FPGA·DSP 기반 펌웨어 경험은 우대 사항입니다.",
          "keywords": [
            "공고",
            "업무",
            "SMPS",
            "MCU",
            "EMC"
          ]
        },
        {
          "id": "company-products",
          "priority": "A",
          "group": "최근 제품",
          "question": "최근 바텍 제품에서 무엇을 봤나요?",
          "answer": "Green X Plus는 기존 저선량 CT Green X의 후속 모델로, 더 넓은 FOV와 향상된 영상 품질을 적용했습니다. 전악·턱관절·중안면 영역을 한 번에 확인하고, 영상처리 개선으로 메탈 아티팩트를 줄이며, Smart Focus로 전악·고해상도 국소·파노라마 영상을 한 번의 촬영으로 확보하는 방향입니다. 제품 하나가 촬영 HW, 영상 데이터 처리, 소프트웨어 워크플로우까지 연결된다는 점에 주목했습니다.",
          "keywords": [
            "Green X Plus",
            "저선량",
            "FOV",
            "영상처리"
          ]
        },
        {
          "id": "company-quality",
          "priority": "B",
          "group": "품질·인증",
          "question": "바텍의 품질과 글로벌 사업을 보여주는 근거는 무엇인가요?",
          "answer": "바텍은 2026년 신규 프리미엄 모델 4종을 포함한 치과 영상진단기기 전 제품군의 EU MDR 인증을 완료했고, 같은 해 디지털 엑스레이 장비 누적 생산 10만 대를 발표했습니다. 의료기기 HW에서는 인증 통과뿐 아니라 현장에서 같은 성능을 반복해서 내는 양산 신뢰성이 중요하다는 점과 연결해 이해했습니다.",
          "keywords": [
            "EU MDR",
            "10만 대",
            "양산",
            "신뢰성"
          ]
        },
        {
          "id": "company-interview-pattern",
          "priority": "B",
          "group": "후기 261건",
          "question": "바텍 1차 면접은 어떤 방식으로 대비하나요?",
          "answer": "후기에서는 1차 실무면접에서 서류와 프로젝트를 바탕으로 전공·기술 꼬리질문이 이어지는 경향이 강했습니다. 프로젝트의 본인 역할, 실패 원인, 결과의 객관적 근거를 구분해 준비합니다. 최근 읽은 책, 취미, 학창 생활, 회사 이해처럼 직무 밖 질문도 짧고 솔직하게 답할 준비를 합니다.",
          "keywords": [
            "잡플래닛",
            "261건",
            "꼬리질문"
          ]
        },
        {
          "id": "company-last-questions",
          "priority": "A",
          "group": "마지막 질문",
          "question": "면접관에게 무엇을 질문할까요?",
          "answer": "다음 중 현장 흐름에 맞는 두 개를 고릅니다.\n\n1. 신입 HW 개발자가 입사 후 가장 먼저 맡게 되는 회로 또는 검증 업무는 무엇인가요?\n2. 전원·MCU·인터페이스 설계와 EMC/Safety 대응은 팀 안에서 어떤 방식으로 협업하나요?\n3. 최근 HW 팀이 설계 개선에서 가장 중요하게 보는 품질 지표는 무엇인가요?\n4. 신입이 첫 6개월 동안 갖추길 기대하는 기술 역량은 무엇인가요?",
          "keywords": [
            "마지막 질문",
            "신입",
            "협업"
          ]
        },
        {
          "id": "company-private-questions",
          "priority": "C",
          "group": "인성 질문",
          "question": "사적인 질문에는 어떻게 대응하나요?",
          "answer": "사실을 짧게 답할 수 있는 질문은 짧게 답하고 업무 태도로 연결합니다. 공개하고 싶지 않은 가족 정보나 개인 계획은 “개인적인 부분이라 자세한 설명은 양해 부탁드립니다. 업무 수행과 관련해서는 독립적으로 판단하고 맡은 책임을 성실히 수행하겠습니다”처럼 경계를 유지합니다. 합격을 위해 세부 정보를 꾸미거나 거짓말하지 않습니다.",
          "keywords": [
            "사적 질문",
            "가족",
            "개인정보"
          ]
        },
        {
          "id": "company-sources",
          "priority": "C",
          "group": "공식 자료",
          "question": "회사 관련 근거는 어디에서 확인했나요?",
          "answer": "- [Green X Plus 공식 소식](https://www.vatechnetworks.com/post/%EB%B0%94%ED%85%8D-sidex-2026%EC%84%9C-%EC%B0%A8%EC%84%B8%EB%8C%80-ct-green-x-plus-%EA%B3%B5%EA%B0%9C)\n- [전 제품군 EU MDR 인증](https://www.vatechnetworks.com/post/%EA%B8%80%EB%A1%9C%EB%B2%8C-%EC%B9%98%EA%B3%BC-ct-1%EC%9C%84-%EB%B0%94%ED%85%8D-%EC%A0%84-%EC%A0%9C%ED%92%88-ce-mdr-%EC%9D%BC%EA%B4%84-%EC%A0%84%ED%99%98-%EC%99%84%EB%A3%8C-%EC%8B%A0%EB%AA%A8%EB%8D%B8-4%EC%A2%85-%ED%8F%AC%ED%95%A8-%EC%9C%A0%EB%9F%BD-%EC%9E%84%EC%83%81-%ED%98%84%EC%9E%A5-%EC%A7%84%EB%A3%8C-%EC%97%B0%EC%86%8D%EC%84%B1-%ED%99%95%EB%B3%B4)\n- [R&D 네트워크](https://www.vatechnetworks.com/weinnovate/rnd-networks)",
          "keywords": [
            "공식 자료",
            "출처"
          ]
        }
      ]
    }
  ]
};
