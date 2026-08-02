# naSWIFT

🚀 경량 WebDAV 파일 서버 — NAS지만 더 빠르게.

Express.js + Basic Auth로 구동되는 경량 WebDAV 서버입니다. 로컬 폴더를 네트워크 드라이브로 마운트할 수 있습니다.

## 기능

- **WebDAV 서버** — 파일 업로드/다운로드/브라우징
- **Basic Authentication** — bcrypt 해시 기반 사용자 인증
- **헬스체크** — `GET /` 로 서버 상태 확인
- **폴더 자동 생성** — 설정된 폴더가 없으면 자동으로 만듬

## 빠른 시작

```bash
npm install
```

`config.json` 설정:

```json
{
  "folder": "./nas",
  "folder_name": "MyNAS",
  "port": 8080,
  "users": {}
}
```

`users`는 비워두면 인증 없음 (모든 접근 허용 — INSECURE!).

사용자 추가:

```bash
node -e "import('./hash.js').then(m => m.addUser('username', 'password'))"
```

서버 실행:

```bash
node app.js
```

WebDAV 클라이언트로 `http://localhost:8080/dav`에 연결하면 됨.

## 설정

| 키 | 설명 | 기본값 |
|---|---|---|
| `folder` | 파일을 저장할 로컬 디레터리 | `./nas` |
| `folder_name` | WebDAV로 보이는 폴더 이름 | `MyNAS` |
| `port` | HTTP 서버 포트 | `8080` |
| `users` | `{ "username": "bcrypt_hash" }` | `{}` (비활성화) |

## 라이선스

AGPL-3.0-or-later © 가재