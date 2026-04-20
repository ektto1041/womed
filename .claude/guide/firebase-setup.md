# Firebase 셋업 가이드

청첩장 프로젝트에서 Firebase 를 어떤 목적으로 쓰는지와, 사용자가 직접 해야 하는 콘솔 작업을 단계별로 정리합니다.

## 사용 용도

| 서비스             | 용도                                | 무료 티어                                       |
| ------------------ | ----------------------------------- | ----------------------------------------------- |
| **Firestore**      | RSVP(참석 회신) 저장                | 월 50,000 read / 20,000 write (200명 규모 여유) |
| **Authentication** | Anonymous 로그인 (RSVP 쓰기 권한용) | 무제한                                          |
| **Hosting**        | 정적 파일 배포                      | 월 10GB 전송 / 10GB 저장                        |

---

## 1단계 · Firebase 프로젝트 생성

1. [Firebase 콘솔](https://console.firebase.google.com) 접속 (구글 계정 로그인)
2. 우측 상단 **"프로젝트 추가"** 클릭
3. 프로젝트 이름: `womed` (또는 원하는 이름)
4. **Google Analytics 는 사용 안 함** 선택 권장 (청첩장에 불필요)
5. **"프로젝트 만들기"** 클릭 → 생성 완료까지 30초~1분 대기

## 2단계 · 웹 앱 등록 + SDK Config 확보

프로젝트 대시보드에서:

1. 상단 "시작하기" 영역의 **`</>` (웹) 아이콘** 클릭
2. 앱 닉네임: `womed-web` (임의)
3. **"이 앱의 Firebase Hosting도 설정합니다"** 체크박스는 **체크 안 해도 됨** (호스팅은 뒤에서 별도 설정)
4. **"앱 등록"** 클릭
5. 다음 화면에서 나오는 `firebaseConfig` 객체를 **복사해 둠**

```js
// 예시 형태 (실제 값은 본인 것 사용)
const firebaseConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: '',
  measurementId: '',
}
```

> 이 값들은 **공개되어도 괜찮은 식별자**입니다 (브라우저 번들에 포함됨). 보안은 Firestore Rules 로 걸기 때문에 `.env.local` 에 넣되 "노출되면 큰일나는 비밀" 은 아닙니다.

## 3단계 · Firestore 활성화

왼쪽 메뉴 → **"빌드 > Firestore Database"**

1. **"데이터베이스 만들기"** 클릭
2. 위치: **`asia-northeast3 (Seoul)`** 선택 (한국 유저 대상이므로 최저 지연)
3. 규칙 모드: **"테스트 모드로 시작"** (30일간 모든 read/write 허용)
   - 실제 배포 전에 프로덕션 Rules 로 교체할 예정
4. **"사용 설정"** 클릭

## 4단계 · Authentication (Anonymous) 활성화

왼쪽 메뉴 → **"빌드 > Authentication"**

1. **"시작하기"** 클릭
2. 로그인 제공업체 탭에서 **"익명(Anonymous)"** 선택
3. **"사용 설정"** 토글 ON → **"저장"**

> 청첩장을 보는 사람이 로그인 없이 RSVP 를 제출할 수 있도록, 뒷단에서 익명 인증을 자동으로 걸어줍니다. 사용자는 로그인 버튼 같은 걸 볼 일이 없습니다.

## 5단계 · Hosting 활성화

왼쪽 메뉴 → **"빌드 > Hosting"**

1. **"시작하기"** 클릭
2. 안내 화면은 **"다음"** 으로 넘기면 됩니다 (Firebase CLI 설치 안내는 개발자 측에서 처리)
3. 실제 배포는 코드 작성 후 `firebase deploy` 명령으로 진행

## 6단계 · `.env.local` 파일에 키 기입

프로젝트 루트(`/Users/park/Projects/womed/`) 에 **`.env.local`** 파일을 만들고 다음 형식으로 입력:

```bash
VITE_FIREBASE_API_KEY=본인의_apiKey_값
VITE_FIREBASE_AUTH_DOMAIN=본인의_authDomain_값
VITE_FIREBASE_PROJECT_ID=본인의_projectId_값
VITE_FIREBASE_STORAGE_BUCKET=본인의_storageBucket_값
VITE_FIREBASE_MESSAGING_SENDER_ID=본인의_messagingSenderId_값
VITE_FIREBASE_APP_ID=본인의_appId_값
```

- `VITE_` 접두사 필수 (Vite 가 브라우저 번들에 노출할 환경변수 표시)
- **`.env.local` 은 `.gitignore` 에 포함** → 커밋되지 않음 (Vite 기본 동작)
- 따옴표는 붙이지 않아도 됩니다

## 7단계 · Firebase CLI 설치 (배포 직전에 해도 OK)

로컬 개발과는 무관, **배포 시점**에만 필요합니다. 지금 미리 해둬도 되고 나중에 해도 됩니다.

```bash
# 한 번만 설치
npm install -g firebase-tools
# 또는
brew install firebase-cli

# Google 로그인 (브라우저 열림)
firebase login
```

> 프로젝트 내 `firebase init` 및 `firebase deploy` 명령은 실제 배포 단계에서 함께 진행합니다.

---

## 체크리스트

작업 완료되면 아래를 확인:

- [ ] Firebase 콘솔에서 프로젝트 생성됨
- [ ] 웹 앱 등록됨 (`firebaseConfig` 객체 확보)
- [ ] Firestore 활성화 (리전: `asia-northeast3`, 테스트 모드)
- [ ] Authentication 의 "익명" 제공업체 사용 설정 ON
- [ ] Hosting "시작하기" 완료
- [ ] 프로젝트 루트에 `.env.local` 생성하고 6개 `VITE_FIREBASE_*` 키 기입
- [ ] (선택) `firebase-tools` 전역 설치 및 `firebase login` 완료

완료 시 "Firebase 준비 끝" 이라고 알려주시면 저는 코드에서 이 값들을 읽어 Firebase 초기화를 진행합니다.
