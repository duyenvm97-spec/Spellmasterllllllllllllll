export interface Word {
  id: string;
  text: string;
  phonetic: string;
  meaning: string;
  ttsText?: string;
  phonemes?: string[];
  quizOptions?: string[];
}

export interface Topic {
  id: string;
  name: string;
  icon: string;
  words: Word[];
}

export const TOPICS: Topic[] = [
  {
    id: 'animals',
    name: 'Animals',
    icon: '🐾',
    words: [
      { id: 'a1', text: 'dog', phonetic: '/dɒɡ/', meaning: 'con chó', ttsText: 'dog', phonemes: ['d', 'ɒ', 'g'], quizOptions: ['dog', 'dig', 'dug', 'dag'] },
      { id: 'a2', text: 'cat', phonetic: '/kæt/', meaning: 'con mèo', ttsText: 'cat', phonemes: ['k', 'æ', 't'], quizOptions: ['cat', 'kat', 'cut', 'cot'] },
      { id: 'a3', text: 'elephant', phonetic: '/ˈelɪfənt/', meaning: 'con voi', ttsText: 'elephant', phonemes: ['e', 'l', 'ɪ', 'f', 'ə', 'n', 't'], quizOptions: ['elephant', 'elefant', 'eliphant', 'elephent'] },
      { id: 'a4', text: 'tiger', phonetic: '/ˈtaɪɡə/', meaning: 'con hổ', ttsText: 'tiger', phonemes: ['t', 'aɪ', 'ɡ', 'ə'], quizOptions: ['tiger', 'tigar', 'tigger', 'tigor'] },
      { id: 'a5', text: 'lion', phonetic: '/ˈlaɪən/', meaning: 'con sư tử', ttsText: 'lion', phonemes: ['l', 'aɪ', 'ə', 'n'], quizOptions: ['lion', 'lian', 'lyon', 'liun'] },
      { id: 'a6', text: 'monkey', phonetic: '/ˈmʌŋki/', meaning: 'con khỉ', ttsText: 'monkey', phonemes: ['m', 'ʌ', 'ŋ', 'k', 'i'], quizOptions: ['monkey', 'monky', 'mankey', 'monkie'] },
      { id: 'a7', text: 'bird', phonetic: '/bɜːd/', meaning: 'con chim', ttsText: 'bird', phonemes: ['b', 'ɜː', 'd'], quizOptions: ['bird', 'burd', 'berd', 'bierd'] },
      { id: 'a8', text: 'fish', phonetic: '/fɪʃ/', meaning: 'con cá', ttsText: 'fish', phonemes: ['f', 'ɪ', 'ʃ'], quizOptions: ['fish', 'fich', 'fysh', 'phish'] },
      { id: 'a9', text: 'cow', phonetic: '/kaʊ/', meaning: 'con bò', ttsText: 'cow', phonemes: ['k', 'aʊ'], quizOptions: ['cow', 'kow', 'cou', 'caw'] },
      { id: 'a10', text: 'horse', phonetic: '/hɔːs/', meaning: 'con ngựa', ttsText: 'horse', phonemes: ['h', 'ɔː', 's'], quizOptions: ['horse', 'hourse', 'hors', 'horce'] },
      { id: 'a11', text: 'sheep', phonetic: '/ʃiːp/', meaning: 'con cừu', ttsText: 'sheep', phonemes: ['ʃ', 'iː', 'p'], quizOptions: ['sheep', 'shep', 'ship', 'sheepp'] },
      { id: 'a12', text: 'goat', phonetic: '/ɡəʊt/', meaning: 'con dê', ttsText: 'goat', phonemes: ['ɡ', 'əʊ', 't'], quizOptions: ['goat', 'goet', 'gote', 'goaat'] },
      { id: 'a13', text: 'duck', phonetic: '/dʌk/', meaning: 'con vịt', ttsText: 'duck', phonemes: ['d', 'ʌ', 'k'], quizOptions: ['duck', 'duk', 'ducck', 'duke'] },
      { id: 'a14', text: 'chicken', phonetic: '/ˈtʃɪkɪn/', meaning: 'con gà', ttsText: 'chicken', phonemes: ['tʃ', 'ɪ', 'k', 'ɪ', 'n'], quizOptions: ['chicken', 'chiken', 'chickin', 'chickenn'] },
      { id: 'a15', text: 'frog', phonetic: '/frɒɡ/', meaning: 'con ếch', ttsText: 'frog', phonemes: ['f', 'r', 'ɒ', 'ɡ'], quizOptions: ['frog', 'frok', 'frogg', 'frug'] },
    ]
  },
  {
    id: 'food',
    name: 'Food',
    icon: '🍕',
    words: [
      { id: 'f1', text: 'apple', phonetic: '/ˈæpl/', meaning: 'táo', ttsText: 'apple', phonemes: ['æ', 'p', 'l'], quizOptions: ['apple', 'aple', 'appel', 'appl'] },
      { id: 'f2', text: 'banana', phonetic: '/bəˈnɑːnə/', meaning: 'chuối', ttsText: 'banana', phonemes: ['b', 'ə', 'n', 'ɑː', 'n', 'ə'], quizOptions: ['banana', 'bananna', 'banena', 'bannana'] },
      { id: 'f3', text: 'bread', phonetic: '/bred/', meaning: 'bánh mì', ttsText: 'bread', phonemes: ['b', 'r', 'e', 'd'], quizOptions: ['bread', 'bred', 'brad', 'bredd'] },
      { id: 'f4', text: 'rice', phonetic: '/raɪs/', meaning: 'cơm', ttsText: 'rice', phonemes: ['r', 'aɪ', 's'], quizOptions: ['rice', 'rise', 'ryce', 'rize'] },
      { id: 'f5', text: 'meat', phonetic: '/miːt/', meaning: 'thịt', ttsText: 'meat', phonemes: ['m', 'iː', 't'], quizOptions: ['meat', 'meet', 'mete', 'meattt'] },
      { id: 'f6', text: 'fish', phonetic: '/fɪʃ/', meaning: 'cá', ttsText: 'fish', phonemes: ['f', 'ɪ', 'ʃ'], quizOptions: ['fish', 'fich', 'fysh', 'phish'] },
      { id: 'f7', text: 'egg', phonetic: '/eɡ/', meaning: 'trứng', ttsText: 'egg', phonemes: ['e', 'ɡ'], quizOptions: ['egg', 'eg', 'eggg', 'agg'] },
      { id: 'f8', text: 'milk', phonetic: '/mɪlk/', meaning: 'sữa', ttsText: 'milk', phonemes: ['m', 'ɪ', 'l', 'k'], quizOptions: ['milk', 'milc', 'milkk', 'melk'] },
      { id: 'f9', text: 'juice', phonetic: '/dʒuːs/', meaning: 'nước ép', ttsText: 'juice', phonemes: ['dʒ', 'uː', 's'], quizOptions: ['juice', 'juce', 'juise', 'jooce'] },
      { id: 'f10', text: 'cake', phonetic: '/keɪk/', meaning: 'bánh', ttsText: 'cake', phonemes: ['k', 'eɪ', 'k'], quizOptions: ['cake', 'cak', 'caek', 'kake'] },
      { id: 'f11', text: 'candy', phonetic: '/ˈkændi/', meaning: 'kẹo', ttsText: 'candy', phonemes: ['k', 'æ', 'n', 'd', 'i'], quizOptions: ['candy', 'candi', 'canddy', 'kandy'] },
      { id: 'f12', text: 'ice cream', phonetic: '/ˌaɪs ˈkriːm/', meaning: 'kem', ttsText: 'ice cream', phonemes: ['aɪ', 's', 'k', 'r', 'iː', 'm'], quizOptions: ['ice cream', 'icecrem', 'ice creem', 'ise cream'] },
      { id: 'f13', text: 'noodle', phonetic: '/ˈnuːdl/', meaning: 'mì', ttsText: 'noodle', phonemes: ['n', 'uː', 'd', 'l'], quizOptions: ['noodle', 'noodel', 'nodle', 'noodle'] },
      { id: 'f14', text: 'soup', phonetic: '/suːp/', meaning: 'súp', ttsText: 'soup', phonemes: ['s', 'uː', 'p'], quizOptions: ['soup', 'soop', 'sup', 'soupp'] },
      { id: 'f15', text: 'sandwich', phonetic: '/ˈsænwɪtʃ/', meaning: 'bánh sandwich', ttsText: 'sandwich', phonemes: ['s', 'æ', 'n', 'w', 'ɪ', 'tʃ'], quizOptions: ['sandwich', 'sandwitch', 'sanwich', 'sandwiche'] },
    ]
  },
  {
    id: 'school',
    name: 'School',
    icon: '🏫',
    words: [
      { id: 's1', text: 'book', phonetic: '/bʊk/', meaning: 'sách' },
      { id: 's2', text: 'pen', phonetic: '/pen/', meaning: 'bút' },
      { id: 's3', text: 'pencil', phonetic: '/ˈpensl/', meaning: 'bút chì' },
      { id: 's4', text: 'ruler', phonetic: '/ˈruːlə/', meaning: 'thước' },
      { id: 's5', text: 'eraser', phonetic: '/ɪˈreɪzə/', meaning: 'tẩy' },
      { id: 's6', text: 'bag', phonetic: '/bæɡ/', meaning: 'cặp' },
      { id: 's7', text: 'desk', phonetic: '/desk/', meaning: 'bàn' },
      { id: 's8', text: 'chair', phonetic: '/tʃeə/', meaning: 'ghế' },
      { id: 's9', text: 'board', phonetic: '/bɔːd/', meaning: 'bảng' },
      { id: 's10', text: 'teacher', phonetic: '/ˈtiːtʃə/', meaning: 'giáo viên' },
      { id: 's11', text: 'student', phonetic: '/ˈstjuːdnt/', meaning: 'học sinh' },
      { id: 's12', text: 'classroom', phonetic: '/ˈklɑːsruːm/', meaning: 'lớp học' },
      { id: 's13', text: 'homework', phonetic: '/ˈhəʊmwɜːk/', meaning: 'bài tập' },
      { id: 's14', text: 'lesson', phonetic: '/ˈlesn/', meaning: 'bài học' },
      { id: 's15', text: 'notebook', phonetic: '/ˈnəʊtbʊk/', meaning: 'vở' },
    ]
  },
  {
    id: 'family',
    name: 'Family',
    icon: '👨‍👩‍👧‍👦',
    words: [
      { id: 'fa1', text: 'father', phonetic: '/ˈfɑːðə/', meaning: 'bố' },
      { id: 'fa2', text: 'mother', phonetic: '/ˈmʌðə/', meaning: 'mẹ' },
      { id: 'fa3', text: 'brother', phonetic: '/ˈbrʌðə/', meaning: 'anh/em trai' },
      { id: 'fa4', text: 'sister', phonetic: '/ˈsɪstə/', meaning: 'chị/em gái' },
      { id: 'fa5', text: 'grandfather', phonetic: '/ˈɡrændfɑːðə/', meaning: 'ông' },
      { id: 'fa6', text: 'grandmother', phonetic: '/ˈɡrændmʌðə/', meaning: 'bà' },
      { id: 'fa7', text: 'uncle', phonetic: '/ˈʌŋkl/', meaning: 'chú' },
      { id: 'fa8', text: 'aunt', phonetic: '/ɑːnt/', meaning: 'cô' },
      { id: 'fa9', text: 'cousin', phonetic: '/ˈkʌzn/', meaning: 'anh/chị em họ' },
      { id: 'fa10', text: 'baby', phonetic: '/ˈbeɪbi/', meaning: 'em bé' },
      { id: 'fa11', text: 'parents', phonetic: '/ˈpeərənts/', meaning: 'bố mẹ' },
      { id: 'fa12', text: 'family', phonetic: '/ˈfæməli/', meaning: 'gia đình' },
      { id: 'fa13', text: 'son', phonetic: '/sʌn/', meaning: 'con trai' },
      { id: 'fa14', text: 'daughter', phonetic: '/ˈdɔːtə/', meaning: 'con gái' },
      { id: 'fa15', text: 'husband', phonetic: '/ˈhʌzbənd/', meaning: 'chồng' },
    ]
  },
  {
    id: 'clothes',
    name: 'Clothes',
    icon: '👕',
    words: [
      { id: 'c1', text: 'shirt', phonetic: '/ʃɜːt/', meaning: 'áo sơ mi' },
      { id: 'c2', text: 'T-shirt', phonetic: '/ˈtiː ʃɜːt/', meaning: 'áo thun' },
      { id: 'c3', text: 'dress', phonetic: '/dres/', meaning: 'váy' },
      { id: 'c4', text: 'skirt', phonetic: '/skɜːt/', meaning: 'váy ngắn' },
      { id: 'c5', text: 'trousers', phonetic: '/ˈtraʊzəz/', meaning: 'quần dài' },
      { id: 'c6', text: 'shorts', phonetic: '/ʃɔːts/', meaning: 'quần short' },
      { id: 'c7', text: 'jacket', phonetic: '/ˈdʒækɪt/', meaning: 'áo khoác' },
      { id: 'c8', text: 'coat', phonetic: '/kəʊt/', meaning: 'áo choàng' },
      { id: 'c9', text: 'hat', phonetic: '/hæt/', meaning: 'mũ' },
      { id: 'c10', text: 'cap', phonetic: '/kæp/', meaning: 'mũ lưỡi trai' },
      { id: 'c11', text: 'shoes', phonetic: '/ʃuːz/', meaning: 'giày' },
      { id: 'c12', text: 'socks', phonetic: '/sɒks/', meaning: 'tất' },
      { id: 'c13', text: 'scarf', phonetic: '/skɑːf/', meaning: 'khăn' },
      { id: 'c14', text: 'gloves', phonetic: '/ɡlʌvz/', meaning: 'găng tay' },
      { id: 'c15', text: 'belt', phonetic: '/belt/', meaning: 'thắt lưng' },
    ]
  },
  {
    id: 'body',
    name: 'Body',
    icon: '💪',
    words: [
      { id: 'b1', text: 'head', phonetic: '/hed/', meaning: 'đầu' },
      { id: 'b2', text: 'face', phonetic: '/feɪs/', meaning: 'mặt' },
      { id: 'b3', text: 'eye', phonetic: '/aɪ/', meaning: 'mắt' },
      { id: 'b4', text: 'ear', phonetic: '/ɪə/', meaning: 'tai' },
      { id: 'b5', text: 'nose', phonetic: '/nəʊz/', meaning: 'mũi' },
      { id: 'b6', text: 'mouth', phonetic: '/maʊθ/', meaning: 'miệng' },
      { id: 'b7', text: 'hand', phonetic: '/hænd/', meaning: 'tay' },
      { id: 'b8', text: 'arm', phonetic: '/ɑːm/', meaning: 'cánh tay' },
      { id: 'b9', text: 'leg', phonetic: '/leɡ/', meaning: 'chân' },
      { id: 'b10', text: 'foot', phonetic: '/fʊt/', meaning: 'bàn chân' },
      { id: 'b11', text: 'finger', phonetic: '/ˈfɪŋɡə/', meaning: 'ngón tay' },
      { id: 'b12', text: 'toe', phonetic: '/təʊ/', meaning: 'ngón chân' },
      { id: 'b13', text: 'hair', phonetic: '/heə/', meaning: 'tóc' },
      { id: 'b14', text: 'teeth', phonetic: '/tiːθ/', meaning: 'răng' },
      { id: 'b15', text: 'back', phonetic: '/bæk/', meaning: 'lưng' },
    ]
  },
  {
    id: 'home',
    name: 'Home',
    icon: '🏠',
    words: [
      { id: 'h1', text: 'house', phonetic: '/haʊs/', meaning: 'nhà' },
      { id: 'h2', text: 'room', phonetic: '/ruːm/', meaning: 'phòng' },
      { id: 'h3', text: 'kitchen', phonetic: '/ˈkɪtʃɪn/', meaning: 'bếp' },
      { id: 'h4', text: 'bedroom', phonetic: '/ˈbedruːm/', meaning: 'phòng ngủ' },
      { id: 'h5', text: 'bathroom', phonetic: '/ˈbɑːθruːm/', meaning: 'phòng tắm' },
      { id: 'h6', text: 'living room', phonetic: '/ˈlɪvɪŋ ruːm/', meaning: 'phòng khách' },
      { id: 'h7', text: 'door', phonetic: '/dɔː/', meaning: 'cửa' },
      { id: 'h8', text: 'window', phonetic: '/ˈwɪndəʊ/', meaning: 'cửa sổ' },
      { id: 'h9', text: 'table', phonetic: '/ˈteɪbl/', meaning: 'bàn' },
      { id: 'h10', text: 'chair', phonetic: '/tʃeə/', meaning: 'ghế' },
      { id: 'h11', text: 'bed', phonetic: '/bed/', meaning: 'giường' },
      { id: 'h12', text: 'sofa', phonetic: '/ˈsəʊfə/', meaning: 'sofa' },
      { id: 'h13', text: 'lamp', phonetic: '/læmp/', meaning: 'đèn' },
      { id: 'h14', text: 'fridge', phonetic: '/frɪdʒ/', meaning: 'tủ lạnh' },
      { id: 'h15', text: 'TV', phonetic: '/ˌtiː ˈviː/', meaning: 'tivi' },
    ]
  },
  {
    id: 'sports',
    name: 'Sports',
    icon: '⚽',
    words: [
      { id: 'sp1', text: 'football', phonetic: '/ˈfʊtbɔːl/', meaning: 'bóng đá' },
      { id: 'sp2', text: 'basketball', phonetic: '/ˈbɑːskɪtbɔːl/', meaning: 'bóng rổ' },
      { id: 'sp3', text: 'tennis', phonetic: '/ˈtenɪs/', meaning: 'quần vợt' },
      { id: 'sp4', text: 'badminton', phonetic: '/ˈbædmɪntən/', meaning: 'cầu lông' },
      { id: 'sp5', text: 'swimming', phonetic: '/ˈswɪmɪŋ/', meaning: 'bơi' },
      { id: 'sp6', text: 'running', phonetic: '/ˈrʌnɪŋ/', meaning: 'chạy' },
      { id: 'sp7', text: 'cycling', phonetic: '/ˈsaɪklɪŋ/', meaning: 'đạp xe' },
      { id: 'sp8', text: 'volleyball', phonetic: '/ˈvɒlibɔːl/', meaning: 'bóng chuyền' },
      { id: 'sp9', text: 'baseball', phonetic: '/ˈbeɪsbɔːl/', meaning: 'bóng chày' },
      { id: 'sp10', text: 'table tennis', phonetic: '/ˈteɪbl ˈtenɪs/', meaning: 'bóng bàn' },
      { id: 'sp11', text: 'jump', phonetic: '/dʒʌmp/', meaning: 'nhảy' },
      { id: 'sp12', text: 'kick', phonetic: '/kɪk/', meaning: 'đá' },
      { id: 'sp13', text: 'throw', phonetic: '/θrəʊ/', meaning: 'ném' },
      { id: 'sp14', text: 'catch', phonetic: '/kætʃ/', meaning: 'bắt' },
      { id: 'sp15', text: 'play', phonetic: '/pleɪ/', meaning: 'chơi' },
    ]
  },
  {
    id: 'transport',
    name: 'Transport',
    icon: '🚀',
    words: [
      { id: 't1', text: 'car', phonetic: '/kɑː/', meaning: 'ô tô' },
      { id: 't2', text: 'bus', phonetic: '/bʌs/', meaning: 'xe buýt' },
      { id: 't3', text: 'train', phonetic: '/treɪn/', meaning: 'tàu hỏa' },
      { id: 't4', text: 'plane', phonetic: '/pleɪn/', meaning: 'máy bay' },
      { id: 't5', text: 'bike', phonetic: '/baɪk/', meaning: 'xe đạp' },
      { id: 't6', text: 'motorbike', phonetic: '/ˈməʊtəbaɪk/', meaning: 'xe máy' },
      { id: 't7', text: 'boat', phonetic: '/bəʊt/', meaning: 'thuyền' },
      { id: 't8', text: 'ship', phonetic: '/ʃɪp/', meaning: 'tàu' },
      { id: 't9', text: 'taxi', phonetic: '/ˈtæksi/', meaning: 'taxi' },
      { id: 't10', text: 'truck', phonetic: '/trʌk/', meaning: 'xe tải' },
      { id: 't11', text: 'helicopter', phonetic: '/ˈhelɪkɒptə/', meaning: 'trực thăng' },
      { id: 't12', text: 'subway', phonetic: '/ˈsʌbweɪ/', meaning: 'tàu điện ngầm' },
      { id: 't13', text: 'van', phonetic: '/væn/', meaning: 'xe van' },
      { id: 't14', text: 'scooter', phonetic: '/ˈskuːtə/', meaning: 'xe tay ga' },
      { id: 't15', text: 'ride', phonetic: '/raɪd/', meaning: 'đi xe' },
    ]
  },
  {
    id: 'nature',
    name: 'Nature',
    icon: '🌿',
    words: [
      { id: 'n1', text: 'tree', phonetic: '/triː/', meaning: 'cây' },
      { id: 'n2', text: 'flower', phonetic: '/ˈflaʊə/', meaning: 'hoa' },
      { id: 'n3', text: 'grass', phonetic: '/ɡrɑːs/', meaning: 'cỏ' },
      { id: 'n4', text: 'river', phonetic: '/ˈrɪvə/', meaning: 'sông' },
      { id: 'n5', text: 'lake', phonetic: '/leɪk/', meaning: 'hồ' },
      { id: 'n6', text: 'sea', phonetic: '/siː/', meaning: 'biển' },
      { id: 'n7', text: 'mountain', phonetic: '/ˈmaʊntɪn/', meaning: 'núi' },
      { id: 'n8', text: 'hill', phonetic: '/hɪl/', meaning: 'đồi' },
      { id: 'n9', text: 'sky', phonetic: '/skaɪ/', meaning: 'bầu trời' },
      { id: 'n10', text: 'sun', phonetic: '/sʌn/', meaning: 'mặt trời' },
      { id: 'n11', text: 'moon', phonetic: '/muːn/', meaning: 'mặt trăng' },
      { id: 'n12', text: 'star', phonetic: '/stɑː/', meaning: 'ngôi sao' },
      { id: 'n13', text: 'rain', phonetic: '/reɪn/', meaning: 'mưa' },
      { id: 'n14', text: 'wind', phonetic: '/wɪnd/', meaning: 'gió' },
      { id: 'n15', text: 'cloud', phonetic: '/klaʊd/', meaning: 'mây' },
    ]
  }
];
