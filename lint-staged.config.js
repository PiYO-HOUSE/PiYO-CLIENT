// 커밋할 파일만 검사하고, 자동으로 고칠 수 있는 문제는 고친 뒤 커밋에 포함
export default {
  '*.{js,ts,tsx}': ['eslint --fix', 'prettier --write'],
  '*.{json,css,html,md,yml,yaml}': 'prettier --write',
}
