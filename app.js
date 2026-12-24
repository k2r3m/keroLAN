const stories = [
  {
    id: 'morning-walk', level: 'A1', category: 'story', categoryName: 'Günlük yaşam', minutes: 3, words: 96,
    title: 'A Morning Walk', deck: 'Mia güne kısa bir yürüyüşle başlıyor. A1 seviyesinde, sakin bir günlük yaşam hikâyesi.', art: 'morning', emoji: '🚶🏻‍♀️',
    paragraphs: [
      'Mia wakes up early on Saturday. The sky is soft and blue. She puts on her red coat and walks to the small park. A little dog runs beside her.',
      'Mia smiles and says, “What a lovely morning!” At home, she makes warm tea and reads a short book.',
      'She waves to the dog before she leaves. The walk is short, but it makes her feel happy and ready for the day.'
    ]
  },
  {
    id: 'clever-fox', level: 'A1', category: 'tale', categoryName: 'Masal', minutes: 3, words: 101,
    title: 'The Clever Fox', deck: 'Küçük bir kuşun akıllıca karar verdiği kısa bir hayvan masalı.', art: 'fox', emoji: '🦊',
    paragraphs: [
      'One evening, a fox finds a quiet garden. A small bird sits in a tree. “Can you sing for me?” asks the fox.',
      'The bird opens its beak, but it keeps the seed in its mouth. The fox waits. The bird flies away with the seed. It is clever to think before you speak.',
      'Later, the bird drops the seed beside a rose. The fox learns that a kind voice can be better than a trick.'
    ]
  },
  {
    id: 'lion-mouse', level: 'A2', category: 'tale', categoryName: 'Masal', minutes: 4, words: 138,
    title: 'The Lion and the Mouse', deck: 'Küçük bir iyiliğin büyük bir dostluğa dönüşebileceğini anlatan bilinen masal.', art: 'lion', emoji: '🦁',
    paragraphs: [
      'One day, a little mouse runs across a lion’s nose. The lion wakes up and catches the mouse with one huge paw. “Please let me go,” says the mouse. “One day I may help you.”',
      'The lion laughs, but he lets the mouse go. Later, hunters catch the lion in a net. The mouse hears his roar, bites the ropes, and sets him free. Even a small friend can be a great help.',
      'After that day, the lion and the mouse become friends. They meet near the river and share stories.'
    ]
  },
  {
    id: 'new-hobby', level: 'A2', category: 'story', categoryName: 'Günlük yaşam', minutes: 4, words: 124,
    title: 'A New Hobby', deck: 'Sam yeni bir uğraş deniyor ve küçük adımlarla ilerliyor.', art: 'hobby', emoji: '🎨',
    paragraphs: [
      'Sam wants to try something new after school. His friend Lina shows him how to draw simple flowers. At first, Sam feels unsure. His lines are not straight, and his first picture looks funny.',
      'Lina smiles and says, “Practice makes it easier.” Sam draws for ten minutes each day. A week later, he makes a bright card for his grandmother. Now drawing is his favorite hobby.',
      'Sam feels proud and shows his card to the class. His friends ask him to draw a cat next.'
    ]
  },
  {
    id: 'bees-flowers', level: 'B1', category: 'facts', categoryName: 'Bilgi köşesi', minutes: 4, words: 131,
    title: 'Bees and Flowers', deck: 'Arıların bitkilere ve bahçelere nasıl yardım ettiğini keşfet.', art: 'bees', emoji: '🐝',
    paragraphs: [
      'On a warm day, a bee visits a flower. It drinks sweet nectar and carries tiny grains of pollen to another flower. This simple journey helps plants make seeds.',
      'Many fruits and vegetables grow because bees move pollen between flowers. Gardens give bees food, while bees help gardens grow. A small visitor can do important work.',
      'Some bees also help farms grow more food. Planting different flowers gives bees a safe place to visit.'
    ]
  },
  {
    id: 'rainbow-light', level: 'B1', category: 'facts', categoryName: 'Bilgi köşesi', minutes: 4, words: 128,
    title: 'How a Rainbow Appears', deck: 'Yağmurdan sonra gökyüzünde renklerin nasıl belirdiğini öğren.', art: 'rainbow', emoji: '🌈',
    paragraphs: [
      'After a rain shower, sunlight shines through drops of water in the air. Each tiny drop bends and separates the light into colors. Red, orange, yellow, green, blue, and violet appear in an arc.',
      'A rainbow is not a solid bridge. It is light seen from the right place. If you move, the view can change, too.',
      'Rainbows appear when the sun is behind you and rain is in front. Two people may see different rainbows because they see the light from different places.'
    ]
  },
  {
    id: 'trade-truce', level: 'B1', category: 'news', categoryName: 'Önemli haber', minutes: 3, words: 73, date: '24 ARALIK 2026', art: 'news', emoji: '🌐',
    title: 'US and China Extend a Trade Pause', deck: 'The two countries agreed to keep some trade rules in place for six more months.',
    paragraphs: [
      'The US and China agreed to keep a trade pause for six more months. This means some extra taxes on goods will stay low. Both countries also plan to talk again.',
      'Experts say the pause may help, but problems could return in 2027. A truce is a short stop in a conflict. The next talks will help both sides decide what to do.'
    ],
    source: { name: 'Associated Press', url: 'https://apnews.com/article/35c0c1d24eaae230333cc930de3d7061' }
  },
  {
    id: 'myanmar-ceasefire', level: 'A2', category: 'news', categoryName: 'Önemli haber', minutes: 3, words: 70, date: '24 ARALIK 2026', art: 'ceasefire', emoji: '🕊️',
    title: 'A Christmas Pause in Myanmar', deck: 'A short pause in fighting was announced for Christmas.',
    paragraphs: [
      'Myanmar’s military leader announced a 36-hour pause in fighting for Christmas. It will begin at six in the evening on Thursday and end at six in the morning on Saturday.',
      'He said the pause would let Christian people celebrate Christmas. Peace talks are planned for December 28 to 30. The pause is short and comes from one side. It does not end the conflict.'
    ],
    source: { name: 'Associated Press', url: 'https://apnews.com/article/c5b60b7011517c03617dc274fab1e07c' }
  },
  {
    id: 'market-day', level: 'A1', category: 'story', categoryName: 'Günlük yaşam', minutes: 3, words: 81,
    title: 'A Day at the Market', deck: 'Alex babasıyla pazara gidiyor; alışveriş ve yeni kelimeler öğreniyor.', art: 'market', emoji: '🧺',
    paragraphs: [
      'On Sunday, Alex goes to the market with his father. They carry a blue bag and a short list. Alex sees red apples, fresh bread, and yellow flowers. He asks the seller for two apples.',
      'The seller smiles and puts them in the bag. At home, Alex helps wash the fruit. They make a simple lunch together. Alex says the market is fun, and his father agrees.'
    ]
  },
  {
    id: 'library-after-school', level: 'A1', category: 'story', categoryName: 'Günlük yaşam', minutes: 3, words: 79,
    title: 'A Visit to the Library', deck: 'Elif kendine denizle ilgili yeni bir kitap buluyor.', art: 'library', emoji: '📚',
    paragraphs: [
      'Elif visits the library after school. She wants a book about the sea. A kind librarian shows her a blue book with pictures. Elif reads the first page at a quiet table.',
      'The story has a small boat and a brave cat. She takes the book home with her library card. On the bus, she reads one more page. She plans to return the book next week.'
    ]
  },
  {
    id: 'paper-boat', level: 'A2', category: 'tale', categoryName: 'Masal', minutes: 4, words: 96,
    title: 'Noah and the Paper Boat', deck: 'Küçük bir kâğıt tekne, Noah’ı yağmur sonrası maceraya çıkarıyor.', art: 'paperboat', emoji: '⛵',
    paragraphs: [
      'After the rain, Noah folds a paper boat. He places it in a little stream near his house. The boat moves slowly past leaves and stones. Noah walks beside the water, but he does not touch it.',
      'A sudden wind pushes the boat under a bridge. Noah uses a long stick to bring it back. He puts the boat on his desk and draws a small flag. Tomorrow, he wants to build a bigger boat with his sister.'
    ]
  },
  {
    id: 'moon-phases', level: 'A2', category: 'facts', categoryName: 'Bilgi köşesi', minutes: 4, words: 92,
    title: 'Why the Moon Looks Different', deck: 'Ayın görünüşü neden değişiyor? Gökyüzüne bakarak öğren.', art: 'moon', emoji: '🌙',
    paragraphs: [
      'The moon looks different during the month. Some nights, we see a thin bright curve. On other nights, the moon looks round. It does not make its own light.',
      'Sunlight shines on the moon, and we see its bright part from Earth. Clouds can hide the moon for a while. People have watched it for thousands of years. The moon helps us notice how the sky changes.'
    ]
  },
  {
    id: 'lost-lantern', level: 'A2', category: 'tale', categoryName: 'Masal', minutes: 4, words: 100,
    title: 'The Lantern in the Woods', deck: 'Mina, ormanda kaybolan küçük bir köpeğe yardım ediyor.', art: 'lantern', emoji: '🏮',
    paragraphs: [
      'One dark evening, Mina walks home through the woods. She sees a small light under a tree. It is a lantern beside a lost puppy. Mina calls softly, but the puppy is scared.',
      'She sits nearby and offers it some water. Soon, the puppy comes closer. A tag on its collar has a phone number. Mina calls the family, and they come to find their pet. The walk home feels brighter now.'
    ]
  },
  {
    id: 'autumn-leaves', level: 'B1', category: 'facts', categoryName: 'Bilgi köşesi', minutes: 4, words: 111,
    title: 'Why Leaves Change Color', deck: 'Sonbaharda ağaç yapraklarının rengi nasıl değişiyor?', art: 'leaves', emoji: '🍂',
    paragraphs: [
      'During warm months, leaves use sunlight to make food. A green substance called chlorophyll helps this process. In autumn, many trees stop making as much chlorophyll. The green color fades, and yellow or orange colors become easier to see.',
      'Some leaves turn red because the tree makes another pigment. Weather and the type of tree affect the colors. After leaves fall, they break down and add nutrients to the soil. This is one way nature reuses material.'
    ]
  },
  {
    id: 'class-project', level: 'B1', category: 'story', categoryName: 'Günlük yaşam', minutes: 5, words: 122,
    title: 'A Project for the Park', deck: 'Dört öğrenci, herkes için daha güzel bir park tasarlıyor.', art: 'team', emoji: '🧑‍🤝‍🧑',
    paragraphs: [
      'Four students work together on a class project about clean parks. First, they agree on a simple question: what makes a park pleasant for everyone? Ada looks for facts, Ben draws a map, and two classmates ask neighbors for ideas. They meet after class and share their notes.',
      'One day, they disagree about where to place a new bench. They listen to each other and choose a spot near the shade. Their poster explains the plan and asks visitors to keep the park tidy. Working together takes patience, but each person adds something useful.'
    ]
  },
  {
    id: 'train-ride', level: 'B1', category: 'story', categoryName: 'Günlük yaşam', minutes: 5, words: 118,
    title: 'The Window Seat', deck: 'Deniz tren yolculuğunda küçük ayrıntıları fark ediyor.', art: 'train', emoji: '🚆',
    paragraphs: [
      'On Friday, Deniz takes a train to visit his cousin in another town. He checks the departure time and finds his seat by the window. During the trip, fields, small villages, and a wide river pass by. A child across the aisle points to a flock of birds.',
      'Deniz writes the names of places in his notebook. When the train stops, his cousin is waiting on the platform. They walk to a bakery and plan a route to the old bridge. Deniz enjoys the visit, but he also likes the quiet ride home.'
    ]
  },
  {
    id: 'before-school', level: 'A1', category: 'story', categoryName: 'Günlük yaşam', minutes: 3, words: 91,
    title: 'Getting Ready for School', deck: 'Ece ve kardeşi, sakin bir okul sabahı için hazırlanıyor.', art: 'morning', emoji: '🎒',
    paragraphs: [
      'On Monday, Ece wakes up when her alarm rings. She gets dressed and makes her bed. Her father puts toast and an apple on the table.',
      'Ece fills her water bottle and checks her school bag. She walks to the bus stop with her brother. The bus arrives on time, and they start the day calmly.'
    ]
  },
  {
    id: 'after-school-snack', level: 'A1', category: 'story', categoryName: 'Günlük yaşam', minutes: 3, words: 90,
    title: 'A Snack After School', deck: 'Arda, okuldan sonra kardeşiyle küçük bir atıştırmalık hazırlıyor.', art: 'market', emoji: '🍎',
    paragraphs: [
      'After school, Arda feels hungry. He washes an apple and cuts it into small pieces. His sister makes a cup of milk.',
      'They sit at the kitchen table and talk about their day. Arda tells her about a fun science lesson. Then he puts his books away and gets ready for homework.'
    ]
  },
  {
    id: 'busy-saturday', level: 'A2', category: 'story', categoryName: 'Günlük yaşam', minutes: 4, words: 105,
    title: 'A Busy Saturday at Home', deck: 'Derya ve kardeşi ev işlerini paylaşarak hafta sonuna hazırlanıyor.', art: 'home', emoji: '🧹',
    paragraphs: [
      'On Saturday morning, Derya writes a short list of chores. She waters the plants while her brother sorts the laundry. They tidy the living room before their grandparents visit.',
      'After lunch, Derya walks to the shop to buy bread. Her brother stays home and sets the table. When the family arrives, everything is ready.'
    ]
  },
  {
    id: 'cooking-soup', level: 'A2', category: 'story', categoryName: 'Günlük yaşam', minutes: 4, words: 110,
    title: 'Making Soup Together', deck: 'Emir ve teyzesi akşam yemeği için sebze çorbası hazırlıyor.', art: 'market', emoji: '🥣',
    paragraphs: [
      'Emir and his aunt decide to make vegetable soup for dinner. They wash carrots and potatoes, then cut them carefully. His aunt explains why the vegetables should be cooked slowly.',
      'Emir stirs the pot and sets the timer. While they wait, they prepare bread and a small salad. The soup smells wonderful, and they share the meal together.'
    ]
  },
  {
    id: 'lunch-break', level: 'B1', category: 'story', categoryName: 'Günlük yaşam', minutes: 4, words: 122,
    title: 'A Lunch Break with a Friend', deck: 'Zeynep kısa bir öğle arasında arkadaşına destek oluyor.', art: 'hobby', emoji: '☕',
    paragraphs: [
      'During her lunch break, Zeynep meets a friend at a quiet café. They both have a busy week, so they choose a simple meal. Her friend explains a problem with a new project.',
      'Zeynep listens and asks what kind of help would be useful. Together, they make a short plan for the afternoon. The conversation is brief, but her friend feels less worried. They promise to check in again after work.'
    ]
  },
  {
    id: 'new-neighbor', level: 'B1', category: 'story', categoryName: 'Günlük yaşam', minutes: 4, words: 124,
    title: 'Meeting a New Neighbor', deck: 'Kerem yeni taşınan komşularına yardım ederek tanışıyor.', art: 'team', emoji: '📦',
    paragraphs: [
      'When a new family moves into the flat upstairs, Kerem decides to welcome them. He knocks on their door and introduces himself. The parents are carrying boxes, so he offers to help.',
      'They carry a lamp and two bags into the living room. Later, the family invites him for tea. They talk about nearby shops and the best bus route. By the end of the evening, the building feels friendlier.'
    ]
  },
  {
    id: 'balanced-workday', level: 'B2', category: 'story', categoryName: 'Günlük yaşam', minutes: 5, words: 142,
    title: 'A Balanced Workday', deck: 'Selin dikkatini koruyup beklenmedik işleri plana göre yönetiyor.', art: 'library', emoji: '🗓️',
    paragraphs: [
      'Selin begins her workday by reviewing three priorities instead of opening every message at once. She blocks time for a difficult report and turns off unnecessary alerts. When a colleague asks for help, she agrees on a brief meeting later in the morning.',
      'At lunch, she steps outside for a walk rather than eating at her desk. Unexpected requests still appear, but she adjusts the schedule without losing sight of her main task. Before finishing, she writes down what remains and chooses a realistic first step for tomorrow. This routine helps her work steadily without letting the day take over.'
    ]
  },
  {
    id: 'moving-day', level: 'B2', category: 'story', categoryName: 'Günlük yaşam', minutes: 5, words: 136,
    title: 'Moving Into a New Flat', deck: 'Deniz ve arkadaşları taşınma gününü planlı biçimde geçiriyor.', art: 'train', emoji: '🪴',
    paragraphs: [
      'On moving day, Deniz labels each box before the furniture leaves his old flat. His friends arrive early, and they agree to carry the heavier items together. The lift is small, so they protect the corners and take several careful trips.',
      'At the new place, Deniz checks that the water and electricity work. After unpacking the essentials, everyone sits on the floor for a simple meal. The apartment is still untidy, yet it already feels like a fresh start.'
    ]
  },
  {
    id: 'community-garden', level: 'C1', category: 'story', categoryName: 'Günlük yaşam', minutes: 6, words: 148,
    title: 'Making Room for a Community Garden', deck: 'Bir mahalle bahçesi, komşuların birlikte çalışmasına alan açıyor.', art: 'bees', emoji: '🌱',
    paragraphs: [
      'Residents of a crowded neighborhood have turned an unused lot into a shared garden. At first, the proposal seemed ambitious because the soil was poor and nobody knew who would maintain the space. Instead of abandoning the idea, volunteers tested the ground and divided the work into manageable tasks.',
      'Some planted herbs, while others built raised beds from reclaimed wood. The project has improved access to fresh produce and given neighbors a reason to meet. More unexpectedly, it has also created a common space where disagreements can be discussed face to face. The garden now demonstrates how a modest local effort can strengthen a community over time.'
    ]
  }
];

