/* NomadCast homepage: Korean / English / Japanese switch (2026-12-12, Japanese 2026-12-13).
 * The pages are written in Korean. When English is chosen, blocks of text are swapped from the table below
 * (key = the Korean innerHTML of the block, whitespace collapsed). Choice is kept in localStorage 'nc.lang';
 * first visit follows the browser language (ko -> Korean, ja -> Japanese, anything else -> English).
 * Japanese uses the JA tables at the end of this file; a missing Japanese entry falls back to English. */
(function () {
  'use strict';
  var KEY = 'nc.lang';
  function pick() {
    try { var s = localStorage.getItem(KEY); if (s === 'ko' || s === 'en' || s === 'ja') return s; } catch (e) {}
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || 'ko';
    return /^ko/i.test(l) ? 'ko' : /^ja/i.test(l) ? 'ja' : 'en';
  }
  // 2026-12-16 SEO: the home page has one URL per language: / (Korean), /en/, /ja/ (static pages made from this file's tables).
  var PATH_LANG = (/^\/(en|ja)\//.exec(location.pathname) || [])[1] || '';
  var HOME = PATH_LANG !== '' || /^\/(index\.html)?$/.test(location.pathname);
  var BOT = /bot|crawl|spider|slurp|yeti|daum|bing|lighthouse|preview/i.test(navigator.userAgent || '');
  var LANG = window.__NC_GEN ? window.__NC_GEN_LANG : PATH_LANG || (HOME ? 'ko' : pick());
  if (!window.__NC_GEN && HOME && !PATH_LANG && !BOT) {   // Korean home: a visitor who chose (or whose phone uses) English/Japanese goes to that page
    var saved = ''; try { saved = localStorage.getItem(KEY) || ''; } catch (e) {}
    var want = saved || pick();
    if (want === 'en' || want === 'ja') { location.replace('/' + want + '/' + location.hash); return; }
  }

  // ---- blocks (innerHTML) ----
  var B = {
    // 1.41.0: launch switch texts (shown when public-config playLive is on)
    "▶ Google Play에서 받기": "▶ Get it on Google Play",
    "<span class=\"dot\"></span>안드로이드 앱 · <b>Google Play 출시</b>": "<span class=\"dot\"></span>Android app · <b>Now on Google Play</b>",
    "Google Play에서 받기<small>무료로 설치하고 바로 시작해요</small>": "Get it on Google Play<small>Free to install, start right away</small>",
    "남은 기간 확인 · 이용권 구매": "Check remaining days · buy a pass",
    "이용권이 없어도 무료 테마로 방송할 수 있어요. 이용권은 앱의 이용권 탭에서 Google Play 결제로 구매해요.": "You can stream with the free theme without a pass. Passes are bought in the app's Pass tab with Google Play billing.",
    "위 가격은 한국 Google Play 가격이에요. 다른 나라에서는 그 나라 통화로 표시되어 다를 수 있어요.": "Prices above are Google Play prices in Korea. In other countries they are shown in your local currency and may differ.",
    "이용권은 앱에서 구매해요": "Buy passes in the app",
    "NomadCast 앱의 이용권 탭에서 Google Play 결제로 바로 구매할 수 있어요.": "Buy one right away in the NomadCast app's Pass tab with Google Play billing.",
    "NomadCast는 <b>Google Play 스토어</b>에서 받을 수 있어요. 아래 버튼을 누르거나 Google Play에서 ‘노마드캐스트’를 검색해 설치해요. 안드로이드 7.0 이상 휴대폰용이라 아이폰과 PC에는 설치할 수 없어요.": "Get NomadCast on the <b>Google Play Store</b>. Tap the button below or search for “NomadCast” on Google Play to install it. It's for Android 7.0 or later phones, so it can't be installed on iPhone or PC.",
    "Google Play에서 받기<small>무료 설치</small>": "Get it on Google Play<small>Free to install</small>",
    "<b>Google Play 스토어</b>에서 받을 수 있어요. ‘노마드캐스트’를 검색해 설치해 주세요. 구글, 카카오, LINE 계정으로 바로 로그인할 수 있어요.": "From the <b>Google Play Store</b>. Search for “NomadCast” and install it. You can sign in right away with Google, Kakao or LINE.",
    "NomadCast 앱의 이용권 탭에서 Google Play 결제로 구매할 수 있어요. 구매한 이용권과 결제 내역은 이 페이지에서도 볼 수 있어요.": "You can buy one in the NomadCast app's Pass tab with Google Play billing. Your passes and payment history also show on this page.",
    "Google Play에서 받기": "Get it on Google Play",
    // header / nav
    '기능': 'Features', '테마': 'Themes', '사용법': 'How to', '이용권': 'Pass', '환불 신청': 'Refunds', '회원관리': 'Members', '로그인': 'Sign in',
    '▶ Google Play 입점 대기 중': '▶ Coming soon to Google Play', '▶ 유튜브': '▶ YouTube', '홈': 'Home',
    // hero
    '<span class="dot"></span>안드로이드 앱 · <b>Google Play 입점 대기 중</b>': '<span class="dot"></span>Android app · <b>Coming soon to Google Play</b>',
    '휴대폰 하나로,<br><span class="grad">달리는 길이 라이브</span>가 된다.': 'With just your phone,<br><span class="grad">every ride goes live.</span>',
    '노마드캐스트(NomadCast)는 라이더·배달 라이더를 위한 유튜브 라이브 앱이에요. 카메라 영상 위에 테마, 지도, 배달 카운트, 시계·날씨를 얹어 PC 없이 바로 송출해요.': 'NomadCast is a YouTube live streaming app for riders and delivery riders. It puts themes, a map, a delivery count, the clock and the weather on top of your camera video and streams it straight from your phone, no PC needed.',
    'Google Play 스토어 입점 대기 중<small>곧 Google Play에서 만나요</small>': 'Coming soon to Google Play<small>See you on Google Play soon</small>',
    '기능 한눈에 보기': 'See all features',
    '실제 앱 방송 화면 · 배경 도로 사진은 AI(제미나이)로 만든 예시': 'Real app stream screen · the road photo in the background is an AI-generated (Gemini) example',
    'PC 없이': 'No PC', '휴대폰에서 유튜브로 바로 송출': 'Stream from your phone straight to YouTube',
    '12가지': '12', '방송 테마 (무료 1 + 이용권 11)': 'stream themes (1 free + 11 with a pass)',
    '5개 탭': '5 tabs', 
    
    // how it works
    '영상이 들어가서, 방송이 되어 나오기까지': 'From camera to live stream',
    '카메라 영상과 테마를 휴대폰 안에서 합쳐서 유튜브로 보내요. 시청자 채팅은 다시 앱으로 들어와요.': 'Your phone combines the camera video and the theme and sends it to YouTube. Viewer chat comes back into the app.',
    '📷 카메라': '📷 Camera',
    '휴대폰 뒷면 카메라, 또는 와이파이로 연결한 액션캠(DJI·인스타360·고프로)': 'Your phone\'s rear camera, or an action cam connected over Wi-Fi (DJI, Insta360, GoPro)',
    '📱 NomadCast 앱': '📱 NomadCast app', '영상 위에 오버레이를 합쳐요': 'Adds the overlay on top of the video',
    '테마 테두리·캐릭터': 'Theme frame and character', 'GPS 지도·총 주행 거리': 'GPS map and total distance',
    '배달 카운트·응원 배너·자막': 'Delivery count, banner and captions', '시계·날씨·시청자 수': 'Clock, weather and viewer count',
    '▶ YouTube 라이브': '▶ YouTube Live',
    '스트림 키 하나로 내 채널에 송출. 앱을 나가거나 화면을 꺼도 방송은 계속돼요.': 'Streams to your channel with your stream key. The stream keeps going even if you leave the app or turn off the screen.',
    '💬 시청자 채팅 → 앱의 방송 탭과 방송 화면 💬 버튼으로 바로 확인': '💬 Viewer chat → see it right away in the Live tab and with the 💬 button on the stream screen',
    // features
    '라이브에 필요한 것만, 한 앱에': 'Everything you need to go live, in one app',
    'NomadCast의 모든 기능을 한눈에 볼 수 있어요.': 'All NomadCast features at a glance.',
    '휴대폰 직접 송출': 'Stream from your phone',
    'PC·OBS 없이 유튜브로 바로. 백그라운드에서도 방송이 이어지고, 끊기면 10분까지 자동 재연결해요.': 'Straight to YouTube without a PC or OBS. The stream keeps running in the background and reconnects automatically for up to 10 minutes if it drops.',
    '방송 테마 12종': '12 stream themes',
    '테두리, 상자, 시계 모양, 캐릭터가 한 세트. 화면 보드의 테마 칸에서 미리보기 후 바로 적용해요.': 'Frame, boxes, clock style and character come as one set. Preview them in the Theme tile of the scene board and apply right away.',
    '배달 카운트': 'Delivery count',
    '목표 건수 진행 막대. 방송 화면 버튼, 블루투스 이어폰·인터콤 버튼, “배달 완료” 말 한마디로 +1. 배달 완료 효과음도 나와요.': 'A progress bar toward your delivery goal. Add +1 with the on-screen button, a Bluetooth earphone or intercom button, or by saying “delivery done”. A sound effect plays too.',
    'GPS 지도·주행 거리': 'GPS map and distance',
    '내 위치를 가운데 둔 지도와 지나온 경로, 총 주행 km. 지도 확대 1~9단계.': 'A map centered on you with the route you rode and the total km. Zoom levels 1 to 9.',
    '실시간 채팅': 'Live chat',
    '유튜브 계정을 연결하면 내 방송의 채팅과 시청자 수가 앱에 떠요(유튜브 공식 API). 일부 공개 방송도 자동으로 연결돼요.': 'Connect your YouTube account and your stream\'s chat and viewer count show up in the app (official YouTube API). Unlisted streams connect automatically too.',
    '액션캠 연결': 'Action cam',
    '휴대폰 핫스팟에 액션캠을 연결하면 그 영상으로 방송해요. 별도 서버가 필요 없어요.': 'Connect an action cam to your phone\'s hotspot and stream its video. No extra server needed.',
    '화면전환 모드': 'Privacy screen',
    '주소·개인정보가 보일 때 버튼 하나로 화면을 내 사진이나 내 유튜브 채널 영상(유튜브 계정 연결 후)으로 바꿔 가려요.': 'When an address or personal info shows, one tap covers the screen with your photo or videos from your own YouTube channel (after connecting your YouTube account).',
    '발열·배터리 관리': 'Heat and battery care',
    '발열 우선·균형·화질 우선 모드, 방송 중 화면 자동 끄기, 움직이지 않는 정지 테마로 폰이 덜 뜨거워요.': 'Cool, balanced and quality modes, automatic screen-off while live, and still (non-animated) themes keep your phone cooler.',
    '카메라 줌': 'Camera zoom',
    '광각부터 2배까지 슬라이더로, 방송 중에도 ±10% 버튼으로 조절해요.': 'From wide angle to 2x with a slider, and ±10% buttons while live.',
    '휴대폰 리모컨': 'Phone remote',
    '음성자막': 'Voice captions',
    '전면·후면 자동 전환': 'Auto front/rear camera',
    '블루투스 마이크·소리 막대': 'Bluetooth mic and level bar',
    '잡음 제거': 'Noise reduction',
    '손에 든 다른 휴대폰을 리모컨으로 써요. 6자리 코드로 연결하면 방송 시작·종료, 화면전환, 카메라, 마이크, 배달 카운트, 테마를 바꾸고 방송 화면과 채팅도 볼 수 있어요. (이용권)': 'Use another phone as a remote. Pair it with a 6-digit code to start or end the stream, switch the screen, camera, microphone, delivery count and theme, and to watch the stream and chat. (Pass)',
    '말하면 방송 화면에 바로 자막으로 나오고 몇 초 뒤 사라져요. 한국어·영어·일본어를 고를 수 있어요. 안드로이드 13 이상에서 돼요. (이용권)': 'What you say appears on the stream as captions right away and disappears after a few seconds. Korean, English or Japanese. Needs Android 13 or later. (Pass)',
    '정해 둔 시간마다 뒤 카메라와 앞 카메라를 저절로 번갈아 보여 줘요. 시간은 10초부터 60분까지 따로 정해요. (이용권)': 'The rear and front cameras take turns by themselves at the times you set, from 10 seconds to 60 minutes each. (Pass)',
    '방송 마이크를 휴대폰과 블루투스 헤드셋 중에서 골라요. 이름표 위 초록 막대로 목소리가 들어오는지 바로 보여요. 헤드셋 기종에 따라 다를 수 있어요.': 'Choose the phone or a Bluetooth headset as the stream microphone. A green bar above the name tag shows right away that your voice is coming in. Results can vary by headset.',
    '방송으로 나가는 마이크 소리에서 바람·엔진 소리를 줄여요. 약하게·보통·강하게 중에 골라요.': 'Reduces wind and engine noise in the microphone sound of your stream. Choose low, medium or high.',
    '화면설정에서 상자를 손가락으로 끌어 옮기고 모서리로 크기를 바꿔요.': 'In screen settings, drag boxes with your finger to move them and use the corners to resize.',
    '로고·스티커 사진, 고정 문구, 위플랩·투네이션·트윕 같은 후원 위젯(웹 주소)을 방송 화면에 직접 얹어요.': 'Put logo or sticker pictures, fixed text and donation widgets (web address) such as Weflab, Toonation or Twip right on the stream.',
    '지도·시계·채팅·음성자막·배너 같은 방송 화면 요소를 네모칸 하나씩 눌러 켜고 꺼요. 방송 중에도 바로 바뀌어요.': 'Turn stream elements like the map, clock, chat, voice captions and banner on and off with one tap per tile. Changes apply instantly, even while live.',
    '채팅 효과·음성자막': 'Chat effects, voice captions',
    '휴대폰 리모컨·카메라 자동 전환': 'Phone remote, auto camera switching',
    '화면 보드': 'Scene board',
    '지도·시계·채팅·자막·배너 같은 방송 화면 요소를 네모칸 하나씩 눌러 켜고 꺼요. 방송 중에도 바로 바뀌어요.': 'Turn stream elements like the map, clock, chat, captions and banner on and off with one tap per tile. Changes apply instantly, even while live.',
    '끌어서 배치': 'Drag to arrange',
    '화면설정에서 상자를 손가락으로 끌어 옮기고 모서리로 크기를 바꿔요. 자막은 상하좌우로 늘려요.': 'In screen settings, drag boxes with your finger to move them and use the corners to resize. Captions stretch in every direction.',
    '내 사진·후원 알림·글자': 'Your pictures, donation alerts and text',
    '로고·스티커 사진, 투네이션·트윕 같은 후원 알림(웹 주소), 고정 문구를 방송 화면에 직접 얹어요.': 'Put logo or sticker pictures, donation alerts (web address) such as Toonation or Twip, and fixed text right on the stream.',
    '채팅 읽어주기': 'Chat read-aloud',
  '채팅 효과': 'Chat effects',
  '시청자 채팅에 정해 둔 단어(ㅋㅋ, 축하 등)가 나오면 방송 화면에 움직이는 이모지 효과가 크게 떠요. 단어와 내 효과 사진은 직접 바꿀 수 있어요. (이용권)': 'When a viewer\'s chat contains a word you set (like LOL or congrats), a big animated emoji effect pops up on your stream. You can change the words and add your own effect pictures. (Pass)',
    '새 채팅을 목소리로 읽어 줘요. 화면을 보지 않아도 이어폰으로 시청자와 대화해요.': 'New chat messages are read aloud, so you can talk with viewers through your earphones without looking at the screen.',
    '클립·방송 요약': 'Clips and stream summary',
    '재밌는 순간을 시간·거리·위치와 함께 기록하고, 방송이 끝나면 배달·거리·좋아요·채팅 요약이 자동으로 남아요.': 'Mark fun moments with time, distance and location. When the stream ends, a summary of deliveries, distance, likes and chat is saved automatically.',
    '방송·클립·이용권·고객센터·설정': 'Live · Clips · Pass · Support · Settings', '1:1 문의': '1:1 inquiries', '앱 안 고객센터': 'In-app Support',
    '고객센터': 'Support', '사용법, 결제·환불, 계정 문제를 앱 안에서 운영자에게 바로 문의하고 답변을 받아요.': 'Ask the operator about using the app, payments, refunds or your account right in the app, and get the reply there.',
    '앱 안 고객센터 문의': 'In-app Support inquiries',
    '· 만 16세 미만은 가입할 수 없어요(유튜브는 만 16세 이상만 혼자 라이브 방송을 할 수 있어요). 미성년자가 법정대리인 동의 없이 결제한 경우 본인 또는 법정대리인이 취소할 수 있어요.': '· You must be 16 or older to sign up (YouTube lets only people 16 or older live stream on their own). If a minor pays without a legal guardian\'s consent, the minor or the guardian can cancel the payment.',
    '궁금한 건 앱 안 고객센터로': 'Questions? Use Support in the app', '앱의 고객센터 탭에서 운영자에게 바로 문의하고, 답변도 같은 화면에서 받아요.': 'Message the operator from the Support tab in the app and get the reply on the same screen.',
    '· 사용법, 방송, 결제·환불, 계정 문제': '· Using the app, streaming, payments and refunds, your account', '답변 알림': 'Reply alert', '· 답변이 오면 고객센터 탭에 빨간 점이 떠요': '· A red dot appears on the Support tab when a reply arrives',
    '기록 보관': 'History', '· 다시 로그인해도 이전 문의와 답변을 볼 수 있어요': '· Your earlier messages and replies stay after you sign in again', '· 스트림 키, 비밀번호, 카드번호는 적지 마세요': '· Don\'t type stream keys, passwords or card numbers',
    '고객센터 문의': 'Contact Support', '사용법, 결제·환불, 계정 문제를 남겨 주세요. 답변은 보통 1~2일 안에 여기와 앱의 고객센터 탭에 와요. 스트림 키, 비밀번호, 카드번호는 적지 마세요.': 'Tell us about using the app, payments, refunds or your account. Replies usually arrive here and in the app\'s Support tab within 1 to 2 days. Don\'t type stream keys, passwords or card numbers.',
    '문의 내역이 없어요.': 'No messages yet.', '문의 내용': 'Your message', '예) 방송을 시작하면 화면이 멈춰요': 'e.g. The screen freezes when I start streaming', '문의 보내기': 'Send message', '답변': 'Reply', '내 문의': 'My message',
    '문의 내용을 적어 주세요.': 'Please type your message.', '문의를 보냈어요. 답변이 오면 여기에 보여요.': 'Message sent. The reply will appear here.',
    '고객센터 문의 기록 (회원과의 연결을 끊고 소비자 불만 처리 기록으로 3년 보관한 뒤 삭제)': 'Support inquiry history (detached from you and kept for 3 years as a consumer complaint record, then deleted)',
    '자동 업데이트': 'Automatic updates',
    '새 버전은 Google Play에서 자동으로 업데이트돼요. 설정과 로그인은 그대로 남아요.': 'New versions update automatically through Google Play. Your settings and sign-in stay as they are.',
    // themes
    '오늘 방송 분위기는 어떤 테마로?': 'Which theme fits today\'s ride?',
    '앱 방송 화면이에요(배경은 예시 사진). 한국·일본·미국 테마는 업데이트 예정이고, 나노바나나3로 만든 미리보기 이미지예요. 무료 테마는 시계·날씨만, 이용권이 있으면 지도·배달 카운트·배너와 음성인식·블루투스 카운트·화면전환 모드까지 쓸 수 있어요.': 'These are stream screens from the app (sample background photo). The Korea, Japan and USA themes are coming in an update; their pictures are previews made with Nano Banana 3. The free theme shows the clock and weather only. With a pass you also get the map, delivery count, banner, voice commands, Bluetooth counting and the privacy screen.',
    '무료 테마<em>무료</em>': 'Free theme<em>Free</em>',
    '베이직<em class="p">이용권</em>': 'Basic<em class="p">Pass</em>',
    '네오 도쿄 사이버<em class="p">이용권</em>': 'Neo Tokyo Cyber<em class="p">Pass</em>',
    '빈티지 레이서<em class="p">이용권</em>': 'Vintage Racer<em class="p">Pass</em>',
    '스텔스 미니멀<em class="p">이용권</em>': 'Stealth Minimal<em class="p">Pass</em>',
    '레트로 픽셀 아케이드<em class="p">이용권</em>': 'Retro Pixel Arcade<em class="p">Pass</em>',
    '카본 레이싱 프로<em class="p">이용권</em>': 'Carbon Racing Pro<em class="p">Pass</em>',
    '에코 그린 딜리버리<em class="p">이용권</em>': 'Eco Green Delivery<em class="p">Pass</em>',
    '코믹 팝아트<em class="p">이용권</em>': 'Comic Pop Art<em class="p">Pass</em>',
    'SF 메카 스타십<em class="p">이용권</em>': 'SF Mecha Starship<em class="p">Pass</em>',
    '베이퍼웨이브 선셋<em class="p">이용권</em>': 'Vaporwave Sunset<em class="p">Pass</em>',
    '치비 귀요미<em class="p">이용권</em>': 'Chibi Cutie<em class="p">Pass</em>',
    '가입하면 7일 무료 · 자동 결제 없음': 'Sign up for 7 days free · no automatic charge', '새로 가입하면 가입한 날부터 7일 동안 모든 기능을 무료로 써요. 결제 정보는 받지 않고 자동 결제도 없어요. 끝난 뒤 계속 쓰려면 이용권을 구매해요. 무료 체험은 한 사람·한 기기에 한 번이에요.': 'New members can use every feature free for 7 days from sign-up. No payment details are needed and nothing is charged automatically. To keep going after that, buy a pass. The free trial is once per person and per device.',
    '한국 테마<em class="p">업데이트 예정</em>': 'Korea theme<em class="p">Coming soon</em>', '일본 테마<em class="p">업데이트 예정</em>': 'Japan theme<em class="p">Coming soon</em>', '미국 테마<em class="p">업데이트 예정</em>': 'USA theme<em class="p">Coming soon</em>',
    '16:9 가로와 9:16 세로(쇼츠형) 방송 모두 지원해요. 테마는 움직이지 않는 그림이라 휴대폰 발열이 적어요.': 'Both 16:9 landscape and 9:16 portrait (Shorts-style) streams are supported. Themes are still images, so they keep your phone cooler.',
    // app screens
    '앱은 이렇게 생겼어요': 'What the app looks like',
    '아래 탭 5개와 화면설정으로 모든 걸 해요. 밝은 화면·어두운 화면 둘 다 지원해요.': 'Everything happens in the 5 bottom tabs and screen settings. Light and dark mode are both supported.',
    '방송': 'Live',
    '방송 시작, 화면설정, 오늘 받은 반응, 채팅, 배달 카운트, 주행 거리': 'Start stream, screen settings, today\'s reactions, chat, delivery count, distance',
    '화면설정 · 화면 보드': 'Screen settings · Scene board',
    '테마, 방송 화면 요소 켜고 끄기, 끌어서 배치, 내 사진·후원 알림, 채팅 읽어주기': 'Themes, turning stream elements on and off, drag to arrange, your pictures and donation alerts, chat read-aloud',
    '남은 기간 확인 · 이용권 구매 (준비 중)': 'Check remaining days · buy a pass (coming soon)',
    '설정': 'Settings',
    '발열·화질, 카메라 연결(액션캠), 유튜브 설정': 'Heat and quality, camera (action cam), YouTube settings',
    // start
    '첫 방송, 4단계면 끝': 'Your first stream in 4 steps',
    '처음 한 번만 설정하면 다음부터는 방송 시작 버튼만 누르면 돼요.': 'Set it up once, and after that just tap Start stream.',
    '스트림 키 넣기': 'Enter your stream key',
    '유튜브 스튜디오 › 라이브 스트리밍에서 스트림 키를 복사해 <code>설정 › 유튜브 설정</code>에 붙여 넣어요.': 'Copy the stream key from YouTube Studio › Go live and paste it into <code>Settings › YouTube settings</code>.',
    '유튜브 계정 연결': 'Connect your YouTube account',
    '채팅을 보려면 <code>설정 › 유튜브 설정</code> STEP 1에서 유튜브 계정을 연결해요.': 'To see chat, connect your YouTube account in <code>Settings › YouTube settings</code> STEP 1.',
    '테마 고르기': 'Pick a theme',
    '<code>방송 › 화면설정 › 화면 보드 › 테마</code>에서 미리보기를 보고 적용해요. 배달 목표 건수는 방송 탭에서 정해요.': 'Preview and apply it in <code>Live › Screen settings › Scene board › Theme</code>. Set your delivery goal in the Live tab.',
    '방송 시작': 'Start stream',
    '<code>방송 › 방송 시작</code>을 누르면 카메라·GPS가 켜지고 유튜브로 나가요.': 'Tap <code>Live › Start stream</code> and the camera and GPS turn on and you\'re live on YouTube.',
    '⚠️ 유튜브 스튜디오에서 방송 공개 범위를 <b>공개</b>로 해 주세요. <b>비공개</b> 방송은 유튜브가 채팅을 막아서 앱에 채팅이 나오지 않아요.': '⚠️ Set your stream visibility to <b>Public</b> in YouTube Studio. YouTube blocks chat on <b>Private</b> streams, so chat won\'t show in the app.',
    // action cam
    '헬멧 액션캠 영상으로 방송하기': 'Stream from a helmet action cam',
    '휴대폰이 받는 쪽이 돼요. 액션캠 앱에서 아래 주소로 라이브를 보내면 NomadCast가 테마를 얹어 유튜브로 내보내요.': 'Your phone becomes the receiver. Send the live video from your action cam app to the address below, and NomadCast adds the theme and streams it to YouTube.',
    '휴대폰 핫스팟 켜고 액션캠을 연결': 'Turn on your phone\'s hotspot and connect the action cam',
    '<code class="mono">설정 › 카메라 연결 › 액션캠</code>에서 주소 복사': 'Copy the address in <code class="mono">Settings › Camera › Action cam</code>',
    'rtmp://(휴대폰 IP):1935/live/(연결 키)': 'rtmp://(phone IP):1935/live/(connection key)',
    'DJI Mimo · Insta360 · GoPro Quik 앱의 라이브(RTMP) 메뉴에 붙여 넣기': 'Paste it into the Live (RTMP) menu of the DJI Mimo, Insta360 or GoPro Quik app',
    '“연결 시험”으로 영상이 들어오는지 확인 후 방송 시작': 'Check that the video comes in with “Test connection”, then start streaming',
    '소리는 휴대폰 마이크로 들어가요. 기종마다 메뉴 이름이 다를 수 있어요.': 'Sound comes from the phone\'s microphone. Menu names can differ by model.',
    // heat
    '오래 켜 둬도 덜 뜨겁게': 'Cooler on long rides',
    '라이브 방송은 휴대폰에 가장 힘든 일이에요. 그래서 발열과 배터리를 먼저 생각해서 만들었어요.': 'Live streaming is the hardest job for a phone, so we built NomadCast with heat and battery in mind first.',
    '방송 모드 3가지': '3 stream modes', '발열 우선(초당 24장) · 균형 · 화질 우선': 'Cool (24 fps) · Balanced · Quality',
    '화면 자동 끄기': 'Auto screen-off', '방송 중 30초·1분·3분 뒤 화면만 꺼져요. 방송은 그대로.': 'While live, only the screen turns off after 30 s, 1 min or 3 min. The stream keeps going.',
    '필요할 때만 그리기': 'Draw only when needed', '오버레이는 바뀔 때만 다시 그리고, 테마는 움직이지 않아요.': 'The overlay is redrawn only when it changes, and themes don\'t animate.',
    '자동 화질 조절': 'Automatic quality', '휴대폰이 뜨거워지면 화질을 알아서 낮춰요.': 'When the phone gets hot, quality is lowered automatically.',
    '블루투스 버튼': 'Bluetooth buttons', '화면을 켜지 않고 이어폰·인터콤 버튼으로 카운트해요.': 'Count with earphone or intercom buttons without turning on the screen.',
    '백그라운드 유지': 'Keeps running', '다른 앱을 보거나 화면을 꺼도 방송이 이어져요.': 'The stream continues when you use other apps or turn off the screen.',
    // pass
    '무료로 시작하고, 필요하면 이용권': 'Start free, get a pass when you need it',
    '이용권이 없어도 무료 테마로 방송할 수 있어요. 이용권 구매는 지금 준비 중이에요. 준비가 끝나면 앱의 이용권 탭에서 Google Play 결제로 구매할 수 있어요.': 'You can stream with the free theme without a pass. Pass purchases are coming soon. When ready, you\'ll be able to buy a pass in the app\'s Pass tab with Google Play billing.',
    '무료': 'Free', '원': ' KRW', '가입만 하면 바로': 'Right after sign-up',
    '무료 테마 (시계·날씨)': 'Free theme (clock and weather)', '방송 시작 전 5초 안전 안내': '5-second safety tip before each stream', 
    '1개월': '1 month', '30일 동안 모든 기능': 'All features for 30 days', '테마 11종 전부': 'All 11 themes',
    '지도·배달 카운트·배너': 'Map, delivery count, banner', '음성인식·블루투스 카운트·화면전환 모드': 'Voice commands, Bluetooth counting, privacy screen', '방송 전 안내 없이 바로 시작': 'Go live right away, no safety tip first',
    '3개월': '3 months', '월 8,300원꼴 · 4,800원 절약 (약 16% 할인)': 'About 8,300 KRW a month · save 4,800 KRW (about 16% off)',
    '1개월 이용권과 같은 혜택': 'Same benefits as the 1-month pass', '추천': 'Recommended', '6개월': '6 months',
    '월 7,483원꼴 · 14,500원 절약 (약 24% 할인)': 'About 7,483 KRW a month · save 14,500 KRW (about 24% off)',
    '위 가격은 예정 가격이에요. 결제가 열리면 앱과 이 페이지에서 안내해 드릴게요.': 'Prices above are planned prices. We\'ll let you know in the app and on this page when purchases open. Prices on Google Play may differ by country.',
    '이용권 구매는 준비 중이에요': 'Pass purchases are coming soon',
    '지금은 구매할 수 없어요. 무료 테마로 먼저 방송해 보세요.': 'You can\'t buy a pass yet. Try streaming with the free theme first.',
    '· 모든 금액은 부가세 포함이에요. 이용권은 한 번 결제하는 상품이며 자동으로 갱신되거나 결제되지 않아요. 남은 기간이 있을 때 새로 구매하면 남은 기간 뒤로 이어서 늘어나요.': '· All prices include VAT. A pass is a one-time purchase and never renews or charges automatically. If you buy a new pass while time remains, it is added after the remaining period.',
    '· <b>환불 규정</b>: 결제 후 7일 이내에 이용권 전용 기능을 쓰지 않았다면 전액, 썼다면 이용한 일수만큼만 빼고 환불돼요. 7일이 지나면 이용한 일수와 남은 기간 요금의 10%를 빼고 환불해요. 신청을 확인한 날부터 3영업일 이내에 결제한 수단으로 환불해요.': '· <b>Refunds</b>: within 7 days of payment you get a full refund if you haven\'t used pass features, or a refund minus the cost of the days used if you have. After 7 days, the cost of the days used and 10% of the remaining period\'s fee are deducted. Refunds are made to the original payment method within 3 business days after we confirm the request.',
    '· 환불 신청·결제 문의: <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a> · 회사 사정으로 서비스를 끝내는 경우 남은 기간 요금에 10%를 더해 환불해요. 자세한 기준은 <a href="/terms.html#refund">이용약관 제5조</a>에 있어요.': '· Refund requests and payment questions: <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a> · If we end the service for our own reasons, we refund the remaining period\'s fee plus 10%. See <a href="/terms-en.html#refund">Article 5 of the Terms</a> for details.',
    '· 주행 중에는 휴대폰을 조작하지 마세요. 도로교통법 등 관련 법령을 지켜 주세요. 주행 중 사고와 방송 내용, 유튜브 등 방송 플랫폼 이용에 대한 책임은 이용자에게 있어요.': '· Don\'t operate your phone while riding, and follow traffic laws. You are responsible for accidents while riding, your stream content and your use of YouTube and other platforms.',
    '· 방송 중 카메라·마이크 정보는 휴대폰 안에서만 쓰이며 회사 서버로 보내지 않아요. 위치(GPS)는 날씨·지도 표시와, 직접 켠 PC 오버레이 연결에만 쓰이고 서버에 저장하지 않아요. 자세한 내용은 <a href="/terms.html">이용약관</a>과 <a href="/privacy.html">개인정보처리방침</a>에서 볼 수 있어요.': '· Camera and microphone data is used only on your phone and never sent to our server. Location (GPS) is used only for the weather and map display and for a PC overlay connection you turn on yourself, and is not stored on the server. See the <a href="/terms-en.html">Terms of Service</a> and <a href="/privacy-en.html">Privacy Policy</a> for details.',
    '· 사업자 정보(상호·대표자·사업자등록번호·통신판매업 신고번호·주소)는 결제 오픈 때 이곳에 함께 공개해요.': '· Business information (company name, representative, business registration number, mail-order sales registration number and address) will be published here when payments open.',
    // AI
    
    
    
    
    '주의': 'Note', 
    
    
    // download
    '앱 받기': 'Get the app',
    'NomadCast는 지금 <b>Google Play 스토어 입점을 기다리고 있어요.</b> 출시되면 Google Play에서 ‘노마드캐스트’를 검색해 설치할 수 있어요. 안드로이드 7.0 이상 휴대폰용이라 아이폰과 PC에는 설치할 수 없어요.': 'NomadCast is <b>coming soon to Google Play.</b> Once it\'s released, search for “NomadCast” on Google Play to install it. It\'s for Android 7.0 or later phones, so it can\'t be installed on iPhone or PC.',
    'Google Play 스토어 입점 대기 중<small>곧 만나요</small>': 'Coming soon to Google Play<small>See you soon</small>',
    'Google Play 열기': 'Open Google Play', '안드로이드 휴대폰에서 <em>Play 스토어</em> 앱을 열어요.': 'Open the <em>Play Store</em> app on your Android phone.',
    '검색하기': 'Search', '검색창에 <em>노마드캐스트</em> 또는 <em>NomadCast</em>를 입력해요.': 'Type <em>NomadCast</em> in the search bar.',
    '설치하기': 'Install', '<em>설치</em> 버튼을 누르면 끝이에요. 새 버전도 Google Play에서 자동으로 업데이트돼요.': 'Tap <em>Install</em> and you\'re done. New versions also arrive automatically through Google Play.',
    '앱을 열고 구글, 카카오 또는 LINE 계정으로 로그인해요.': 'Open the app and sign in with your Google, Kakao or LINE account.',
    // faq
    '자주 묻는 질문': 'FAQ',
    '앱은 어디서 받나요?': 'Where do I get the app?',
    '<b>Google Play 스토어</b>에서 받을 수 있어요. 지금은 입점을 기다리는 중이라, 출시되면 ‘노마드캐스트’를 검색해 설치해 주세요. 구글, 카카오, LINE 계정으로 바로 로그인할 수 있어요.': 'From the <b>Google Play Store</b>. It\'s coming soon, so once it\'s released, search for “NomadCast” and install it. You can sign in right away with a Google, Kakao or LINE account.',
    'PC나 OBS가 꼭 있어야 하나요?': 'Do I need a PC or OBS?',
    '아니요. 휴대폰 하나로 카메라 영상과 테마를 합쳐 유튜브로 바로 보내요.': 'No. Your phone alone combines the camera video and theme and sends it straight to YouTube.',
    '아이폰도 되나요?': 'Does it work on iPhone?', '지금은 안드로이드 앱만 만들고 있어요.': 'For now, we only make the Android app.',
    '채팅이 안 나와요.': 'Chat doesn\'t show up.',
    '설정 › 유튜브 설정 STEP 1에서 유튜브 계정이 연결돼 있는지, 유튜브 스튜디오에서 실시간 채팅이 켜져 있는지 확인해 주세요. 채팅은 유튜브 공식 API로 읽어서 10초쯤 늦게 나올 수 있어요.': 'Check that your YouTube account is connected in Settings › YouTube settings STEP 1 and that live chat is turned on in YouTube Studio. Chat is read with the official YouTube API, so it can appear about 10 seconds late.',
    '휴대폰이 너무 뜨거워져요.': 'My phone gets too hot.',
    '설정 › 발열·화질에서 “발열 우선”을 고르고, 방송 중 화면 자동 끄기를 켜 주세요. 직사광선 아래에 휴대폰을 거치하는 건 피하는 게 좋아요.': 'Choose “Cool” in Settings › Heat and quality and turn on auto screen-off while live. Avoid mounting the phone in direct sunlight.',
    '운전 중에 조작해도 되나요?': 'Can I use the app while riding?',
    '안 돼요. 주행 중에는 휴대폰을 만지지 말고, 배달 카운트는 블루투스 버튼이나 “배달 완료” 음성으로 해 주세요(이용권 기능). 설정은 꼭 멈춘 상태에서 해 주세요.': 'No. Don\'t touch your phone while riding. Count deliveries with a Bluetooth button or by saying “delivery done” (pass feature). Always change settings while stopped.',
    '이용권 없이도 방송할 수 있나요?': 'Can I stream without a pass?',
    '네. 무료 테마(시계·날씨)로 방송할 수 있고, 방송 시작 전에 5초 안전 안내가 한 번 나와요. 앱에는 광고가 없어요. 방송 화면의 지도·배달 카운트, 음성인식·블루투스 카운트·화면전환 모드·배달 완료 효과·배너·목표는 이용권 전용이에요.': 'Yes. You can stream with the free theme (clock and weather), and a 5-second safety tip shows once before the stream starts. The app has no ads. The map and delivery count on the stream, voice commands, Bluetooth counting, the privacy screen, delivery effects, and the banner and goal need a pass.',
    '새 버전은 어떻게 받나요?': 'How do I get new versions?',
    'Google Play에서 설치하면 새 버전도 Google Play에서 업데이트돼요. 설정과 로그인은 그대로 남아요.': 'If you install from Google Play, new versions are updated through Google Play. Your settings and sign-in stay as they are.',
    '방송 화면의 상자 위치를 바꾸고 싶어요.': 'How do I move boxes on the stream screen?',
    '방송 탭 › 화면설정을 열고 상자를 눌러 끌면 옮겨지고, 노란 점을 끌면 크기가 바뀌어요. 켜고 끄기는 오른쪽 위 ‘화면 보드’에서 해요. 방송 중에도 바꿀 수 있어요.': 'Open Live tab › Screen settings, then press and drag a box to move it, or drag the yellow dots to resize. Turn elements on and off in the “Scene board” at the top right. You can change them while live too.',
    // footer / login modal
    '<b style="color:var(--text)">NomadCast</b> · 노마드캐스트<br><a href="/terms.html">이용약관</a> · <a href="/privacy.html">개인정보처리방침</a> · <a href="/location-terms.html">위치기반서비스 이용약관</a> · <a href="/account.html">회원 · 환불</a><br>문의 <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a>': '<b style="color:var(--text)">NomadCast</b><br><a href="/terms-en.html">Terms of Service</a> · <a href="/privacy-en.html">Privacy Policy</a> · <a href="/location-terms-en.html">Location-Based Service Terms</a> · <a href="/account.html">Account · Refunds</a><br>Contact <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a>',
    '유튜브 @노마드캐스트': 'YouTube @노마드캐스트',
    'NomadCast 앱에서 쓰는 구글, 카카오 또는 LINE 계정으로 로그인하세요. 처음이면 바로 가입돼요.': 'Sign in with the Google, Kakao or LINE account you use in the NomadCast app. If it\'s your first time, your account is created right away.',
    '로그인하면 <a href="/terms.html" target="_blank" rel="noopener">이용약관</a>과 <a href="/privacy.html" target="_blank" rel="noopener">개인정보처리방침</a>에 동의하는 것으로 봐요.<br><a href="/account.html#admin" id="lgAdmin">관리자 로그인</a>': 'By signing in, you agree to the <a href="/terms-en.html" target="_blank" rel="noopener">Terms of Service</a> and <a href="/privacy-en.html" target="_blank" rel="noopener">Privacy Policy</a>.<br><a href="/account.html#admin" id="lgAdmin">Admin login</a>',
    // account.html
    '지금은 회원 서버에 연결할 수 없어요. 잠시 뒤에 다시 시도해 주세요.': 'We can\'t reach the member server right now. Please try again in a moment.',
    'NomadCast 앱에서 쓰는 구글, 카카오 또는 LINE 계정으로 로그인하면 내 이용권과 결제·환불 내역을 볼 수 있어요. 처음이면 바로 가입돼요.': 'Sign in with the Google, Kakao or LINE account you use in the NomadCast app to see your pass and payment and refund history. If it\'s your first time, your account is created right away.',
    '시작하면 <a href="/terms.html" target="_blank" rel="noopener">이용약관</a>과 <a href="/privacy.html" target="_blank" rel="noopener">개인정보처리방침</a>에 동의하는 것으로 봐요. 만 16세 이상만 쓸 수 있어요.': 'By continuing, you agree to the <a href="/terms-en.html" target="_blank" rel="noopener">Terms of Service</a> and <a href="/privacy-en.html" target="_blank" rel="noopener">Privacy Policy</a>. You must be 16 or older.',
    '관리자 로그인': 'Admin login', '관리자 아이디': 'Admin ID', '인증 코드 (6자리)': 'Verification code (6 digits)', '인증 앱에 보이는 6자리 숫자': '6-digit code from your authenticator app', '비밀번호': 'Password', '돌아가기': 'Back',
    '회원님': 'Member', '로그아웃': 'Sign out', '없음': 'None', '남은 기간': 'Remaining',
    '이용권 구매': 'Buy a pass',
    '지금은 구매할 수 없어요. 준비가 끝나면 앱의 이용권 탭에서 Google Play 결제로 구매할 수 있어요. 그동안 무료 테마로 방송할 수 있어요.': 'You can\'t buy a pass yet. When ready, you\'ll be able to buy one in the app\'s Pass tab with Google Play billing. Meanwhile, you can stream with the free theme.',
    '결제하기': 'Pay', '관리자 계정은 평생 이용권이라 구매할 필요가 없어요.': 'Admin accounts have a lifetime pass and don\'t need to buy one.',
    '앱에 적용하기': 'Apply it in the app',
    'NomadCast 앱에서 같은 계정으로 로그인한 뒤, 이용권 탭의 <b>이용권 새로고침</b>을 누르면 바로 적용돼요.': 'Sign in to the NomadCast app with the same account and tap <b>Refresh pass</b> in the Pass tab to apply it right away.',
    '결제 내역': 'Payment history', '결제 내역이 없어요.': 'No payments yet.',
    '환불 기준은 <a href="/terms.html#refund" target="_blank" rel="noopener">이용약관 제5조</a>를 따라요. 신청하면 운영자가 확인하고 3영업일 안에 처리해요.': 'Refunds follow <a href="/terms-en.html#refund" target="_blank" rel="noopener">Article 5 of the Terms</a>. We review each request and process it within 3 business days.',
    '환불할 결제': 'Payment to refund', '환불 사유': 'Reason for refund', '환불 신청하기': 'Request refund', '내 환불 신청': 'My refund requests',
    '신청 내역이 없어요.': 'No requests yet.', '관리자': 'Admin', '회원관리 열기': 'Open member admin',
    '<a href="/terms.html" target="_blank" rel="noopener">이용약관</a> · <a href="/terms.html#refund" target="_blank" rel="noopener">환불 규정</a> · <a href="/privacy.html" target="_blank" rel="noopener">개인정보처리방침</a> · <a href="/location-terms.html" target="_blank" rel="noopener">위치기반서비스 이용약관</a><br> 결제·환불 문의 <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a>': '<a href="/terms-en.html" target="_blank" rel="noopener">Terms of Service</a> · <a href="/terms-en.html#refund" target="_blank" rel="noopener">Refund policy</a> · <a href="/privacy-en.html" target="_blank" rel="noopener">Privacy Policy</a> · <a href="/location-terms-en.html" target="_blank" rel="noopener">Location-Based Service Terms</a><br> Payment and refund questions <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a>',
    // delete-account.html
    'NomadCast 계정·데이터 삭제 요청': 'NomadCast account and data deletion',
    '이 페이지는 <b>NomadCast(노마드캐스트)</b> 앱 회원이 계정과 개인정보 삭제를 요청하는 방법을 안내합니다. 앱 개발·운영: 이태화 (NomadCast). 앱을 이미 지운 경우에도 아래 방법으로 삭제를 요청할 수 있습니다.': 'This page explains how members of the <b>NomadCast</b> app can request deletion of their account and personal data. Developer and operator: Lee Tae-hwa (이태화), NomadCast. You can request deletion as below even if you have already removed the app.',
    '방법 1. 앱에서 바로 삭제 (앱이 설치되어 있을 때)': 'Option 1. Delete in the app (if the app is installed)',
    '앱 실행 &gt; <b>설정</b> 탭 &gt; <b>내 계정</b> &gt; <b>회원 탈퇴</b>를 누르면 계정과 관련 데이터가 즉시 삭제됩니다.': 'Open the app &gt; <b>Settings</b> tab &gt; <b>My account</b> &gt; <b>Delete account</b>. Your account and related data are deleted immediately.',
    '방법 2. 이메일로 삭제 요청 (앱을 지웠거나 로그인할 수 없을 때)': 'Option 2. Request by email (if you removed the app or can\'t sign in)',
    '제목에 <b>[NomadCast 계정 삭제 요청]</b>이라고 쓰고, 본문에 아래 내용을 적어 보내 주세요.': 'Use the subject <b>[NomadCast account deletion request]</b> and include the following in the message.',
    '가입할 때 쓴 로그인 방식 (구글, 카카오 또는 LINE)': 'The sign-in method you used (Google, Kakao or LINE)',
    '가입한 계정의 이름(닉네임)과 이메일 (본인 확인용)': 'The name (nickname) and email of the account (to verify it\'s you)',
    '본인 확인 후 <b>영업일 기준 7일 안에</b> 삭제하고, 처리 결과를 이메일로 알려 드립니다. 본인 확인을 위해 추가 정보를 여쭐 수 있습니다.': 'After verifying your identity, we delete the data <b>within 7 business days</b> and email you the result. We may ask for more information to verify it\'s you.',
    '삭제되는 데이터': 'Data that is deleted',
    '회원 계정 정보: 계정 고유번호, 이름(닉네임), 이메일': 'Account information: account ID, name (nickname), email',
    '남은 이용권 (탈퇴하면 사라지므로 환불을 원하면 탈퇴 전에 신청해 주세요)': 'Any remaining pass (it is lost when you delete your account, so request a refund first if you want one)',
    '유튜브 계정 연결 정보(연결 권한·채널 이름). Google에도 권한 취소를 요청합니다.': 'YouTube connection (permission and channel name). We also ask Google to revoke the permission.',
  'PC(OBS) 방송 주소 키와 방송 화면 설정': 'PC (OBS) stream address key and stream screen settings',
  '로그인 상태(세션) 정보': 'Sign-in session data',
    '법에 따라 일정 기간 보관되는 데이터': 'Data kept for a period required by law',
    '항목': 'Item', '보관 기간': 'Retention', '근거': 'Legal basis', '결제·환불 기록': 'Payment and refund records', '5년': '5 years',
    '전자상거래 등에서의 소비자보호에 관한 법률': 'Act on the Consumer Protection in Electronic Commerce (Korea)',
    '소비자 불만·분쟁 처리 기록': 'Consumer complaint and dispute records', '3년': '3 years',
    '보관 기간이 끝나면 지체 없이 파기합니다. 이 기록은 법에서 정한 목적 외에는 쓰지 않습니다.': 'These records are destroyed without delay when the retention period ends and are used only for the purposes set by law.',
    '휴대폰에만 저장된 데이터': 'Data stored only on your phone',
    '방송 화면 설정, 테마, 배달 카운트 같은 앱 설정은 휴대폰 안에만 저장됩니다. 앱을 삭제하면 함께 지워집니다.': 'App settings such as stream screen settings, theme and delivery count are stored only on your phone and are removed when you delete the app.',
    'NomadCast 홈': 'NomadCast home', '개인정보처리방침': 'Privacy Policy', '이용약관': 'Terms of Service'
  };
  // ---- single text nodes / attributes / strings set by page scripts ----
  var T = {
    'nomadcast 홈': 'nomadcast home', 'Language / 언어': 'Language',
    'NomadCast 네오 도쿄 사이버 테마 방송 화면 예시': 'NomadCast stream screen example with the Neo Tokyo Cyber theme',
    '무료 테마': 'Free theme', '베이직': 'Basic', '네오 도쿄 사이버': 'Neo Tokyo Cyber', '빈티지 레이서': 'Vintage Racer', '스텔스 미니멀': 'Stealth Minimal',
    '레트로 픽셀 아케이드': 'Retro Pixel Arcade', '카본 레이싱 프로': 'Carbon Racing Pro', '에코 그린 딜리버리': 'Eco Green Delivery', '코믹 팝아트': 'Comic Pop Art',
    'SF 메카 스타십': 'SF Mecha Starship', '베이퍼웨이브 선셋': 'Vaporwave Sunset', '치비 귀요미': 'Chibi Cutie',
    '방송 탭': 'Live tab', '화면설정과 화면 보드': 'Screen settings and scene board', '이용권 탭': 'Pass tab', '설정 탭': 'Settings tab',
    '헬멧에 단 액션캠과 핸들 거치대의 휴대폰': 'An action cam on a helmet and a phone on a handlebar mount', 
    '카카오로 시작하기': 'Continue with Kakao', 'LINE 로그인 화면으로 이동해요…': 'Opening LINE sign-in…', 'LINE으로 시작하기': 'Continue with LINE', 'LINE 계정': 'LINE account', 'LINE 로그인을 준비하고 있어요. 조금만 기다려 주세요.': 'LINE sign-in is being prepared. Please wait a moment.', '구글로 시작하기': 'Continue with Google', '닫기': 'Close', '홈으로': 'Home',
    '로그인': 'Sign in', '로그아웃': 'Sign out', '아이디': 'ID', '비밀번호': 'Password',
    '예) 제 휴대폰에서 앱이 실행되지 않아요': 'e.g. The app doesn\'t open on my phone',
    '잠시 문제가 생겼어요. 다시 시도해 주세요.': 'Something went wrong. Please try again.',
    '회원 서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.': 'Couldn\'t reach the member server. Please check your internet connection.',
    '로그인 중…': 'Signing in…', '카카오 계정': 'Kakao account', '구글 계정': 'Google account', '평생': 'Lifetime',
    '관리자 계정 · 기간 제한 없음': 'Admin account · no time limit', '이용권이 없어도 무료 테마로 방송할 수 있어요.': 'You can stream with the free theme without a pass.',
    '결제 완료': 'Paid', '입금 대기': 'Awaiting payment', '실패': 'Failed', '취소': 'Canceled', '확인 필요': 'Needs review',
    '접수됨 · 확인 중': 'Received · under review', '환불 승인': 'Refund approved', '반려': 'Declined', '환불 완료': 'Refunded',
    '기타 (결제를 고르지 않고 문의)': 'Other (question without a payment)', '결제 내역이 없어요 (기타 문의)': 'No payments (other question)',
    '환불 사유를 적어 주세요.': 'Please write the reason for the refund.',
    '환불 신청이 접수됐어요. 처리 결과는 아래에서 확인할 수 있어요.': 'Your refund request was received. You can check the result below.',
    '로그인하지 못했어요. 다시 시도해 주세요.': 'Couldn\'t sign in. Please try again.',
    '아이디를 확인해 주세요.': 'Please check the ID.', '비밀번호를 입력해 주세요.': 'Please enter the password.',
    '카카오 로그인 화면으로 이동해요…': 'Opening Kakao sign-in…', '구글 로그인 화면으로 이동해요…': 'Opening Google sign-in…',
    '카카오 로그인을 준비하고 있어요. 조금만 기다려 주세요.': 'Kakao sign-in is being prepared. Please wait a moment.',
    '구글 로그인을 준비하고 있어요. 조금만 기다려 주세요.': 'Google sign-in is being prepared. Please wait a moment.'
  };
  T['노마드캐스트 · NomadCast'] = 'NomadCast';
  var PAGE = {
    title: 'NomadCast | YouTube live streaming app for delivery riders and motorcyclists',
    desc: 'Go live on YouTube from your phone while you ride or deliver. Theme overlays, delivery counter, GPS map, live chat and action cam support, streamed straight from your Android phone without a PC.'
  };
  // ---- Japanese (2026-12-13) ----
  var JA = {"B":{"▶ Google Play에서 받기":"▶ Google Playで入手","<span class=\"dot\"></span>안드로이드 앱 · <b>Google Play 출시</b>":"<span class=\"dot\"></span>Androidアプリ · <b>Google Playで公開中</b>","Google Play에서 받기<small>무료로 설치하고 바로 시작해요</small>":"Google Playで入手<small>無料でインストールしてすぐに始められます</small>","남은 기간 확인 · 이용권 구매":"残り期間の確認 · 利用パスの購入","이용권이 없어도 무료 테마로 방송할 수 있어요. 이용권은 앱의 이용권 탭에서 Google Play 결제로 구매해요.":"利用パスがなくても無料テーマで配信できます。利用パスはアプリの「利用パス」タブからGoogle Play決済で購入します。","위 가격은 한국 Google Play 가격이에요. 다른 나라에서는 그 나라 통화로 표시되어 다를 수 있어요.":"上の価格は韓国のGoogle Play価格です。他の国では現地通貨で表示されるため、異なる場合があります。","이용권은 앱에서 구매해요":"利用パスはアプリで購入できます","NomadCast 앱의 이용권 탭에서 Google Play 결제로 바로 구매할 수 있어요.":"NomadCastアプリの「利用パス」タブからGoogle Play決済ですぐに購入できます。","NomadCast는 <b>Google Play 스토어</b>에서 받을 수 있어요. 아래 버튼을 누르거나 Google Play에서 ‘노마드캐스트’를 검색해 설치해요. 안드로이드 7.0 이상 휴대폰용이라 아이폰과 PC에는 설치할 수 없어요.":"NomadCastは<b>Google Playストア</b>で入手できます。下のボタンを押すか、Google Playで「NomadCast」を検索してインストールしてください。Android 7.0以上のスマホ用のため、iPhoneやPCにはインストールできません。","Google Play에서 받기<small>무료 설치</small>":"Google Playで入手<small>無料でインストール</small>","<b>Google Play 스토어</b>에서 받을 수 있어요. ‘노마드캐스트’를 검색해 설치해 주세요. 구글, 카카오, LINE 계정으로 바로 로그인할 수 있어요.":"<b>Google Playストア</b>で入手できます。「NomadCast」を検索してインストールしてください。GoogleまたはLINEアカウントですぐにログインできます。","NomadCast 앱의 이용권 탭에서 Google Play 결제로 구매할 수 있어요. 구매한 이용권과 결제 내역은 이 페이지에서도 볼 수 있어요.":"NomadCastアプリの「利用パス」タブからGoogle Play決済で購入できます。購入した利用パスと決済履歴はこのページでも確認できます。","Google Play에서 받기":"Google Playで入手","기능":"機能","테마":"テーマ","사용법":"使い方","이용권":"利用パス","환불 신청":"返金申請","회원관리":"会員管理","로그인":"ログイン","▶ Google Play 입점 대기 중":"▶ Google Play 公開準備中","▶ 유튜브":"▶ YouTube","홈":"ホーム","<span class=\"dot\"></span>안드로이드 앱 · <b>Google Play 입점 대기 중</b>":"<span class=\"dot\"></span>Androidアプリ · <b>Google Play 公開準備中</b>","휴대폰 하나로,<br><span class=\"grad\">달리는 길이 라이브</span>가 된다.":"スマホひとつで、<br><span class=\"grad\">走る道がライブ</span>になる。","노마드캐스트(NomadCast)는 라이더·배달 라이더를 위한 유튜브 라이브 앱이에요. 카메라 영상 위에 테마, 지도, 배달 카운트, 시계·날씨를 얹어 PC 없이 바로 송출해요.":"NomadCastは、ライダー・配達ライダーのためのYouTubeライブアプリです。カメラ映像の上にテーマ、地図、配達カウント、時計・天気を重ねて、PCなしでそのまま配信できます。","Google Play 스토어 입점 대기 중<small>곧 Google Play에서 만나요</small>":"Google Playストア 公開準備中<small>まもなくGoogle Playで公開予定</small>","기능 한눈에 보기":"機能をまとめて見る","실제 앱 방송 화면 · 배경 도로 사진은 AI(제미나이)로 만든 예시":"実際のアプリ配信画面 · 背景の道路写真はAI(Gemini)で作成した例です","PC 없이":"PCなし","휴대폰에서 유튜브로 바로 송출":"スマホからYouTubeへ直接配信","12가지":"12種類","방송 테마 (무료 1 + 이용권 11)":"配信テーマ(無料1 + 利用パス11)","5개 탭":"5つのタブ","영상이 들어가서, 방송이 되어 나오기까지":"映像が入ってから、配信になるまで","카메라 영상과 테마를 휴대폰 안에서 합쳐서 유튜브로 보내요. 시청자 채팅은 다시 앱으로 들어와요.":"カメラ映像とテーマをスマホの中で合成してYouTubeへ送ります。視聴者のチャットはアプリに戻ってきます。","📷 카메라":"📷 カメラ","휴대폰 뒷면 카메라, 또는 와이파이로 연결한 액션캠(DJI·인스타360·고프로)":"スマホの背面カメラ、またはWi-Fiで接続したアクションカム(DJI・Insta360・GoPro)","📱 NomadCast 앱":"📱 NomadCastアプリ","영상 위에 오버레이를 합쳐요":"映像の上にオーバーレイを合成します","테마 테두리·캐릭터":"テーマの枠・キャラクター","GPS 지도·총 주행 거리":"GPS地図・総走行距離","배달 카운트·응원 배너·자막":"配達カウント・応援バナー・字幕","시계·날씨·시청자 수":"時計・天気・視聴者数","▶ YouTube 라이브":"▶ YouTube ライブ","스트림 키 하나로 내 채널에 송출. 앱을 나가거나 화면을 꺼도 방송은 계속돼요.":"ストリームキーひとつで自分のチャンネルに配信。アプリを離れても画面を消しても配信は続きます。","💬 시청자 채팅 → 앱의 방송 탭과 방송 화면 💬 버튼으로 바로 확인":"💬 視聴者のチャット → アプリの配信タブと配信画面の💬ボタンですぐに確認","라이브에 필요한 것만, 한 앱에":"ライブに必要なものだけを、ひとつのアプリに","NomadCast의 모든 기능을 한눈에 볼 수 있어요.":"NomadCastのすべての機能をひと目で確認できます。","휴대폰 직접 송출":"スマホから直接配信","PC·OBS 없이 유튜브로 바로. 백그라운드에서도 방송이 이어지고, 끊기면 10분까지 자동 재연결해요.":"PC・OBSなしでYouTubeへ直接。バックグラウンドでも配信が続き、途切れても最大10分間自動で再接続します。","방송 테마 12종":"配信テーマ12種類","테두리, 상자, 시계 모양, 캐릭터가 한 세트. 화면 보드의 테마 칸에서 미리보기 후 바로 적용해요.":"枠、ボックス、時計のデザイン、キャラクターがワンセット。画面ボードのテーマ欄でプレビューして、すぐに適用できます。","배달 카운트":"配達カウント","목표 건수 진행 막대. 방송 화면 버튼, 블루투스 이어폰·인터콤 버튼, “배달 완료” 말 한마디로 +1. 배달 완료 효과음도 나와요.":"目標件数までの進捗バー。配信画面のボタン、Bluetoothイヤホン・インカムのボタン、「配達完了」のひと言で+1。配達完了の効果音も鳴ります。","GPS 지도·주행 거리":"GPS地図・走行距離","내 위치를 가운데 둔 지도와 지나온 경로, 총 주행 km. 지도 확대 1~9단계.":"現在地を中心にした地図と通ってきたルート、総走行km。地図の拡大は1〜9段階です。","실시간 채팅":"ライブチャット","유튜브 계정을 연결하면 내 방송의 채팅과 시청자 수가 앱에 떠요(유튜브 공식 API). 일부 공개 방송도 자동으로 연결돼요.":"YouTubeアカウントを連携すると、自分の配信のチャットと視聴者数がアプリに表示されます(YouTube公式API)。限定公開の配信も自動で接続されます。","액션캠 연결":"アクションカム接続","휴대폰 핫스팟에 액션캠을 연결하면 그 영상으로 방송해요. 별도 서버가 필요 없어요.":"スマホのテザリングにアクションカムを接続すると、その映像で配信できます。別途サーバーは必要ありません。","화면전환 모드":"画面切替モード","주소·개인정보가 보일 때 버튼 하나로 화면을 내 사진이나 내 유튜브 채널 영상(유튜브 계정 연결 후)으로 바꿔 가려요.":"住所や個人情報が映りそうなとき、ボタンひとつで画面を自分の写真や自分のYouTubeチャンネルの動画（YouTubeアカウント連携後）に切り替えて隠します。","발열·배터리 관리":"発熱・バッテリー管理","발열 우선·균형·화질 우선 모드, 방송 중 화면 자동 끄기, 움직이지 않는 정지 테마로 폰이 덜 뜨거워요.":"発熱優先・バランス・画質優先モード、配信中の画面自動オフ、動かない静止テーマで、スマホが熱くなりにくくなります。","카메라 줌":"カメラズーム","광각부터 2배까지 슬라이더로, 방송 중에도 ±10% 버튼으로 조절해요.":"広角から2倍までスライダーで、配信中も±10%ボタンで調整できます。","화면 보드":"画面ボード","지도·시계·채팅·자막·배너 같은 방송 화면 요소를 네모칸 하나씩 눌러 켜고 꺼요. 방송 중에도 바로 바뀌어요.":"地図・時計・チャット・字幕・バナーなどの配信画面の要素を、マスをひとつずつタップしてオン・オフできます。配信中でもすぐに反映されます。","끌어서 배치":"ドラッグで配置","화면설정에서 상자를 손가락으로 끌어 옮기고 모서리로 크기를 바꿔요. 자막은 상하좌우로 늘려요.":"画面設定でボックスを指でドラッグして移動し、角をドラッグしてサイズを変えられます。字幕は上下左右に伸ばせます。","내 사진·후원 알림·글자":"自分の写真・投げ銭通知・テキスト","로고·스티커 사진, 투네이션·트윕 같은 후원 알림(웹 주소), 고정 문구를 방송 화면에 직접 얹어요.":"ロゴ・ステッカー写真、Toonation・Twipなどの投げ銭通知(Webアドレス)、固定テキストを配信画面に直接重ねられます。","채팅 읽어주기":"チャット読み上げ","채팅 효과":"チャットエフェクト","시청자 채팅에 정해 둔 단어(ㅋㅋ, 축하 등)가 나오면 방송 화면에 움직이는 이모지 효과가 크게 떠요. 단어와 내 효과 사진은 직접 바꿀 수 있어요. (이용권)":"視聴者のチャットに設定した単語(「www」「おめでとう」など)が出ると、配信画面に動く絵文字エフェクトが大きく表示されます。単語と自分のエフェクト画像は自由に変更できます。(利用パス)","새 채팅을 목소리로 읽어 줘요. 화면을 보지 않아도 이어폰으로 시청자와 대화해요.":"新しいチャットを音声で読み上げます。画面を見なくても、イヤホンで視聴者と会話できます。","클립·방송 요약":"クリップ・配信まとめ","재밌는 순간을 시간·거리·위치와 함께 기록하고, 방송이 끝나면 배달·거리·좋아요·채팅 요약이 자동으로 남아요.":"面白い瞬間を時間・距離・位置と一緒に記録し、配信が終わると配達・距離・高評価・チャットのまとめが自動で残ります。","방송·클립·이용권·고객센터·설정":"配信・クリップ・利用パス・サポート・設定","1:1 문의":"1:1お問い合わせ","앱 안 고객센터":"アプリ内サポート","고객센터":"サポート","사용법, 결제·환불, 계정 문제를 앱 안에서 운영자에게 바로 문의하고 답변을 받아요.":"使い方、決済・返金、アカウントの問題について、アプリ内から運営者に直接問い合わせて回答を受け取れます。","앱 안 고객센터 문의":"アプリ内サポートへのお問い合わせ","· 만 16세 미만은 가입할 수 없어요(유튜브는 만 16세 이상만 혼자 라이브 방송을 할 수 있어요). 미성년자가 법정대리인 동의 없이 결제한 경우 본인 또는 법정대리인이 취소할 수 있어요.":"· 16歳未満の方は登録できません(YouTubeでは16歳以上の方のみ一人でライブ配信ができます)。未成年者が法定代理人の同意なく決済した場合、本人または法定代理人が取り消すことができます。","궁금한 건 앱 안 고객센터로":"ご不明な点はアプリ内サポートへ","앱의 고객센터 탭에서 운영자에게 바로 문의하고, 답변도 같은 화면에서 받아요.":"アプリのサポートタブから運営者に直接問い合わせ、回答も同じ画面で受け取れます。","· 사용법, 방송, 결제·환불, 계정 문제":"· 使い方、配信、決済・返金、アカウントの問題","답변 알림":"回答通知","· 답변이 오면 고객센터 탭에 빨간 점이 떠요":"· 回答が届くとサポートタブに赤い点が表示されます","기록 보관":"履歴の保存","· 다시 로그인해도 이전 문의와 답변을 볼 수 있어요":"· 再ログインしても、以前のお問い合わせと回答を確認できます","· 스트림 키, 비밀번호, 카드번호는 적지 마세요":"· ストリームキー、パスワード、カード番号は書かないでください","고객센터 문의":"サポートへのお問い合わせ","사용법, 결제·환불, 계정 문제를 남겨 주세요. 답변은 보통 1~2일 안에 여기와 앱의 고객센터 탭에 와요. 스트림 키, 비밀번호, 카드번호는 적지 마세요.":"使い方、決済・返金、アカウントの問題についてお書きください。回答は通常1〜2日以内に、こことアプリのサポートタブに届きます。ストリームキー、パスワード、カード番号は書かないでください。","문의 내역이 없어요.":"お問い合わせ履歴はありません。","문의 내용":"お問い合わせ内容","예) 방송을 시작하면 화면이 멈춰요":"例)配信を始めると画面が止まります","문의 보내기":"送信する","답변":"回答","내 문의":"自分のお問い合わせ","문의 내용을 적어 주세요.":"お問い合わせ内容をご記入ください。","문의를 보냈어요. 답변이 오면 여기에 보여요.":"お問い合わせを送信しました。回答が届くとここに表示されます。","고객센터 문의 기록 (회원과의 연결을 끊고 소비자 불만 처리 기록으로 3년 보관한 뒤 삭제)":"サポートへのお問い合わせ履歴(会員との紐付けを解除し、消費者の苦情処理記録として3年間保管した後に削除)","자동 업데이트":"自動アップデート","새 버전은 Google Play에서 자동으로 업데이트돼요. 설정과 로그인은 그대로 남아요.":"新しいバージョンはGoogle Playで自動的にアップデートされます。設定とログイン状態はそのまま残ります。","오늘 방송 분위기는 어떤 테마로?":"今日の配信はどのテーマで?","앱 방송 화면이에요(배경은 예시 사진). 한국·일본·미국 테마는 업데이트 예정이고, 나노바나나3로 만든 미리보기 이미지예요. 무료 테마는 시계·날씨만, 이용권이 있으면 지도·배달 카운트·배너와 음성인식·블루투스 카운트·화면전환 모드까지 쓸 수 있어요.":"アプリの配信画面です(背景はサンプル写真)。韓国・日本・アメリカテーマはアップデート予定で、Nano Banana 3で作成したプレビュー画像です。無料テーマは時計・天気のみ、利用パスがあれば地図・配達カウント・バナーに加え、音声認識・Bluetoothカウント・画面切替モードまで使えます。","무료 테마<em>무료</em>":"無料テーマ<em>無料</em>","베이직<em class=\"p\">이용권</em>":"ベーシック<em class=\"p\">利用パス</em>","네오 도쿄 사이버<em class=\"p\">이용권</em>":"ネオ東京サイバー<em class=\"p\">利用パス</em>","빈티지 레이서<em class=\"p\">이용권</em>":"ヴィンテージレーサー<em class=\"p\">利用パス</em>","스텔스 미니멀<em class=\"p\">이용권</em>":"ステルスミニマル<em class=\"p\">利用パス</em>","레트로 픽셀 아케이드<em class=\"p\">이용권</em>":"レトロピクセルアーケード<em class=\"p\">利用パス</em>","카본 레이싱 프로<em class=\"p\">이용권</em>":"カーボンレーシングプロ<em class=\"p\">利用パス</em>","에코 그린 딜리버리<em class=\"p\">이용권</em>":"エコグリーンデリバリー<em class=\"p\">利用パス</em>","코믹 팝아트<em class=\"p\">이용권</em>":"コミックポップアート<em class=\"p\">利用パス</em>","SF 메카 스타십<em class=\"p\">이용권</em>":"SFメカスターシップ<em class=\"p\">利用パス</em>","베이퍼웨이브 선셋<em class=\"p\">이용권</em>":"ヴェイパーウェイヴサンセット<em class=\"p\">利用パス</em>","치비 귀요미<em class=\"p\">이용권</em>":"ちびキュート<em class=\"p\">利用パス</em>","가입하면 7일 무료 · 자동 결제 없음":"登録すると7日間無料 · 自動課金なし","새로 가입하면 가입한 날부터 7일 동안 모든 기능을 무료로 써요. 결제 정보는 받지 않고 자동 결제도 없어요. 끝난 뒤 계속 쓰려면 이용권을 구매해요. 무료 체험은 한 사람·한 기기에 한 번이에요.":"新規登録すると、登録日から7日間すべての機能を無料で使えます。支払い情報は不要で、自動課金もありません。終了後も続けて使うには利用パスを購入します。無料体験はお一人・1台につき1回です。","한국 테마<em class=\"p\">업데이트 예정</em>":"韓国テーマ<em class=\"p\">アップデート予定</em>","일본 테마<em class=\"p\">업데이트 예정</em>":"日本テーマ<em class=\"p\">アップデート予定</em>","미국 테마<em class=\"p\">업데이트 예정</em>":"アメリカテーマ<em class=\"p\">アップデート予定</em>","16:9 가로와 9:16 세로(쇼츠형) 방송 모두 지원해요. 테마는 움직이지 않는 그림이라 휴대폰 발열이 적어요.":"16:9の横向きと9:16の縦向き(ショート形式)の配信の両方に対応しています。テーマは動かない画像なので、スマホの発熱を抑えられます。","앱은 이렇게 생겼어요":"アプリの画面はこちら","아래 탭 5개와 화면설정으로 모든 걸 해요. 밝은 화면·어두운 화면 둘 다 지원해요.":"下の5つのタブと画面設定ですべての操作ができます。ライトモード・ダークモードの両方に対応しています。","방송":"配信","방송 시작, 화면설정, 오늘 받은 반응, 채팅, 배달 카운트, 주행 거리":"配信開始、画面設定、今日の反応、チャット、配達カウント、走行距離","화면설정 · 화면 보드":"画面設定 · 画面ボード","테마, 방송 화면 요소 켜고 끄기, 끌어서 배치, 내 사진·후원 알림, 채팅 읽어주기":"テーマ、配信画面の要素のオン・オフ、ドラッグで配置、自分の写真・投げ銭通知、チャット読み上げ","남은 기간 확인 · 이용권 구매 (준비 중)":"残り期間の確認 · 利用パスの購入(準備中)","설정":"設定","발열·화질, 카메라 연결(액션캠), 유튜브 설정":"発熱・画質、カメラ接続(アクションカム)、YouTube設定","첫 방송, 4단계면 끝":"初めての配信は4ステップで完了","처음 한 번만 설정하면 다음부터는 방송 시작 버튼만 누르면 돼요.":"最初に一度設定すれば、次からは配信開始ボタンを押すだけです。","스트림 키 넣기":"ストリームキーを入力","유튜브 스튜디오 › 라이브 스트리밍에서 스트림 키를 복사해 <code>설정 › 유튜브 설정</code>에 붙여 넣어요.":"YouTube Studio › ライブ配信でストリームキーをコピーし、<code>設定 › YouTube設定</code>に貼り付けます。","유튜브 계정 연결":"YouTubeアカウントを連携","채팅을 보려면 <code>설정 › 유튜브 설정</code> STEP 1에서 유튜브 계정을 연결해요.":"チャットを見るには、<code>設定 › YouTube設定</code>のSTEP 1でYouTubeアカウントを連携します。","테마 고르기":"テーマを選ぶ","<code>방송 › 화면설정 › 화면 보드 › 테마</code>에서 미리보기를 보고 적용해요. 배달 목표 건수는 방송 탭에서 정해요.":"<code>配信 › 画面設定 › 画面ボード › テーマ</code>でプレビューを見て適用します。配達の目標件数は配信タブで設定します。","방송 시작":"配信開始","<code>방송 › 방송 시작</code>을 누르면 카메라·GPS가 켜지고 유튜브로 나가요.":"<code>配信 › 配信開始</code>を押すと、カメラ・GPSがオンになりYouTubeに配信されます。","⚠️ 유튜브 스튜디오에서 방송 공개 범위를 <b>공개</b>로 해 주세요. <b>비공개</b> 방송은 유튜브가 채팅을 막아서 앱에 채팅이 나오지 않아요.":"⚠️ YouTube Studioで配信の公開範囲を<b>公開</b>にしてください。<b>非公開</b>の配信ではYouTubeがチャットをブロックするため、アプリにチャットが表示されません。","헬멧 액션캠 영상으로 방송하기":"ヘルメットのアクションカム映像で配信する","휴대폰이 받는 쪽이 돼요. 액션캠 앱에서 아래 주소로 라이브를 보내면 NomadCast가 테마를 얹어 유튜브로 내보내요.":"スマホが受信側になります。アクションカムのアプリから下のアドレスにライブ映像を送ると、NomadCastがテーマを重ねてYouTubeに配信します。","휴대폰 핫스팟 켜고 액션캠을 연결":"スマホのテザリングをオンにしてアクションカムを接続","<code class=\"mono\">설정 › 카메라 연결 › 액션캠</code>에서 주소 복사":"<code class=\"mono\">設定 › カメラ接続 › アクションカム</code>でアドレスをコピー","rtmp://(휴대폰 IP):1935/live/(연결 키)":"rtmp://(スマホのIP):1935/live/(接続キー)","DJI Mimo · Insta360 · GoPro Quik 앱의 라이브(RTMP) 메뉴에 붙여 넣기":"DJI Mimo · Insta360 · GoPro Quikアプリのライブ(RTMP)メニューに貼り付け","“연결 시험”으로 영상이 들어오는지 확인 후 방송 시작":"「接続テスト」で映像が届くか確認してから配信開始","소리는 휴대폰 마이크로 들어가요. 기종마다 메뉴 이름이 다를 수 있어요.":"音声はスマホのマイクから入ります。機種によってメニュー名が異なる場合があります。","오래 켜 둬도 덜 뜨겁게":"長時間つけていても熱くなりにくく","라이브 방송은 휴대폰에 가장 힘든 일이에요. 그래서 발열과 배터리를 먼저 생각해서 만들었어요.":"ライブ配信はスマホにとって最も負荷の高い作業です。そのため、発熱とバッテリーを第一に考えて作りました。","방송 모드 3가지":"3つの配信モード","발열 우선(초당 24장) · 균형 · 화질 우선":"発熱優先(24fps) · バランス · 画質優先","화면 자동 끄기":"画面の自動オフ","방송 중 30초·1분·3분 뒤 화면만 꺼져요. 방송은 그대로.":"配信中、30秒・1分・3分後に画面だけがオフになります。配信はそのまま続きます。","필요할 때만 그리기":"必要なときだけ描画","오버레이는 바뀔 때만 다시 그리고, 테마는 움직이지 않아요.":"オーバーレイは変化があったときだけ描き直し、テーマは動きません。","자동 화질 조절":"画質の自動調整","휴대폰이 뜨거워지면 화질을 알아서 낮춰요.":"スマホが熱くなると、自動的に画質を下げます。","블루투스 버튼":"Bluetoothボタン","화면을 켜지 않고 이어폰·인터콤 버튼으로 카운트해요.":"画面をつけずに、イヤホン・インカムのボタンでカウントできます。","백그라운드 유지":"バックグラウンドで継続","다른 앱을 보거나 화면을 꺼도 방송이 이어져요.":"他のアプリを使ったり画面を消したりしても、配信は続きます。","무료로 시작하고, 필요하면 이용권":"無料で始めて、必要なら利用パス","이용권이 없어도 무료 테마로 방송할 수 있어요. 이용권 구매는 지금 준비 중이에요. 준비가 끝나면 앱의 이용권 탭에서 Google Play 결제로 구매할 수 있어요.":"利用パスがなくても無料テーマで配信できます。利用パスの購入は現在準備中です。準備が整い次第、アプリの利用パスタブからGoogle Play決済で購入できます。","무료":"無料","원":"ウォン","가입만 하면 바로":"登録するだけですぐに","무료 테마 (시계·날씨)":"無料テーマ(時計・天気)","방송 시작 전 5초 안전 안내":"配信開始前に5秒の安全のお知らせ","1개월":"1か月","30일 동안 모든 기능":"30日間すべての機能","테마 11종 전부":"テーマ11種類すべて","지도·배달 카운트·배너":"地図・配達カウント・バナー","음성인식·블루투스 카운트·화면전환 모드":"音声認識・Bluetoothカウント・画面切替モード","방송 전 안내 없이 바로 시작":"配信前の案内なしですぐ開始","3개월":"3か月","월 8,300원꼴 · 4,800원 절약 (약 16% 할인)":"月あたり約8,300ウォン · 4,800ウォンお得(約16%割引)","1개월 이용권과 같은 혜택":"1か月利用パスと同じ特典","추천":"おすすめ","6개월":"6か月","월 7,483원꼴 · 14,500원 절약 (약 24% 할인)":"月あたり約7,483ウォン · 14,500ウォンお得(約24%割引)","위 가격은 예정 가격이에요. 결제가 열리면 앱과 이 페이지에서 안내해 드릴게요.":"上記は予定価格です。決済が開始されたら、アプリとこのページでお知らせします。Google Playでの価格は国・地域によって異なる場合があります。","이용권 구매는 준비 중이에요":"利用パスの購入は準備中です","지금은 구매할 수 없어요. 무료 테마로 먼저 방송해 보세요.":"現在は購入できません。まずは無料テーマで配信してみてください。","· 모든 금액은 부가세 포함이에요. 이용권은 한 번 결제하는 상품이며 자동으로 갱신되거나 결제되지 않아요. 남은 기간이 있을 때 새로 구매하면 남은 기간 뒤로 이어서 늘어나요.":"· すべての金額は付加価値税込みです。利用パスは1回払いの商品で、自動で更新・決済されることはありません。残り期間があるときに新たに購入すると、残り期間の後に続けて延長されます。","· <b>환불 규정</b>: 결제 후 7일 이내에 이용권 전용 기능을 쓰지 않았다면 전액, 썼다면 이용한 일수만큼만 빼고 환불돼요. 7일이 지나면 이용한 일수와 남은 기간 요금의 10%를 빼고 환불해요. 신청을 확인한 날부터 3영업일 이내에 결제한 수단으로 환불해요.":"· <b>返金規定</b>:決済後7日以内に利用パス専用機能を使っていなければ全額、使っていれば利用した日数分のみを差し引いて返金します。7日を過ぎると、利用した日数分と残り期間の料金の10%を差し引いて返金します。申請を確認した日から3営業日以内に、決済した方法で返金します。","· 환불 신청·결제 문의: <a href=\"mailto:cocoricoda7750@gmail.com\">cocoricoda7750@gmail.com</a> · 회사 사정으로 서비스를 끝내는 경우 남은 기간 요금에 10%를 더해 환불해요. 자세한 기준은 <a href=\"/terms.html#refund\">이용약관 제5조</a>에 있어요.":"· 返金申請・決済のお問い合わせ:<a href=\"mailto:cocoricoda7750@gmail.com\">cocoricoda7750@gmail.com</a> · 当社の都合でサービスを終了する場合は、残り期間の料金に10%を加えて返金します。詳しい基準は<a href=\"/terms-ja.html#refund\">利用規約第5条</a>をご覧ください。","· 주행 중에는 휴대폰을 조작하지 마세요. 도로교통법 등 관련 법령을 지켜 주세요. 주행 중 사고와 방송 내용, 유튜브 등 방송 플랫폼 이용에 대한 책임은 이용자에게 있어요.":"· 走行中はスマホを操作しないでください。道路交通法などの関連法令を守ってください。走行中の事故や配信内容、YouTubeなどの配信プラットフォームの利用に関する責任は利用者にあります。","· 방송 중 카메라·마이크 정보는 휴대폰 안에서만 쓰이며 회사 서버로 보내지 않아요. 위치(GPS)는 날씨·지도 표시와, 직접 켠 PC 오버레이 연결에만 쓰이고 서버에 저장하지 않아요. 자세한 내용은 <a href=\"/terms.html\">이용약관</a>과 <a href=\"/privacy.html\">개인정보처리방침</a>에서 볼 수 있어요.":"· 配信中のカメラ・マイクの情報はスマホの中でのみ使用され、当社のサーバーには送信されません。位置情報(GPS)は天気・地図の表示と、ご自身でオンにしたPCオーバーレイ接続にのみ使用され、サーバーには保存されません。詳しくは<a href=\"/terms-ja.html\">利用規約</a>と<a href=\"/privacy-ja.html\">プライバシーポリシー</a>をご覧ください。","· 사업자 정보(상호·대표자·사업자등록번호·통신판매업 신고번호·주소)는 결제 오픈 때 이곳에 함께 공개해요.":"· 事業者情報(商号・代表者・事業者登録番号・通信販売業申告番号・住所)は、決済開始時にここで併せて公開します。","주의":"注意","앱 받기":"アプリを入手","NomadCast는 지금 <b>Google Play 스토어 입점을 기다리고 있어요.</b> 출시되면 Google Play에서 ‘노마드캐스트’를 검색해 설치할 수 있어요. 안드로이드 7.0 이상 휴대폰용이라 아이폰과 PC에는 설치할 수 없어요.":"NomadCastは現在<b>Google Playストアでの公開準備中です。</b>リリース後は、Google Playで「NomadCast」を検索してインストールできます。Android 7.0以上のスマホ向けのため、iPhoneとPCにはインストールできません。","Google Play 스토어 입점 대기 중<small>곧 만나요</small>":"Google Playストア 公開準備中<small>まもなく公開</small>","Google Play 열기":"Google Playを開く","안드로이드 휴대폰에서 <em>Play 스토어</em> 앱을 열어요.":"Androidスマホで<em>Playストア</em>アプリを開きます。","검색하기":"検索する","검색창에 <em>노마드캐스트</em> 또는 <em>NomadCast</em>를 입력해요.":"検索欄に<em>NomadCast</em>と入力します。","설치하기":"インストールする","<em>설치</em> 버튼을 누르면 끝이에요. 새 버전도 Google Play에서 자동으로 업데이트돼요.":"<em>インストール</em>ボタンを押せば完了です。新しいバージョンもGoogle Playから自動的に届きます。","앱을 열고 구글, 카카오 또는 LINE 계정으로 로그인해요.":"アプリを開いて、GoogleまたはLINEアカウントでログインします。","자주 묻는 질문":"よくある質問","앱은 어디서 받나요?":"アプリはどこで入手できますか?","<b>Google Play 스토어</b>에서 받을 수 있어요. 지금은 입점을 기다리는 중이라, 출시되면 ‘노마드캐스트’를 검색해 설치해 주세요. 구글, 카카오, LINE 계정으로 바로 로그인할 수 있어요.":"<b>Google Playストア</b>で入手できます。現在は公開準備中のため、リリース後に「NomadCast」で検索してインストールしてください。GoogleまたはLINEアカウントですぐにログインできます。","PC나 OBS가 꼭 있어야 하나요?":"PCやOBSは必要ですか?","아니요. 휴대폰 하나로 카메라 영상과 테마를 합쳐 유튜브로 바로 보내요.":"いいえ。スマホひとつでカメラ映像とテーマを合成し、YouTubeへ直接配信できます。","아이폰도 되나요?":"iPhoneでも使えますか?","지금은 안드로이드 앱만 만들고 있어요.":"現在はAndroidアプリのみ開発しています。","채팅이 안 나와요.":"チャットが表示されません。","설정 › 유튜브 설정 STEP 1에서 유튜브 계정이 연결돼 있는지, 유튜브 스튜디오에서 실시간 채팅이 켜져 있는지 확인해 주세요. 채팅은 유튜브 공식 API로 읽어서 10초쯤 늦게 나올 수 있어요.":"設定 › YouTube設定のSTEP 1でYouTubeアカウントが連携されているか、YouTube Studioでライブチャットがオンになっているかを確認してください。チャットはYouTube公式APIで読み込むため、10秒ほど遅れて表示されることがあります。","휴대폰이 너무 뜨거워져요.":"スマホがとても熱くなります。","설정 › 발열·화질에서 “발열 우선”을 고르고, 방송 중 화면 자동 끄기를 켜 주세요. 직사광선 아래에 휴대폰을 거치하는 건 피하는 게 좋아요.":"設定 › 発熱・画質で「発熱優先」を選び、配信中の画面自動オフをオンにしてください。直射日光の当たる場所にホルダーを設置するのは避けることをおすすめします。","운전 중에 조작해도 되나요?":"走行中に操作してもいいですか?","안 돼요. 주행 중에는 휴대폰을 만지지 말고, 배달 카운트는 블루투스 버튼이나 “배달 완료” 음성으로 해 주세요(이용권 기능). 설정은 꼭 멈춘 상태에서 해 주세요.":"いいえ、できません。走行中はスマホに触れず、配達カウントはBluetoothボタンか「配達完了」の音声で行ってください(利用パスの機能)。設定は必ず停車した状態で行ってください。","이용권 없이도 방송할 수 있나요?":"利用パスなしでも配信できますか?","네. 무료 테마(시계·날씨)로 방송할 수 있고, 방송 시작 전에 5초 안전 안내가 한 번 나와요. 앱에는 광고가 없어요. 방송 화면의 지도·배달 카운트, 음성인식·블루투스 카운트·화면전환 모드·배달 완료 효과·배너·목표는 이용권 전용이에요.":"はい。無料テーマ(時計・天気)で配信でき、配信開始前に5秒の安全のお知らせが1回表示されます。アプリに広告はありません。配信画面の地図・配達カウント、音声認識・Bluetoothカウント・画面切替モード・配達完了エフェクト・バナー・目標は利用パス専用です。","새 버전은 어떻게 받나요?":"新しいバージョンはどうやって入手しますか?","Google Play에서 설치하면 새 버전도 Google Play에서 업데이트돼요. 설정과 로그인은 그대로 남아요.":"Google Playからインストールすると、新しいバージョンもGoogle Playでアップデートされます。設定とログイン状態はそのまま残ります。","방송 화면의 상자 위치를 바꾸고 싶어요.":"配信画面のボックスの位置を変えたいです。","방송 탭 › 화면설정을 열고 상자를 눌러 끌면 옮겨지고, 노란 점을 끌면 크기가 바뀌어요. 켜고 끄기는 오른쪽 위 ‘화면 보드’에서 해요. 방송 중에도 바꿀 수 있어요.":"配信タブ › 画面設定を開き、ボックスを押してドラッグすると移動し、黄色い点をドラッグするとサイズが変わります。オン・オフは右上の「画面ボード」で行います。配信中でも変更できます。","<b style=\"color:var(--text)\">NomadCast</b> · 노마드캐스트<br><a href=\"/terms.html\">이용약관</a> · <a href=\"/privacy.html\">개인정보처리방침</a> · <a href=\"/location-terms.html\">위치기반서비스 이용약관</a> · <a href=\"/account.html\">회원 · 환불</a><br>문의 <a href=\"mailto:cocoricoda7750@gmail.com\">cocoricoda7750@gmail.com</a>":"<b style=\"color:var(--text)\">NomadCast</b><br><a href=\"/terms-ja.html\">利用規約</a> · <a href=\"/privacy-ja.html\">プライバシーポリシー</a> · <a href=\"/location-terms-ja.html\">位置情報サービス利用規約</a> · <a href=\"/account.html\">会員 · 返金</a><br>お問い合わせ <a href=\"mailto:cocoricoda7750@gmail.com\">cocoricoda7750@gmail.com</a>","유튜브 @노마드캐스트":"YouTube @노마드캐스트","NomadCast 앱에서 쓰는 구글, 카카오 또는 LINE 계정으로 로그인하세요. 처음이면 바로 가입돼요.":"NomadCastアプリで使っているGoogleまたはLINEアカウントでログインしてください。初めての方はそのまま登録されます。","로그인하면 <a href=\"/terms.html\" target=\"_blank\" rel=\"noopener\">이용약관</a>과 <a href=\"/privacy.html\" target=\"_blank\" rel=\"noopener\">개인정보처리방침</a>에 동의하는 것으로 봐요.<br><a href=\"/account.html#admin\" id=\"lgAdmin\">관리자 로그인</a>":"ログインすると、<a href=\"/terms-ja.html\" target=\"_blank\" rel=\"noopener\">利用規約</a>と<a href=\"/privacy-ja.html\" target=\"_blank\" rel=\"noopener\">プライバシーポリシー</a>に同意したものとみなされます。<br><a href=\"/account.html#admin\" id=\"lgAdmin\">管理者ログイン</a>","지금은 회원 서버에 연결할 수 없어요. 잠시 뒤에 다시 시도해 주세요.":"現在、会員サーバーに接続できません。しばらくしてからもう一度お試しください。","NomadCast 앱에서 쓰는 구글, 카카오 또는 LINE 계정으로 로그인하면 내 이용권과 결제·환불 내역을 볼 수 있어요. 처음이면 바로 가입돼요.":"NomadCastアプリで使っているGoogleまたはLINEアカウントでログインすると、ご自身の利用パスと決済・返金履歴を確認できます。初めての方はそのまま登録されます。","시작하면 <a href=\"/terms.html\" target=\"_blank\" rel=\"noopener\">이용약관</a>과 <a href=\"/privacy.html\" target=\"_blank\" rel=\"noopener\">개인정보처리방침</a>에 동의하는 것으로 봐요. 만 16세 이상만 쓸 수 있어요.":"開始すると、<a href=\"/terms-ja.html\" target=\"_blank\" rel=\"noopener\">利用規約</a>と<a href=\"/privacy-ja.html\" target=\"_blank\" rel=\"noopener\">プライバシーポリシー</a>に同意したものとみなされます。16歳以上の方のみご利用いただけます。","관리자 로그인":"管理者ログイン","관리자 아이디":"管理者ID","인증 코드 (6자리)":"認証コード(6桁)","인증 앱에 보이는 6자리 숫자":"認証アプリに表示される6桁の数字","비밀번호":"パスワード","돌아가기":"戻る","회원님":"会員様","로그아웃":"ログアウト","없음":"なし","남은 기간":"残り期間","이용권 구매":"利用パスを購入","지금은 구매할 수 없어요. 준비가 끝나면 앱의 이용권 탭에서 Google Play 결제로 구매할 수 있어요. 그동안 무료 테마로 방송할 수 있어요.":"現在は購入できません。準備が整い次第、アプリの利用パスタブからGoogle Play決済で購入できます。それまでは無料テーマで配信できます。","결제하기":"決済する","관리자 계정은 평생 이용권이라 구매할 필요가 없어요.":"管理者アカウントは永久利用パスのため、購入する必要はありません。","앱에 적용하기":"アプリに適用する","NomadCast 앱에서 같은 계정으로 로그인한 뒤, 이용권 탭의 <b>이용권 새로고침</b>을 누르면 바로 적용돼요.":"NomadCastアプリに同じアカウントでログインし、利用パスタブの<b>利用パスを更新</b>を押すとすぐに適用されます。","결제 내역":"決済履歴","결제 내역이 없어요.":"決済履歴はありません。","환불 기준은 <a href=\"/terms.html#refund\" target=\"_blank\" rel=\"noopener\">이용약관 제5조</a>를 따라요. 신청하면 운영자가 확인하고 3영업일 안에 처리해요.":"返金基準は<a href=\"/terms-ja.html#refund\" target=\"_blank\" rel=\"noopener\">利用規約第5条</a>に従います。申請すると運営者が確認し、3営業日以内に処理します。","환불할 결제":"返金する決済","환불 사유":"返金理由","환불 신청하기":"返金を申請する","내 환불 신청":"自分の返金申請","신청 내역이 없어요.":"申請履歴はありません。","관리자":"管理者","회원관리 열기":"会員管理を開く","<a href=\"/terms.html\" target=\"_blank\" rel=\"noopener\">이용약관</a> · <a href=\"/terms.html#refund\" target=\"_blank\" rel=\"noopener\">환불 규정</a> · <a href=\"/privacy.html\" target=\"_blank\" rel=\"noopener\">개인정보처리방침</a> · <a href=\"/location-terms.html\" target=\"_blank\" rel=\"noopener\">위치기반서비스 이용약관</a><br> 결제·환불 문의 <a href=\"mailto:cocoricoda7750@gmail.com\">cocoricoda7750@gmail.com</a>":"<a href=\"/terms-ja.html\" target=\"_blank\" rel=\"noopener\">利用規約</a> · <a href=\"/terms-ja.html#refund\" target=\"_blank\" rel=\"noopener\">返金規定</a> · <a href=\"/privacy-ja.html\" target=\"_blank\" rel=\"noopener\">プライバシーポリシー</a> · <a href=\"/location-terms-ja.html\" target=\"_blank\" rel=\"noopener\">位置情報サービス利用規約</a><br> 決済・返金のお問い合わせ <a href=\"mailto:cocoricoda7750@gmail.com\">cocoricoda7750@gmail.com</a>","NomadCast 계정·데이터 삭제 요청":"NomadCastアカウント・データの削除リクエスト","이 페이지는 <b>NomadCast(노마드캐스트)</b> 앱 회원이 계정과 개인정보 삭제를 요청하는 방법을 안내합니다. 앱 개발·운영: 이태화 (NomadCast). 앱을 이미 지운 경우에도 아래 방법으로 삭제를 요청할 수 있습니다.":"このページでは、<b>NomadCast(ノマドキャスト)</b>アプリの会員がアカウントと個人情報の削除をリクエストする方法をご案内します。アプリの開発・運営:イ・テファ(이태화)、NomadCast。アプリをすでに削除した場合でも、以下の方法で削除をリクエストできます。","방법 1. 앱에서 바로 삭제 (앱이 설치되어 있을 때)":"方法1. アプリから直接削除(アプリがインストールされている場合)","앱 실행 &gt; <b>설정</b> 탭 &gt; <b>내 계정</b> &gt; <b>회원 탈퇴</b>를 누르면 계정과 관련 데이터가 즉시 삭제됩니다.":"アプリを起動 &gt; <b>設定</b>タブ &gt; <b>マイアカウント</b> &gt; <b>退会</b>を押すと、アカウントと関連データがすぐに削除されます。","방법 2. 이메일로 삭제 요청 (앱을 지웠거나 로그인할 수 없을 때)":"方法2. メールで削除をリクエスト(アプリを削除した場合やログインできない場合)","제목에 <b>[NomadCast 계정 삭제 요청]</b>이라고 쓰고, 본문에 아래 내용을 적어 보내 주세요.":"件名に<b>[NomadCastアカウント削除リクエスト]</b>と書き、本文に以下の内容を記入してお送りください。","가입할 때 쓴 로그인 방식 (구글, 카카오 또는 LINE)":"登録時に使用したログイン方法(Google・カカオ・LINE)","가입한 계정의 이름(닉네임)과 이메일 (본인 확인용)":"登録したアカウントの名前(ニックネーム)とメールアドレス(本人確認用)","본인 확인 후 <b>영업일 기준 7일 안에</b> 삭제하고, 처리 결과를 이메일로 알려 드립니다. 본인 확인을 위해 추가 정보를 여쭐 수 있습니다.":"本人確認後、<b>7営業日以内に</b>削除し、処理結果をメールでお知らせします。本人確認のため、追加の情報をお伺いする場合があります。","삭제되는 데이터":"削除されるデータ","회원 계정 정보: 계정 고유번호, 이름(닉네임), 이메일":"会員アカウント情報:アカウント固有番号、名前(ニックネーム)、メールアドレス","남은 이용권 (탈퇴하면 사라지므로 환불을 원하면 탈퇴 전에 신청해 주세요)":"残りの利用パス(退会すると失われるため、返金をご希望の場合は退会前に申請してください)","유튜브 계정 연결 정보(연결 권한·채널 이름). Google에도 권한 취소를 요청합니다.":"YouTubeアカウントの連携情報(連携権限・チャンネル名)。Googleにも権限の取り消しをリクエストします。","PC(OBS) 방송 주소 키와 방송 화면 설정":"PC(OBS)配信アドレスのキーと配信画面の設定","로그인 상태(세션) 정보":"ログイン状態(セッション)の情報","법에 따라 일정 기간 보관되는 데이터":"法令に基づき一定期間保管されるデータ","항목":"項目","보관 기간":"保管期間","근거":"根拠","결제·환불 기록":"決済・返金の記録","5년":"5年","전자상거래 등에서의 소비자보호에 관한 법률":"電子商取引等における消費者保護に関する法律(韓国)","소비자 불만·분쟁 처리 기록":"消費者の苦情・紛争処理の記録","3년":"3年","보관 기간이 끝나면 지체 없이 파기합니다. 이 기록은 법에서 정한 목적 외에는 쓰지 않습니다.":"保管期間が終了すると遅滞なく破棄します。これらの記録は法令で定められた目的以外には使用しません。","휴대폰에만 저장된 데이터":"スマホにのみ保存されるデータ","방송 화면 설정, 테마, 배달 카운트 같은 앱 설정은 휴대폰 안에만 저장됩니다. 앱을 삭제하면 함께 지워집니다.":"配信画面の設定、テーマ、配達カウントなどのアプリ設定はスマホの中にのみ保存されます。アプリを削除すると一緒に消去されます。","NomadCast 홈":"NomadCastホーム","개인정보처리방침":"プライバシーポリシー","이용약관":"利用規約","휴대폰 리모컨":"スマホリモコン","음성자막":"音声字幕","전면·후면 자동 전환":"前面・背面カメラの自動切替","블루투스 마이크·소리 막대":"Bluetoothマイクと音量バー","잡음 제거":"ノイズ低減","손에 든 다른 휴대폰을 리모컨으로 써요. 6자리 코드로 연결하면 방송 시작·종료, 화면전환, 카메라, 마이크, 배달 카운트, 테마를 바꾸고 방송 화면과 채팅도 볼 수 있어요. (이용권)":"手元の別のスマホをリモコンとして使えます。6桁のコードで接続すると、配信の開始・終了、画面切替、カメラ、マイク、配達カウント、テーマを操作でき、配信画面とチャットも見られます。（利用パス）","말하면 방송 화면에 바로 자막으로 나오고 몇 초 뒤 사라져요. 한국어·영어·일본어를 고를 수 있어요. 안드로이드 13 이상에서 돼요. (이용권)":"話した言葉がすぐに字幕として配信画面に出て、数秒後に消えます。韓国語・英語・日本語から選べます。Android 13以上で使えます。（利用パス）","정해 둔 시간마다 뒤 카메라와 앞 카메라를 저절로 번갈아 보여 줘요. 시간은 10초부터 60분까지 따로 정해요. (이용권)":"決めた時間ごとに背面カメラと前面カメラが自動で切り替わります。時間は10秒から60分まで別々に決められます。（利用パス）","방송 마이크를 휴대폰과 블루투스 헤드셋 중에서 골라요. 이름표 위 초록 막대로 목소리가 들어오는지 바로 보여요. 헤드셋 기종에 따라 다를 수 있어요.":"配信マイクをスマホとBluetoothヘッドセットから選べます。ネームタグの上の緑のバーで、声が入っているかすぐ分かります。ヘッドセットの機種によって異なる場合があります。","방송으로 나가는 마이크 소리에서 바람·엔진 소리를 줄여요. 약하게·보통·강하게 중에 골라요.":"配信に出るマイクの音から、風やエンジンの音を減らします。弱・中・強から選べます。","화면설정에서 상자를 손가락으로 끌어 옮기고 모서리로 크기를 바꿔요.":"画面設定でボックスを指でドラッグして動かし、角をドラッグして大きさを変えられます。","로고·스티커 사진, 고정 문구, 위플랩·투네이션·트윕 같은 후원 위젯(웹 주소)을 방송 화면에 직접 얹어요.":"ロゴやステッカーの写真、固定の文字、Weflab・Toonation・Twipなどの投げ銭ウィジェット（ウェブアドレス）を配信画面に直接載せられます。","지도·시계·채팅·음성자막·배너 같은 방송 화면 요소를 네모칸 하나씩 눌러 켜고 꺼요. 방송 중에도 바로 바뀌어요.":"地図・時計・チャット・音声字幕・バナーなどの配信画面の要素を、マスを一つずつ押してオン・オフします。配信中もすぐに変わります。","채팅 효과·음성자막":"チャット効果・音声字幕","휴대폰 리모컨·카메라 자동 전환":"スマホリモコン・カメラ自動切替"},"T":{"nomadcast 홈":"nomadcastホーム","Language / 언어":"Language / 言語","NomadCast 네오 도쿄 사이버 테마 방송 화면 예시":"NomadCastのネオ東京サイバーテーマの配信画面例","무료 테마":"無料テーマ","베이직":"ベーシック","네오 도쿄 사이버":"ネオ東京サイバー","빈티지 레이서":"ヴィンテージレーサー","스텔스 미니멀":"ステルスミニマル","레트로 픽셀 아케이드":"レトロピクセルアーケード","카본 레이싱 프로":"カーボンレーシングプロ","에코 그린 딜리버리":"エコグリーンデリバリー","코믹 팝아트":"コミックポップアート","SF 메카 스타십":"SFメカスターシップ","베이퍼웨이브 선셋":"ヴェイパーウェイヴサンセット","치비 귀요미":"ちびキュート","방송 탭":"配信タブ","화면설정과 화면 보드":"画面設定と画面ボード","이용권 탭":"利用パスタブ","설정 탭":"設定タブ","헬멧에 단 액션캠과 핸들 거치대의 휴대폰":"ヘルメットに付けたアクションカムとハンドルホルダーのスマホ","카카오로 시작하기":"カカオで始める","LINE 로그인 화면으로 이동해요…":"LINEログイン画面に移動します…","LINE으로 시작하기":"LINEでログイン","LINE 계정":"LINEアカウント","LINE 로그인을 준비하고 있어요. 조금만 기다려 주세요.":"LINEログインを準備しています。もう少しお待ちください。","구글로 시작하기":"Googleで始める","닫기":"閉じる","홈으로":"ホームへ","로그인":"ログイン","로그아웃":"ログアウト","아이디":"ID","비밀번호":"パスワード","예) 제 휴대폰에서 앱이 실행되지 않아요":"例)スマホでアプリが起動しません","잠시 문제가 생겼어요. 다시 시도해 주세요.":"一時的な問題が発生しました。もう一度お試しください。","회원 서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.":"会員サーバーに接続できませんでした。インターネット接続を確認してください。","로그인 중…":"ログイン中…","카카오 계정":"カカオアカウント","구글 계정":"Googleアカウント","평생":"永久","관리자 계정 · 기간 제한 없음":"管理者アカウント · 期間制限なし","이용권이 없어도 무료 테마로 방송할 수 있어요.":"利用パスがなくても無料テーマで配信できます。","결제 완료":"決済完了","입금 대기":"入金待ち","실패":"失敗","취소":"キャンセル","확인 필요":"要確認","접수됨 · 확인 중":"受付済み · 確認中","환불 승인":"返金承認","반려":"却下","환불 완료":"返金完了","기타 (결제를 고르지 않고 문의)":"その他(決済を選ばずにお問い合わせ)","결제 내역이 없어요 (기타 문의)":"決済履歴がありません(その他のお問い合わせ)","환불 사유를 적어 주세요.":"返金理由をご記入ください。","환불 신청이 접수됐어요. 처리 결과는 아래에서 확인할 수 있어요.":"返金申請を受け付けました。処理結果は下で確認できます。","로그인하지 못했어요. 다시 시도해 주세요.":"ログインできませんでした。もう一度お試しください。","아이디를 확인해 주세요.":"IDを確認してください。","비밀번호를 입력해 주세요.":"パスワードを入力してください。","카카오 로그인 화면으로 이동해요…":"カカオのログイン画面に移動します…","구글 로그인 화면으로 이동해요…":"Googleのログイン画面に移動します…","카카오 로그인을 준비하고 있어요. 조금만 기다려 주세요.":"カカオログインを準備しています。もう少しお待ちください。","구글 로그인을 준비하고 있어요. 조금만 기다려 주세요.":"Googleログインを準備しています。もう少しお待ちください。","노마드캐스트 · NomadCast":"ノマドキャスト · NomadCast"},"PAGE":{"title":"NomadCast | 配達ライダー・バイクライダーのためのYouTubeライブ配信アプリ","desc":"走行中や配達中に、スマホからYouTubeでライブ配信。テーマオーバーレイ、配達カウント、GPS地図、ライブチャット、アクションカムに対応し、PCなしでAndroidスマホから直接配信できます。"}};
  if (LANG === 'ja') {
    var mix = function (en, ja) { var o = {}, k; for (k in en) o[k] = en[k]; for (k in ja) o[k] = ja[k]; return o; };
    B = mix(B, JA.B); T = mix(T, JA.T); PAGE = JA.PAGE;
  }
  var SUF = LANG === 'ja' ? '-ja' : '-en';


  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  var ko = /[가-힣]/;
  function hasKo(e) { for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && ko.test(n.nodeValue)) return true; return false; }
  function swapLinks(root) {
    var a = root.querySelectorAll ? root.querySelectorAll('a[href]') : [];
    for (var i = 0; i < a.length; i++) {
      var h = a[i].getAttribute('href');
      var m = /^((?:https:\/\/www\.nomadcast\.app)?\/)(location-terms|terms|privacy)\.html(#.*)?$/.exec(h || '');   // 2026-12-13: absolute links too
      if (m) a[i].setAttribute('href', m[1] + m[2] + SUF + '.html' + (m[3] || ''));
    }
  }
  function textNodes(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    for (var i = 0; i < list.length; i++) {
      n = list[i]; var p = n.parentNode; if (!p || /^(SCRIPT|STYLE)$/.test(p.nodeName)) continue;
      var s = norm(n.nodeValue); if (!s || !ko.test(s)) continue;
      var t = T[s] !== undefined ? T[s] : (B[s] !== undefined && B[s].indexOf('<') < 0 ? B[s] : null);
      if (t !== null) n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), t);
    }
  }
  function translate(root) {
    var els = root.querySelectorAll('*'), cand = [];
    for (var i = 0; i < els.length; i++) { var e = els[i]; if (!/^(SCRIPT|STYLE)$/.test(e.tagName) && hasKo(e)) cand.push(e); }
    for (var j = 0; j < cand.length; j++) {
      var el = cand[j]; if (!el.isConnected) continue;
      var key = norm(el.innerHTML);
      if (B[key] !== undefined) el.innerHTML = B[key];
    }
    var at = Array.prototype.slice.call(root.querySelectorAll('[alt],[aria-label],[title],[placeholder]')); if (root.nodeType === 1 && root !== document.body) at.push(root); var names = ['alt', 'aria-label', 'title', 'placeholder'];
    for (var k = 0; k < at.length; k++) for (var q = 0; q < names.length; q++) {
      var v = at[k].getAttribute(names[q]); if (!v || !ko.test(v)) continue;
      var tv = T[norm(v)] || B[norm(v)]; if (tv && tv.indexOf('<') < 0) at[k].setAttribute(names[q], tv);
    }
    textNodes(root); swapLinks(root);
  }
  function applyEn() {
    document.documentElement.lang = LANG;
    if (/index|^\/$/.test(location.pathname) || location.pathname === '/') {
      document.title = PAGE.title;
      var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', PAGE.desc);
    } else if (/delete-account/.test(location.pathname)) document.title = LANG === 'ja' ? 'NomadCast アカウントとデータの削除' : 'NomadCast account and data deletion';
    else if (/account/.test(location.pathname)) document.title = LANG === 'ja' ? 'NomadCast アカウント' : 'NomadCast account';
    translate(document.body);
    if (LANG === 'ja') { var fa = document.querySelector('footer a[href="/account.html"]'); if (fa && !document.getElementById('lnkTokusho')) { var tk = document.createElement('a'); tk.id = 'lnkTokusho'; tk.href = '/tokushoho.html'; tk.textContent = '特定商取引法に基づく表記'; fa.parentNode.insertBefore(tk, fa.nextSibling); fa.parentNode.insertBefore(document.createTextNode(' · '), tk); } }
    // strings that page scripts write later (login state, messages)
    var busy = false;
    new MutationObserver(function (ms) {
      if (busy) return; busy = true;
      try { for (var i = 0; i < ms.length; i++) { var t = ms[i].target; var r = t.nodeType === 3 ? t.parentNode : t; if (r && r.nodeType === 1) translate(r); } } finally { busy = false; }
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'placeholder'] });
  }
  function switcher() {
    var box = document.createElement('div'); box.className = 'langsw'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Language / 언어');
    [['ko', '한국어'], ['en', 'English'], ['ja', '日本語']].forEach(function (x) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = x[1]; b.setAttribute('lang', x[0]);
      b.setAttribute('aria-pressed', LANG === x[0] ? 'true' : 'false');
      b.addEventListener('click', function () { if (LANG === x[0]) return; try { localStorage.setItem(KEY, x[0]); } catch (e) {} if (HOME) location.href = (x[0] === 'ko' ? '/' : '/' + x[0] + '/') + location.hash; else location.reload(); });
      box.appendChild(b);
    });
    var slot = document.querySelector('[data-langsw]');
    if (slot) slot.appendChild(box);
    else { box.style.cssText = 'position:fixed;top:10px;right:10px;z-index:50;background:rgba(10,14,24,.85);color:#fff'; document.body.appendChild(box); }
  }
  function css() {
    if (document.getElementById('langswCss')) return;
    var s = document.createElement('style'); s.id = 'langswCss';
    s.textContent = '.langsw{display:inline-flex;gap:2px;padding:3px;border-radius:999px;border:1px solid rgba(255,255,255,.18);font-size:12.5px;font-weight:800;line-height:1;vertical-align:middle}' +
      '.langsw button{background:none;border:0;color:inherit;opacity:.6;padding:6px 9px;border-radius:999px;cursor:pointer;font:inherit}' +
      ".langsw button[aria-pressed='true']{opacity:1;background:rgba(255,255,255,.16)}" +
      "@media (max-width:560px){.langsw{font-size:11.5px}.langsw button{padding:5px 7px}}html[lang='en'] .nav li a,html[lang='ja'] .nav li a{padding:8px 8px}html[lang='en'] .nav .wrap,html[lang='ja'] .nav .wrap{gap:14px}html[lang='ja'],html[lang='ja'] *{word-break:normal !important;line-break:strict}.langsw button,html[lang='ja'] .nav a,html[lang='ja'] .btn{white-space:nowrap}html[lang='ja'] h1{word-break:keep-all !important;overflow-wrap:anywhere}html[lang='ja'] .nav li a{padding:8px 5px}html[lang='ja'] .langsw button{padding:6px 7px}";
    document.head.appendChild(s);
  }
  if (window.__NC_GEN) { window.__NC_GEN = { translate: translate, B: B, T: T, PAGE: PAGE, LANG: LANG }; return; }
  function boot() { css(); switcher(); if (LANG !== 'ko') applyEn(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.NC_LANG = LANG;
})();
