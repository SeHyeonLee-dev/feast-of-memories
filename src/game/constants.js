export const TOTAL_PLATES = 20;
export const MAX_PLACEMENT = 9;
export const TURN_TIME = 60;

export const PLAYER_ORDER = ["P1", "P2"];

export const PLAYER_LABELS = {
  P1: "플레이어 A",
  P2: "플레이어 B",
};

export const RULES = [
  "1~20번 접시가 원형 테이블에 배치됩니다.",
  "선 플레이어부터 빈 접시에 1개씩 배치합니다.",
  "턴마다 배치 수가 1개씩 늘어나 9개까지 진행합니다.",
  "배치 완료 후 각 플레이어는 토큰 10개를 추가로 받습니다.",
  "1분 내에 접시 2개를 열어 같은 수인지 확인합니다.",
  "일치 시 토큰 1개를 두 접시 중 하나에 추가합니다.",
  "불일치 또는 시간 초과 시 토큰을 추가로 받습니다.",
  "보유 토큰을 모두 소진하면 승리합니다.",
];
