/* NomadCast homepage: Korean / English switch (2026-12-12).
 * The pages are written in Korean. When English is chosen, blocks of text are swapped from the table below
 * (key = the Korean innerHTML of the block, whitespace collapsed). Choice is kept in localStorage 'nc.lang';
 * first visit follows the browser language (ko -> Korean, anything else -> English). */
(function () {
  'use strict';
  var KEY = 'nc.lang';
  function pick() {
    try { var s = localStorage.getItem(KEY); if (s === 'ko' || s === 'en') return s; } catch (e) {}
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || 'ko';
    return /^ko/i.test(l) ? 'ko' : 'en';
  }
  var LANG = pick();

  // ---- blocks (innerHTML) ----
  var B = {
    // header / nav
    '기능': 'Features', '테마': 'Themes', '사용법': 'How to', '이용권': 'Pass', '환불 신청': 'Refunds', '회원관리': 'Members', '로그인': 'Log in',
    '▶ Google Play 입점 대기 중': '▶ Soon on Google Play', '▶ 유튜브': '▶ YouTube', '홈': 'Home',
    // hero
    '<span class="dot"></span>안드로이드 앱 · <b>Google Play 입점 대기 중</b>': '<span class="dot"></span>Android app · <b>Coming soon to Google Play</b>',
    '휴대폰 하나로,<br><span class="grad">달리는 길이 라이브</span>가 된다.': 'With just your phone,<br><span class="grad">every ride goes live.</span>',
    'NomadCast는 라이더·배달 라이더를 위한 유튜브 라이브 앱이에요. 카메라 영상 위에 테마, 지도, 배달 카운트, 시계·날씨를 얹어 PC 없이 바로 송출해요.': 'NomadCast is a YouTube live streaming app for riders and delivery riders. It puts themes, a map, a delivery counter, the clock and the weather on top of your camera video and streams it straight from your phone, no PC needed.',
    'Google Play 스토어 입점 대기 중<small>곧 Google Play에서 만나요</small>': 'Coming soon to Google Play<small>See you on Google Play soon</small>',
    '기능 한눈에 보기': 'See all features',
    '실제 앱 방송 화면 · 배경 도로 사진은 AI(제미나이)로 만든 예시': 'Real app stream screen · the road photo in the background is an AI (Gemini) example',
    'PC 없이': 'No PC', '휴대폰에서 유튜브로 바로 송출': 'Stream from your phone straight to YouTube',
    '12가지': '12', '방송 테마 (무료 1 + 이용권 11)': 'stream themes (1 free + 11 with a pass)',
    '5개 탭': '5 tabs', '방송·클립·이용권·AI 상담·설정': 'Live · Clips · Pass · AI help · Settings',
    '하루 10번': '10 a day', '회원별 AI 상담': 'AI help questions per member',
    // how it works
    '영상이 들어가서, 방송이 되어 나오기까지': 'From camera to live stream',
    '카메라 영상과 테마를 휴대폰 안에서 합쳐서 유튜브로 보내요. 시청자 채팅은 다시 앱으로 들어와요.': 'Your phone combines the camera video and the theme and sends it to YouTube. Viewer chat comes back into the app.',
    '📷 카메라': '📷 Camera',
    '휴대폰 뒷면 카메라, 또는 와이파이로 연결한 액션캠(DJI·인스타360·고프로)': 'Your phone\'s rear camera, or an action cam connected over Wi-Fi (DJI, Insta360, GoPro)',
    '📱 NomadCast 앱': '📱 NomadCast app', '영상 위에 오버레이를 합쳐요': 'Adds the overlay on top of the video',
    '테마 테두리·캐릭터': 'Theme frame and character', 'GPS 지도·총 주행 거리': 'GPS map and total distance',
    '배달 카운트·응원 배너·자막': 'Delivery counter, banner and captions', '시계·날씨·시청자 수': 'Clock, weather and viewer count',
    '▶ YouTube 라이브': '▶ YouTube Live',
    '스트림 키 하나로 내 채널에 송출. 앱을 나가거나 화면을 꺼도 방송은 계속돼요.': 'Streams to your channel with your stream key. The stream keeps going even if you leave the app or turn off the screen.',
    '💬 시청자 채팅 → 앱의 방송 탭과 방송 화면 💬 버튼으로 바로 확인': '💬 Viewer chat → see it right away in the Live tab and with the 💬 button on the stream screen',
    // features
    '라이브에 필요한 것만, 한 앱에': 'Everything you need to go live, in one app',
    'NomadCast의 모든 기능을 한눈에 볼 수 있어요.': 'All NomadCast features at a glance.',
    '휴대폰 직접 송출': 'Stream from your phone',
    'PC·OBS 없이 유튜브로 바로. 백그라운드에서도 방송이 이어지고, 끊기면 10분까지 자동 재연결해요.': 'Straight to YouTube without a PC or OBS. The stream keeps running in the background and reconnects automatically for up to 10 minutes if it drops.',
    '방송 테마 12종': '12 stream themes',
    '테두리, 상자, 시계 모양, 캐릭터가 한 세트. 화면 보드의 테마 칸에서 미리보기 후 바로 적용해요.': 'Frame, boxes, clock style and character come as one set. Preview them in the Theme tile of the screen board and apply right away.',
    '배달 카운트': 'Delivery counter',
    '목표 건수 진행 막대. 방송 화면 버튼, 블루투스 이어폰·인터콤 버튼, “배달 완료” 말 한마디로 +1. 배달 완료 효과음도 나와요.': 'A progress bar toward your delivery goal. Add +1 with the on-screen button, a Bluetooth earphone or intercom button, or by saying “delivery done”. A sound effect plays too.',
    'GPS 지도·주행 거리': 'GPS map and distance',
    '내 위치를 가운데 둔 지도와 지나온 경로, 총 주행 km. 지도 확대 1~9단계.': 'A map centered on you with the route you rode and the total km. Zoom levels 1 to 9.',
    '실시간 채팅': 'Live chat',
    '유튜브 계정을 연결하면 내 방송의 채팅과 시청자 수가 앱에 떠요(유튜브 공식 API). 일부 공개 방송도 자동으로 연결돼요.': 'Connect your YouTube account and your stream\'s chat and viewer count show up in the app (official YouTube API). Unlisted streams connect automatically too.',
    '액션캠 연결': 'Action cam',
    '휴대폰 핫스팟에 액션캠을 연결하면 그 영상으로 방송해요. 별도 서버가 필요 없어요.': 'Connect an action cam to your phone\'s hotspot and stream its video. No extra server needed.',
    '화면전환 모드': 'Privacy screen',
    '주소·개인정보가 보일 때 버튼 하나로 화면을 내 사진으로 바꿔 가려요.': 'When an address or personal info could show, one button covers the screen with your own picture.',
    '발열·배터리 관리': 'Heat and battery care',
    '발열 우선·균형·화질 우선 모드, 방송 중 화면 자동 끄기, 움직이지 않는 정지 테마로 폰이 덜 뜨거워요.': 'Cool, balanced and quality modes, automatic screen-off while live, and still (non-animated) themes keep your phone cooler.',
    '카메라 줌': 'Camera zoom',
    '광각부터 2배까지 슬라이더로, 방송 중에도 ±10% 버튼으로 조절해요.': 'From wide angle to 2x with a slider, and ±10% buttons while live.',
    '화면 보드': 'Screen board',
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
    'AI 상담': 'AI help',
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
    '고객센터 문의 기록 (회원과의 연결을 끊고 소비자 불만 처리 기록으로 3년 보관한 뒤 삭제)': 'Support inquiry history (detached from you and kept 3 years as a consumer complaint record, then deleted)',
    '앱 사용법, 방송 설정, 발열 문제를 AI에게 물어봐요. 회원마다 하루 10번, 대화는 계정에 저장돼요.': 'Ask the AI about using the app, stream settings or heat problems. 10 questions a day per member, and chats are saved to your account.',
    '자동 업데이트': 'Automatic updates',
    '새 버전은 Google Play에서 자동으로 업데이트돼요. 설정과 로그인은 그대로 남아요.': 'New versions update automatically through Google Play. Your settings and sign-in stay as they are.',
    // themes
    '오늘 방송 분위기는 어떤 테마로?': 'Which theme fits today\'s ride?',
    '아래는 모두 실제 앱 화면이에요. 무료 테마는 시계·날씨만, 이용권이 있으면 지도·배달 카운트·배너와 음성인식·블루투스 카운트·화면전환 모드까지 쓸 수 있어요.': 'These are all real app screens. The free theme shows the clock and weather only. With a pass you also get the map, delivery counter, banner, voice commands, Bluetooth counting and the privacy screen.',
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
    '16:9 가로와 9:16 세로(쇼츠형) 방송 모두 지원해요. 테마는 움직이지 않는 그림이라 휴대폰 발열이 적어요.': 'Both 16:9 landscape and 9:16 portrait (Shorts-style) streams are supported. Themes are still images, so they keep your phone cooler.',
    // app screens
    '앱은 이렇게 생겼어요': 'What the app looks like',
    '아래 탭 5개와 화면설정으로 모든 걸 해요. 밝은 화면·어두운 화면 둘 다 지원해요.': 'Everything happens in the 5 bottom tabs and screen settings. Light and dark mode are both supported.',
    '방송': 'Live',
    '방송 시작, 화면설정, 오늘 받은 반응, 채팅, 배달 카운트, 주행 거리': 'Start stream, screen settings, today\'s reactions, chat, delivery counter, distance',
    '화면설정 · 화면 보드': 'Screen settings · Screen board',
    '테마, 방송 화면 요소 켜고 끄기, 끌어서 배치, 내 사진·후원 알림, 채팅 읽어주기': 'Themes, turning stream elements on and off, drag to arrange, your pictures and donation alerts, chat read-aloud',
    '남은 기간 확인 · 이용권 구매 (준비 중)': 'Check remaining days · buy a pass (coming soon)',
    '궁금한 걸 바로 물어보는 상담 창': 'Ask anything, right away',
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
    '<code>방송 › 화면설정 › 화면 보드 › 테마</code>에서 미리보기를 보고 적용해요. 배달 목표 건수는 방송 탭에서 정해요.': 'Preview and apply it in <code>Live › Screen settings › Screen board › Theme</code>. Set your delivery goal in the Live tab.',
    '방송 시작': 'Start stream',
    '<code>방송 › 방송 시작</code>을 누르면 카메라·GPS가 켜지고 유튜브로 나가요.': 'Tap <code>Live › Start stream</code> and the camera and GPS turn on and you\'re live on YouTube.',
    '⚠️ 유튜브 스튜디오에서 방송 공개 범위를 <b>공개</b>로 해 주세요. <b>비공개</b> 방송은 유튜브가 채팅을 막아서 앱에 채팅이 나오지 않아요.': '⚠️ Set your stream visibility to <b>Public</b>. YouTube blocks chat on <b>Private</b> streams, so chat won\'t show in the app.',
    // action cam
    '헬멧 액션캠 영상으로 방송하기': 'Stream from a helmet action cam',
    '휴대폰이 받는 쪽이 돼요. 액션캠 앱에서 아래 주소로 라이브를 보내면 NomadCast가 테마를 얹어 유튜브로 내보내요.': 'Your phone becomes the receiver. Send the live video from your action cam app to the address below, and NomadCast adds the theme and streams it to YouTube.',
    '휴대폰 핫스팟 켜고 액션캠을 연결': 'Turn on your phone\'s hotspot and connect the action cam',
    '<code class="mono">설정 › 카메라 연결 › 액션캠</code>에서 주소 복사': 'Copy the address in <code class="mono">Settings › Camera › Action cam</code>',
    'rtmp://(휴대폰 IP):1935/live/(연결 키)': 'rtmp://(phone IP):1935/live/(connection key)',
    'DJI Mimo · Insta360 · GoPro Quik 앱의 라이브(RTMP) 메뉴에 붙여 넣기': 'Paste it into the Live (RTMP) menu of the DJI Mimo, Insta360 or GoPro Quik app',
    '“연결 시험”으로 영상이 들어오는지 확인 후 방송 시작': 'Check the video comes in with “Test connection”, then start streaming',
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
    '무료 테마 (시계·날씨)': 'Free theme (clock and weather)', '방송 시작 전 광고': 'An ad before each stream', 'AI 상담 하루 10번': 'AI help 10 times a day',
    '1개월': '1 month', '30일 동안 모든 기능': 'All features for 30 days', '테마 11종 전부': 'All 11 themes',
    '지도·배달 카운트·배너': 'Map, delivery counter, banner', '음성인식·블루투스 카운트·화면전환 모드': 'Voice commands, Bluetooth counting, privacy screen', '방송 전 광고 없음': 'No ads before streams',
    '3개월': '3 months', '월 8,300원꼴 · 4,800원 절약 (약 16% 할인)': 'About 8,300 KRW a month · save 4,800 KRW (about 16% off)',
    '1개월 이용권과 같은 혜택': 'Same benefits as the 1-month pass', '추천': 'Best', '6개월': '6 months',
    '월 7,483원꼴 · 14,500원 절약 (약 24% 할인)': 'About 7,483 KRW a month · save 14,500 KRW (about 24% off)',
    '위 가격은 예정 가격이에요. 결제가 열리면 앱과 이 페이지에서 안내해 드릴게요.': 'Prices above are planned prices. We\'ll let you know in the app and on this page when purchases open. Prices on Google Play may differ by country.',
    '이용권 구매는 준비 중이에요': 'Pass purchases are coming soon',
    '지금은 구매할 수 없어요. 무료 테마로 먼저 방송해 보세요.': 'You can\'t buy a pass yet. Try streaming with the free theme first.',
    '· 모든 금액은 부가세 포함이에요. 이용권은 한 번 결제하는 상품이며 자동으로 갱신되거나 결제되지 않아요. 남은 기간이 있을 때 새로 구매하면 남은 기간 뒤로 이어서 늘어나요.': '· All prices include VAT. A pass is a one-time purchase and never renews or charges automatically. If you buy a new pass while time remains, it is added after the remaining period.',
    '· <b>환불 규정</b>: 결제 후 7일 이내에 이용권 전용 기능을 쓰지 않았다면 전액, 썼다면 이용한 일수만큼만 빼고 환불돼요. 7일이 지나면 이용한 일수와 남은 기간 요금의 10%를 빼고 환불해요. 신청을 확인한 날부터 3영업일 이내에 결제한 수단으로 환불해요.': '· <b>Refunds</b>: within 7 days of payment you get a full refund if you haven\'t used pass features, or a refund minus the days used if you have. After 7 days, the days used and 10% of the remaining period\'s fee are deducted. Refunds are made to the original payment method within 3 business days after we confirm the request.',
    '· 환불 신청·결제 문의: <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a> · 회사 사정으로 서비스를 끝내는 경우 남은 기간 요금에 10%를 더해 환불해요. 자세한 기준은 <a href="/terms.html#refund">이용약관 제5조</a>에 있어요.': '· Refund requests and payment questions: <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a> · If we end the service for our own reasons, we refund the remaining period\'s fee plus 10%. See <a href="/terms-en.html#refund">Article 5 of the Terms</a> for details.',
    '· 만 18세 미만은 가입할 수 없어요(앱에 들어 있는 AI 상담 서비스의 이용 조건이 만 18세 이상이에요). 미성년자가 법정대리인 동의 없이 결제한 경우 본인 또는 법정대리인이 취소할 수 있어요.': '· You must be 18 or older to sign up (the AI help service in the app may only be used by people 18 or older). If a minor pays without a legal guardian\'s consent, the minor or the guardian can cancel the payment.',
    '· 주행 중에는 휴대폰을 조작하지 마세요. 도로교통법 등 관련 법령을 지켜 주세요. 주행 중 사고와 방송 내용, 유튜브 등 방송 플랫폼 이용에 대한 책임은 이용자에게 있어요.': '· Don\'t operate your phone while riding, and follow traffic laws. You are responsible for accidents while riding, your stream content and your use of YouTube and other platforms.',
    '· 방송 중 카메라·마이크 정보는 휴대폰 안에서만 쓰이며 회사 서버로 보내지 않아요. 위치(GPS)는 날씨·지도 표시와, 직접 켠 PC 오버레이 연결에만 쓰이고 서버에 저장하지 않아요. 자세한 내용은 <a href="/terms.html">이용약관</a>과 <a href="/privacy.html">개인정보처리방침</a>에서 볼 수 있어요.': '· Camera and microphone data is used only on your phone and never sent to our server. Location (GPS) is used only for the weather and map display and for a PC overlay connection you turn on yourself, and is not stored on the server. See the <a href="/terms-en.html">Terms of Service</a> and <a href="/privacy-en.html">Privacy Policy</a> for details.',
    '· 사업자 정보(상호·대표자·사업자등록번호·통신판매업 신고번호·주소)는 결제 오픈 때 이곳에 함께 공개해요.': '· Business information (company name, representative, business registration number, mail-order business number and address) will be published here when payments open.',
    // AI
    '모르는 건 노마드 AI 상담원에게': 'Ask Noma, the AI helper',
    '앱 설명서를 다 읽은 AI가 메뉴 이름 그대로 알려줘요.': 'An AI that has read the whole app guide answers using the exact menu names.',
    '· 회원마다, 매일 밤 12시에 다시 채워져요': '· per member, refilled every night at midnight (KST)',
    '대화 저장': 'Saved chats', '· 다시 로그인해도 이어서 볼 수 있어요': '· continue where you left off after signing in again',
    '빠른 질문': 'Quick questions', '· 처음 방송 준비, 채팅 안 나옴, 액션캠 연결, 발열': '· first stream setup, chat not showing, action cam, heat',
    '주의': 'Note', '· AI 답은 틀릴 수 있고, 스트림 키·비밀번호는 입력하지 마세요': '· AI answers can be wrong. Never type your stream key or passwords.',
    '일부공개로 방송하는데 채팅은 어떻게 봐요?': 'I stream as Unlisted. How do I see chat?',
    '유튜브 계정을 연결해 두면 일부 공개 방송도 자동으로 찾아 채팅을 보여 줘요. 그래도 안 나오면 방송 탭 실시간 채팅 아래 “채팅이 안 나오면”의 “방송 링크로 연결” 칸에 라이브 공유 링크를 붙여 넣어 주세요.': 'With your YouTube account connected, unlisted streams are found automatically too. If chat still doesn\'t show, paste the stream\'s share link into “Connect with stream link” under live chat in the Live tab.',
    // download
    '앱 받기': 'Get the app',
    'NomadCast는 지금 <b>Google Play 스토어 입점을 기다리고 있어요.</b> 출시되면 Google Play에서 ‘노마드캐스트’를 검색해 설치할 수 있어요. 안드로이드 7.0 이상 휴대폰용이라 아이폰과 PC에는 설치할 수 없어요.': 'NomadCast is <b>coming soon to Google Play.</b> Once it\'s released, search for “NomadCast” on Google Play to install it. It\'s for Android 7.0 or later phones, so it can\'t be installed on iPhone or PC.',
    'Google Play 스토어 입점 대기 중<small>곧 만나요</small>': 'Coming soon to Google Play<small>See you soon</small>',
    'Google Play 열기': 'Open Google Play', '안드로이드 휴대폰에서 <em>Play 스토어</em> 앱을 열어요.': 'Open the <em>Play Store</em> app on your Android phone.',
    '검색하기': 'Search', '검색창에 <em>노마드캐스트</em> 또는 <em>NomadCast</em>를 입력해요.': 'Type <em>NomadCast</em> in the search bar.',
    '설치하기': 'Install', '<em>설치</em> 버튼을 누르면 끝이에요. 새 버전도 Google Play에서 자동으로 받아져요.': 'Tap <em>Install</em> and you\'re done. New versions also arrive automatically through Google Play.',
    '앱을 열고 카카오 또는 구글 계정으로 로그인해요.': 'Open the app and sign in with your Kakao or Google account.',
    // faq
    '자주 묻는 질문': 'FAQ',
    '앱은 어디서 받나요?': 'Where do I get the app?',
    '<b>Google Play 스토어</b>에서 받을 수 있어요. 지금은 입점을 기다리는 중이라, 출시되면 ‘노마드캐스트’를 검색해 설치해 주세요. 카카오나 구글 계정으로 바로 로그인할 수 있어요.': 'From the <b>Google Play Store</b>. It\'s coming soon, so once it\'s released, search for “NomadCast” and install it. You can sign in right away with a Kakao or Google account.',
    'PC나 OBS가 꼭 있어야 하나요?': 'Do I need a PC or OBS?',
    '아니요. 휴대폰 하나로 카메라 영상과 테마를 합쳐 유튜브로 바로 보내요.': 'No. Your phone alone combines the camera video and theme and sends it straight to YouTube.',
    '아이폰도 되나요?': 'Does it work on iPhone?', '지금은 안드로이드 앱만 만들고 있어요.': 'For now, we only make the Android app.',
    '채팅이 안 나와요.': 'Chat doesn\'t show up.',
    '설정 › 유튜브 설정 STEP 1에서 유튜브 계정이 연결돼 있는지, 유튜브 스튜디오에서 실시간 채팅이 켜져 있는지 확인해 주세요. 채팅은 유튜브 공식 API로 읽어서 10초쯤 늦게 나올 수 있어요.': 'Check that your YouTube account is connected in Settings › YouTube settings STEP 1 and that live chat is turned on in YouTube Studio. Chat is read with the official YouTube API, so it can appear about 10 seconds late.',
    '휴대폰이 너무 뜨거워져요.': 'My phone gets too hot.',
    '설정 › 발열·화질에서 “발열 우선”을 고르고, 방송 중 화면 자동 끄기를 켜 주세요. 직사광선 아래 거치대는 피하는 게 좋아요.': 'Choose “Cool” in Settings › Heat and quality and turn on auto screen-off while live. Avoid mounting the phone in direct sunlight.',
    '운전 중에 조작해도 되나요?': 'Can I use the app while riding?',
    '안 돼요. 주행 중에는 휴대폰을 만지지 말고, 배달 카운트는 블루투스 버튼이나 “배달 완료” 음성으로 해 주세요(이용권 기능). 설정은 꼭 멈춘 상태에서 해 주세요.': 'No. Don\'t touch your phone while riding. Count deliveries with a Bluetooth button or by saying “delivery done” (pass feature). Always change settings while stopped.',
    '이용권 없이도 방송할 수 있나요?': 'Can I stream without a pass?',
    '네. 무료 테마(시계·날씨)로 방송할 수 있고, 방송 시작 전에 광고가 한 번 나와요. 음성인식·블루투스 카운트·화면전환 모드·배달 완료 효과·배너 문구는 이용권 전용이에요.': 'Yes. You can stream with the free theme (clock and weather), and one ad plays before the stream starts. Voice commands, Bluetooth counting, the privacy screen, delivery effects and banner text need a pass.',
    '새 버전은 어떻게 받나요?': 'How do I get new versions?',
    'Google Play에서 설치하면 새 버전도 Google Play에서 업데이트돼요. 설정과 로그인은 그대로 남아요.': 'If you install from Google Play, new versions are updated through Google Play. Your settings and sign-in stay as they are.',
    '방송 화면의 상자 위치를 바꾸고 싶어요.': 'How do I move boxes on the stream screen?',
    '방송 탭 › 화면설정을 열고 상자를 눌러 끌면 옮겨지고, 노란 점을 끌면 크기가 바뀌어요. 켜고 끄기는 오른쪽 위 ‘화면 보드’에서 해요. 방송 중에도 바꿀 수 있어요.': 'Open Live tab › Screen settings, then press and drag a box to move it, or drag the yellow dots to resize. Turn elements on and off in the “Screen board” at the top right. You can change them while live too.',
    // footer / login modal
    '<b style="color:var(--text)">NomadCast</b> · 노마드캐스트<br><a href="/terms.html">이용약관</a> · <a href="/privacy.html">개인정보처리방침</a> · <a href="/account.html">회원 · 환불</a><br>문의 <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a>': '<b style="color:var(--text)">NomadCast</b><br><a href="/terms-en.html">Terms of Service</a> · <a href="/privacy-en.html">Privacy Policy</a> · <a href="/account.html">Account · Refunds</a><br>Contact <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a>',
    '유튜브 @노마드캐스트': 'YouTube @노마드캐스트',
    'NomadCast 앱에서 쓰는 카카오 또는 구글 계정으로 로그인하세요. 처음이면 바로 가입돼요.': 'Sign in with the Kakao or Google account you use in the NomadCast app. If it\'s your first time, your account is created right away.',
    '로그인하면 <a href="/terms.html" target="_blank" rel="noopener">이용약관</a>과 <a href="/privacy.html" target="_blank" rel="noopener">개인정보처리방침</a>에 동의하는 것으로 봐요.<br><a href="/account.html#admin" id="lgAdmin">관리자 로그인</a>': 'By signing in, you agree to the <a href="/terms-en.html" target="_blank" rel="noopener">Terms of Service</a> and <a href="/privacy-en.html" target="_blank" rel="noopener">Privacy Policy</a>.<br><a href="/account.html#admin" id="lgAdmin">Admin login</a>',
    // account.html
    '지금은 회원 서버에 연결할 수 없어요. 잠시 뒤에 다시 시도해 주세요.': 'We can\'t reach the member server right now. Please try again in a moment.',
    'NomadCast 앱에서 쓰는 카카오 또는 구글 계정으로 로그인하면 내 이용권과 결제·환불 내역을 볼 수 있어요. 처음이면 바로 가입돼요.': 'Sign in with the Kakao or Google account you use in the NomadCast app to see your pass and payment and refund history. If it\'s your first time, your account is created right away.',
    '시작하면 <a href="/terms.html" target="_blank" rel="noopener">이용약관</a>과 <a href="/privacy.html" target="_blank" rel="noopener">개인정보처리방침</a>에 동의하는 것으로 봐요. 만 16세 이상만 쓸 수 있어요.': 'By continuing, you agree to the <a href="/terms-en.html" target="_blank" rel="noopener">Terms of Service</a> and <a href="/privacy-en.html" target="_blank" rel="noopener">Privacy Policy</a>. You must be 16 or older.',
    '관리자 로그인': 'Admin login', '관리자 아이디': 'Admin ID', '인증 코드 (6자리)': 'Verification code (6 digits)', '인증 앱에 보이는 6자리 숫자': '6-digit code from your authenticator app', '비밀번호': 'Password', '돌아가기': 'Back',
    '회원님': 'Member', '로그아웃': 'Log out', '없음': 'None', '남은 기간': 'Remaining',
    '이용권 구매': 'Buy a pass',
    '지금은 구매할 수 없어요. 준비가 끝나면 앱의 이용권 탭에서 Google Play 결제로 구매할 수 있어요. 그동안 무료 테마로 방송할 수 있어요.': 'You can\'t buy a pass yet. When ready, you\'ll be able to buy one in the app\'s Pass tab with Google Play billing. Meanwhile, you can stream with the free theme.',
    '결제하기': 'Pay', '관리자 계정은 평생 이용권이라 구매할 필요가 없어요.': 'Admin accounts have a lifetime pass and don\'t need to buy one.',
    '앱에 적용하기': 'Apply it in the app',
    'NomadCast 앱에서 같은 아이디로 로그인한 뒤, 이용권 탭의 <b>이용권 새로고침</b>을 누르면 바로 적용돼요.': 'Sign in to the NomadCast app with the same account and tap <b>Refresh pass</b> in the Pass tab to apply it right away.',
    '결제 내역': 'Payment history', '결제 내역이 없어요.': 'No payments yet.',
    '환불 기준은 <a href="/terms.html#refund" target="_blank" rel="noopener">이용약관 제5조</a>를 따라요. 신청하면 운영자가 확인하고 3영업일 안에 처리해요.': 'Refunds follow <a href="/terms-en.html#refund" target="_blank" rel="noopener">Article 5 of the Terms</a>. We review each request and process it within 3 business days.',
    '환불할 결제': 'Payment to refund', '환불 사유': 'Reason for refund', '환불 신청하기': 'Request refund', '내 환불 신청': 'My refund requests',
    '신청 내역이 없어요.': 'No requests yet.', '관리자': 'Admin', '회원관리 열기': 'Open member admin',
    '<a href="/terms.html" target="_blank" rel="noopener">이용약관</a> · <a href="/terms.html#refund" target="_blank" rel="noopener">환불 규정</a> · <a href="/privacy.html" target="_blank" rel="noopener">개인정보처리방침</a><br> 결제·환불 문의 <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a>': '<a href="/terms-en.html" target="_blank" rel="noopener">Terms of Service</a> · <a href="/terms-en.html#refund" target="_blank" rel="noopener">Refund policy</a> · <a href="/privacy-en.html" target="_blank" rel="noopener">Privacy Policy</a><br> Payment and refund questions <a href="mailto:cocoricoda7750@gmail.com">cocoricoda7750@gmail.com</a>',
    // delete-account.html
    'NomadCast 계정·데이터 삭제 요청': 'NomadCast account and data deletion',
    '이 페이지는 <b>NomadCast(노마드캐스트)</b> 앱 회원이 계정과 개인정보 삭제를 요청하는 방법을 안내합니다. 앱 개발·운영: 이태화 (NomadCast). 앱을 이미 지운 경우에도 아래 방법으로 삭제를 요청할 수 있습니다.': 'This page explains how members of the <b>NomadCast</b> app can request deletion of their account and personal data. Developer and operator: Lee Tae-hwa (이태화), NomadCast. You can request deletion as below even if you have already removed the app.',
    '방법 1. 앱에서 바로 삭제 (앱이 설치되어 있을 때)': 'Option 1. Delete in the app (if the app is installed)',
    '앱 실행 &gt; <b>설정</b> 탭 &gt; <b>내 계정</b> &gt; <b>회원 탈퇴</b>를 누르면 계정과 관련 데이터가 즉시 삭제됩니다.': 'Open the app &gt; <b>Settings</b> tab &gt; <b>My account</b> &gt; <b>Delete account</b>. Your account and related data are deleted immediately.',
    '방법 2. 이메일로 삭제 요청 (앱을 지웠거나 로그인할 수 없을 때)': 'Option 2. Request by email (if you removed the app or can\'t sign in)',
    '제목에 <b>[NomadCast 계정 삭제 요청]</b>이라고 쓰고, 본문에 아래 내용을 적어 보내 주세요.': 'Use the subject <b>[NomadCast account deletion request]</b> and include the following in the message.',
    '가입할 때 쓴 로그인 방식 (카카오 또는 구글)': 'The sign-in method you used (Kakao or Google)',
    '가입한 계정의 이름(닉네임)과 이메일 (본인 확인용)': 'The name (nickname) and email of the account (to verify it\'s you)',
    '본인 확인 후 <b>영업일 기준 7일 안에</b> 삭제하고, 처리 결과를 이메일로 알려 드립니다. 본인 확인을 위해 추가 정보를 여쭐 수 있습니다.': 'After verifying your identity, we delete the data <b>within 7 business days</b> and email you the result. We may ask for more information to verify it\'s you.',
    '삭제되는 데이터': 'Data that is deleted',
    '회원 계정 정보: 계정 고유번호, 이름(닉네임), 이메일': 'Account information: account ID, name (nickname), email',
    '남은 이용권 (탈퇴하면 사라지므로 환불을 원하면 탈퇴 전에 신청해 주세요)': 'Any remaining pass (it is lost when you delete your account, so request a refund first if you want one)',
    'AI 상담 대화 기록과 이용 횟수': 'AI help chat history and usage count', '유튜브 계정 연결 정보(연결 권한·채널 이름). Google에도 권한 취소를 요청해요.': 'YouTube connection (permission and channel name). We also ask Google to revoke the permission.',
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
    '방송 탭': 'Live tab', '화면설정과 화면 보드': 'Screen settings and screen board', '이용권 탭': 'Pass tab', 'AI 상담 탭': 'AI help tab', '설정 탭': 'Settings tab',
    '헬멧에 단 액션캠과 핸들 거치대의 휴대폰': 'An action cam on a helmet and a phone on a handlebar mount', 'AI 상담 화면': 'AI help screen',
    '카카오로 시작하기': 'Continue with Kakao', '구글로 시작하기': 'Continue with Google', '닫기': 'Close', '홈으로': 'Home',
    '로그인': 'Log in', '로그아웃': 'Log out', '아이디': 'ID', '비밀번호': 'Password',
    '예) 제 휴대폰에서 앱이 실행되지 않아요': 'e.g. The app doesn\'t open on my phone',
    '잠시 문제가 생겼어요. 다시 시도해 주세요.': 'Something went wrong. Please try again.',
    '회원 서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.': 'Couldn\'t reach the member server. Please check your internet connection.',
    '로그인 중…': 'Signing in…', '카카오 계정': 'Kakao account', '구글 계정': 'Google account', '평생': 'Lifetime',
    '관리자 계정 · 기간 제한 없음': 'Admin account · no time limit', '이용권이 없어도 무료 테마로 방송할 수 있어요.': 'You can stream with the free theme without a pass.',
    '결제 완료': 'Paid', '입금 대기': 'Awaiting deposit', '실패': 'Failed', '취소': 'Canceled', '확인 필요': 'Needs review',
    '접수됨 · 확인 중': 'Received · under review', '환불 승인': 'Refund approved', '반려': 'Declined', '환불 완료': 'Refunded',
    '기타 (결제를 고르지 않고 문의)': 'Other (question without a payment)', '결제 내역이 없어요 (기타 문의)': 'No payments (other question)',
    '환불 사유를 적어 주세요.': 'Please write the reason for the refund.',
    '환불 신청이 접수됐어요. 처리 결과는 아래에서 확인할 수 있어요.': 'Your refund request was received. You can check the result below.',
    '로그인하지 못했어요. 다시 시도해 주세요.': 'Couldn\'t sign in. Please try again.',
    '아이디를 확인해 주세요.': 'Please check the ID.', '비밀번호를 입력해 주세요.': 'Please enter the password.',
    '카카오 로그인 화면으로 이동해요…': 'Opening Kakao sign-in…', '구글 로그인 화면으로 이동해요…': 'Opening Google sign-in…',
    '카카오 로그인을 준비하고 있어요. 조금만 기다려 주세요.': 'Kakao sign-in is being prepared. Please wait a little.',
    '구글 로그인을 준비하고 있어요. 조금만 기다려 주세요.': 'Google sign-in is being prepared. Please wait a little.'
  };
  var PAGE = {
    title: 'NomadCast | YouTube live streaming app for delivery riders and motorcyclists',
    desc: 'Go live on YouTube from your phone while you ride or deliver. Theme overlays, delivery counter, GPS map, live chat and action cam support, streamed straight from your Android phone without a PC.'
  };

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  var ko = /[가-힣]/;
  function hasKo(e) { for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && ko.test(n.nodeValue)) return true; return false; }
  function swapLinks(root) {
    var a = root.querySelectorAll ? root.querySelectorAll('a[href]') : [];
    for (var i = 0; i < a.length; i++) {
      var h = a[i].getAttribute('href');
      var m = /^\/(terms|privacy)\.html(#.*)?$/.exec(h || '');
      if (m) a[i].setAttribute('href', '/' + m[1] + '-en.html' + (m[2] || ''));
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
    document.documentElement.lang = 'en';
    if (/index|^\/$/.test(location.pathname) || location.pathname === '/') {
      document.title = PAGE.title;
      var md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', PAGE.desc);
    } else if (/delete-account/.test(location.pathname)) document.title = 'NomadCast account and data deletion';
    else if (/account/.test(location.pathname)) document.title = 'NomadCast account';
    translate(document.body);
    // strings that page scripts write later (login state, messages)
    var busy = false;
    new MutationObserver(function (ms) {
      if (busy) return; busy = true;
      try { for (var i = 0; i < ms.length; i++) { var t = ms[i].target; var r = t.nodeType === 3 ? t.parentNode : t; if (r && r.nodeType === 1) translate(r); } } finally { busy = false; }
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'placeholder'] });
  }
  function switcher() {
    var box = document.createElement('div'); box.className = 'langsw'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Language / 언어');
    [['ko', '한국어'], ['en', 'English']].forEach(function (x) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = x[1]; b.setAttribute('lang', x[0]);
      b.setAttribute('aria-pressed', LANG === x[0] ? 'true' : 'false');
      b.addEventListener('click', function () { if (LANG === x[0]) return; try { localStorage.setItem(KEY, x[0]); } catch (e) {} location.reload(); });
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
      "@media (max-width:560px){.langsw{font-size:11.5px}.langsw button{padding:5px 7px}}html[lang='en'] .nav li a{padding:8px 8px}html[lang='en'] .nav .wrap{gap:14px}";
    document.head.appendChild(s);
  }
  function boot() { css(); switcher(); if (LANG === 'en') applyEn(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.NC_LANG = LANG;
})();
