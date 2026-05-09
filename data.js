const SENTENCES = [
  {
    id: 1,
    vietnamese: "Xin chào",
    korean: "안녕하세요",
    pronunciation: "씬 짜오",
    audio: "audio/001.mp3",
    words: [
      { text: "Xin", korean: "공손한 인사 표현", pronunciation: "씬", audio: "audio/001-xin.mp3" },
      { text: "chào", korean: "인사하다, 안녕", pronunciation: "짜오", audio: "audio/001-chao.mp3" }
    ]
  },
  {
    id: 2,
    vietnamese: "Tên bạn là gì",
    korean: "당신의 이름은 무엇인가요?",
    pronunciation: "뗀 반 라 지",
    audio: "audio/002.mp3",
    words: [
      { text: "Tên", korean: "이름", pronunciation: "뗀", audio: "audio/002-ten.mp3" },
      { text: "bạn", korean: "당신, 친구", pronunciation: "반", audio: "audio/002-ban.mp3" },
      { text: "là", korean: "~이다", pronunciation: "라", audio: "audio/002-la.mp3" },
      { text: "gì", korean: "무엇", pronunciation: "지", audio: "audio/002-gi.mp3" }
    ]
  },
  {
    id: 3,
    vietnamese: "Bạn đến từ đâu",
    korean: "당신은 어디에서 왔나요?",
    pronunciation: "반 덴 뜨 더우",
    audio: "audio/003.mp3",
    words: [
      { text: "Bạn", korean: "당신", pronunciation: "반", audio: "audio/003-ban.mp3" },
      { text: "đến", korean: "오다, 도착하다", pronunciation: "덴", audio: "audio/003-den.mp3" },
      { text: "từ", korean: "~로부터", pronunciation: "뜨", audio: "audio/003-tu.mp3" },
      { text: "đâu", korean: "어디", pronunciation: "더우", audio: "audio/003-dau.mp3" }
    ]
  },
  {
    id: 4,
    vietnamese: "Bạn làm công việc gì",
    korean: "당신은 무슨 일을 하나요?",
    pronunciation: "반 람 꽁 비엑 지",
    audio: "audio/004.mp3",
    words: [
      { text: "Bạn", korean: "당신", pronunciation: "반", audio: "audio/004-ban.mp3" },
      { text: "làm", korean: "하다, 일하다", pronunciation: "람", audio: "audio/004-lam.mp3" },
      { text: "công", korean: "공적인, 일", pronunciation: "꽁", audio: "audio/004-cong.mp3" },
      { text: "việc", korean: "일, 업무", pronunciation: "비엑", audio: "audio/004-viec.mp3" },
      { text: "gì", korean: "무엇", pronunciation: "지", audio: "audio/004-gi.mp3" }
    ]
  },
  {
    id: 5,
    vietnamese: "Bạn đang sống ở đâu",
    korean: "당신은 어디에 살고 있나요?",
    pronunciation: "반 당 송 어 더우",
    audio: "audio/005.mp3",
    words: [
      { text: "Bạn", korean: "당신", pronunciation: "반", audio: "audio/005-ban.mp3" },
      { text: "đang", korean: "~하고 있는 중", pronunciation: "당", audio: "audio/005-dang.mp3" },
      { text: "sống", korean: "살다", pronunciation: "송", audio: "audio/005-song.mp3" },
      { text: "ở", korean: "~에", pronunciation: "어", audio: "audio/005-o.mp3" },
      { text: "đâu", korean: "어디", pronunciation: "더우", audio: "audio/005-dau.mp3" }
    ]
  },
  {
    id: 6,
    vietnamese: "Em đang làm gì thế",
    korean: "너 지금 뭐 하고 있어?",
    pronunciation: "엠 당 람 지 테",
    audio: "audio/006.mp3",
    words: [
      { text: "Em", korean: "나이가 어린 상대, 너", pronunciation: "엠", audio: "audio/006-em.mp3" },
      { text: "đang", korean: "~하고 있는 중", pronunciation: "당", audio: "audio/006-dang.mp3" },
      { text: "làm", korean: "하다", pronunciation: "람", audio: "audio/006-lam.mp3" },
      { text: "gì", korean: "무엇", pronunciation: "지", audio: "audio/006-gi.mp3" },
      { text: "thế", korean: "그렇게, 문장 끝 강조", pronunciation: "테", audio: "audio/006-the.mp3" }
    ]
  },
  {
    id: 7,
    vietnamese: "Em ăn chưa",
    korean: "너 밥 먹었어?",
    pronunciation: "엠 안 쯔어",
    audio: "audio/007.mp3",
    words: [
      { text: "Em", korean: "너", pronunciation: "엠", audio: "audio/007-em.mp3" },
      { text: "ăn", korean: "먹다", pronunciation: "안", audio: "audio/007-an.mp3" },
      { text: "chưa", korean: "아직, ~했니?", pronunciation: "쯔어", audio: "audio/007-chua.mp3" }
    ]
  },
  {
    id: 8,
    vietnamese: "Em ăn rồi",
    korean: "나 먹었어.",
    pronunciation: "엠 안 조이",
    audio: "audio/008.mp3",
    words: [
      { text: "Em", korean: "나, 너", pronunciation: "엠", audio: "audio/008-em.mp3" },
      { text: "ăn", korean: "먹다", pronunciation: "안", audio: "audio/008-an.mp3" },
      { text: "rồi", korean: "이미, 완료", pronunciation: "조이", audio: "audio/008-roi.mp3" }
    ]
  },
  {
    id: 9,
    vietnamese: "Anh ngủ chưa",
    korean: "오빠/형/당신 잤어요?",
    pronunciation: "아인 응우 쯔어",
    audio: "audio/009.mp3",
    words: [
      { text: "Anh", korean: "남성 연상 상대, 오빠/형/당신", pronunciation: "아인", audio: "audio/009-anh.mp3" },
      { text: "ngủ", korean: "자다", pronunciation: "응우", audio: "audio/009-ngu.mp3" },
      { text: "chưa", korean: "아직, ~했나요?", pronunciation: "쯔어", audio: "audio/009-chua.mp3" }
    ]
  },
  {
    id: 10,
    vietnamese: "Anh chuẩn bị ngủ",
    korean: "나는 이제 잘 준비해.",
    pronunciation: "아인 쭈언 비 응우",
    audio: "audio/010.mp3",
    words: [
      { text: "Anh", korean: "나, 남성 화자", pronunciation: "아인", audio: "audio/010-anh.mp3" },
      { text: "chuẩn", korean: "준비된, 정확한", pronunciation: "쭈언", audio: "audio/010-chuan.mp3" },
      { text: "bị", korean: "준비하다의 일부", pronunciation: "비", audio: "audio/010-bi.mp3" },
      { text: "ngủ", korean: "자다", pronunciation: "응우", audio: "audio/010-ngu.mp3" }
    ]
  },
  {
    id: 11,
    vietnamese: "Có chuyện gì vậy",
    korean: "무슨 일이야?",
    pronunciation: "꺼 쭈옌 지 버이",
    audio: "audio/011.mp3",
    words: [
      { text: "Có", korean: "있다", pronunciation: "꺼", audio: "audio/011-co.mp3" },
      { text: "chuyện", korean: "일, 이야기", pronunciation: "쭈옌", audio: "audio/011-chuyen.mp3" },
      { text: "gì", korean: "무엇", pronunciation: "지", audio: "audio/011-gi.mp3" },
      { text: "vậy", korean: "그래, 문장 끝 어감", pronunciation: "버이", audio: "audio/011-vay.mp3" }
    ]
  },
  {
    id: 12,
    vietnamese: "Sao anh không nghe máy",
    korean: "왜 전화를 안 받았어?",
    pronunciation: "사오 아인 콩 응에 마이",
    audio: "audio/012.mp3",
    words: [
      { text: "Sao", korean: "왜", pronunciation: "사오", audio: "audio/012-sao.mp3" },
      { text: "anh", korean: "너/오빠/형", pronunciation: "아인", audio: "audio/012-anh.mp3" },
      { text: "không", korean: "아니다, 안", pronunciation: "콩", audio: "audio/012-khong.mp3" },
      { text: "nghe", korean: "듣다, 받다", pronunciation: "응에", audio: "audio/012-nghe.mp3" },
      { text: "máy", korean: "전화기, 기계", pronunciation: "마이", audio: "audio/012-may.mp3" }
    ]
  },
  {
    id: 13,
    vietnamese: "Anh đã tan làm chưa",
    korean: "일 끝났어?",
    pronunciation: "아인 다 딴 람 쯔어",
    audio: "audio/013.mp3",
    words: [
      { text: "Anh", korean: "너/남성 화자", pronunciation: "아인", audio: "audio/013-anh.mp3" },
      { text: "đã", korean: "이미, 과거 표시", pronunciation: "다", audio: "audio/013-da.mp3" },
      { text: "tan", korean: "끝나다, 해산하다", pronunciation: "딴", audio: "audio/013-tan.mp3" },
      { text: "làm", korean: "일하다", pronunciation: "람", audio: "audio/013-lam.mp3" },
      { text: "chưa", korean: "아직, ~했어?", pronunciation: "쯔어", audio: "audio/013-chua.mp3" }
    ]
  },
  {
    id: 14,
    vietnamese: "Anh ăn gì chưa",
    korean: "뭐 먹었어?",
    pronunciation: "아인 안 지 쯔어",
    audio: "audio/014.mp3",
    words: [
      { text: "Anh", korean: "너/오빠/형", pronunciation: "아인", audio: "audio/014-anh.mp3" },
      { text: "ăn", korean: "먹다", pronunciation: "안", audio: "audio/014-an.mp3" },
      { text: "gì", korean: "무엇", pronunciation: "지", audio: "audio/014-gi.mp3" },
      { text: "chưa", korean: "아직, ~했어?", pronunciation: "쯔어", audio: "audio/014-chua.mp3" }
    ]
  },
  {
    id: 15,
    vietnamese: "Mật khẩu Wifi là gì",
    korean: "와이파이 비밀번호가 뭐예요?",
    pronunciation: "멋 카우 와이파이 라 지",
    audio: "audio/015.mp3",
    words: [
      { text: "Mật", korean: "비밀의", pronunciation: "멋", audio: "audio/015-mat.mp3" },
      { text: "khẩu", korean: "입, 구문 일부", pronunciation: "카우", audio: "audio/015-khau.mp3" },
      { text: "Wifi", korean: "와이파이", pronunciation: "와이파이", audio: "audio/015-wifi.mp3" },
      { text: "là", korean: "~이다", pronunciation: "라", audio: "audio/015-la.mp3" },
      { text: "gì", korean: "무엇", pronunciation: "지", audio: "audio/015-gi.mp3" }
    ]
  },
  {
    id: 16,
    vietnamese: "Trưa nay ăn gì",
    korean: "오늘 점심 뭐 먹어?",
    pronunciation: "쯔어 나이 안 지",
    audio: "audio/016.mp3",
    words: [
      { text: "Trưa", korean: "점심, 낮", pronunciation: "쯔어", audio: "audio/016-trua.mp3" },
      { text: "nay", korean: "오늘, 지금", pronunciation: "나이", audio: "audio/016-nay.mp3" },
      { text: "ăn", korean: "먹다", pronunciation: "안", audio: "audio/016-an.mp3" },
      { text: "gì", korean: "무엇", pronunciation: "지", audio: "audio/016-gi.mp3" }
    ]
  },
  {
    id: 17,
    vietnamese: "Anh xong việc chưa",
    korean: "일 다 끝났어?",
    pronunciation: "아인 쏭 비엑 쯔어",
    audio: "audio/017.mp3",
    words: [
      { text: "Anh", korean: "너/오빠/형", pronunciation: "아인", audio: "audio/017-anh.mp3" },
      { text: "xong", korean: "끝난", pronunciation: "쏭", audio: "audio/017-xong.mp3" },
      { text: "việc", korean: "일", pronunciation: "비엑", audio: "audio/017-viec.mp3" },
      { text: "chưa", korean: "아직, ~했어?", pronunciation: "쯔어", audio: "audio/017-chua.mp3" }
    ]
  },
  {
    id: 18,
    vietnamese: "Anh đi đâu đấy",
    korean: "어디 가?",
    pronunciation: "아인 디 더우 더이",
    audio: "audio/018.mp3",
    words: [
      { text: "Anh", korean: "너/오빠/형", pronunciation: "아인", audio: "audio/018-anh.mp3" },
      { text: "đi", korean: "가다", pronunciation: "디", audio: "audio/018-di.mp3" },
      { text: "đâu", korean: "어디", pronunciation: "더우", audio: "audio/018-dau.mp3" },
      { text: "đấy", korean: "거기, 문장 끝 어감", pronunciation: "더이", audio: "audio/018-day.mp3" }
    ]
  },
  {
    id: 19,
    vietnamese: "Anh đi với ai đấy",
    korean: "누구랑 가?",
    pronunciation: "아인 디 버이 아이 더이",
    audio: "audio/019.mp3",
    words: [
      { text: "Anh", korean: "너/오빠/형", pronunciation: "아인", audio: "audio/019-anh.mp3" },
      { text: "đi", korean: "가다", pronunciation: "디", audio: "audio/019-di.mp3" },
      { text: "với", korean: "~와 함께", pronunciation: "버이", audio: "audio/019-voi.mp3" },
      { text: "ai", korean: "누구", pronunciation: "아이", audio: "audio/019-ai.mp3" },
      { text: "đấy", korean: "문장 끝 어감", pronunciation: "더이", audio: "audio/019-day.mp3" }
    ]
  },
  {
    id: 20,
    vietnamese: "Muộn rồi sao chưa đến nhỉ",
    korean: "늦었는데 왜 아직 안 오지?",
    pronunciation: "무온 조이 사오 쯔어 덴 니",
    audio: "audio/020.mp3",
    words: [
      { text: "Muộn", korean: "늦은", pronunciation: "무온", audio: "audio/020-muon.mp3" },
      { text: "rồi", korean: "이미, 됐다", pronunciation: "조이", audio: "audio/020-roi.mp3" },
      { text: "sao", korean: "왜", pronunciation: "사오", audio: "audio/020-sao.mp3" },
      { text: "chưa", korean: "아직", pronunciation: "쯔어", audio: "audio/020-chua.mp3" },
      { text: "đến", korean: "오다, 도착하다", pronunciation: "덴", audio: "audio/020-den.mp3" },
      { text: "nhỉ", korean: "~지?, 부드러운 의문", pronunciation: "니", audio: "audio/020-nhi.mp3" }
    ]
  }
];
