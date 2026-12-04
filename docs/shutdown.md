# ChoiceFlow 서비스 종료 체크리스트

종료일: 2026-12-04

## 이미 끝낸 것 (코드로 배포)

- 모든 화면 → 종료 안내(`/closed`)로 보낸다. 토스 미니앱과 안드로이드 앱도 이 사이트를 띄우므로 앱 사용자도 같은 안내를 본다.
- 모든 API → `410 SERVICE_ENDED`. AI(Gemini·OpenAI)와 쿠팡 API 호출이 더 일어나지 않는다.
- 남겨 둔 것: 개인정보처리방침, 이용약관, 환불 정책, 로그인, 계정 및 데이터 삭제.
- 방문 기록(visitor_logs) 수집을 멈췄다.
- 블로그 글 매일 자동 생성(GitHub Actions)을 멈췄다. OpenAI 비용이 더 나가지 않는다.
- 되돌리려면 `src/middleware.ts` 의 `SERVICE_ENDED` 를 `false` 로 바꿔 배포한다.

## 대표님이 할 일

### 1. 스토어에서 내리기 (오늘~내일)

- [ ] **앱인토스 콘솔** → 골라줘
  - 검토 중인 버전이 있으면 검토를 취소한다.
  - 출시된 앱을 내린다. 메뉴 이름이 확실하지 않으면 콘솔 채널톡에 "골라줘(choiceflow) 서비스 종료, 앱 내림 요청"으로 문의한다.
- [ ] **Google Play Console** → ChoiceFlow → 테스트 및 출시 → 고급 설정 → 앱 사용 가능 여부 → **게시 취소**
  - 앱을 삭제하는 것이 아니라 새 설치만 막는 것이다. 이미 설치한 사람은 종료 안내를 보게 된다.

### 2. 개인정보 파기 (12월 9일까지 — 종료 안내에 이 날짜로 적어 두었다)

- [ ] Supabase에서 이 서비스의 데이터를 지운다: `visitor_logs`, `analysis_history`, `shared_results`, `profiles`, `push_subscriptions`, 그리고 Authentication 의 회원 목록.
  - 이 Supabase 프로젝트를 다른 앱이 같이 쓰지 않으면 **프로젝트를 통째로 삭제**하는 것이 가장 깔끔하다.
  - 다른 앱과 같이 쓰면 위 테이블과 이 서비스 회원만 지운다.
- [ ] 전문가 상담 신청(구글 폼)을 받았다면 응답 시트도 지운다.

### 3. 비용과 열쇠 정리 (이번 주)

다른 앱과 같이 쓰는 열쇠는 지우지 말고, 이 서비스 전용인 것만 삭제한다.

- [ ] Vercel 환경변수에 있던 열쇠들: Gemini, OpenAI, 쿠팡 파트너스, 네이버, Google Places·Weather, 텔레그램 봇, PortOne
- [ ] 쿠팡 파트너스: 등록 사이트에서 `choice.ymstudio.co.kr` 삭제 (계정은 다른 앱이 쓰면 유지)
- [ ] PortOne: 이 서비스로 결제한 내역이 있었는지 확인하고, 남은 유료 크레딧이 있으면 환불
- [ ] GitHub 저장소의 Actions 비밀값 `OPENAI_API_KEY` 삭제

### 4. 한 달 뒤 (2027년 1월 초)

종료 안내를 한 달 정도 보여 준 뒤 완전히 닫는다.

- [ ] Vercel 에서 choiceflow 프로젝트 삭제
- [ ] DNS 에서 `choice` 서브도메인 레코드만 삭제 (`ymstudio.co.kr` 본 도메인은 다른 서비스가 쓰므로 그대로 둔다)
- [ ] Search Console 의 `choice.ymstudio.co.kr` 속성 삭제 (선택)
- [ ] GitHub 저장소 Archive (읽기 전용으로 보관)