const storyTitleTranslations = {
  'morning-walk': 'Sabah yürüyüşü',
  'clever-fox': 'Akıllı tilki',
  'lion-mouse': 'Aslan ve fare',
  'new-hobby': 'Yeni bir uğraş',
  'bees-flowers': 'Arılar ve çiçekler',
  'rainbow-light': 'Gökkuşağı nasıl oluşur?',
  'trade-truce': 'ABD ve Çin ticaret arasını uzatıyor',
  'myanmar-ceasefire': 'Myanmar’da Noel için çatışmalara ara',
  'market-day': 'Pazarda bir gün',
  'library-after-school': 'Kütüphaneye ziyaret',
  'paper-boat': 'Noah ve kâğıt tekne',
  'moon-phases': 'Ay neden farklı görünür?',
  'lost-lantern': 'Ormandaki fener',
  'autumn-leaves': 'Yapraklar neden renk değiştirir?',
  'class-project': 'Park için bir proje',
  'train-ride': 'Pencere kenarı koltuğu',
  'before-school': 'Okula hazırlanmak',
  'after-school-snack': 'Okuldan sonra atıştırmalık',
  'busy-saturday': 'Evde yoğun bir cumartesi',
  'cooking-soup': 'Birlikte çorba yapmak',
  'lunch-break': 'Bir arkadaşla öğle arası',
  'new-neighbor': 'Yeni bir komşuyla tanışmak',
  'balanced-workday': 'Dengeli bir çalışma günü',
  'moving-day': 'Yeni bir eve taşınmak',
  'community-garden': 'Mahalle bahçesine yer açmak'
};

const gameWordPacks = {
  easy: ['apple', 'bank', 'cake', 'dance', 'egg', 'father', 'game', 'homework', 'idea', 'juice', 'kitchen', 'learn', 'market', 'night', 'office'],
  medium: ['ability', 'behaviour', 'cause', 'decision', 'effect', 'field', 'gallery', 'habit', 'increase', 'journalist', 'knee', 'laptop', 'manage', 'network', 'opportunity'],
  hard: ['acknowledge', 'balance', 'circumstance', 'database', 'emerge', 'feedback', 'generation', 'hypothesis', 'imagination', 'justify', 'keyboard', 'laboratory', 'maintain', 'negotiate', 'outcome']
};

const gameClueTranslations = {
  apple: 'Kırmızı veya yeşil olabilen yuvarlak bir meyve.',
  bank: 'İnsanların oturabildiği, genellikle parkta bulunan uzun koltuk.',
  cake: 'Özel günlerde sıkça yenilen tatlı ve fırında pişmiş yiyecek.',
  dance: 'Müzikle birlikte yapılan ritmik vücut hareketleri.',
  egg: 'Tavuktan gelen ve kahvaltıda sıkça yenen yiyecek.',
  father: 'Bir çocuğun erkek ebeveyni.',
  game: 'Eğlenmek veya yarışmak için oynanan etkinlik.',
  homework: 'Öğrencinin okuldan sonra tamamlaması gereken çalışma.',
  idea: 'Bir kişinin zihninde oluşan düşünce veya plan.',
  juice: 'Meyve veya sebzeden elde edilen içecek.',
  kitchen: 'Yemeklerin hazırlandığı ve pişirildiği oda.',
  learn: 'Çalışma veya deneyim yoluyla yeni bilgi edinmek.',
  market: 'Yiyeceklerin ve başka ürünlerin alınıp satıldığı yer.',
  night: 'Akşamdan sabaha kadar süren karanlık zaman.',
  office: 'İnsanların işlerini yaptığı çalışma yeri.',
  ability: 'Bir şeyi başarıyla yapmaya yarayan güç veya beceri.',
  behaviour: 'Bir kişinin belirli bir durumda nasıl davrandığı.',
  cause: 'Bir olaya veya duruma yol açan şey.',
  decision: 'Düşünüp seçenekler arasından birini seçme sonucu.',
  effect: 'Bir olayın veya eylemin oluşturduğu sonuç.',
  field: 'Üzerinde ekin yetiştirilen geniş açık arazi.',
  gallery: 'Sanat eserlerinin sergilendiği yer.',
  habit: 'Sık sık tekrarlanan ve zamanla alışkanlık olan davranış.',
  increase: 'Sayı, miktar veya boyut bakımından büyümek ya da büyütmek.',
  journalist: 'Haberleri araştırıp yazan veya sunan kişi.',
  knee: 'Bacağın ortasında bükülmesini sağlayan eklem.',
  laptop: 'Taşınabilen ve pille çalışabilen küçük bilgisayar.',
  manage: 'Bir işi veya durumu başarıyla yürütmek ya da kontrol etmek.',
  network: 'Birbirine bağlı insan, bilgisayar veya sistemler grubu.',
  opportunity: 'Bir şeyi yapmak için uygun veya elverişli durum.',
  acknowledge: 'Bir şeyin doğru olduğunu kabul etmek veya birini tanımak.',
  balance: 'Farklı şeylerin dengeli veya uyumlu durumda olması.',
  circumstance: 'Bir olayın gerçekleştiği koşul veya durum.',
  coherent: 'Fikirleri birbiriyle uyumlu, açık ve mantıklı olan.',
  database: 'Bilgilerin bilgisayarda düzenli biçimde saklandığı dijital koleksiyon.',
  deliberate: 'Kasıtlı olarak veya dikkatlice düşünerek yapılan.',
  emerge: 'Gizli ya da belirsiz durumdan görünür hâle gelmek.',
  feedback: 'Bir çalışma veya davranış hakkında verilen yorum ya da değerlendirme.',
  fluctuate: 'Zaman içinde yükselip alçalmak veya değişkenlik göstermek.',
  generation: 'Yaklaşık aynı zamanda doğmuş ve yaşayan insanlar grubu.',
  hypothesis: 'Araştırma yoluyla sınanabilecek açıklama veya varsayım.',
  imagination: 'Zihinde yeni fikirler, görüntüler veya durumlar kurma yeteneği.',
  inevitable: 'Kaçınılması mümkün olmayan.',
  justify: 'Bir karar veya davranış için geçerli nedenler sunmak.',
  knowledge: 'Öğrenme veya deneyim yoluyla edinilmiş bilgi.',
  keyboard: 'Bilgisayara harf ve sayı yazmak için kullanılan tuşlar.',
  laboratory: 'Bilimsel deneylerin ve araştırmaların yapıldığı oda veya bina.',
  maintain: 'Bir şeyi aynı durumda sürdürmek veya korumak.',
  negotiate: 'Anlaşmaya varmak amacıyla görüşme yapmak.',
  outcome: 'Bir eylem veya sürecin sonunda ortaya çıkan sonuç.'
};

const levelTestQuestions = [
  { level:'A1', area:'DİL BİLGİSİ', prompt:'She ___ breakfast at seven every morning.', options:['eats','ate','eating','eat'], answer:0, explanation:'She/he/it ile geniş zamanda fiile genellikle -s eklenir: eats.' },
  { level:'A1', area:'KELİME', prompt:'The book is ___ the table.', options:['on','to','from','with'], answer:0, explanation:'On, bir şeyin yüzeyinde olduğunu anlatır: masanın üzerinde.' },
  { level:'A1', area:'OKUMA', prompt:'Mina has two sisters. She visits them on Sundays. Who does Mina visit?', options:['Her sisters','Her teacher','Her friends','Her parents'], answer:0, explanation:'“Them” burada Mina’nın iki kız kardeşini anlatıyor.' },
  { level:'A1', area:'KELİME', prompt:'What does “quiet” mean?', options:['Sessiz','Aç','Pahalı','Hızlı'], answer:0, explanation:'Quiet, gürültünün az olduğu veya sessiz anlamına gelir.' },
  { level:'A2', area:'DİL BİLGİSİ', prompt:'Last weekend, we ___ the old town.', options:['visited','visit','visiting','visits'], answer:0, explanation:'Last weekend geçmiş zamanı gösterir; visit fiilinin geçmiş hâli visited olur.' },
  { level:'A2', area:'DİL BİLGİSİ', prompt:'There aren’t ___ apples left.', options:['any','much','a','every'], answer:0, explanation:'Olumsuz cümlelerde sayılabilen çoğul isimlerle “any” kullanılır.' },
  { level:'A2', area:'KELİME', prompt:'If you borrow a book, what do you usually do?', options:['Use it and return it later','Buy it for someone','Write a new book','Throw it away'], answer:0, explanation:'Borrow, bir şeyi kullanmak üzere ödünç alıp sonra geri vermektir.' },
  { level:'A2', area:'OKUMA', prompt:'Leo usually rides his bike to school, but today it is raining, so his father drives him. How did Leo go today?', options:['By car','By bike','On foot','By train'], answer:0, explanation:'Babası Leo’yu arabayla götürüyor; “drives him” bunu anlatır.' },
  { level:'B1', area:'DİL BİLGİSİ', prompt:'If I finish my homework early, I ___ my friend.', options:['will call','would called','called','have call'], answer:0, explanation:'Gerçekleşmesi mümkün bir gelecek koşulunda if bölümünden sonra geniş zaman, sonuç bölümünde “will” kullanılır.' },
  { level:'B1', area:'DİL BİLGİSİ', prompt:'These photos ___ during our trip.', options:['were taken','took','are taking','have took'], answer:0, explanation:'Fotoğraflar çekilen şey olduğu için edilgen yapı gerekir: were taken.' },
  { level:'B1', area:'KELİME', prompt:'“Although the café was busy, we found a table.” What does “although” show?', options:['A contrast','A reason','A time','A result'], answer:0, explanation:'Although, iki düşünce arasında karşıtlık kurar; Türkçede “-e rağmen” anlamı verir.' },
  { level:'B1', area:'OKUMA', prompt:'The library closes at 6 on weekdays. On Thursday, Anna arrived at 6:10 and found the doors locked. Why could she not enter?', options:['She arrived after closing time','The library opened late','She forgot her library card','It was a weekend'], answer:0, explanation:'Anna kütüphane kapandıktan on dakika sonra gelmiş.' },
  { level:'B2', area:'DİL BİLGİSİ', prompt:'If they ___ the map, they wouldn’t have gotten lost.', options:['had checked','check','would check','have checked'], answer:0, explanation:'Geçmişte gerçekleşmemiş bir koşul anlatılıyor; if bölümünde “had + past participle” kullanılır.' },
  { level:'B2', area:'DİL BİLGİSİ', prompt:'The report, ___ was published Monday, describes the changes.', options:['which','who','where','whose'], answer:0, explanation:'Report bir nesne olduğu için onu açıklayan ilgi zamiri “which” olur.' },
  { level:'B2', area:'KELİME', prompt:'A flexible schedule is one that is…', options:['easy to change','always expensive','difficult to understand','the same every day'], answer:0, explanation:'Flexible, ihtiyaca göre değiştirilebilen veya uyarlanabilen demektir.' },
  { level:'B2', area:'OKUMA', prompt:'Several trains were canceled, so Mara’s team moved its meeting online. They still began at 10, and all six members joined. What can you infer?', options:['The online meeting helped them meet despite travel problems','The meeting was canceled','Only Mara attended','The team changed the meeting to the next day'], answer:0, explanation:'Çevrim içi toplantı, tren iptallerine rağmen ekibin buluşmasını sağlamış.' },
  { level:'C1', area:'DİL BİLGİSİ', prompt:'The plan was approved, ___ several concerns raised during the review.', options:['despite','whereas','unless','because of'], answer:0, explanation:'Despite, isimden önce gelerek “-e rağmen” anlamında karşıtlık kurar.' },
  { level:'C1', area:'DİL BİLGİSİ', prompt:'Had the data been collected earlier, the team ___ the trend before the launch.', options:['might have spotted','will spot','spots','had spot'], answer:0, explanation:'Devrik koşul yapısı “Had …” ile başlıyor; olası geçmiş sonuç için “might have + past participle” kullanılır.' },
  { level:'C1', area:'KELİME', prompt:'The editor asked for a more ___ explanation because the argument was hard to follow.', options:['coherent','accidental','reluctant','scarce'], answer:0, explanation:'Coherent, fikirleri açık ve mantıklı biçimde birbirine bağlanan demektir.' },
  { level:'C1', area:'OKUMA', prompt:'The article does not reject remote work. It says the benefits depend on the task and on how teams communicate. What is the main point?', options:['Remote work is always better','Its value varies with the work and communication','Teams should stop communicating','Every task must be done at home'], answer:1, explanation:'Metin uzaktan çalışmayı bütünüyle savunmuyor; yararının işe ve iletişime göre değiştiğini söylüyor.' }
];

