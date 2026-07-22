import fs from 'node:fs';
import path from 'node:path';

const siteRoot = process.cwd();
const sourceRoot = path.resolve(siteRoot, '..');
const technicalPath = path.join(sourceRoot, '04_HW기술질문', '01_HW_PCB_면접_질문답변.md');

if (!fs.existsSync(technicalPath)) {
  throw new Error(`기술 질문 원본을 찾지 못했습니다: ${technicalPath}`);
}

const technicalSource = fs.readFileSync(technicalPath, 'utf8');

function cleanBody(body) {
  return body
    .replace(/^\*\*(답변 핵심|답변 예시|답변 구조|답변 원칙)\*\*\s*/gm, '')
    .replace(/^\*\*(면접 전 사실 확인|꼬리질문)\*\*\s*/gm, '#### $1\n')
    .replace(/^---\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractQuestions(markdown) {
  const lines = markdown.split(/\r?\n/);
  const questions = [];
  let chapter = '';

  for (let index = 0; index < lines.length; index += 1) {
    const chapterMatch = lines[index].match(/^##\s+\d+\.\s+(.+)$/);
    if (chapterMatch) chapter = chapterMatch[1].trim();

    const questionMatch = lines[index].match(/^###\s+Q(\d+)\.\s+(.+)$/);
    if (!questionMatch) continue;

    const number = Number(questionMatch[1]);
    const rawQuestion = questionMatch[2].trim();
    const priorityMatch = rawQuestion.match(/^\[([ABC])\]\s*/);
    const priority = priorityMatch?.[1] ?? 'B';
    const question = rawQuestion.replace(/^\[[ABC]\]\s*/, '');
    const bodyLines = [];

    for (let cursor = index + 1; cursor < lines.length; cursor += 1) {
      if (/^#{2,3}\s+/.test(lines[cursor])) break;
      bodyLines.push(lines[cursor]);
      index = cursor;
    }

    const publicChapter = chapter.replace(/^\S+\s+지원자\s+/, '').trim();
    questions.push({
      id: `q-${number}`,
      number,
      priority,
      group: publicChapter,
      question,
      answer: cleanBody(bodyLines.join('\n')),
      keywords: [publicChapter, `Q${number}`, priority],
    });
  }

  return questions;
}

const extracted = extractQuestions(technicalSource);
const technicalItems = extracted.filter((item) => item.number <= 83);
const projectItems = extracted.filter((item) => item.number >= 84);

const content = {
  meta: {
    title: '바텍 HW 개발 면접 가이드',
    subtitle: '말할 답변만 남긴 Interview Day Edition',
    updated: '2026-07-22',
    strategy: '임베디드 HW → MCU 주변장치 → 인터페이스·검증 → 전원·EMC로 확장',
    counts: {
      technical: technicalItems.length,
      project: projectItems.length,
      total: extracted.length,
    },
  },
  sections: [
    {
      id: 'today',
      title: '오늘 볼 것',
      eyebrow: 'Interview Day',
      description: '면접장에 들어가기 전 마지막으로 확인할 내용입니다.',
      items: [
        {
          id: 'today-positioning',
          priority: 'A',
          group: '핵심 정체성',
          question: '오늘 면접에서 어떤 지원자로 기억되어야 하나요?',
          answer: 'MCU 기반 임베디드 시스템에서 주변장치와 인터페이스를 실제로 동작시켜 본 HW 지원자입니다. STM32·AVR은 직접적인 직무 근거로, FPGA는 타이밍 문제 해결과 검증 역량의 근거로 사용합니다. PCB는 상용 제품 설계 경력이 아니라 회로도부터 제작·측정까지의 흐름을 경험한 근거로만 설명합니다.',
          keywords: ['포지셔닝', '임베디드 HW', 'MCU'],
        },
        {
          id: 'today-answer-rule',
          priority: 'A',
          group: '답변 방식',
          question: '모든 답변은 어떤 순서로 말하나요?',
          answer: '**결론 → 내가 직접 한 일 → 결과·검증 → 바텍 직무 연결** 순서로 말합니다. 모르는 내용은 추측하지 않고, 알고 있는 원리와 데이터시트·회로도·측정으로 확인할 순서를 설명합니다.',
          keywords: ['답변 구조', '검증', '모르는 질문'],
        },
        {
          id: 'today-final-check',
          priority: 'A',
          group: '최종 점검',
          question: '면접 직전 무엇을 확인하나요?',
          answer: '- 자기소개를 60초 안에 말할 수 있는가\n- STM32·PCB·FPGA 프로젝트를 각각 2분 안에 설명할 수 있는가\n- 본인 역할과 팀 역할을 구분할 수 있는가\n- 포트폴리오 수치의 산출 근거가 있는가\n- SMPS·EMC 경험 부족을 인정하면서 확인 순서를 말할 수 있는가\n- 최근 읽은 책, 통근 계획, 마지막 질문 두 개가 준비됐는가',
          keywords: ['체크리스트', '면접 직전'],
        },
        {
          id: 'today-logistics',
          priority: 'A',
          group: '현장',
          question: '현장 도착 후 유의할 점은 무엇인가요?',
          answer: '1층 안내데스크에서 임시출입증을 받고, 면접 시작 20분 전까지 3층 대기장소에 등록합니다. 신분증을 준비하고 휴대 금지 물품을 다시 확인합니다. 답변 원고를 새로 고치지 말고 자기소개와 핵심 키워드만 봅니다.',
          keywords: ['도착', '출입증', '대기장소'],
        },
      ],
    },
    {
      id: 'core',
      title: '핵심 답변',
      eyebrow: 'Core Answers',
      description: '반드시 자연스럽게 말할 수 있어야 하는 대표 답변입니다.',
      items: [
        {
          id: 'core-introduction',
          priority: 'A',
          group: '60초 자기소개',
          question: '자기소개를 해주세요.',
          answer: '안녕하세요. 회로와 펌웨어를 연결해 실제 장치의 동작을 확인하며 HW에 흥미를 키워 온 지원자입니다. STM32와 AVR 프로젝트에서 GPIO, Timer, Interrupt, SPI·I2C로 센서와 모터, 표시장치를 제어했고, 주변 회로를 구성해 직접 납땜하고 동작을 확인했습니다. FPGA 영상처리 프로젝트에서는 카메라 입력과 LCD 출력 사이의 타이밍 문제를 버퍼 구조와 테스트벤치로 해결했습니다. OrCAD·PSpice·PCB Editor 교육으로 회로도부터 PCB 제작·측정까지의 흐름도 경험했습니다. 바텍에서는 이 임베디드 HW 경험을 바탕으로 MCU 주변 회로와 인터페이스 업무부터 기여하고, 전원과 EMC/Safety까지 역량을 넓히겠습니다.',
          keywords: ['자기소개', '60초', 'STM32', 'FPGA'],
        },
        {
          id: 'core-motivation',
          priority: 'A',
          group: '지원동기',
          question: '왜 바텍 HW 개발 직무에 지원했나요?',
          answer: '의료영상장비는 기능이 동작하는 것에서 끝나지 않고 환자 안전과 진단 신뢰성을 위해 안정적인 제어와 검증이 중요하다고 생각했습니다. 바텍은 저선량과 고해상도를 함께 추구하는 Green 제품군을 발전시키고, 2026년에는 신규 모델을 포함한 전 제품군의 EU MDR 인증을 완료했습니다. 저는 STM32·AVR에서 주변장치를 통합하고 FPGA에서 영상 데이터의 타이밍 문제를 해결하며 실제 동작을 끝까지 확인해 왔습니다. 이 경험을 바탕으로 MCU 주변 회로와 인터페이스의 안정적인 동작부터 기여하고, 전원과 EMC/Safety까지 담당 범위를 넓히고 싶어 지원했습니다.',
          keywords: ['지원동기', '저선량', '신뢰성', 'MDR'],
        },
        {
          id: 'core-fit-gap',
          priority: 'A',
          group: '직무 적합성',
          question: 'SMPS·EMC 경험이 부족한데 왜 적합하다고 생각하나요?',
          answer: '독립적인 SMPS 설계와 EMC/Safety 인증 경험이 없는 것은 분명한 공백입니다. 다만 MCU 주변장치 통합, PCB 제작·측정, FPGA 인터페이스 디버깅을 수행하며 문제를 신호와 상태, 타이밍으로 나누어 확인하는 습관을 길렀습니다. 입사 직후에는 MCU 주변장치와 디지털 인터페이스의 동작 확인, 펌웨어와 보드 사이의 문제 분리부터 기여할 수 있습니다. 전원과 인증은 기존 회로와 시험 결과를 정확히 읽고 측정 조건과 변경 결과를 기록하면서 빠르게 확장하겠습니다.',
          keywords: ['SMPS', 'EMC', '공백', '성장'],
        },
        {
          id: 'core-board-hw',
          priority: 'A',
          group: '직무 선택',
          question: 'FPGA 직무가 아니라 왜 보드 HW인가요?',
          answer: 'FPGA 프로젝트가 많지만 제가 가장 흥미를 느낀 부분은 HDL 자체보다 카메라, 메모리, LCD처럼 여러 장치의 신호와 타이밍을 맞추고 실제 시스템을 동작시키는 과정이었습니다. STM32·AVR 프로젝트에서도 센서와 모터, 표시장치를 주변 회로와 연결해 동작을 확인하는 과정에 더 큰 흥미를 느꼈습니다. 그래서 MCU와 주변장치, 인터페이스를 제품 수준에서 다루는 보드 HW를 장기적인 직무 방향으로 정했습니다.',
          keywords: ['FPGA', '보드 HW', '직무 선택'],
        },
        {
          id: 'core-first-contribution',
          priority: 'A',
          group: '입사 후 기여',
          question: '입사 직후 무엇부터 기여할 수 있나요?',
          answer: 'MCU 주변장치와 디지털 인터페이스의 동작 확인, 펌웨어와 보드 사이의 문제 분리, 테스트 조건 구성과 파형 비교부터 기여할 수 있습니다. 전원과 EMC/Safety 업무는 기존 설계 기준과 시험 결과를 학습하면서 측정과 검증부터 담당 범위를 넓히겠습니다.',
          keywords: ['입사 후', '기여', '인터페이스'],
        },
        {
          id: 'core-pressure',
          priority: 'A',
          group: '압박 질문',
          question: '모르는 기술 질문이 나오면 어떻게 답하나요?',
          answer: '그 부분은 직접 다뤄보지 않아 정확한 수치까지 답하기 어렵습니다. 다만 관련 원리는 제가 이해한 범위에서 설명드릴 수 있습니다. 실제 설계에서는 데이터시트의 전압·전류·타이밍 조건과 레퍼런스 회로를 먼저 확인하고, 회로도와 측정을 통해 검증하겠습니다.',
          keywords: ['모르는 질문', '압박', '데이터시트'],
        },
      ],
    },
    {
      id: 'projects',
      title: '프로젝트',
      eyebrow: 'Project Stories',
      description: '본인 역할과 검증 근거를 중심으로 말하는 프로젝트 꼬리질문입니다.',
      items: projectItems,
    },
    {
      id: 'technical',
      title: '기술 질문',
      eyebrow: 'HW Fundamentals',
      description: `회로·전원·MCU·인터페이스·PCB·계측·EMC 핵심 ${technicalItems.length}문제입니다. A부터 확인하세요.`,
      items: technicalItems,
    },
    {
      id: 'company',
      title: '회사·직무',
      eyebrow: 'Vatech Fit',
      description: '회사 이해와 면접 마무리에 필요한 공개 정보만 담았습니다.',
      items: [
        {
          id: 'company-role',
          priority: 'A',
          group: '공고',
          question: '바텍 HW 개발 직무의 핵심 업무는 무엇인가요?',
          answer: '- 전원 회로(SMPS), MCU 및 주변 회로 설계\n- 전장 시스템 구조와 인터페이스 회로 설계\n- EMC/Safety 인증 시험 대응과 설계 개선\n\n필요 역량은 전원 변환, 디지털·전력 회로, MCU 주변장치 인터페이스, OrCAD·AutoCAD 등 설계 도구에 대한 이해입니다. MCU·FPGA·DSP 기반 펌웨어 경험은 우대 사항입니다.',
          keywords: ['공고', '업무', 'SMPS', 'MCU', 'EMC'],
        },
        {
          id: 'company-products',
          priority: 'A',
          group: '최근 제품',
          question: '최근 바텍 제품에서 무엇을 봤나요?',
          answer: 'Green X Plus는 기존 저선량 CT Green X의 후속 모델로, 더 넓은 FOV와 향상된 영상 품질을 적용했습니다. 전악·턱관절·중안면 영역을 한 번에 확인하고, 영상처리 개선으로 메탈 아티팩트를 줄이며, Smart Focus로 전악·고해상도 국소·파노라마 영상을 한 번의 촬영으로 확보하는 방향입니다. 제품 하나가 촬영 HW, 영상 데이터 처리, 소프트웨어 워크플로우까지 연결된다는 점에 주목했습니다.',
          keywords: ['Green X Plus', '저선량', 'FOV', '영상처리'],
        },
        {
          id: 'company-quality',
          priority: 'B',
          group: '품질·인증',
          question: '바텍의 품질과 글로벌 사업을 보여주는 근거는 무엇인가요?',
          answer: '바텍은 2026년 신규 프리미엄 모델 4종을 포함한 치과 영상진단기기 전 제품군의 EU MDR 인증을 완료했고, 같은 해 디지털 엑스레이 장비 누적 생산 10만 대를 발표했습니다. 의료기기 HW에서는 인증 통과뿐 아니라 현장에서 같은 성능을 반복해서 내는 양산 신뢰성이 중요하다는 점과 연결해 이해했습니다.',
          keywords: ['EU MDR', '10만 대', '양산', '신뢰성'],
        },
        {
          id: 'company-interview-pattern',
          priority: 'B',
          group: '후기 261건',
          question: '바텍 1차 면접은 어떤 방식으로 대비하나요?',
          answer: '후기에서는 1차 실무면접에서 서류와 프로젝트를 바탕으로 전공·기술 꼬리질문이 이어지는 경향이 강했습니다. 프로젝트의 본인 역할, 실패 원인, 결과의 객관적 근거를 구분해 준비합니다. 최근 읽은 책, 취미, 학창 생활, 회사 이해처럼 직무 밖 질문도 짧고 솔직하게 답할 준비를 합니다.',
          keywords: ['잡플래닛', '261건', '꼬리질문'],
        },
        {
          id: 'company-last-questions',
          priority: 'A',
          group: '마지막 질문',
          question: '면접관에게 무엇을 질문할까요?',
          answer: '다음 중 현장 흐름에 맞는 두 개를 고릅니다.\n\n1. 신입 HW 개발자가 입사 후 가장 먼저 맡게 되는 회로 또는 검증 업무는 무엇인가요?\n2. 전원·MCU·인터페이스 설계와 EMC/Safety 대응은 팀 안에서 어떤 방식으로 협업하나요?\n3. 최근 HW 팀이 설계 개선에서 가장 중요하게 보는 품질 지표는 무엇인가요?\n4. 신입이 첫 6개월 동안 갖추길 기대하는 기술 역량은 무엇인가요?',
          keywords: ['마지막 질문', '신입', '협업'],
        },
        {
          id: 'company-private-questions',
          priority: 'C',
          group: '인성 질문',
          question: '사적인 질문에는 어떻게 대응하나요?',
          answer: '사실을 짧게 답할 수 있는 질문은 짧게 답하고 업무 태도로 연결합니다. 공개하고 싶지 않은 가족 정보나 개인 계획은 “개인적인 부분이라 자세한 설명은 양해 부탁드립니다. 업무 수행과 관련해서는 독립적으로 판단하고 맡은 책임을 성실히 수행하겠습니다”처럼 경계를 유지합니다. 합격을 위해 세부 정보를 꾸미거나 거짓말하지 않습니다.',
          keywords: ['사적 질문', '가족', '개인정보'],
        },
        {
          id: 'company-sources',
          priority: 'C',
          group: '공식 자료',
          question: '회사 관련 근거는 어디에서 확인했나요?',
          answer: '- [Green X Plus 공식 소식](https://www.vatechnetworks.com/post/%EB%B0%94%ED%85%8D-sidex-2026%EC%84%9C-%EC%B0%A8%EC%84%B8%EB%8C%80-ct-green-x-plus-%EA%B3%B5%EA%B0%9C)\n- [전 제품군 EU MDR 인증](https://www.vatechnetworks.com/post/%EA%B8%80%EB%A1%9C%EB%B2%8C-%EC%B9%98%EA%B3%BC-ct-1%EC%9C%84-%EB%B0%94%ED%85%8D-%EC%A0%84-%EC%A0%9C%ED%92%88-ce-mdr-%EC%9D%BC%EA%B4%84-%EC%A0%84%ED%99%98-%EC%99%84%EB%A3%8C-%EC%8B%A0%EB%AA%A8%EB%8D%B8-4%EC%A2%85-%ED%8F%AC%ED%95%A8-%EC%9C%A0%EB%9F%BD-%EC%9E%84%EC%83%81-%ED%98%84%EC%9E%A5-%EC%A7%84%EB%A3%8C-%EC%97%B0%EC%86%8D%EC%84%B1-%ED%99%95%EB%B3%B4)\n- [R&D 네트워크](https://www.vatechnetworks.com/weinnovate/rnd-networks)',
          keywords: ['공식 자료', '출처'],
        },
      ],
    },
  ],
};

const output = `window.INTERVIEW_CONTENT = ${JSON.stringify(content, null, 2)};\n`;
const assetsDir = path.join(siteRoot, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });
fs.writeFileSync(path.join(assetsDir, 'content.js'), output, 'utf8');

console.log(`콘텐츠 생성 완료: 기술 ${technicalItems.length}개, 프로젝트 ${projectItems.length}개, 전체 ${extracted.length}개`);
