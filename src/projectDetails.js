// Project summaries based on the author's Notion technical documentation.
export const projectDetails = {
  'PomunCulus': {
    period: '2026.11.02 – 2026.12.08',
    people: '5명 · 기업 협약 팀 프로젝트',
    role: '포션 제작·조합 기록, 상태 이상 기반 채집·드롭, 인벤토리·포션 단축 슬롯',
    overview: '재료를 모아 포션을 제작하고 던져 싸우는 3D 액션 생존 게임입니다. 최대 5명이 온라인으로 협동할 수 있습니다.',
    features: [
      { title: '원소 기반 포션 제작', text: '재료 최대 3개의 물리·화염·냉기·바람 수치를 합산해 포션 요구 수치와 비교합니다. 재료별 조합을 별도 등록하지 않고, 공통 제작 로직으로 결과를 판정합니다.' },
      { title: '조합 기록과 재사용', text: '포션 ID별로 성공한 조합을 기록합니다. 재료 ID를 정렬해 같은 재료·수량의 조합이 순서만 달라 중복 저장되는 일을 방지했습니다.' },
      { title: '상태 이상 기반 채집', text: '채집물 파괴 시 적용 중인 상태 이상에 따라 드롭 재료를 선택합니다. 일치하는 규칙이 없다면 기본 재료를 지급하도록 했습니다.' },
      { title: '포션 단축 슬롯', text: '인벤토리에서 포션을 등록하고 숫자키 1~4로 사용할 슬롯을 선택합니다. 효과 상세 수치는 데이터와 연결한 툴팁에서 확인할 수 있습니다.' },
    ],
    problem: '같은 재료를 투입 순서만 다르게 조합하면 제작 기록이 중복 생성되는 문제',
    solution: '재료 ID 목록을 Sort()로 정렬한 뒤 기존 기록과 비교하여, 같은 ID 구성과 개수라면 하나의 조합으로 처리했습니다.',
    result: '재료를 넣는 순서와 관계없이 동일한 조합은 기록에 한 번만 남도록 개선했습니다.',
    links: [
      { label: '팀 트레일러', url: 'https://www.youtube.com/watch?v=rT9nOordQcU' },
      { label: 'Windows 빌드', url: 'https://devel-rocket.itch.io/pomunculus' },
      { label: 'Notion 기술 문서', url: 'https://app.notion.com/p/4296c367da9580ba80e9e0fc480d6cf9' },
    ],
  },
  'Dragon Slayer': {
    period: '2026.10.12 – 2026.10.23',
    people: '4명 · 팀 프로젝트',
    role: '보스 AI·스킬 선택, 공격 예고·피격 판정, 제단 파괴 협동 기믹',
    overview: '최대 4명이 협력해 드래곤 보스를 공략하는 3D 백뷰 협동 액션 게임입니다.',
    features: [
      { title: 'Behavior Graph 기반 보스 AI', text: '대상 탐색·이동·스킬 선택·실행을 커스텀 Action 노드로 분리하고, Blackboard를 통해 대상과 스킬 정보를 공유했습니다.' },
      { title: '거리 기반 스킬 선택', text: '생존 플레이어를 탐색한 뒤 수평 거리에 따라 근거리·원거리 후보를 구분합니다. 직전 스킬을 제외하고 다음 공격을 선택했습니다.' },
      { title: '공격 예고와 피격 판정', text: '공격 패턴에 맞는 위험 범위를 미리 표시해 플레이어가 회피할 수 있도록 했습니다.' },
      { title: '멀티플레이 제단 기믹', text: '참가 인원수에 따라 제단 목표 수를 정합니다. PhotonNetwork.Time을 사용해 제한 시간을 공유하고, 방장이 성공·실패를 판정합니다.' },
    ],
    problem: '멀티플레이 환경에서 제단 파괴 성공 여부와 시간 초과를 각 플레이어가 개별 판정하면 결과가 달라질 수 있는 문제',
    solution: '방장이 기준 종료 시간을 RPC로 공유하고, 성공·실패도 방장이 한 번 판정해 모든 참가자에게 전달하도록 구성했습니다.',
    result: '각 참가자가 같은 종료 시각을 기준으로 남은 시간을 표시하고 동일한 결과를 적용하도록 했습니다.',
    links: [
      { label: '플레이 영상', url: 'https://youtu.be/3C7RIjY-0ko' },
      { label: 'Notion 기술 문서', url: 'https://app.notion.com/p/4326c367da9580db891bd79348175527' },
    ],
  },
  'Card Game': {
    period: '2026.08.27 – 2026.09.09',
    people: '1명 · 개인 프로젝트',
    role: '적 AI 및 전투 시스템, 덱 편집·저장, ScriptableObject 카드 데이터 설계',
    overview: '적 AI가 전장 상태를 평가하고 행동을 선택하는 2D 턴제 전략 카드 게임입니다.',
    features: [
      { title: '점수 기반 적 AI', text: '소환·스킬·공격 후보에 점수를 매겨 가장 높은 점수의 행동을 선택합니다. 최고점이 같으면 동점 후보 중 하나를 선택합니다.' },
      { title: '공격 후보 캐싱', text: '공격자와 대상의 조합을 Dictionary로 관리하고, 상태 변경이 생긴 유닛과 관련된 공격 후보만 갱신하도록 했습니다.' },
      { title: '덱 편집과 JSON 저장', text: '덱은 30장, 같은 카드는 최대 3장으로 제한했습니다. 카드 ID와 수량을 JSON으로 저장하고 로드할 때 현재 카드 데이터를 찾아 복원합니다.' },
      { title: 'ScriptableObject 기반 데이터', text: '카드 능력치 및 효과를 ScriptableObject에 분리해 UI와 전투 계산에서 같은 데이터를 참조하도록 했습니다.' },
    ],
    problem: 'AI가 행동을 판단할 때마다 공격자와 대상을 전체 조합으로 다시 계산해 불필요한 연산이 반복되는 문제',
    solution: '(공격자, 대상) 조합을 Dictionary에 캐싱하고, 능력치·공격 가능 여부·사망 등 변경이 발생했을 때 관련 후보만 갱신했습니다. 도발 대상이 달라지면 후보 전체를 다시 구성했습니다.',
    result: '전장 변화가 없을 때 공격 후보를 반복 생성하는 작업을 줄였습니다. 별도의 정량 성능 수치는 측정하지 않았습니다.',
    links: [
      { label: '플레이 영상', url: 'https://youtu.be/g-NATDEZr48' },
      { label: 'Notion 기술 문서', url: 'https://app.notion.com/p/3d46c367da958037b338f84ad95a4129' },
    ],
  },
};
