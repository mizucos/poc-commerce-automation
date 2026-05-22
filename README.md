# 샵플링 음수 재고 무효화 자동화 PoC

샵플링에서 엑셀을 다운로드하고, 템플릿 기준으로 가공한 뒤, 다시 업로드 및 반영 확인까지 자동화 가능한지 검증하는 PoC입니다.

## 실행 명령

```bash
npm run shopling:login
npm run shopling:check-session
npm run shopling:negative-stock
```

## 현재 범위

- Playwright 기반 브라우저 자동화 골격
- 수동 로그인 후 `storageState` 저장
- 저장된 세션 접근 확인
- 실행 폴더, `run.log`, `result.json` 저장 구조

## 커밋 금지

- `.env`
- `storage/auth/*.json`
- `storage/runs/**`
- 실제 원본/가공 엑셀 파일
- 실패 스크린샷과 Playwright trace
