/* Dữ liệu luyện thi Starters · Movers · Flyers — do LearnVerse tự soạn theo định dạng bài thi
   (không phải tài liệu chính thức của Cambridge). Từ vựng là các từ tiếng Anh thông dụng theo cấp độ. */
window.YLE = {
  levels: {
    starters: { n: 'Pre A1 Starters', short: 'Starters', age: '6–8 tuổi', col: '#f59f00', ico: '🐣' },
    movers:   { n: 'A1 Movers', short: 'Movers', age: '8–11 tuổi', col: '#2f9e44', ico: '🚲' },
    flyers:   { n: 'A2 Flyers', short: 'Flyers', age: '9–12 tuổi', col: '#1c7ed6', ico: '🪁' }
  },
  /* [từ, nghĩa, emoji] */
  words: {
    starters: {
      'Animals': [['cat', 'con mèo', '🐱'], ['dog', 'con chó', '🐶'], ['fish', 'con cá', '🐟'], ['bird', 'con chim', '🐦'], ['horse', 'con ngựa', '🐴'], ['cow', 'con bò', '🐮'], ['duck', 'con vịt', '🦆'], ['elephant', 'con voi', '🐘'], ['giraffe', 'hươu cao cổ', '🦒'], ['monkey', 'con khỉ', '🐒'], ['tiger', 'con hổ', '🐯'], ['spider', 'con nhện', '🕷️'], ['frog', 'con ếch', '🐸'], ['snake', 'con rắn', '🐍']],
      'My body & face': [['head', 'cái đầu', '🙂'], ['eye', 'mắt', '👁️'], ['ear', 'tai', '👂'], ['nose', 'mũi', '👃'], ['mouth', 'miệng', '👄'], ['hand', 'bàn tay', '✋'], ['foot', 'bàn chân', '🦶'], ['arm', 'cánh tay', '💪'], ['leg', 'chân', '🦵'], ['hair', 'tóc', '💇']],
      'Clothes': [['shirt', 'áo sơ mi', '👔'], ['T-shirt', 'áo phông', '👕'], ['dress', 'váy liền', '👗'], ['shoe', 'giày', '👟'], ['sock', 'tất', '🧦'], ['hat', 'mũ', '👒'], ['jeans', 'quần bò', '👖'], ['glasses', 'kính', '👓'], ['bag', 'cái túi', '👜']],
      'Food & drink': [['apple', 'quả táo', '🍎'], ['banana', 'quả chuối', '🍌'], ['cake', 'bánh ngọt', '🍰'], ['bread', 'bánh mì', '🍞'], ['egg', 'quả trứng', '🥚'], ['milk', 'sữa', '🥛'], ['juice', 'nước ép', '🧃'], ['ice cream', 'kem', '🍦'], ['chicken', 'thịt gà', '🍗'], ['orange', 'quả cam', '🍊'], ['burger', 'bánh hamburger', '🍔'], ['water', 'nước', '💧']],
      'Home': [['bed', 'giường', '🛏️'], ['door', 'cửa ra vào', '🚪'], ['window', 'cửa sổ', '🪟'], ['chair', 'ghế', '🪑'], ['table', 'cái bàn', '🍽️'], ['clock', 'đồng hồ', '🕰️'], ['house', 'ngôi nhà', '🏠'], ['bath', 'bồn tắm', '🛁'], ['lamp', 'đèn', '💡']],
      'School': [['book', 'quyển sách', '📕'], ['pen', 'bút mực', '🖊️'], ['pencil', 'bút chì', '✏️'], ['ruler', 'thước kẻ', '📏'], ['teacher', 'giáo viên', '🧑‍🏫'], ['computer', 'máy tính', '💻'], ['board', 'bảng', '🧑‍🏫'], ['crayon', 'bút sáp màu', '🖍️'], ['eraser', 'cục tẩy', '🧽']],
      'Toys': [['ball', 'quả bóng', '⚽'], ['doll', 'búp bê', '🪆'], ['kite', 'con diều', '🪁'], ['robot', 'người máy', '🤖'], ['teddy', 'gấu bông', '🧸'], ['car', 'ô tô đồ chơi', '🚗'], ['train', 'tàu hỏa', '🚂'], ['balloon', 'bóng bay', '🎈'], ['game', 'trò chơi', '🎮']],
      'Family & friends': [['mum', 'mẹ', '👩'], ['dad', 'bố', '👨'], ['baby', 'em bé', '👶'], ['brother', 'anh / em trai', '👦'], ['sister', 'chị / em gái', '👧'], ['grandmother', 'bà', '👵'], ['grandfather', 'ông', '👴'], ['friend', 'bạn', '🧒']],
      'Colours & numbers': [['red', 'màu đỏ', '🟥'], ['blue', 'màu xanh dương', '🟦'], ['green', 'màu xanh lá', '🟩'], ['yellow', 'màu vàng', '🟨'], ['pink', 'màu hồng', '🌸'], ['purple', 'màu tím', '🟪'], ['black', 'màu đen', '⬛'], ['white', 'màu trắng', '⬜'], ['one', 'số một', '1️⃣'], ['five', 'số năm', '5️⃣'], ['ten', 'số mười', '🔟']],
      'Transport & places': [['bus', 'xe buýt', '🚌'], ['bike', 'xe đạp', '🚲'], ['boat', 'con thuyền', '⛵'], ['plane', 'máy bay', '✈️'], ['park', 'công viên', '🏞️'], ['beach', 'bãi biển', '🏖️'], ['zoo', 'sở thú', '🦁'], ['shop', 'cửa hàng', '🏪']]
    },
    movers: {
      'Animals': [['bat', 'con dơi', '🦇'], ['bear', 'con gấu', '🐻'], ['dolphin', 'cá heo', '🐬'], ['kangaroo', 'chuột túi', '🦘'], ['lion', 'sư tử', '🦁'], ['panda', 'gấu trúc', '🐼'], ['rabbit', 'con thỏ', '🐰'], ['shark', 'cá mập', '🦈'], ['whale', 'cá voi', '🐋'], ['parrot', 'con vẹt', '🦜']],
      'Health': [['cold', 'cảm lạnh', '🤧'], ['cough', 'ho', '😷'], ['headache', 'đau đầu', '🤕'], ['stomach-ache', 'đau bụng', '🤢'], ['toothache', 'đau răng', '🦷'], ['doctor', 'bác sĩ', '👩‍⚕️'], ['nurse', 'y tá', '🧑‍⚕️'], ['hospital', 'bệnh viện', '🏥'], ['temperature', 'sốt', '🌡️']],
      'Weather': [['sunny', 'nắng', '☀️'], ['cloudy', 'nhiều mây', '☁️'], ['rainy', 'mưa', '🌧️'], ['windy', 'có gió', '🌬️'], ['snowy', 'có tuyết', '❄️'], ['rainbow', 'cầu vồng', '🌈'], ['weather', 'thời tiết', '⛅']],
      'Town & places': [['library', 'thư viện', '📚'], ['market', 'chợ', '🏪'], ['bank', 'ngân hàng', '🏦'], ['cinema', 'rạp chiếu phim', '🎬'], ['station', 'nhà ga', '🚉'], ['swimming pool', 'bể bơi', '🏊'], ['supermarket', 'siêu thị', '🛒'], ['bus stop', 'trạm xe buýt', '🚏'], ['café', 'quán cà phê', '☕']],
      'The world around us': [['river', 'dòng sông', '🏞️'], ['mountain', 'ngọn núi', '⛰️'], ['island', 'hòn đảo', '🏝️'], ['forest', 'khu rừng', '🌲'], ['lake', 'hồ nước', '💧'], ['field', 'cánh đồng', '🌾'], ['waterfall', 'thác nước', '🌊'], ['village', 'ngôi làng', '🏘️']],
      'Sports & hobbies': [['swim', 'bơi', '🏊'], ['skate', 'trượt patin', '⛸️'], ['dance', 'nhảy múa', '💃'], ['climb', 'leo trèo', '🧗'], ['fish', 'câu cá', '🎣'], ['sail', 'chèo thuyền buồm', '⛵'], ['ride', 'cưỡi / đạp xe', '🚴'], ['hop', 'nhảy lò cò', '🦘']],
      'Food': [['pasta', 'mì Ý', '🍝'], ['sandwich', 'bánh kẹp', '🥪'], ['soup', 'súp', '🍲'], ['cheese', 'phô mai', '🧀'], ['salad', 'rau trộn', '🥗'], ['carrot', 'cà rốt', '🥕'], ['noodles', 'mì sợi', '🍜'], ['pancake', 'bánh kếp', '🥞']],
      'Adjectives': [['tall', 'cao', '🦒'], ['short', 'thấp', '🐁'], ['strong', 'khỏe', '💪'], ['weak', 'yếu', '🥀'], ['quiet', 'yên lặng', '🤫'], ['loud', 'ồn ào', '📢'], ['hungry', 'đói', '😋'], ['thirsty', 'khát', '🥵'], ['tired', 'mệt', '😴']]
    },
    flyers: {
      'Materials': [['gold', 'vàng (kim loại)', '🥇'], ['silver', 'bạc', '🥈'], ['wood', 'gỗ', '🪵'], ['glass', 'thủy tinh', '🥃'], ['metal', 'kim loại', '🔩'], ['plastic', 'nhựa', '🧴'], ['paper', 'giấy', '📄'], ['wool', 'len', '🧶']],
      'Work': [['pilot', 'phi công', '🧑‍✈️'], ['police officer', 'cảnh sát', '👮'], ['firefighter', 'lính cứu hỏa', '🧑‍🚒'], ['engineer', 'kỹ sư', '👷'], ['dentist', 'nha sĩ', '🦷'], ['artist', 'họa sĩ', '🧑‍🎨'], ['journalist', 'nhà báo', '📰'], ['scientist', 'nhà khoa học', '🧑‍🔬'], ['cook', 'đầu bếp', '🧑‍🍳']],
      'Time': [['January', 'tháng Một', '📅'], ['spring', 'mùa xuân', '🌷'], ['summer', 'mùa hè', '🏖️'], ['autumn', 'mùa thu', '🍂'], ['winter', 'mùa đông', '⛄'], ['century', 'thế kỉ', '💯'], ['midnight', 'nửa đêm', '🌙'], ['future', 'tương lai', '🚀']],
      'Space & science': [['planet', 'hành tinh', '🪐'], ['rocket', 'tên lửa', '🚀'], ['space', 'vũ trụ', '🌌'], ['moon', 'mặt trăng', '🌙'], ['star', 'ngôi sao', '⭐'], ['astronaut', 'phi hành gia', '🧑‍🚀'], ['telescope', 'kính thiên văn', '🔭'], ['magnet', 'nam châm', '🧲']],
      'Environment': [['desert', 'sa mạc', '🏜️'], ['ocean', 'đại dương', '🌊'], ['jungle', 'rừng rậm', '🌴'], ['volcano', 'núi lửa', '🌋'], ['planet Earth', 'Trái Đất', '🌍'], ['rubbish', 'rác', '🗑️'], ['recycle', 'tái chế', '♻️'], ['insect', 'côn trùng', '🐞']],
      'Travel': [['airport', 'sân bay', '🛫'], ['passport', 'hộ chiếu', '🛂'], ['suitcase', 'va li', '🧳'], ['ticket', 'vé', '🎫'], ['hotel', 'khách sạn', '🏨'], ['map', 'bản đồ', '🗺️'], ['tent', 'cái lều', '⛺'], ['helicopter', 'trực thăng', '🚁']],
      'Feelings': [['bored', 'chán', '🥱'], ['excited', 'hào hứng', '🤩'], ['afraid', 'sợ hãi', '😨'], ['surprised', 'ngạc nhiên', '😮'], ['worried', 'lo lắng', '😟'], ['proud', 'tự hào', '😌'], ['angry', 'tức giận', '😠'], ['friendly', 'thân thiện', '😊']]
    }
  },
  talk: {
    'Animals': ['What is your favourite animal?', 'Which animal can swim?', 'Have you got a pet?', 'Which animal is very big?'],
    'My body & face': ['How many eyes have you got?', 'What colour is your hair?', 'Can you touch your nose?'],
    'Clothes': ['What are you wearing today?', 'What colour are your shoes?', 'Do you like hats?'],
    'Food & drink': ['What do you have for breakfast?', 'Do you like bananas?', 'What is your favourite drink?'],
    'Home': ['How many rooms are there in your house?', 'Where do you sleep?', 'What is in your bedroom?'],
    'School': ['What is your teacher\'s name?', 'What is in your school bag?', 'What do you do at school?'],
    'Toys': ['What is your favourite toy?', 'Can you fly a kite?', 'Do you play with a ball?'],
    'Family & friends': ['How many people are there in your family?', 'Who is your best friend?', 'What does your mum like?'],
    'Colours & numbers': ['What is your favourite colour?', 'How old are you?', 'What colour is the sky?'],
    'Transport & places': ['How do you go to school?', 'Do you like the beach?', 'What can you see at the zoo?'],
    'Health': ['What do you do when you have a cold?', 'Have you ever been to hospital?'],
    'Weather': ['What is the weather like today?', 'What do you wear when it is rainy?'],
    'Town & places': ['Is there a library near your house?', 'What can you buy at the market?'],
    'The world around us': ['Have you been to the mountains?', 'Would you like to live on an island?'],
    'Sports & hobbies': ['Can you swim?', 'What do you do at the weekend?'],
    'Food': ['What do you like eating for lunch?', 'Can you cook?'],
    'Adjectives': ['Who is the tallest in your family?', 'When do you feel tired?'],
    'Materials': ['What is your table made of?', 'Which things can we recycle?'],
    'Work': ['What job would you like to do in the future?', 'What does a firefighter do?'],
    'Time': ['Which season do you like best? Why?', 'When is your birthday?'],
    'Space & science': ['Would you like to go to space?', 'What can you see in the sky at night?'],
    'Environment': ['How can we help our planet?', 'Have you ever seen the ocean?'],
    'Travel': ['Where did you go on your last holiday?', 'What do you put in your suitcase?'],
    'Feelings': ['What makes you excited?', 'What do you do when you feel bored?']
  },
  /* Cảnh tranh “Let's talk!” — đồ vật đặt trên nền phòng/khung cảnh (x, y %) */
  scenes: [
    { id: 'party', n: 'My friend\'s birthday', bg: 'room', items: [['cake', '🎂', 22, 62], ['balloon', '🎈', 12, 22], ['present', '🎁', 70, 70], ['girl', '👧', 55, 52], ['boy', '👦', 38, 58], ['grandmother', '👵', 82, 46], ['baby', '👶', 88, 70], ['dog', '🐶', 46, 82], ['robot', '🤖', 66, 36], ['ice cream', '🍦', 30, 40], ['clock', '🕰️', 50, 12], ['window', '🪟', 80, 16]],
      q: ['How many balloons can you see?', 'Whose birthday is it?', 'What is the dog doing?', 'What do you do on your birthday?', 'Is the grandmother happy?'] },
    { id: 'park', n: 'In the park', bg: 'park', items: [['tree', '🌳', 15, 40], ['kite', '🪁', 60, 14], ['bike', '🚲', 34, 74], ['duck', '🦆', 74, 78], ['ball', '⚽', 52, 82], ['sun', '☀️', 88, 12], ['flower', '🌼', 22, 84], ['bird', '🐦', 38, 20], ['boy', '👦', 48, 60], ['woman', '👩', 82, 56], ['dog', '🐕', 64, 68], ['bench', '🪑', 10, 70]],
      q: ['What is the boy doing?', 'Where is the duck?', 'What colour is the kite?', 'What do you like doing in the park?', 'Is it sunny or rainy?'] },
    { id: 'class', n: 'At school', bg: 'room', items: [['teacher', '🧑‍🏫', 20, 44], ['board', '📋', 22, 16], ['computer', '💻', 70, 52], ['book', '📕', 48, 70], ['pencil', '✏️', 58, 76], ['ruler', '📏', 36, 80], ['clock', '🕰️', 84, 12], ['girl', '👧', 60, 46], ['boy', '👦', 40, 48], ['bag', '🎒', 86, 74], ['plant', '🪴', 8, 76], ['globe', '🌍', 74, 24]],
      q: ['What is on the teacher\'s table?', 'How many children are there?', 'What is your favourite subject?', 'What is in your school bag?', 'What time is it?'] }
  ],
  /* Bài hát / chant tự soạn — đọc bằng giọng máy, chữ chạy theo */
  songs: [
    { n: 'Colours everywhere 🎨', lv: 'starters', lines: ['Red, red, an apple is red.', 'Yellow, yellow, a banana is yellow.', 'Green, green, the grass is green.', 'Blue, blue, the sky is blue.', 'Colours, colours, everywhere I look!'] },
    { n: 'At the zoo 🦁', lv: 'starters', lines: ['Let\'s go to the zoo today!', 'The monkey climbs, the monkey plays.', 'The elephant is big and grey.', 'The giraffe is tall, hooray, hooray!', 'Goodbye animals, see you another day!'] },
    { n: 'Head, hands and feet 🙌', lv: 'starters', lines: ['Touch your head, touch your nose.', 'Clap your hands, touch your toes.', 'Open your eyes, open your mouth.', 'Turn around and sit down now!'] },
    { n: 'What\'s the weather like? ⛅', lv: 'movers', lines: ['What\'s the weather like today?', 'It\'s sunny, let\'s go out and play!', 'It\'s rainy, take your coat today.', 'It\'s windy, fly your kite away!', 'It\'s snowy, let\'s build a snowman, hooray!'] },
    { n: 'Where were you yesterday? 🕰️', lv: 'movers', lines: ['Where were you yesterday?', 'I was at the library, reading all day.', 'Where was he last Sunday?', 'He was at the swimming pool, swimming away.'] },
    { n: 'When I grow up 🚀', lv: 'flyers', lines: ['When I grow up, what will I be?', 'A pilot flying over the sea.', 'A scientist with a telescope to see,', 'The planets and the stars, all shining for me.', 'I will work hard, and you will see!'] }
  ]
};
