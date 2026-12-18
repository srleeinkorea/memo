# 메모장

GitHub 저장소에 메모를 저장하는 단일 페이지 메모장.

- 앱: GitHub Pages (`index.html` 한 파일)
- 데이터: 별도 **비공개** 저장소(기본 `memo-notes`)의 `notes/*.md`
- 저장 시 1회 커밋 → 모든 변경 이력 보존 및 복구 가능

## 사용법
1. Fine-grained PAT 발급: https://github.com/settings/personal-access-tokens/new
   - Repository access: `memo-notes` 선택 (또는 All repositories)
   - Permissions → Contents: **Read and write**
   - (앱에서 저장소 자동 생성 시) Administration: Read and write
2. 앱 접속 → 설정 → 토큰·저장소명 입력 → 연결
3. `+ 새 메모` → 작성 → `저장` 또는 Ctrl/⌘+S

## 참고
- 토큰은 해당 브라우저 localStorage에만 보관, 외부 전송은 api.github.com 한정
- 미저장 내용은 브라우저 초안으로 임시 보관
- 제목 변경 시 파일명 변경(새 파일 생성 + 기존 파일 삭제)
