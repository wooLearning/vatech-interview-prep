# 바텍 HW 개발 면접 가이드

면접 당일 빠르게 답변을 검색하고 확인하기 위한 임시 정적 사이트입니다.

- 공개 사이트: <https://woolearning.github.io/vatech-interview-prep/>
- 구성: 오늘 볼 것, 핵심 답변, 프로젝트, 기술 질문, 회사·직무
- 기능: 즉시 검색, 답변 아코디언, 확인 진행률, 모바일 화면, 인쇄

## 개인정보 원칙

공개 산출물에는 지원자 실명, 연락처, 거주 정보, 식별 번호, 지원서 입력 내용과 로컬 사용자 경로를 포함하지 않습니다. 공고 문서는 직무와 공개 전형 정보만 재구성했습니다.

배포 전 다음 명령으로 공개 파일을 검사합니다.

```powershell
node scripts/validate-site.mjs
```

## 로컬 미리보기

```powershell
python -m http.server 4173 --bind 127.0.0.1 --directory .
```

브라우저에서 <http://127.0.0.1:4173/>을 엽니다.

## 면접 종료 후 삭제

아래 명령은 GitHub의 공개 저장소와 Pages 사이트를 삭제합니다. 로컬의 면접 준비 원본 문서는 삭제하지 않습니다.

```powershell
gh repo delete wooLearning/vatech-interview-prep --yes
```