const sentenceTranslations = {
  'morning-walk': [
    'Mia cumartesi günü erken uyanır.',
    'Gökyüzü yumuşak tonlarda ve mavidir.',
    'Kırmızı montunu giyer ve küçük parka yürür.',
    'Küçük bir köpek onun yanında koşar.',
    'Mia gülümser ve “Ne güzel bir sabah!” der.',
    'Evde ılık çay yapar ve kısa bir kitap okur.',
    'Ayrılmadan önce köpeğe el sallar.',
    'Yürüyüş kısa sürer ama onu mutlu ve güne hazır hissettirir.'
  ],
  'clever-fox': [
    'Bir akşam tilki sessiz bir bahçe bulur.',
    'Küçük bir kuş ağacın üzerine konar.',
    'Tilki, “Benim için şarkı söyler misin?” diye sorar.',
    'Kuş gagasını açar ama tohumu ağzında tutar.',
    'Tilki bekler.',
    'Kuş tohumla birlikte uçarak uzaklaşır.',
    'Konuşmadan önce düşünmek akıllıcadır.',
    'Daha sonra kuş tohumu bir gülün yanına düşürür.',
    'Tilki, nazik bir sesin bir oyundan daha iyi olabileceğini öğrenir.'
  ],
  'lion-mouse': [
    'Bir gün küçük bir fare aslanın burnunun üzerinden koşar.',
    'Aslan uyanır ve fareyi kocaman patisiyle yakalar.',
    'Fare, “Lütfen beni bırak,” der.',
    '“Belki bir gün sana yardım edebilirim.”',
    'Aslan güler ama fareyi bırakır.',
    'Daha sonra avcılar aslanı bir ağa yakalar.',
    'Fare kükremesini duyar, ipleri ısırır ve aslanı kurtarır.',
    'Küçük bir arkadaş bile çok yardımcı olabilir.',
    'O günden sonra aslanla fare arkadaş olur.',
    'Nehir yakınında buluşup birbirlerine hikâyeler anlatırlar.'
  ],
  'new-hobby': [
    'Sam okuldan sonra yeni bir şey denemek ister.',
    'Arkadaşı Lina ona basit çiçekler çizmeyi gösterir.',
    'Başta Sam kendinden emin değildir.',
    'Çizgileri düz değildir ve ilk resmi komik görünür.',
    'Pratik yapmak işi kolaylaştırır.',
    'Sam her gün on dakika resim çizer.',
    'Bir hafta sonra büyükannesi için renkli bir kart yapar.',
    'Artık resim çizmek en sevdiği uğraştır.',
    'Sam gurur duyar ve kartını sınıfa gösterir.',
    'Arkadaşları ondan sırada bir kedi çizmesini ister.'
  ],
  'bees-flowers': [
    'Ilık bir günde bir arı çiçeği ziyaret eder.',
    'Tatlı nektar içer ve minik polen tanelerini başka bir çiçeğe taşır.',
    'Bu basit yolculuk bitkilerin tohum üretmesine yardım eder.',
    'Arılar poleni çiçekler arasında taşıdığı için birçok meyve ve sebze yetişir.',
    'Bahçeler arılara yiyecek sağlar; arılar da bahçelerin büyümesine yardım eder.',
    'Küçük bir ziyaretçi önemli bir iş yapabilir.',
    'Bazı arılar çiftliklerin daha fazla yiyecek üretmesine de yardım eder.',
    'Farklı çiçekler dikmek arılara ziyaret edebilecekleri güvenli bir yer sağlar.'
  ],
  'rainbow-light': [
    'Yağmurdan sonra güneş ışığı havadaki su damlalarının içinden parlar.',
    'Her minik damla ışığı bükerek renklere ayırır.',
    'Kırmızı, turuncu, sarı, yeşil, mavi ve mor renkler bir yay şeklinde görünür.',
    'Gökkuşağı katı bir köprü değildir.',
    'O, doğru yerden görülen ışıktır.',
    'Hareket edersen manzara da değişebilir.',
    'Güneş arkanda, yağmur önündeyken gökkuşakları görünür.',
    'İki kişi farklı gökkuşakları görebilir; çünkü ışığı farklı yerlerden görürler.'
  ],
  'trade-truce': [
    'ABD ve Çin, ticaretteki arayı altı ay daha sürdürmeyi kabul etti.',
    'Bu, bazı ürünlerdeki ek vergilerin düşük kalacağı anlamına geliyor.',
    'İki ülke de yeniden görüşmeyi planlıyor.',
    'Uzmanlar bu aranın yardımcı olabileceğini, ancak sorunların 2027’de geri dönebileceğini söylüyor.',
    'Ateşkes, çatışmada kısa süreli bir duraklamadır.',
    'Sonraki görüşmeler, iki tarafın ne yapacağına karar vermesine yardımcı olacak.'
  ],
  'myanmar-ceasefire': [
    'Myanmar’ın askeri lideri, Noel için çatışmalara 36 saat ara verildiğini duyurdu.',
    'Ara perşembe akşamı altıda başlayıp cumartesi sabahı altıda bitecek.',
    'Lider, bu aranın Hristiyanların Noel’i kutlamasına izin vereceğini söyledi.',
    'Barış görüşmelerinin 28-30 Aralık tarihlerinde yapılması planlanıyor.',
    'Ara kısa süreli ve tek taraflı.',
    'Bu ara çatışmayı sona erdirmiyor.'
  ],
  'market-day': [
    'Pazar günü Alex babasıyla pazara gider.',
    'Mavi bir çanta ve kısa bir liste taşırlar.',
    'Alex kırmızı elmalar, taze ekmek ve sarı çiçekler görür.',
    'Satıcıdan iki elma ister.',
    'Satıcı gülümser ve elmaları çantaya koyar.',
    'Evde Alex meyveleri yıkamaya yardım eder.',
    'Birlikte basit bir öğle yemeği hazırlarlar.',
    'Alex pazarın eğlenceli olduğunu söyler, babası da ona katılır.'
  ],
  'library-after-school': [
    'Elif okuldan sonra kütüphaneyi ziyaret eder.',
    'Denizle ilgili bir kitap istiyor.',
    'Nazik bir kütüphaneci ona resimli mavi bir kitap gösterir.',
    'Elif sessiz bir masada ilk sayfayı okur.',
    'Hikâyede küçük bir tekne ve cesur bir kedi vardır.',
    'Kütüphane kartıyla kitabı eve götürür.',
    'Otobüste bir sayfa daha okur.',
    'Kitabı gelecek hafta geri vermeyi planlar.'
  ],
  'paper-boat': [
    'Yağmurdan sonra Noah kâğıttan bir tekne katlar.',
    'Tekneyi evinin yakınındaki küçük bir dereye koyar.',
    'Tekne yaprakların ve taşların yanından yavaşça ilerler.',
    'Noah suyun yanında yürür ama suya dokunmaz.',
    'Ani bir rüzgâr tekneyi köprünün altına iter.',
    'Noah uzun bir sopa kullanarak tekneyi geri getirir.',
    'Tekneyi masasına koyar ve küçük bir bayrak çizer.',
    'Yarın kız kardeşiyle daha büyük bir tekne yapmak ister.'
  ],
  'moon-phases': [
    'Ay ay boyunca farklı görünür.',
    'Bazı geceler ince, parlak bir yay görürüz.',
    'Diğer gecelerde ay yuvarlak görünür.',
    'Ay kendi ışığını üretmez.',
    'Güneş ışığı aya vurur ve biz onun aydınlık kısmını Dünya’dan görürüz.',
    'Bulutlar ayı bir süre saklayabilir.',
    'İnsanlar binlerce yıldır ayı gözlemliyor.',
    'Ay, gökyüzünün nasıl değiştiğini fark etmemize yardım eder.'
  ],
  'lost-lantern': [
    'Karanlık bir akşam Mina ormanın içinden eve yürür.',
    'Bir ağacın altında küçük bir ışık görür.',
    'Bu, kaybolmuş bir yavru köpeğin yanındaki fenerdir.',
    'Mina yumuşakça seslenir ama yavru köpek korkmuştur.',
    'Yakınına oturur ve ona biraz su verir.',
    'Çok geçmeden yavru köpek yaklaşır.',
    'Tasmasındaki etikette bir telefon numarası vardır.',
    'Mina aileyi arar, onlar da evcil hayvanlarını bulmaya gelir.',
    'Şimdi eve dönüş yolu daha aydınlık hissettirir.'
  ],
  'autumn-leaves': [
    'Sıcak aylarda yapraklar yiyecek üretmek için güneş ışığını kullanır.',
    'Klorofil adı verilen yeşil bir madde bu sürece yardım eder.',
    'Sonbaharda birçok ağaç daha az klorofil üretmeye başlar.',
    'Yeşil renk solar; sarı ve turuncu renkleri görmek kolaylaşır.',
    'Bazı yapraklar kırmızıya döner çünkü ağaç başka bir pigment üretir.',
    'Hava durumu ve ağaç türü renkleri etkiler.',
    'Yapraklar düştükten sonra parçalanır ve toprağa besin ekler.',
    'Bu, doğanın maddeleri yeniden kullanma yollarından biridir.'
  ],
  'class-project': [
    'Dört öğrenci temiz parklarla ilgili bir sınıf projesinde birlikte çalışır.',
    'Önce basit bir soruda anlaşırlar: Bir parkı herkes için güzel yapan nedir?',
    'Ada bilgi arar, Ben harita çizer, iki sınıf arkadaşı da komşulara fikirlerini sorar.',
    'Dersten sonra buluşup notlarını paylaşırlar.',
    'Bir gün yeni bir bankın nereye konacağı konusunda anlaşamazlar.',
    'Birbirlerini dinler ve gölgeye yakın bir yer seçerler.',
    'Posterleri planı açıklar ve ziyaretçilerden parkı temiz tutmalarını ister.',
    'Birlikte çalışmak sabır ister ama herkes yararlı bir katkı yapar.'
  ],
  'train-ride': [
    'Cuma günü Deniz başka bir kasabadaki kuzenini ziyaret etmek için trene biner.',
    'Kalkış saatini kontrol eder ve pencerenin yanındaki yerini bulur.',
    'Yolculuk sırasında tarlalar, küçük köyler ve geniş bir nehir yanından geçer.',
    'Koridorun karşısında oturan bir çocuk kuş sürüsünü gösterir.',
    'Deniz defterine yerlerin adlarını yazar.',
    'Tren durduğunda kuzeni peronda onu bekliyordur.',
    'Bir fırına yürürler ve eski köprüye giden bir rota planlarlar.',
    'Deniz ziyaretten hoşlanır ama eve dönüşteki sakin yolculuğu da sever.'
  ],
  'before-school': [
    'Pazartesi günü Ece alarmı çalınca uyanır.',
    'Giyinir ve yatağını toplar.',
    'Babası masaya kızarmış ekmek ve bir elma koyar.',
    'Ece mataraya su doldurur ve okul çantasını kontrol eder.',
    'Kardeşiyle otobüs durağına yürür.',
    'Otobüs zamanında gelir ve güne sakin bir şekilde başlarlar.'
  ],
  'after-school-snack': [
    'Okuldan sonra Arda acıkır.',
    'Bir elmayı yıkar ve küçük parçalara böler.',
    'Kız kardeşi bir bardak süt hazırlar.',
    'Mutfak masasına otururlar ve günleri hakkında konuşurlar.',
    'Arda ona keyifli bir fen dersinden bahseder.',
    'Sonra kitaplarını kaldırır ve ödevine hazırlanır.'
  ],
  'busy-saturday': [
    'Cumartesi sabahı Derya kısa bir ev işi listesi yazar.',
    'Kardeşi çamaşırları ayırırken o bitkileri sular.',
    'Büyükanneleri ve büyükbabaları gelmeden önce oturma odasını toplarlar.',
    'Öğle yemeğinden sonra Derya ekmek almak için dükkâna yürür.',
    'Kardeşi evde kalır ve sofrayı kurar.',
    'Aile geldiğinde her şey hazırdır.'
  ],
  'cooking-soup': [
    'Emir ve teyzesi akşam yemeği için sebze çorbası yapmaya karar verir.',
    'Havuçları ve patatesleri yıkar, sonra dikkatlice doğrarlar.',
    'Teyzesi sebzelerin neden yavaş pişirilmesi gerektiğini açıklar.',
    'Emir tencereyi karıştırır ve zamanlayıcıyı kurar.',
    'Beklerken ekmek ve küçük bir salata hazırlarlar.',
    'Çorbanın kokusu harikadır ve yemeği birlikte paylaşırlar.'
  ],
  'lunch-break': [
    'Öğle arasında Zeynep sessiz bir kafede arkadaşıyla buluşur.',
    'İkisinin de haftası yoğundur, bu yüzden basit bir yemek seçerler.',
    'Arkadaşı yeni projesindeki bir sorunu anlatır.',
    'Zeynep onu dinler ve ne tür bir yardımın işe yarayacağını sorar.',
    'Birlikte öğleden sonrası için kısa bir plan yaparlar.',
    'Konuşma kısa sürer ama arkadaşı daha az endişeli hisseder.',
    'İşten sonra yeniden haberleşmeye söz verirler.'
  ],
  'new-neighbor': [
    'Üst kattaki daireye yeni bir aile taşınınca Kerem onları karşılamaya karar verir.',
    'Kapılarını çalar ve kendini tanıtır.',
    'Ebeveynler kutular taşıdığı için yardım etmeyi teklif eder.',
    'Bir lambayı ve iki çantayı oturma odasına taşırlar.',
    'Daha sonra aile onu çaya davet eder.',
    'Yakındaki dükkânlar ve en iyi otobüs güzergâhı hakkında konuşurlar.',
    'Akşamın sonunda bina daha samimi hissettirir.'
  ],
  'balanced-workday': [
    'Selin çalışma gününe tüm mesajları aynı anda açmak yerine üç önceliği gözden geçirerek başlar.',
    'Zor bir rapor için zaman ayırır ve gereksiz uyarıları kapatır.',
    'Bir iş arkadaşı yardım isteyince sabahın ilerleyen saatlerinde kısa bir toplantı yapmayı kabul eder.',
    'Öğle yemeğinde masasında yemek yerine dışarı çıkıp yürüyüş yapar.',
    'Beklenmedik işler çıkmaya devam eder ama ana görevini gözden kaçırmadan programı ayarlar.',
    'Bitirmeden önce kalan işleri not eder ve yarın için gerçekçi bir ilk adım seçer.',
    'Bu rutin, günün kontrolü ele almasına izin vermeden düzenli çalışmasına yardımcı olur.'
  ],
  'moving-day': [
    'Taşınma günü Deniz, eşyalar eski daireden çıkmadan önce her kutuya etiket yapıştırır.',
    'Arkadaşları erken gelir ve ağır eşyaları birlikte taşımaya karar verirler.',
    'Asansör küçüktür, bu yüzden köşeleri koruyup dikkatle birkaç sefer yaparlar.',
    'Yeni evde Deniz suyun ve elektriğin çalıştığını kontrol eder.',
    'Gerekli eşyaları açtıktan sonra herkes basit bir yemek için yere oturur.',
    'Daire hâlâ dağınıktır ama şimdiden yeni bir başlangıç gibi hissettirir.'
  ],
  'community-garden': [
    'Kalabalık bir mahallenin sakinleri kullanılmayan bir arsayı ortak bir bahçeye dönüştürdü.',
    'Başta öneri iddialı görünüyordu çünkü toprak verimsizdi ve alanı kimin sürdüreceğini kimse bilmiyordu.',
    'Fikirden vazgeçmek yerine gönüllüler toprağı test etti ve işi yönetilebilir görevlere böldü.',
    'Bazıları otlar ekerken diğerleri geri kazanılmış tahtalardan yükseltilmiş tarhlar yaptı.',
    'Proje taze ürünlere erişimi iyileştirdi ve komşulara buluşma nedeni verdi.',
    'Daha da beklenmedik biçimde, anlaşmazlıkların yüz yüze konuşulabildiği ortak bir alan yarattı.',
    'Bahçe şimdi küçük bir yerel çabanın zamanla bir topluluğu nasıl güçlendirebileceğini gösteriyor.'
  ]
};

