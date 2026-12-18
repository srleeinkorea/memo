# 메모장

GitHub 저장소에 메모를 저장하는 단일 페이지 메모장.

- 앱: GitHub Pages (`index.html` 한 파일, macOS 메모 앱 스타일)
- 첫 줄 = 제목 = 파일명 (저장 시 자동 반영)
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

## 오프라인 사용
- 첫 접속(온라인) 이후 앱 자체가 기기에 저장되어 오프라인에서도 실행
- 한 번 열어본 메모는 오프라인에서 열람·편집 가능
- 오프라인 저장·삭제는 기기에 보관(목록에 ● 표시) → 온라인 복귀 시 자동 반영
- 상단 배지: 동기화됨 / 미동기화 N / 오프라인 · 대기 N (누르면 즉시 동기화)
- 홈 화면 추가(설치) 지원: 브라우저 메뉴 → "앱 설치" 또는 "홈 화면에 추가"
- 같은 메모를 다른 기기에서도 수정한 경우 자동 덮어쓰기 대신 "충돌"로 표시
