// 팀 노션 커밋 컨벤션의 타입
const COMMIT_TYPES = [
  'feat',
  'fix',
  'build',
  'chore',
  'ci',
  'docs',
  'perf',
  'refactor',
  'revert',
  'style',
  'asset',
  'test',
  'type',
  'rename',
  'remove',
  'hotfix',
  'init',
]

export default {
  rules: {
    'type-enum': [2, 'always', COMMIT_TYPES],
    'type-empty': [2, 'never'],
    // feat(ui): 제목 형식은 사용하지 않음
    'scope-empty': [2, 'always'],
    'subject-empty': [2, 'never'],
    // 공백만 있는 제목 방지
    'header-trim': [2, 'always'],
  },
}