const dailyWords = [
  { word: 'careful', level: 'A2', type: 'adjective', meaning: 'dikkatli', example: 'Be careful when you cross the street.', exampleTr: 'Caddeyi geçerken dikkatli ol.' },
  { word: 'borrow', level: 'A2', type: 'verb', meaning: 'ödünç almak', example: 'Can I borrow your pencil for a minute?', exampleTr: 'Kalemini bir dakikalığına ödünç alabilir miyim?' },
  { word: 'bright', level: 'A1', type: 'adjective', meaning: 'parlak; aydınlık', example: 'The room is bright in the morning.', exampleTr: 'Oda sabahları aydınlık olur.' },
  { word: 'decide', level: 'A2', type: 'verb', meaning: 'karar vermek', example: 'We need to decide what to eat.', exampleTr: 'Ne yiyeceğimize karar vermemiz gerekiyor.' },
  { word: 'enough', level: 'A2', type: 'adverb / determiner', meaning: 'yeterince; yeterli', example: 'I have enough time to finish the book.', exampleTr: 'Kitabı bitirmek için yeterince zamanım var.' },
  { word: 'friendly', level: 'A1', type: 'adjective', meaning: 'arkadaş canlısı; samimi', example: 'Our new neighbor is very friendly.', exampleTr: 'Yeni komşumuz çok arkadaş canlısı.' },
  { word: 'improve', level: 'B1', type: 'verb', meaning: 'geliştirmek; iyileşmek', example: 'Reading every day can improve your English.', exampleTr: 'Her gün okumak İngilizceni geliştirebilir.' },
  { word: 'journey', level: 'A2', type: 'noun', meaning: 'yolculuk', example: 'The journey to the lake takes one hour.', exampleTr: 'Göl yolculuğu bir saat sürer.' },
  { word: 'notice', level: 'B1', type: 'verb / noun', meaning: 'fark etmek; duyuru', example: 'Did you notice the small bird in the tree?', exampleTr: 'Ağaçtaki küçük kuşu fark ettin mi?' },
  { word: 'prepare', level: 'B1', type: 'verb', meaning: 'hazırlamak; hazırlanmak', example: 'I prepare my bag before school.', exampleTr: 'Okuldan önce çantamı hazırlarım.' },
  { word: 'quiet', level: 'A2', type: 'adjective', meaning: 'sessiz; sakin', example: 'We found a quiet place to read.', exampleTr: 'Okumak için sessiz bir yer bulduk.' },
  { word: 'share', level: 'A2', type: 'verb', meaning: 'paylaşmak', example: 'Good friends share their ideas.', exampleTr: 'İyi arkadaşlar fikirlerini paylaşır.' },
  { word: 'usually', level: 'A2', type: 'adverb', meaning: 'genellikle', example: 'She usually walks to the park.', exampleTr: 'O genellikle parka yürüyerek gider.' },
  { word: 'wonder', level: 'B1', type: 'verb', meaning: 'merak etmek', example: 'I wonder why the sky changes color.', exampleTr: 'Gökyüzünün neden renk değiştirdiğini merak ediyorum.' }
];

const translations = {
  a:'bir', an:'bir', and:'ve', after:'sonra', again:'yeniden', across:'üzerinden', agreed:'anlaştı', agreement:'anlaşma', air:'hava', allow:'izin vermek', analysts:'analistler', another:'başka', announced:'duyurdu', announcement:'duyuru', appear:'belirmek', appears:'belirir', arc:'yay', are:'olmak', at:'-de / -da', away:'uzağa',
  be:'olmak', because:'çünkü', before:'önce', bee:'arı', bees:'arılar', beak:'gaga', bends:'büker', beside:'yanında', bites:'ısırır', blue:'mavi', book:'kitap', bright:'parlak', bridge:'köprü', but:'ama', by:'tarafından',
  can:'-ebilir', card:'kart', carries:'taşır', catch:'yakalamak', catches:'yakalar', change:'değişmek', china:'Çin', christian:'Hristiyan', communities:'topluluklar', conflict:'çatışma', create:'oluşturmak', colors:'renkler', day:'gün', december:'aralık', does:'-er / yapar', dog:'köpek', doing:'yapmak', draw:'çizmek', drawing:'çizim', draws:'çizer', drinks:'içer', drop:'damla', drops:'damlalar', each:'her', early:'erken', easier:'daha kolay', ease:'hafifletmek', end:'bitmek', evening:'akşam', even:'hatta', extend:'uzatmak', exports:'ihracat',
  favorite:'en sevdiği', feels:'hisseder', first:'ilk', flies:'uçar', flower:'çiçek', flowers:'çiçekler', food:'yiyecek', for:'için', free:'özgür', friend:'arkadaş', from:'-den / -dan', fruits:'meyveler', funny:'komik',
  garden:'bahçe', gardens:'bahçeler', grandmother:'büyükanne', give:'vermek', gives:'verir', go:'gitmek', great:'harika', green:'yeşil', grains:'taneler', grow:'büyümek', grows:'büyür', he:'o (erkek)', hear:'duymak', hears:'duyar', help:'yardım', helps:'yardım eder', her:'onun / ona', him:'onu / ona', his:'onun', hobby:'hobi', home:'ev', how:'nasıl', huge:'kocaman', hunters:'avcılar',
  if:'eğer', in:'-de / -da', important:'önemli', into:'içine', is:'-dır / olmak', it:'o', its:'onun', journey:'yolculuk', keeps:'tutar / saklar', later:'daha sonra', leader:'lider', leaders:'liderler', let:'bırakmak', lets:'bırakır', light:'ışık', little:'küçük', lines:'çizgiler', lion:'aslan', 'lion’s':'aslanın', looks:'görünür', low:'düşük', laughs:'güler',
  made:'yapılmış', makes:'yapar', make:'yapmak', many:'birçok', matter:'önemli olmak', may:'-ebilir', me:'ben / bana', meaning:'anlamına gelen', military:'askeri', 'military-backed':'askeri yönetim destekli', minutes:'dakika', months:'ay', mouse:'fare', move:'taşımak', moves:'taşır', morning:'sabah', more:'daha fazla', myanmar:'Myanmar',
  nectar:'nektar', net:'ağ', new:'yeni', next:'sonraki', not:'değil', nose:'burun', now:'şimdi', one:'bir', on:'-de / -da', orange:'turuncu', other:'diğer', p:'saat', park:'park', pause:'ara', paw:'pati', peace:'barış', plants:'bitkiler', plant:'bitki', please:'lütfen', pollen:'polen', preliminary:'ön hazırlık niteliğindeki', practice:'pratik', picture:'resim',
  quiet:'sessiz', rain:'yağmur', rainbow:'gökkuşağı', red:'kırmızı', reads:'okur', right:'doğru', rise:'artmak', ropes:'ipler', roar:'kükreme', runs:'koşar', says:'der / söyler', saturday:'cumartesi', school:'okul', seed:'tohum', seeds:'tohumlar', separates:'ayırır', sets:'koyar / bırakır', settle:'çözmek', shower:'sağanak', shines:'parlar', short:'kısa', side:'taraf', sing:'şarkı söylemek', sits:'oturur', six:'altı', sky:'gökyüzü', small:'küçük', smiles:'gülümser', so:'bu yüzden', soft:'yumuşak', something:'bir şey', solid:'katı', speak:'konuşmak', start:'başlamak', starts:'başlar', states:'devletler', still:'hâlâ', steps:'adımlar', straight:'düz', sweet:'tatlı', sunlight:'güneş ışığı',
  talk:'görüşme', talks:'görüşmeler', tariffs:'gümrük vergileri', tea:'çay', temporary:'geçici', tensions:'gerilimler', ten:'on', that:'şu / o', the:'(belirli tanımlık)', their:'onların', them:'onları', they:'onlar', think:'düşünmek', this:'bu', through:'içinden', time:'zaman', tiny:'minik', to:'-e / -a', too:'de / da', trade:'ticaret', truce:'geçici uzlaşma', try:'denemek', united:'birleşik', unsure:'emin olmayan', up:'yukarı',
  vegetables:'sebzeler', violet:'mor', visitor:'ziyaretçi', view:'manzara', waits:'bekler', wakes:'uyanır', walks:'yürür', warm:'ılık', was:'idi', water:'su', week:'hafta', what:'ne', while:'iken', with:'ile', wider:'daha geniş', will:'-ecek / -acak', work:'iş', works:'iş', would:'-ecekti', year:'yıl', yellow:'sarı', you:'sen / siz', your:'senin / sizin',
  i:'ben', do:'yapmak', visits:'ziyaret eder', drops:'damlalar', six:'altı', in:'-de / -da', evening:'akşam', morning:'sabah', begins:'başlar', begin:'başlamak', backed:'destekli',
  us:'ABD', keep:'sürdürmek', means:'anlamına gelir', extra:'ekstra', taxes:'vergiler', goods:'mallar', stay:'kalmak', both:'her iki', countries:'ülkeler', also:'ayrıca', plan:'planlamak', talk:'konuşmak / görüşmek', experts:'uzmanlar', problems:'sorunlar', could:'-ebilirdi', return:'geri dönmek', stop:'duraklama', sides:'taraflar', decide:'karar vermek', fighting:'çatışma', people:'insanlar', planned:'planlandı', comes:'gelir', of:'-ın / -in',
  mia:'Mia', she:'o (kadın)', puts:'giyer / koyar', coat:'mont', lovely:'güzel', at:'-de / -da', fox:'tilki', finds:'bulur', bird:'kuş', asks:'sorar', opens:'açar', mouth:'ağız', clever:'akıllı', the:'(belirli tanımlık)', across:'üzerinden', lion:'aslan', mouse:'fare', please:'lütfen', later:'daha sonra', catch:'yakalamak', in:'içinde', sam:'Sam', wants:'ister', lina:'Lina', shows:'gösterir', flowers:'çiçekler', lines:'çizgiler', looks:'görünür', funny:'komik', bright:'parlak', bees:'arılar', between:'arasında', while:'iken', because:'çünkü', after:'sonra', through:'içinden', seen:'görülen', place:'yer', if:'eğer', united:'birleşik', states:'devletler', some:'bazı', limits:'kısıtlamalar', say:'söylemek', however:'ancak', warn:'uyarmak', again:'yeniden', 2027:'2027', myanmar:'Myanmar', leader:'lider', ceasefire:'ateşkes', christmas:'Noel', due:'beklenen', six:'altı', thursday:'perşembe', saturday:'cumartesi', said:'söyledi', allow:'izin vermek', celebrate:'kutlamak', scheduled:'planlanmış', unilateral:'tek taraflı', made:'yapılmış', halt:'duraklama', wider:'daha geniş', conflict:'çatışma', heard:'duydu',
  36:'36', 6:'6', 28:'28', 30:'30',
  sunday:'pazar', alex:'Alex', goes:'gider', market:'pazar', father:'baba', carry:'taşımak', bag:'çanta', list:'liste', sees:'görür', apples:'elma', fresh:'taze', bread:'ekmek', seller:'satıcı', two:'iki', puts:'koyar', them:'onları', wash:'yıkamak', fruit:'meyve', lunch:'öğle yemeği', together:'birlikte', fun:'eğlenceli', agrees:'katılır',
  elif:'Elif', library:'kütüphane', about:'hakkında', sea:'deniz', kind:'nazik', librarian:'kütüphaneci', pictures:'resimler', page:'sayfa', table:'masa', story:'hikâye', has:'sahip / vardır', boat:'tekne', brave:'cesur', takes:'alır / götürür', card:'kart', bus:'otobüs', reads:'okur', more:'daha fazla', plans:'planlar', return:'geri vermek', next:'gelecek / sonraki',
  noah:'Noah', folds:'katlar', paper:'kâğıt', places:'koyar', stream:'dere', near:'yakınında', house:'ev', moves:'ilerler / hareket eder', slowly:'yavaşça', past:'yanından', leaves:'yapraklar', stones:'taşlar', touch:'dokunmak', sudden:'ani', wind:'rüzgâr', pushes:'iter', under:'altında', uses:'kullanır', long:'uzun', stick:'sopa', bring:'getirmek', back:'geri', desk:'masa', flag:'bayrak', tomorrow:'yarın', build:'inşa etmek', bigger:'daha büyük', sister:'kız kardeş',
  moon:'ay', different:'farklı', during:'sırasında / boyunca', month:'ay', some:'bazı', nights:'geceler', see:'görmek', thin:'ince', curve:'yay / kıvrım', other:'diğer', round:'yuvarlak', own:'kendi', earth:'Dünya', sunlight:'güneş ışığı', clouds:'bulutlar', hide:'saklamak', watched:'izledi', thousands:'binlerce', years:'yıllar', notice:'fark etmek', changes:'değişir',
  mina:'Mina', dark:'karanlık', woods:'orman', under:'altında', lantern:'fener', lost:'kaybolmuş', puppy:'yavru köpek', calls:'seslenir / arar', softly:'yumuşakça', scared:'korkmuş', nearby:'yakınında', offers:'sunar', soon:'çok geçmeden', closer:'daha yakına', tag:'etiket', collar:'tasma', phone:'telefon', number:'numara', family:'aile', find:'bulmak', pet:'evcil hayvan', brighter:'daha aydınlık',
  warm:'ılık / sıcak', months:'aylar', use:'kullanmak', food:'yiyecek', substance:'madde', called:'adı verilen', chlorophyll:'klorofil', process:'süreç', autumn:'sonbahar', trees:'ağaçlar', stop:'durmak', making:'üretmek / yapmak', much:'çok / fazla', fades:'solar', become:'olmak', easier:'daha kolay', turn:'dönmek', pigment:'pigment', weather:'hava durumu', type:'tür', affect:'etkilemek', fall:'düşmek', break:'parçalamak', down:'aşağı', add:'eklemek', nutrients:'besinler', soil:'toprak', way:'yol', nature:'doğa', reuses:'yeniden kullanır', material:'madde',
  four:'dört', students:'öğrenciler', class:'sınıf', project:'proje', clean:'temiz', parks:'parklar', first:'önce / ilk', agree:'anlaşmak', simple:'basit', question:'soru', pleasant:'hoş', everyone:'herkes', ada:'Ada', facts:'bilgiler', ben:'Ben', map:'harita', classmates:'sınıf arkadaşları', ask:'sormak', neighbors:'komşular', ideas:'fikirler', meet:'buluşmak', share:'paylaşmak', notes:'notlar', disagree:'aynı fikirde olmamak', where:'nerede', place:'koymak / yerleştirmek', bench:'bank', listen:'dinlemek', each:'her', choose:'seçmek', spot:'yer / nokta', shade:'gölge', poster:'poster', explains:'açıklar', visitors:'ziyaretçiler', keep:'tutmak', tidy:'düzenli / temiz', working:'çalışmak', takes:'alır / ister', patience:'sabır', person:'kişi', adds:'ekler', useful:'yararlı',
  friday:'cuma', deniz:'Deniz', train:'tren', visit:'ziyaret etmek', cousin:'kuzen', another:'başka', town:'kasaba', checks:'kontrol eder', departure:'kalkış', time:'zaman', finds:'bulur', seat:'koltuk', window:'pencere', trip:'yolculuk', fields:'tarlalar', villages:'köyler', wide:'geniş', river:'nehir', pass:'geçmek', child:'çocuk', aisle:'koridor', points:'işaret eder', flock:'sürü', birds:'kuşlar', writes:'yazar', names:'isimler', notebook:'defter', when:'ne zaman', stops:'durur', waiting:'bekliyor', platform:'peron', walk:'yürümek', bakery:'fırın', route:'rota', old:'eski', enjoys:'keyif alır', ride:'yolculuk', home:'ev',
  waves:'el sallar', feel:'hissetmek', ready:'hazır', learns:'öğrenir', rose:'gül', voice:'ses', better:'daha iyi', trick:'hile', become:'olmak', friends:'arkadaşlar', stories:'hikâyeler', proud:'gururlu', cat:'kedi', safe:'güvenli', rainbows:'gökkuşakları', behind:'arkasında', front:'önünde', we:'biz', planting:'dikmek', as:'kadar / gibi', farms:'çiftlikler', sun:'güneş'
};
Object.assign(translations, {
  already:'zaten', ambitious:'hırslı', arda:'Arda', arrives:'varır', best:'en iyi', brief:'kısa', built:'inşa etti', busy:'yoğun', caf:'kafe', café:'kafe', calmly:'sakince', careful:'dikkatli', carefully:'dikkatlice', chooses:'seçer', chores:'ev işleri', color:'renk', common:'yaygın', created:'oluşturdu', decides:'karar verir', demonstrates:'gösterir', derya:'Derya', difficult:'zor', divided:'ayırdı', ece:'Ece', emir:'Emir', essentials:'temel ihtiyaçlar', every:'her', everything:'her şey', flat:'daire', friendlier:'daha cana yakın', given:'verilen', happy:'mutlu', heavier:'daha ağır', himself:'kendisi', hungry:'aç', improved:'geliştirdi', instead:'yerine', introduces:'tanıştırır', invites:'davet eder', knew:'biliyordu', kerem:'Kerem', laundry:'çamaşırlar', less:'daha az', letting:'izin verme', likes:'sever', living:'yaşamak', local:'yerel', losing:'kaybetmek', lot:'çok miktar', main:'ana', manageable:'yönetilebilir', modest:'mütevazı', monday:'pazartesi', moving:'taşınma', neighborhood:'mahalle', nobody:'hiç kimse', off:'kapalı', once:'bir kez', or:'veya', outside:'dışarıda', over:'üzerinde', pieces:'parçalar', poor:'yetersiz', priorities:'öncelikler', raised:'yetiştirdi', rather:'oldukça', realistic:'gerçekçi', reclaimed:'geri kazandı', residents:'sakinler', routine:'rutin', seemed:'görünüyordu', selin:'Selin', several:'birkaç', shared:'paylaştı', should:'-malı / -meli', steadily:'düzenli biçimde', than:'-den daha', then:'sonra', three:'üç', timer:'zamanlayıcı', toast:'kızarmış ekmek', unexpected:'beklenmedik', unexpectedly:'beklenmedik şekilde', unnecessary:'gereksiz', unpacking:'kutuları açma', untidy:'dağınık', unused:'kullanılmayan', upstairs:'üst katta', welcome:'hoş geldin', who:'kim', why:'neden', without:'olmadan', wonderful:'harika', workday:'iş günü', worried:'endişeli', yet:'henüz', zeynep:'Zeynep'
});
const levelOrder = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
const vocabularyEntries = Array.isArray(window.KEROLAN_VOCABULARY) ? window.KEROLAN_VOCABULARY : [];
const vocabularyIndex = new Map(vocabularyEntries.map((entry) => [entry.word.toLocaleLowerCase('en-US'), entry]));
const gameModeLabels = { easy: 'Kolay', medium: 'Orta', hard: 'Zor' };
const storage = {
  read(key, fallback) { try { return JSON.parse(localStorage.getItem(`linguatales-${key}`)) ?? fallback; } catch { return fallback; } },
  write(key, value) { localStorage.setItem(`linguatales-${key}`, JSON.stringify(value)); }
};
let savedWords = storage.read('words', []);
let savedStories = storage.read('stories', []);
let completedStories = storage.read('completed', []);
let notificationHistory = storage.read('notifications', []);
let selectedCategory = 'all';
let selectedLevel = '';
let selectedFilter = 'all';
let currentWord = null;
let currentStory = null;
let gameLevel = 'easy';
let gameRound = createGameRound(gameLevel);
let gameStatus = [];
let gameIndex = 0;
let gameRecognition = null;
let studyQueue = [];
let studyIndex = 0;
let studyMode = 'saved';
let studyKnown = 0;
let studyAgain = 0;
let studyRevealed = false;
let levelTestIndex = 0;
let levelTestAnswers = [];
let dailyWordTimer = null;
let activeDailyWord = null;

