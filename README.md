# Feast of Memories

2인용 전략 기억 게임 웹앱입니다. 플레이어는 접시에 토큰을 배치하고, 공개 단계에서 같은 토큰 수를 찾아 유리한 상태를 만듭니다.

## Tech Stack

- React 19
- Vite 7
- TailwindCSS 3
- ESLint 9

## Run

```bash
npm install
npm run dev
```

기본 개발 서버 주소는 `http://localhost:5173` 입니다.

## Scripts

- `npm run dev`: 개발 서버 실행
- `npm run lint`: ESLint 검사
- `npm run test`: 핵심 게임 로직 테스트(Node test runner)
- `npm run build`: 프로덕션 빌드
- `npm run preview`: 빌드 결과 미리보기

## Project Structure

- `src/App.jsx`: 앱 조합 루트
- `src/hooks/useGameState.js`: 게임 상태/턴/타이머/핸들러
- `src/game/constants.js`: 게임 상수/라벨/규칙 문구
- `src/game/logic.js`: 순수 게임 로직 유틸리티
- `src/components/`: 화면 컴포넌트
- `test/game-logic.test.js`: 핵심 규칙 단위 테스트

## Game Flow

1. 배치 단계: 턴마다 접시에 토큰을 배치하며 배치 수가 증가합니다.
2. 공개 단계: 60초 내 접시 2개를 열어 토큰 수 일치 여부를 확인합니다.
3. 결과 처리:
   - 일치: 두 접시 중 하나에 토큰 1개 추가(내 손패 -1)
   - 불일치: 현재 플레이어 손패 +1
   - 시간 초과: 현재 플레이어 손패 +2
4. 승리 조건: 손패가 0 이하가 되면 즉시 승리
