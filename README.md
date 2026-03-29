# Industrial Safety

현재 저장소는 `조선소 사고 -> storyboard -> scene render -> final assembly` 흐름을 갖는 산업안전 영상 생성 MVP를 위한 작업 저장소다.

## 포함 구조
- `apps/web/`
  - React + Vite 웹앱 골격
- `apps/api/`
  - Node 기반 mock API 서버
- `packages/contracts/`
  - OpenAPI 계약 파일
- `docs/reference/`
  - 원본 PRD 및 Figma brief
- `stitch/`
  - Stitch 디자인 산출물
- 루트 문서
  - MVP 범위 문서
  - 하네스 분석
  - 디자인 프롬프트 가이드

## 빠른 시작
```bash
npm install
npm run dev:api
npm run dev:web
```

## 현재 구현 상태
- 문서/디자인 자산 정리 완료
- 실행 가능한 웹앱 골격 추가 완료
- 실행 가능한 mock API 골격 추가 완료
- OpenAPI 계약 파일 저장소 통합 완료

## 다음 작업 추천
1. Stitch 상태 화면을 실제 React 컴포넌트로 흡수
2. Incident Create를 실제 API POST와 연결
3. Storyboard editor를 API 기반 상태로 전환
4. Render job polling 및 retry 흐름 추가
5. Sora scene render worker 구조 설계