const $ = (selector) => document.querySelector(selector);
const storyGrid = $('#storyGrid');
const readerBackdrop = $('#readerBackdrop');
const toast = $('#toast');

function cleanWord(raw) { return raw.replace(/[“”".,!?;:()[\]{}]/g, '').toLowerCase(); }
function displayWord(raw) { return raw.replace(/[“”".,!?;:()[\]{}]/g, ''); }
function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}
function createGameRound(mode) {
  return shuffled((gameWordPacks[mode] || []).map((word) => vocabularyIndex.get(word)).filter((entry) => entry?.definition)).slice(0, 10)
    .map((entry) => ({ letter: entry.word.slice(0, 1).toLocaleUpperCase('en-US'), answer: entry.word.toLocaleLowerCase('en-US'), clue: entry.definition, clueTr: gameClueTranslations[entry.word], level: entry.level }));
}
function translationFor(raw) {
  const normalized = cleanWord(raw).replace(/[’]/g, "'");
  const possessive = normalized.match(/^(.+)'s$/);
  if (possessive) {
    if (possessive[1] === 'lion') return 'aslanın';
    if (possessive[1] === 'myanmar') return "Myanmar'ın";
    return `${translations[possessive[1]] || possessive[1]} (aitlik eki)`;
  }
  const lookup = normalized;
  const pdfEntry = vocabularyIndex.get(lookup) || vocabularyIndex.get(lookup.replace(/[’']/g, ''));
  if (pdfEntry?.meaning) return pdfEntry.meaning;
  if (translations[lookup]) return translations[lookup];
  if (/^\d/.test(lookup)) return lookup;
  const withoutEnding = lookup.replace(/(s|es|ed|ing)$/i, '');
  return vocabularyIndex.get(withoutEnding)?.meaning || translations[withoutEnding] || translations[lookup.replace(/[’']/g, '')] || 'Bu kelime için Türkçe anlam';
}

function renderStories() {
  const query = $('#searchInput').value.trim().toLocaleLowerCase('tr');
  const direction = $('#sortSelect').value === 'hard' ? -1 : 1;
  let visible = stories.filter((story) => {
    const categoryMatch = selectedCategory === 'all' || story.category === selectedCategory;
    const levelMatch = !selectedLevel || story.level === selectedLevel;
    const filterMatch = selectedFilter === 'all' || (selectedFilter === 'short' ? levelOrder[story.level] <= 2 : savedStories.includes(story.id));
    const haystack = `${story.title} ${story.deck} ${story.categoryName} ${story.level}`.toLocaleLowerCase('tr');
    return categoryMatch && levelMatch && filterMatch && haystack.includes(query);
  }).sort((a, b) => (levelOrder[a.level] - levelOrder[b.level]) * direction);

  storyGrid.innerHTML = visible.map((story) => `
    <article class="story-card">
      <div class="story-art art-${story.art}">
        <span class="art-label">${story.category === 'news' ? 'GÜNCEL · AP' : story.categoryName.toLocaleUpperCase('tr')}</span>
        <span class="art-emoji" aria-hidden="true">${story.emoji}</span>
        <button class="card-bookmark ${savedStories.includes(story.id) ? 'saved' : ''}" data-bookmark="${story.id}" aria-label="${savedStories.includes(story.id) ? 'Kaydı kaldır' : 'Hikâyeyi kaydet'}">${savedStories.includes(story.id) ? '♥' : '♡'}</button>
      </div>
      <div class="story-content">
        <div class="story-topline"><span class="level-pill pill-${story.level}">${story.level}</span><span class="category-mini">${story.categoryName}</span>${story.date ? `<span class="news-date">${story.date}</span>` : ''}</div>
        <h3 class="story-title"><button type="button" data-card-title="${story.id}" aria-label="${story.title} başlığının Türkçe karşılığını göster" aria-expanded="false">${story.title}<span>TR</span></button></h3><p class="story-title-translation hidden">${storyTitleTranslations[story.id] || ''}</p><p class="story-desc">${story.deck}</p>
        <div class="story-footer"><span class="story-length">${story.minutes} dk · ${story.words} kelime</span><button class="read-button" data-read="${story.id}">${completedStories.includes(story.id) ? 'Tekrar oku' : 'Hikâyeyi oku'} <span>→</span></button></div>
      </div>
    </article>`).join('');
  $('#emptyState').classList.toggle('hidden', visible.length > 0);
  $('#allCount').textContent = stories.length;
}

function splitSentences(text) {
  const sentences = [];
  let start = 0;
  for (let index = 0; index < text.length; index += 1) {
    if (!'.!?'.includes(text[index])) continue;
    let end = index + 1;
    while ('”’"\u0027'.includes(text[end] || '\0')) end += 1;
    let next = end;
    while (/\s/.test(text[next] || '')) next += 1;
    if (next >= text.length || /[A-Z“‘"]/u.test(text[next])) {
      const sentence = text.slice(start, end).trim();
      if (sentence) sentences.push(sentence);
      start = next;
      index = next - 1;
    } else {
      index = end - 1;
    }
  }
  const remainder = text.slice(start).trim();
  if (remainder) sentences.push(remainder);
  return sentences;
}

function placeInlineTranslation(sentenceElement) {
  const panel = $('#inlineTranslation');
  panel.classList.remove('hidden');
  if (sentenceElement) sentenceElement.insertAdjacentElement('afterend', panel);
}

function setWord(raw, button, sentenceElement = null) {
  const english = displayWord(raw);
  if (!english) return;
  const turkish = translationFor(raw);
  const entry = vocabularyIndex.get(cleanWord(raw));
  currentWord = { english, turkish, level: entry?.level || '', type: entry?.type || '' };
  document.querySelectorAll('.word-token.selected').forEach((el) => el.classList.remove('selected'));
  if (button) button.classList.add('selected');
  $('#wordPlaceholder').classList.add('hidden');
  $('#wordResult').classList.remove('hidden');
  $('#wordEnglish').textContent = english;
  $('#wordPronunciation').textContent = 'Dokunarak seslendir';
  $('#wordTurkish').textContent = turkish;
  $('#inlineCaption').textContent = 'KELİME ANLAMI';
  $('#inlineEnglish').textContent = english;
  $('#inlineTurkish').textContent = turkish;
  updateWordSaveButtons();
  placeInlineTranslation(sentenceElement);
}

function updateWordSaveButtons() {
  if (!currentWord) return;
  const isSaved = savedWords.some((word) => word.english.toLowerCase() === currentWord.english.toLowerCase());
  const label = isSaved ? '<span>✓</span> Kelime alanında' : '<span>＋</span> Öğren';
  $('#saveWord').innerHTML = label;
  $('#inlineSaveWord').innerHTML = label;
  $('#inlineSaveWord').classList.toggle('hidden', $('#inlineCaption').textContent !== 'KELİME ANLAMI');
}

function setSentence(sentenceElement) {
  if (!sentenceElement || !currentStory) return;
  const sentenceIndex = Number(sentenceElement.dataset.sentenceIndex);
  const english = sentenceElement.querySelector('.sentence-words').textContent.trim();
  const turkish = sentenceTranslations[currentStory.id]?.[sentenceIndex] || 'Bu cümlenin çevirisi bulunamadı.';
  document.querySelectorAll('.word-token.selected').forEach((el) => el.classList.remove('selected'));
  $('#inlineCaption').textContent = 'CÜMLE ANLAMI';
  $('#inlineEnglish').textContent = english;
  $('#inlineTurkish').textContent = turkish;
  $('#inlineSaveWord').classList.add('hidden');
  placeInlineTranslation(sentenceElement);
}

function setStoryTitle() {
  if (!currentStory) return;
  $('#inlineCaption').textContent = 'BAŞLIK ÇEVİRİSİ';
  $('#inlineEnglish').textContent = currentStory.title;
  $('#inlineTurkish').textContent = storyTitleTranslations[currentStory.id] || 'Başlık çevirisi hazırlanıyor.';
  $('#inlineSaveWord').classList.add('hidden');
  $('#readerTitle').insertAdjacentElement('afterend', $('#inlineTranslation'));
  $('#inlineTranslation').classList.remove('hidden');
}

function renderReader(story) {
  currentStory = story;
  $('#readerTitle').textContent = story.title;
  $('#readerDeck').textContent = story.deck;
  $('#readerLevel').textContent = story.level;
  $('#readerLevel').className = `reader-level pill-${story.level}`;
  $('#readerCategory').textContent = story.categoryName;
  $('#readerMinutes').textContent = `${story.minutes} dk okuma`;
  $('#sourceNote').classList.toggle('hidden', !story.source);
  $('#sourceNote').innerHTML = story.source ? `Haber özeti: <b>${story.source.name}</b> · 24 Aralık 2026. <a href="${story.source.url}" target="_blank" rel="noopener noreferrer">Kaynağı görüntüle ↗</a>` : '';
  $('#readerText').after($('#inlineTranslation'));
  let sentenceIndex = 0;
  $('#readerText').innerHTML = story.paragraphs.map((paragraph) => {
    const sentenceMarkup = splitSentences(paragraph).map((sentence) => {
      const index = sentenceIndex++;
      const words = sentence.match(/[A-Za-z]+(?:[’'][A-Za-z]+)?|\d+(?::\d+)?|[^A-Za-z\d]+/g) || [sentence];
      const wordMarkup = words.map((part) => /^[A-Za-z]|^\d/.test(part) ? `<button class="word-token" data-word="${part.replace(/"/g, '&quot;')}">${part}</button>` : part).join('');
      return `<p class="reader-sentence" data-sentence-index="${index}" tabindex="0"><span class="sentence-words">${wordMarkup}</span><button class="sentence-translate" type="button" aria-label="Cümlenin Türkçe anlamını göster" title="Cümlenin Türkçe anlamı">TR <span>↳</span></button></p>`;
    }).join('');
    return `<div class="reader-paragraph">${sentenceMarkup}</div>`;
  }).join('');
  $('#inlineTranslation').classList.add('hidden');
  $('#fullTranslation').classList.add('hidden');
  $('#toggleFullTranslation').setAttribute('aria-expanded', 'false');
  $('#toggleFullTranslation').innerHTML = 'Hikâyenin tamamını çevir <span>↓</span>';
  $('#fullTranslationText').replaceChildren();
  readerBackdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  $('#closeReader').focus();
}

function renderFullTranslation(story) {
  let sentenceIndex = 0;
  const paragraphs = story.paragraphs.map((paragraph) => {
    const translated = splitSentences(paragraph).map(() => {
      const sentence = sentenceTranslations[story.id]?.[sentenceIndex] || 'Çeviri hazırlanıyor.';
      sentenceIndex += 1;
      return sentence;
    });
    const node = document.createElement('p');
    node.textContent = translated.join(' ');
    return node;
  });
  $('#fullTranslationText').replaceChildren(...paragraphs);
}

function closeReader() {
  readerBackdrop.classList.add('hidden');
  document.body.style.overflow = '';
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2100);
}

function renderSavedWords() {
  $('#savedBadge').textContent = savedWords.length;
  const preview = savedWords.slice(-4).reverse();
  $('#savedWordsList').innerHTML = preview.length ? preview.map((word) => `<div class="saved-word-row"><button data-saved-word="${word.english.replace(/"/g, '&quot;')}"><b>${word.english}</b><small>${word.turkish}</small></button><span>EN → TR</span></div>`).join('') : '<div class="saved-empty">Bir kelimeye dokunup “Öğren” seçerek buraya ekle.</div>';
}

function studyVisualFor(item) {
  const word = `${item.english} ${item.turkish}`.toLocaleLowerCase('tr');
  const visuals = [
    { keys: ['apple', 'elma', 'fruit', 'meyve'], emoji: '🍎', theme: 'rose', label: 'MEYVE BAHÇESİ' },
    { keys: ['book', 'kitap', 'read', 'okumak'], emoji: '📚', theme: 'blue', label: 'OKUMA KÖŞESİ' },
    { keys: ['dog', 'puppy', 'köpek', 'cat', 'kedi', 'animal', 'hayvan'], emoji: '🐾', theme: 'peach', label: 'HAYVANLAR' },
    { keys: ['bird', 'kuş', 'bee', 'arı'], emoji: '🐦', theme: 'sky', label: 'DOĞA' },
    { keys: ['tree', 'ağaç', 'flower', 'çiçek', 'garden', 'bahçe', 'leaf', 'yaprak'], emoji: '🌿', theme: 'leaf', label: 'YEŞİL DÜNYA' },
    { keys: ['sun', 'güneş', 'star', 'yıldız', 'sky', 'gökyüzü'], emoji: '☀️', theme: 'sun', label: 'GÖKYÜZÜ' },
    { keys: ['rain', 'yağmur', 'water', 'su', 'river', 'nehir', 'ocean', 'deniz'], emoji: '🌊', theme: 'water', label: 'SU VE IŞIK' },
    { keys: ['home', 'house', 'ev', 'room', 'oda', 'family', 'aile'], emoji: '🏡', theme: 'peach', label: 'EV VE AİLE' },
    { keys: ['school', 'okul', 'teacher', 'öğretmen', 'student', 'öğrenci'], emoji: '✏️', theme: 'blue', label: 'ÖĞRENME' },
    { keys: ['food', 'yemek', 'bread', 'ekmek', 'cook', 'pişir', 'coffee', 'kahve', 'tea', 'çay'], emoji: '☕', theme: 'peach', label: 'MUTFAK' },
    { keys: ['market', 'pazar', 'shop', 'mağaza', 'buy', 'satın'], emoji: '🧺', theme: 'rose', label: 'PAZAR YERİ' },
    { keys: ['car', 'araba', 'bus', 'otobüs', 'train', 'tren', 'travel', 'seyahat'], emoji: '🚲', theme: 'blue', label: 'YOLCULUK' },
    { keys: ['music', 'müzik', 'song', 'şarkı', 'dance', 'dans'], emoji: '🎵', theme: 'lilac', label: 'RİTİM' },
    { keys: ['happy', 'mutlu', 'smile', 'gülümse', 'love', 'sevgi', 'kind', 'nazik'], emoji: '💛', theme: 'sun', label: 'GÜZEL DUYGULAR' },
    { keys: ['work', 'iş', 'office', 'ofis', 'computer', 'bilgisayar', 'phone', 'telefon'], emoji: '💻', theme: 'lilac', label: 'GÜNLÜK YAŞAM' },
    { keys: ['mountain', 'dağ', 'forest', 'orman', 'nature', 'doğa'], emoji: '⛰️', theme: 'leaf', label: 'DOĞA YOLU' }
  ];
  const match = visuals.find((visual) => visual.keys.some((key) => word.includes(key)));
  if (match) return match;
  const type = (item.type || '').toLocaleLowerCase('en-US');
  if (type.includes('verb')) return { emoji: '⚡', theme: 'sun', label: 'EYLEM KELİMESİ' };
  if (type.includes('adjective')) return { emoji: '✨', theme: 'lilac', label: 'TANIMLAYICI KELİME' };
  return { emoji: '🔎', theme: 'blue', label: 'KELİME KEŞFİ' };
}

function renderStudyCard() {
  if (!studyQueue.length) return;
  const item = studyQueue[studyIndex];
  const visual = studyVisualFor(item);
  const card = $('#studyCard');
  $('#studyProgress').textContent = `${studyIndex + 1} / ${studyQueue.length} kelime`;
  $('#studyCardNumber').textContent = `${studyIndex + 1} / ${studyQueue.length}`;
  $('#studyEnglish').textContent = item.english;
  $('#studyTurkish').textContent = item.turkish;
  $('#studyAnswerWord').textContent = item.english;
  $('#studyIllustration').textContent = visual.emoji;
  $('#studyIllustrationBack').textContent = visual.emoji;
  $('#studyArtLabel').textContent = visual.label;
  $('#studyArtLabelBack').textContent = visual.label;
  $('#studyLevel').textContent = item.level || '—';
  $('#studyLevelBack').textContent = item.level || '—';
  card.dataset.theme = visual.theme;
  card.classList.toggle('is-flipped', studyRevealed);
  card.setAttribute('aria-expanded', String(studyRevealed));
  card.setAttribute('aria-label', studyRevealed ? `${item.english}: ${item.turkish}. Türkçeyi gizlemek için karta dokun.` : `${item.english}. Türkçe anlamını görmek için karta dokun.`);
  $('#studyPrev').disabled = studyIndex === 0;
  $('#studyNext').disabled = studyIndex >= studyQueue.length - 1;
  $('#studyActions').classList.toggle('hidden', !studyRevealed);
  card.classList.remove('hidden');
  $('#studyFinish').classList.add('hidden');
}

function openStudyWords() {
  if (!savedWords.length) {
    showToast('Önce bir hikâyede kelimeye dokunup “Öğren” seç.');
    return;
  }
  const queue = shuffled(savedWords.map((word) => {
    const entry = vocabularyIndex.get(word.english.toLocaleLowerCase('en-US'));
    return { ...word, level: word.level || entry?.level || '', type: word.type || entry?.type || '' };
  }));
  startStudySession(queue, 'saved');
}

function openRandomWordCards() {
  const seen = new Set();
  const uniqueEntries = vocabularyEntries.filter((entry) => {
    const word = entry.word.toLocaleLowerCase('en-US');
    if (!entry.meaning || !entry.definition || seen.has(word)) return false;
    seen.add(word);
    return true;
  });
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const selected = levels.flatMap((level) => shuffled(uniqueEntries.filter((entry) => entry.level === level)).slice(0, 4));
  if (selected.length < 20) {
    showToast('Karışık kelime kartları yüklenemedi. Sayfayı yenileyip yeniden dene.');
    return;
  }
  const queue = shuffled(selected.map((entry) => ({ english: entry.word, turkish: entry.meaning, level: entry.level, type: entry.type })));
  startStudySession(queue, 'random');
}

function startStudySession(queue, mode) {
  studyQueue = queue;
  studyMode = mode;
  studyIndex = 0;
  studyKnown = 0;
  studyAgain = 0;
  studyRevealed = false;
  $('#studyModeLabel').textContent = mode === 'random' ? 'RASTGELE KARIŞIK SEVİYELER' : 'KELİME DEFTERİ';
  $('#studyHeading').textContent = mode === 'random' ? 'Kelime kartı oyunu' : 'Kelime çalışması';
  $('#studyBackdrop').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  renderStudyCard();
}

function restartStudySession() {
  if (studyMode === 'random') openRandomWordCards();
  else openStudyWords();
}

function advanceStudy(known) {
  if (known) studyKnown += 1;
  else studyAgain += 1;
  studyIndex += 1;
  studyRevealed = false;
  if (studyIndex >= studyQueue.length) {
    $('#studyCard').classList.add('hidden');
    $('#studyActions').classList.add('hidden');
    $('#studyFinishText').textContent = studyMode === 'random'
      ? `20 karışık karttan ${studyKnown} tanesini bildin, ${studyAgain} tanesini tekrar etmeyi seçtin.`
      : `${studyKnown} kelimeyi bildin, ${studyAgain} kelimeyi tekrar etmeyi seçtin. Kaydettiğin kelimeler defterinde kaldı.`;
    $('#studyFinish').classList.remove('hidden');
    $('#studyProgress').textContent = `${studyQueue.length} / ${studyQueue.length} kelime`;
    return;
  }
  renderStudyCard();
}

function moveStudyCard(step) {
  const target = studyIndex + step;
  if (target < 0 || target >= studyQueue.length) return;
  studyIndex = target;
  studyRevealed = false;
  renderStudyCard();
}

function closeStudyWords() {
  $('#studyBackdrop').classList.add('hidden');
  document.body.style.overflow = '';
}

function toggleSavedWord() {
  if (!currentWord) return;
  const exists = savedWords.some((word) => word.english.toLowerCase() === currentWord.english.toLowerCase());
  if (exists) {
    savedWords = savedWords.filter((word) => word.english.toLowerCase() !== currentWord.english.toLowerCase());
    showToast('Kelime çalışma alanından kaldırıldı.');
  } else {
    savedWords.push(currentWord);
    showToast('Kelime çalışma alanına eklendi.');
  }
  storage.write('words', savedWords);
  renderSavedWords();
  updateWordSaveButtons();
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getDailyWord(date = new Date()) {
  const dayNumber = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return dailyWords[((dayNumber % dailyWords.length) + dailyWords.length) % dailyWords.length];
}

function renderNotifications() {
  const unread = notificationHistory.filter((item) => !item.read).length;
  $('#notificationBadge').textContent = unread;
  $('#notificationBadge').classList.toggle('hidden', unread === 0);
  $('#notificationCaption').textContent = unread ? `${unread} okunmamış bildirim` : 'Günlük öğrenme hatırlatmaları';
  if (!notificationHistory.length) {
    $('#notificationsList').innerHTML = '<div class="notifications-empty">Henüz bildirim yok. Günlük kelimen saat 12.00’de burada görünür.</div>';
    return;
  }
  $('#notificationsList').innerHTML = notificationHistory.slice(0, 12).map((item) => `
    <button class="notification-item ${item.read ? '' : 'unread'}" data-notification-id="${item.id}">
      <span class="notification-item-icon">✦</span><span class="notification-item-copy"><b>${item.title}</b><small>${item.body}</small><em>${item.label}</em></span><span class="notification-unread-dot"></span>
    </button>`).join('');
}

function sendBrowserDailyNotification(word) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    new Notification('Günlük yeni kelimen geldi', {
      body: `${word.word} (${word.level}) — ${word.meaning}`,
      tag: `linguatales-daily-${localDateKey()}`
    });
  } catch { /* In-app notification remains available if the browser blocks desktop notifications. */ }
}

function addDailyNotification(word) {
  const dateKey = localDateKey();
  const id = `daily-${dateKey}`;
  if (notificationHistory.some((item) => item.id === id)) return;
  notificationHistory = [{
    id,
    type: 'daily-word',
    title: 'Günlük yeni kelimen geldi',
    body: `${word.word} · ${word.level} · ${word.meaning}`,
    label: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }),
    date: dateKey,
    read: false
  }, ...notificationHistory].slice(0, 30);
  storage.write('notifications', notificationHistory);
  renderNotifications();
  sendBrowserDailyNotification(word);
}

function renderPreviousDailyWord(now = new Date()) {
  const panel = $('#previousDailyWordCard');
  if (now.getHours() >= 12) {
    panel.classList.add('hidden');
    return;
  }
  const previousDate = new Date(now);
  previousDate.setDate(previousDate.getDate() - 1);
  const word = getDailyWord(previousDate);
  panel.classList.remove('hidden');
  $('#previousDailyWordDate').textContent = previousDate.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }).toLocaleUpperCase('tr-TR');
  $('#previousDailyWordName').textContent = word.word;
  $('#previousDailyWordLevel').textContent = word.level;
  $('#previousDailyWordLevel').className = `level-pill pill-${word.level}`;
  $('#previousDailyWordType').textContent = word.type;
  $('#previousDailyWordMeaning').textContent = word.meaning;
  $('#previousDailyWordExample').textContent = word.example;
  $('#previousDailyWordExampleTr').textContent = word.exampleTr;
}

function renderDailyWord() {
  const now = new Date();
  renderPreviousDailyWord(now);
  $('#dailyWordDate').textContent = now.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }).toLocaleUpperCase('tr-TR');
  if (now.getHours() < 12) {
    activeDailyWord = null;
    $('#dailyWordWait').classList.remove('hidden');
    $('#dailyWordDetails').classList.add('hidden');
    $('#dailyWordListen').classList.add('hidden');
    $('#dailyWordCountdown').textContent = 'Bugünün kelimesi saat 12.00’de açılacak.';
    return;
  }
  activeDailyWord = getDailyWord(now);
  $('#dailyWordWait').classList.add('hidden');
  $('#dailyWordDetails').classList.remove('hidden');
  $('#dailyWordListen').classList.remove('hidden');
  $('#dailyWordName').textContent = activeDailyWord.word;
  $('#dailyWordLevel').textContent = activeDailyWord.level;
  $('#dailyWordLevel').className = `level-pill pill-${activeDailyWord.level}`;
  $('#dailyWordType').textContent = activeDailyWord.type;
  $('#dailyWordMeaning').textContent = activeDailyWord.meaning;
  $('#dailyWordExample').textContent = activeDailyWord.example;
  $('#dailyWordExampleTr').textContent = activeDailyWord.exampleTr;
  addDailyNotification(activeDailyWord);
}

const levelTestDescriptions = {
  A1: 'Basit günlük ifadeler, sık kullanılan kelimeler ve kısa cümlelerle ilerlemek sana uygun görünüyor.',
  A2: 'Tanıdık konularda temel ifadeleri anlayabiliyor ve kısa, gündelik cümlelerle ilerleyebiliyorsun.',
  B1: 'Tanıdık konulardaki ana fikirleri ve bağlantılı metinleri çoğunlukla anlayabiliyorsun.',
  B2: 'Daha karmaşık metinlerdeki ana fikirleri, ayrıntıları ve bazı çıkarımları takip edebiliyorsun.',
  C1: 'İleri düzey kelime ve yapılarda, nüanslı metinlerdeki anlam ilişkilerini iyi takip ediyorsun.'
};

function openLevelTest() {
  $('#levelTestBackdrop').classList.remove('hidden');
  $('#levelTestIntro').classList.remove('hidden');
  $('#levelTestQuestionPanel').classList.add('hidden');
  $('#levelTestResult').classList.add('hidden');
  const last = storage.read('level-test', null);
  if (last) {
    $('#levelTestLastResult').textContent = `Son ölçüm: ${last.level} · ${last.score}/20`;
    $('#levelTestLastResult').classList.remove('hidden');
  }
  document.body.style.overflow = 'hidden';
  $('#startLevelTest').focus();
}

function startLevelTest() {
  levelTestIndex = 0;
  levelTestAnswers = [];
  $('#levelTestIntro').classList.add('hidden');
  $('#levelTestResult').classList.add('hidden');
  $('#levelTestQuestionPanel').classList.remove('hidden');
  renderLevelTestQuestion();
}

function renderLevelTestQuestion() {
  const question = levelTestQuestions[levelTestIndex];
  if (!question || !Array.isArray(question.options) || question.options.length < 2) {
    $('#levelTestProgressText').textContent = 'Sorular yüklenemedi';
    $('#levelTestQuestionArea').textContent = 'TEST AÇILAMADI';
    $('#levelTestPrompt').textContent = 'Sorular yüklenemedi. Sayfayı yenileyip yeniden deneyebilirsin.';
    $('#levelTestOptions').replaceChildren();
    $('#levelTestFeedback').textContent = 'Bu sürümde test soruları açılamadı.';
    $('#levelTestFeedback').classList.remove('hidden');
    $('#levelTestNext').classList.add('hidden');
    return;
  }
  $('#levelTestProgressText').textContent = `${levelTestIndex + 1} / ${levelTestQuestions.length}`;
  $('#levelTestProgressLevel').textContent = question.level;
  $('#levelTestProgressLevel').className = `level-pill pill-${question.level} level-test-progress-level`;
  $('#levelTestProgressFill').style.width = `${(levelTestIndex + 1) / levelTestQuestions.length * 100}%`;
  $('#levelTestQuestionArea').textContent = question.area;
  $('#levelTestPrompt').textContent = question.prompt;
  $('#levelTestOptions').innerHTML = question.options.map((option, index) => `<button type="button" class="level-test-option" data-level-test-option="${index}"><span>${String.fromCharCode(65 + index)}</span>${option}</button>`).join('');
  $('#levelTestFeedback').classList.add('hidden');
  $('#levelTestNext').classList.add('hidden');
  $('#levelTestNext').textContent = levelTestIndex === levelTestQuestions.length - 1 ? 'Sonucu gör' : 'Sonraki soru →';
}

function chooseLevelTestAnswer(selectedIndex) {
  if (levelTestAnswers[levelTestIndex] !== undefined) return;
  const question = levelTestQuestions[levelTestIndex];
  const correct = selectedIndex === question.answer;
  levelTestAnswers[levelTestIndex] = correct;
  document.querySelectorAll('[data-level-test-option]').forEach((button) => {
    const index = Number(button.dataset.levelTestOption);
    button.disabled = true;
    button.classList.toggle('is-correct', index === question.answer);
    button.classList.toggle('is-wrong', index === selectedIndex && !correct);
  });
  $('#levelTestFeedback').textContent = `${correct ? 'Doğru.' : 'Doğru cevap: ' + question.options[question.answer] + '.'} ${question.explanation}`;
  $('#levelTestFeedback').classList.remove('hidden');
  $('#levelTestNext').classList.remove('hidden');
}

function finishLevelTest() {
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const scores = Object.fromEntries(levels.map((level) => [level, 0]));
  levelTestQuestions.forEach((question, index) => { if (levelTestAnswers[index]) scores[question.level] += 1; });
  let passedIndex = -1;
  for (let index = 0; index < levels.length; index += 1) {
    if (scores[levels[index]] < 3) break;
    passedIndex = index;
  }
  const level = levels[Math.max(0, passedIndex)];
  const score = levelTestAnswers.filter(Boolean).length;
  const resultTitle = passedIndex < 0 ? 'A1 başlangıç' : `${level} seviyesi`;
  const summary = passedIndex < 0 ? 'Temel kelimeler ve kısa günlük cümlelerden başlaman iyi olur. Biraz pratikten sonra testi yeniden çözebilirsin.' : levelTestDescriptions[level];
  storage.write('level-test', { level, score, date: localDateKey() });
  $('#levelTestQuestionPanel').classList.add('hidden');
  $('#levelTestResult').classList.remove('hidden');
  $('#levelTestResultLevel').textContent = level;
  $('#levelTestResultTitle').textContent = resultTitle;
  $('#levelTestResultSummary').textContent = `${summary} Toplam doğru: ${score}/20.`;
  $('#levelTestBreakdown').innerHTML = levels.map((item) => `<div><span class="level-test-breakdown-level pill-${item}">${item}</span><span>${scores[item]} / 4 doğru</span></div>`).join('');
  $('#levelTestLastResult').textContent = `Son ölçüm: ${level} · ${score}/20`;
  $('#levelTestLastResult').classList.remove('hidden');
}

function closeLevelTest() {
  $('#levelTestBackdrop').classList.add('hidden');
  document.body.style.overflow = '';
}

function scheduleDailyWord() {
  clearTimeout(dailyWordTimer);
  const now = new Date();
  const nextNoon = new Date(now);
  if (now.getHours() >= 12) nextNoon.setDate(nextNoon.getDate() + 1);
  nextNoon.setHours(12, 0, 0, 0);
  dailyWordTimer = setTimeout(() => {
    renderDailyWord();
    scheduleDailyWord();
  }, Math.max(0, nextNoon.getTime() - now.getTime() + 50));
}

function enableBrowserNotifications() {
  if (!('Notification' in window)) {
    showToast('Tarayıcı bildirimi desteklenmiyor; uygulama içi bildirimler açık.');
    return;
  }
  if (Notification.permission === 'granted') {
    if (activeDailyWord) sendBrowserDailyNotification(activeDailyWord);
    showToast('Tarayıcı bildirimleri açık.');
    return;
  }
  if (Notification.permission === 'denied') {
    showToast('Bildirim iznini tarayıcı ayarlarından açabilirsin.');
    return;
  }
  Notification.requestPermission().then((permission) => {
    if (permission === 'granted') {
      showToast('Tarayıcı bildirimleri açıldı.');
      if (activeDailyWord) sendBrowserDailyNotification(activeDailyWord);
    } else {
      showToast('Uygulama içi bildirimler yine görünür.');
    }
  }).catch(() => showToast('İzin penceresi açılamadı; uygulama içi bildirimler kullanılabilir.'));
}

function toggleStorySave(id) {
  savedStories = savedStories.includes(id) ? savedStories.filter((item) => item !== id) : [...savedStories, id];
  storage.write('stories', savedStories);
  renderStories();
  showToast(savedStories.includes(id) ? 'Hikâye kaydedildi.' : 'Hikâye kayıtlarından kaldırıldı.');
}

function renderSelection() {
  document.querySelectorAll('.nav-item').forEach((item) => item.classList.toggle('is-active', item.dataset.category === selectedCategory));
  document.querySelectorAll('.level-item').forEach((item) => item.classList.toggle('is-selected', item.dataset.level === selectedLevel));
  const categoryLabels = { all: 'Tüm hikâyeler', story: 'Günlük yaşam', tale: 'Masallar', facts: 'Bilgi köşesi', news: 'Önemli haberler' };
  $('#breadcrumbCurrent').textContent = selectedLevel ? `${selectedLevel} seviyesi` : categoryLabels[selectedCategory];
  $('#sectionTitle').textContent = selectedLevel ? `${selectedLevel} seviyesi okumaları` : selectedCategory === 'all' ? 'Senin için seçtiklerimiz' : categoryLabels[selectedCategory];
  $('#sectionSubtitle').textContent = selectedCategory === 'news' ? 'Dünyadan önemli gelişmeleri İngilizce oku.' : 'Kısa okumalarla İngilizce pratiği yap.';
  renderStories();
}

function openGame() {
  document.body.classList.remove('menu-open');
  $('#gameBackdrop').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  resetGame();
  $('#gameAnswer').focus();
}

function closeGame() {
  $('#gameBackdrop').classList.add('hidden');
  document.body.style.overflow = '';
  if (gameRecognition) {
    try { gameRecognition.stop(); } catch {}
    gameRecognition = null;
  }
  $('#gameMic').classList.remove('listening');
}

function resetGame() {
  gameRound = createGameRound(gameLevel);
  gameStatus = gameRound.map(() => null);
  gameIndex = 0;
  $('#questionPanel').classList.remove('hidden');
  $('#gameFinish').classList.add('hidden');
  $('#gameFeedback').textContent = '';
  $('#gameAnswer').value = '';
  $('#gameMic').classList.remove('listening');
  $('#gameTitle').textContent = `${gameModeLabels[gameLevel]} turu`;
  $('#micNote').textContent = 'Yazmak varsayılan. Mikrofonu istersen kullanabilirsin.';
  if (!gameRound.length) {
    $('#questionPanel').classList.add('hidden');
    $('#gameFinish').classList.remove('hidden');
    $('#finishTitle').textContent = 'Sorular yüklenemedi';
    $('#finishText').textContent = 'Kelime listesi açılamadı. Sayfayı yenileyip yeniden dene.';
    $('#retrySkipped').classList.add('hidden');
    return;
  }
  renderGame();
}

function renderGame() {
  const ring = $('#letterRing');
  const center = `<div class="wheel-center"><span class="wheel-caption">DOĞRU</span><strong id="gameScore">0</strong><span class="wheel-total">/ ${gameRound.length}</span><div class="wheel-progress"><span id="wheelProgress"></span></div></div>`;
  ring.innerHTML = center;
  const radius = Math.max(110, ring.getBoundingClientRect().width * 0.41);
  const score = gameStatus.filter((status) => status === 'correct').length;
  gameRound.forEach((roundItem, index) => {
    const angle = (Math.PI * 2 * index / gameRound.length) - Math.PI / 2;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'wheel-letter';
    if (gameStatus[index] === 'correct') button.classList.add('letter-correct');
    if (gameStatus[index] === 'skip') button.classList.add('letter-skipped');
    if (index === gameIndex && gameStatus[index] !== 'correct') button.classList.add('letter-current');
    button.style.left = `${ring.clientWidth / 2 + Math.cos(angle) * radius - 17}px`;
    button.style.top = `${ring.clientHeight / 2 + Math.sin(angle) * radius - 17}px`;
    button.textContent = roundItem.letter;
    button.setAttribute('aria-label', `${roundItem.letter}, ${gameStatus[index] === 'correct' ? 'doğru cevaplandı' : gameStatus[index] === 'skip' ? 'pas geçildi' : 'cevap bekliyor'}`);
    button.addEventListener('click', () => {
      if (gameStatus[index] === 'correct') return;
      gameIndex = index;
      if (gameStatus[index] === 'skip') gameStatus[index] = null;
      $('#questionPanel').classList.remove('hidden');
      $('#gameFinish').classList.add('hidden');
      renderGame();
      $('#gameAnswer').focus();
    });
    ring.appendChild(button);
  });
  $('#gameScore').textContent = score;
  $('#wheelProgress').style.width = `${score / gameRound.length * 100}%`;
  const current = gameRound[gameIndex];
  if (!current) return;
  $('#questionLevel').textContent = current.level;
  $('#questionNumber').textContent = `${gameIndex + 1} / ${gameRound.length}`;
  $('#questionLetter').textContent = current.letter;
  $('#questionClue').textContent = current.clue;
  $('#clueTranslationText').textContent = current.clueTr;
  $('#clueTranslation').classList.add('hidden');
  $('#translateClue').innerHTML = 'İpucunu çevir <span>↳</span>';
  $('#translateClue').setAttribute('aria-expanded', 'false');
}

function toggleClueTranslation() {
  const panel = $('#clueTranslation');
  const willShow = panel.classList.contains('hidden');
  panel.classList.toggle('hidden', !willShow);
  $('#translateClue').setAttribute('aria-expanded', String(willShow));
  $('#translateClue').innerHTML = willShow ? 'Çeviriyi gizle <span>↑</span>' : 'İpucunu çevir <span>↳</span>';
}

function finishGame() {
  const correct = gameStatus.filter((status) => status === 'correct').length;
  const skipped = gameStatus.filter((status) => status === 'skip').length;
  const bestScores = storage.read('game-best', {});
  bestScores[gameLevel] = Math.max(bestScores[gameLevel] || 0, correct);
  storage.write('game-best', bestScores);
  $('#questionPanel').classList.add('hidden');
  $('#gameFinish').classList.remove('hidden');
  $('#finishTitle').textContent = correct === gameRound.length ? 'Mükemmel tur!' : 'Tur tamamlandı!';
  $('#finishText').textContent = `${gameRound.length} kelimeden ${correct} tanesini bildin.${skipped ? ` ${skipped} pas hakkını tekrar deneyebilirsin.` : ''} En iyi skorun: ${bestScores[gameLevel]} / ${gameRound.length}.`;
  $('#retrySkipped').classList.toggle('hidden', skipped === 0);
  renderGame();
}

function nextQuestion() {
  const nextIndex = gameStatus.findIndex((status) => status === null);
  if (nextIndex < 0) { finishGame(); return; }
  gameIndex = nextIndex;
  $('#gameAnswer').value = '';
  $('#gameFeedback').textContent = '';
  renderGame();
  $('#gameAnswer').focus();
}

function submitGameAnswer() {
  const typed = $('#gameAnswer').value.trim().toLocaleLowerCase('en-US').replace(/[^a-z]/g, '');
  if (!typed) {
    $('#gameFeedback').textContent = 'Önce cevabını yaz.';
    $('#gameFeedback').className = 'game-feedback is-neutral';
    $('#gameAnswer').focus();
    return;
  }
  const expected = gameRound[gameIndex].answer;
  if (typed !== expected) {
    $('#gameFeedback').textContent = 'Bir daha düşün veya pas geç. Cevap gizli kalıyor.';
    $('#gameFeedback').className = 'game-feedback is-wrong';
    $('#gameAnswer').select();
    return;
  }
  gameStatus[gameIndex] = 'correct';
  $('#gameFeedback').textContent = 'Doğru! Güzel bildin.';
  $('#gameFeedback').className = 'game-feedback is-correct';
  renderGame();
  window.setTimeout(nextQuestion, 500);
}

function skipGameAnswer() {
  if (gameStatus[gameIndex] !== 'correct') gameStatus[gameIndex] = 'skip';
  $('#gameAnswer').value = '';
  $('#gameFeedback').textContent = '';
  nextQuestion();
}

function startGameMicrophone() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    $('#micNote').textContent = 'Ses tanıma bu tarayıcıda kullanılamıyor. Cevabı yazabilirsin.';
    showToast('Mikrofonla cevap bu tarayıcıda desteklenmiyor.');
    return;
  }
  if (gameRecognition) {
    try { gameRecognition.stop(); } catch {}
    gameRecognition = null;
    $('#gameMic').classList.remove('listening');
    $('#micNote').textContent = 'Mikrofon kapatıldı. Cevabını yazabilir veya tekrar açabilirsin.';
    return;
  }
  gameRecognition = new Recognition();
  gameRecognition.lang = 'en-US';
  gameRecognition.interimResults = false;
  gameRecognition.maxAlternatives = 1;
  gameRecognition.onstart = () => {
    $('#gameMic').classList.add('listening');
    $('#micNote').textContent = 'Dinliyorum… İngilizce cevabını söyle.';
  };
  gameRecognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.trim();
    $('#gameAnswer').value = transcript;
    $('#micNote').textContent = `Duyduğum: “${transcript}”`;
    submitGameAnswer();
  };
  gameRecognition.onerror = (event) => {
    $('#gameMic').classList.remove('listening');
    $('#micNote').textContent = event.error === 'not-allowed' ? 'Mikrofon izni kapalı. İzin verirsen tekrar deneyebilirsin.' : 'Ses net alınamadı. Cevabını yazarak deneyebilirsin.';
    gameRecognition = null;
  };
  gameRecognition.onend = () => {
    $('#gameMic').classList.remove('listening');
    gameRecognition = null;
  };
  try { gameRecognition.start(); }
  catch { $('#micNote').textContent = 'Mikrofon başlatılamadı. Cevabını yazabilirsin.'; gameRecognition = null; }
}

$('#sidebarGame').addEventListener('click', openGame);
$('#launchGame').addEventListener('click', openGame);
$('#closeGame').addEventListener('click', closeGame);
$('#gameBackdrop').addEventListener('click', (event) => { if (event.target === $('#gameBackdrop')) closeGame(); });
$('#gameLevels').addEventListener('click', (event) => {
  const button = event.target.closest('[data-game-level]');
  if (!button) return;
  gameLevel = button.dataset.gameLevel;
  document.querySelectorAll('.game-level').forEach((levelButton) => levelButton.classList.toggle('active', levelButton === button));
  resetGame();
});
$('#submitAnswer').addEventListener('click', submitGameAnswer);
$('#skipAnswer').addEventListener('click', skipGameAnswer);
$('#gameAnswer').addEventListener('keydown', (event) => { if (event.key === 'Enter') submitGameAnswer(); });
$('#gameMic').addEventListener('click', startGameMicrophone);
$('#translateClue').addEventListener('click', toggleClueTranslation);
$('#questionClue').addEventListener('click', toggleClueTranslation);
$('#questionClue').addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    toggleClueTranslation();
  }
});
$('#notificationToggle').addEventListener('click', () => {
  const popover = $('#notificationPopover');
  const open = popover.classList.toggle('hidden') === false;
  $('#notificationToggle').setAttribute('aria-expanded', String(open));
});
$('#enableNotifications').addEventListener('click', enableBrowserNotifications);
$('#notificationsList').addEventListener('click', (event) => {
  const item = event.target.closest('[data-notification-id]');
  if (!item) return;
  notificationHistory = notificationHistory.map((entry) => entry.id === item.dataset.notificationId ? { ...entry, read: true } : entry);
  storage.write('notifications', notificationHistory);
  renderNotifications();
  $('#notificationPopover').classList.add('hidden');
  $('#notificationToggle').setAttribute('aria-expanded', 'false');
  $('#dailyWordCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('#notificationPopover') && !event.target.closest('#notificationToggle')) {
    $('#notificationPopover').classList.add('hidden');
    $('#notificationToggle').setAttribute('aria-expanded', 'false');
  }
});
$('#dailyWordListen').addEventListener('click', () => speak(activeDailyWord?.word));
$('#retrySkipped').addEventListener('click', () => {
  gameStatus = gameStatus.map((status) => status === 'skip' ? null : status);
  gameIndex = gameStatus.findIndex((status) => status === null);
  $('#gameFinish').classList.add('hidden');
  $('#questionPanel').classList.remove('hidden');
  $('#gameFeedback').textContent = '';
  renderGame();
  $('#gameAnswer').focus();
});
$('#categoryNav').addEventListener('click', (event) => {
  const item = event.target.closest('[data-category]');
  if (!item) return;
  selectedCategory = item.dataset.category;
  selectedLevel = '';
  document.body.classList.remove('menu-open');
  renderSelection();
});
$('#levelNav').addEventListener('click', (event) => {
  const item = event.target.closest('[data-level]');
  if (!item) return;
  selectedLevel = selectedLevel === item.dataset.level ? '' : item.dataset.level;
  selectedCategory = 'all';
  document.body.classList.remove('menu-open');
  renderSelection();
});
$('#filterTabs').addEventListener('click', (event) => {
  const item = event.target.closest('[data-filter]');
  if (!item) return;
  selectedFilter = item.dataset.filter;
  document.querySelectorAll('.filter-tab').forEach((tab) => tab.classList.toggle('active', tab === item));
  renderStories();
});
$('#searchInput').addEventListener('input', renderStories);
$('#sortSelect').addEventListener('change', renderStories);
storyGrid.addEventListener('click', (event) => {
  const titleButton = event.target.closest('[data-card-title]');
  if (titleButton) {
    const translation = titleButton.closest('.story-content').querySelector('.story-title-translation');
    const willShow = translation.classList.toggle('hidden') === false;
    titleButton.setAttribute('aria-expanded', String(willShow));
    return;
  }
  const bookmark = event.target.closest('[data-bookmark]');
  const read = event.target.closest('[data-read]');
  if (bookmark) toggleStorySave(bookmark.dataset.bookmark);
  if (read) renderReader(stories.find((story) => story.id === read.dataset.read));
});
$('#readerTitle').addEventListener('click', setStoryTitle);
$('#readerTitle').addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    setStoryTitle();
  }
});
$('#readerText').addEventListener('click', (event) => {
  const button = event.target.closest('[data-word]');
  if (button) {
    setWord(button.dataset.word, button, button.closest('.reader-sentence'));
    return;
  }
  const sentenceButton = event.target.closest('.sentence-translate');
  const sentence = event.target.closest('.reader-sentence');
  if (sentenceButton || sentence) setSentence(sentence);
});
$('#readerText').addEventListener('keydown', (event) => {
  const sentence = event.target.closest('.reader-sentence');
  if (sentence && (event.key === 'Enter' || event.key === ' ') && event.target === sentence) {
    event.preventDefault();
    setSentence(sentence);
  }
});
$('#toggleFullTranslation').addEventListener('click', () => {
  if (!currentStory) return;
  const panel = $('#fullTranslation');
  const willShow = panel.classList.contains('hidden');
  if (willShow) renderFullTranslation(currentStory);
  panel.classList.toggle('hidden', !willShow);
  $('#toggleFullTranslation').setAttribute('aria-expanded', String(willShow));
  $('#toggleFullTranslation').innerHTML = willShow ? 'Çeviriyi gizle <span>↑</span>' : 'Hikâyenin tamamını çevir <span>↓</span>';
  if (willShow) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
$('#savedWordsList').addEventListener('click', (event) => {
  const button = event.target.closest('[data-saved-word]');
  if (button) setWord(button.dataset.savedWord);
});
$('#saveWord').addEventListener('click', toggleSavedWord);
$('#inlineSaveWord').addEventListener('click', toggleSavedWord);
$('#openStudyWords').addEventListener('click', openStudyWords);
$('#launchWordCards').addEventListener('click', openRandomWordCards);
$('#sidebarWordCards').addEventListener('click', openRandomWordCards);
$('#closeStudy').addEventListener('click', closeStudyWords);
$('#studyBackdrop').addEventListener('click', (event) => { if (event.target === $('#studyBackdrop')) closeStudyWords(); });
$('#studyCard').addEventListener('click', () => { studyRevealed = !studyRevealed; renderStudyCard(); });
$('#studyPrev').addEventListener('click', () => moveStudyCard(-1));
$('#studyNext').addEventListener('click', () => moveStudyCard(1));
$('#studyAgain').addEventListener('click', () => advanceStudy(false));
$('#studyKnown').addEventListener('click', () => advanceStudy(true));
$('#restartStudy').addEventListener('click', restartStudySession);
$('#sidebarLevelTest').addEventListener('click', openLevelTest);
$('#closeLevelTest').addEventListener('click', closeLevelTest);
$('#levelTestBackdrop').addEventListener('click', (event) => { if (event.target === $('#levelTestBackdrop')) closeLevelTest(); });
$('#startLevelTest').addEventListener('click', startLevelTest);
$('#levelTestOptions').addEventListener('click', (event) => {
  const option = event.target.closest('[data-level-test-option]');
  if (option) chooseLevelTestAnswer(Number(option.dataset.levelTestOption));
});
$('#levelTestNext').addEventListener('click', () => {
  if (levelTestIndex >= levelTestQuestions.length - 1) { finishLevelTest(); return; }
  levelTestIndex += 1;
  renderLevelTestQuestion();
});
$('#restartLevelTest').addEventListener('click', startLevelTest);
$('#finishLevelTest').addEventListener('click', closeLevelTest);
$('#clearWord').addEventListener('click', () => {
  currentWord = null;
  $('#wordPlaceholder').classList.remove('hidden');
  $('#wordResult').classList.add('hidden');
  document.querySelectorAll('.word-token.selected').forEach((el) => el.classList.remove('selected'));
  $('#inlineTranslation').classList.add('hidden');
});
$('#inlineClose').addEventListener('click', () => $('#inlineTranslation').classList.add('hidden'));
$('#speakWord').addEventListener('click', () => speak(currentWord?.english));
$('#listenStory').addEventListener('click', () => speak(currentStory?.paragraphs.join(' ')));
function speak(text) {
  if (!text || !('speechSynthesis' in window)) { showToast('Bu tarayıcı sesli okumayı desteklemiyor.'); return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.88;
  window.speechSynthesis.speak(utterance);
}
$('#closeReader').addEventListener('click', closeReader);
$('#readerBack').addEventListener('click', closeReader);
readerBackdrop.addEventListener('click', (event) => { if (event.target === readerBackdrop) closeReader(); });
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!readerBackdrop.classList.contains('hidden')) closeReader();
  if (!$('#gameBackdrop').classList.contains('hidden')) closeGame();
  if (!$('#levelTestBackdrop').classList.contains('hidden')) closeLevelTest();
  $('#notificationPopover').classList.add('hidden');
});
$('#doneReading').addEventListener('click', () => {
  if (!currentStory) return;
  if (!completedStories.includes(currentStory.id)) completedStories.push(currentStory.id);
  storage.write('completed', completedStories);
  const todayKey = new Date().toISOString().slice(0, 10);
  const readToday = storage.read(`read-${todayKey}`, []);
  if (!readToday.includes(currentStory.id)) readToday.push(currentStory.id);
  storage.write(`read-${todayKey}`, readToday);
  $('#todayRead').textContent = Math.min(readToday.length, 2);
  const percent = Math.min(100, Math.round(readToday.length / 2 * 100));
  $('#todayRing').textContent = `${percent}%`;
  $('.today-ring').style.background = `conic-gradient(#779577 0 ${percent}%,#e8eee5 ${percent}%)`;
  closeReader();
  renderStories();
  showToast('Harika! Okuma ilerlemen kaydedildi.');
});
$('#savedToggle').addEventListener('click', () => {
  selectedFilter = 'saved';
  document.querySelectorAll('.filter-tab').forEach((tab) => tab.classList.toggle('active', tab.dataset.filter === 'saved'));
  renderStories();
  document.querySelector('.library-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('#mobileMenu').addEventListener('click', () => document.body.classList.toggle('menu-open'));
document.querySelector('.main-content').addEventListener('click', (event) => {
  if (document.body.classList.contains('menu-open') && !event.target.closest('#mobileMenu')) document.body.classList.remove('menu-open');
});

const today = new Date().toISOString().slice(0, 10);
const todayStories = storage.read(`read-${today}`, []);
$('#todayRead').textContent = Math.min(todayStories.length, 2);
const todayPercent = Math.min(100, Math.round(todayStories.length / 2 * 100));
$('#todayRing').textContent = `${todayPercent}%`;
$('.today-ring').style.background = `conic-gradient(#779577 0 ${todayPercent}%,#e8eee5 ${todayPercent}%)`;
renderSavedWords();
renderNotifications();
renderDailyWord();
scheduleDailyWord();
document.addEventListener('visibilitychange', () => { if (!document.hidden) renderDailyWord(); });
renderSelection();

if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js', { scope: './' }).catch(() => {});
  });
}

