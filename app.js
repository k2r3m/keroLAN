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
  }
];

const gameRounds = {
  A1: [
    ['A', 'apple', 'A round fruit. It can be red or green.'],
    ['B', 'book', 'You read this. It has pages and a cover.'],
    ['C', 'cat', 'A small pet that says “meow”.'],
    ['D', 'door', 'You open this to enter a room.'],
    ['E', 'egg', 'A food from a chicken. It is often eaten at breakfast.'],
    ['F', 'friend', 'A person you like and enjoy spending time with.'],
    ['G', 'green', 'The color of many leaves and grass.'],
    ['H', 'happy', 'You feel this when something good happens.'],
    ['I', 'ice', 'Water becomes this when it is very cold.'],
    ['J', 'jump', 'To push yourself up from the ground with your feet.']
  ],
  A2: [
    ['K', 'kitchen', 'The room where people prepare and cook food.'],
    ['L', 'library', 'A place where you can borrow books.'],
    ['M', 'mountain', 'A very high hill.'],
    ['N', 'neighbor', 'A person who lives near your home.'],
    ['O', 'ocean', 'A very large area of salty water.'],
    ['P', 'pocket', 'A small fabric space in clothes for carrying things.'],
    ['Q', 'quiet', 'Making very little noise.'],
    ['R', 'recipe', 'Instructions that tell you how to cook a dish.'],
    ['S', 'schedule', 'A list that shows when events or activities happen.'],
    ['T', 'travel', 'To go from one place to another, often for a visit.']
  ],
  B1: [
    ['A', 'advice', 'An idea or suggestion that may help someone.'],
    ['B', 'borrow', 'To take and use something, then give it back.'],
    ['C', 'curious', 'Wanting to learn more about something.'],
    ['D', 'describe', 'To say what a person, place, or thing is like.'],
    ['E', 'effort', 'The energy you use to do something difficult.'],
    ['F', 'flexible', 'Able to change plans or work in different ways.'],
    ['G', 'goal', 'Something you hope to achieve.'],
    ['H', 'healthy', 'In good physical condition; not ill.'],
    ['I', 'include', 'To make someone or something part of a group.'],
    ['J', 'journey', 'A trip from one place to another.']
  ]
};

const gameClueTranslations = {
  A1: [
    'Yuvarlak bir meyve. Kırmızı veya yeşil olabilir.',
    'Bunu okursun. Sayfaları ve bir kapağı vardır.',
    '“Miyav” diyen küçük bir evcil hayvan.',
    'Bir odaya girmek için bunu açarsın.',
    'Tavuktan gelen bir yiyecek. Genellikle kahvaltıda yenir.',
    'Sevdiğin ve birlikte vakit geçirmekten hoşlandığın kişi.',
    'Birçok yaprağın ve çimin rengi.',
    'Güzel bir şey olduğunda böyle hissedersin.',
    'Su çok soğuk olduğunda buna dönüşür.',
    'Ayaklarınla yerden yukarı doğru sıçramak.'
  ],
  A2: [
    'İnsanların yemek hazırlayıp pişirdiği oda.',
    'Ödünç kitap alabileceğin bir yer.',
    'Çok yüksek bir tepe.',
    'Evinin yakınında yaşayan kişi.',
    'Çok geniş bir tuzlu su alanı.',
    'Eşyalara koymak için kıyafetlere dikilmiş küçük kumaş bölme.',
    'Çok az ses çıkaran.',
    'Bir yemeğin nasıl pişirileceğini anlatan yönergeler.',
    'Etkinliklerin veya aktivitelerin ne zaman olacağını gösteren liste.',
    'Genellikle ziyaret etmek için bir yerden başka bir yere gitmek.'
  ],
  B1: [
    'Birine yardımcı olabilecek fikir veya öneri.',
    'Bir şeyi alıp kullanmak ve sonra geri vermek.',
    'Bir şey hakkında daha fazlasını öğrenmek istemek.',
    'Bir kişinin, yerin veya şeyin nasıl olduğunu anlatmak.',
    'Zor bir şeyi yapmak için harcadığın enerji.',
    'Planları değiştirebilen veya farklı şekillerde çalışabilen.',
    'Ulaşmayı umduğun bir şey.',
    'Fiziksel olarak iyi durumda olmak; hasta olmamak.',
    'Birini veya bir şeyi bir grubun parçası yapmak.',
    'Bir yerden başka bir yere yapılan yolculuk.'
  ]
};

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
const levelOrder = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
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
let gameLevel = 'A1';
let gameRound = gameRounds.A1;
let gameStatus = [];
let gameIndex = 0;
let gameRecognition = null;
let dailyWordTimer = null;
let activeDailyWord = null;

const $ = (selector) => document.querySelector(selector);
const storyGrid = $('#storyGrid');
const readerBackdrop = $('#readerBackdrop');
const toast = $('#toast');

function cleanWord(raw) { return raw.replace(/[“”".,!?;:()[\]{}]/g, '').toLowerCase(); }
function displayWord(raw) { return raw.replace(/[“”".,!?;:()[\]{}]/g, ''); }
function translationFor(raw) {
  const normalized = cleanWord(raw).replace(/[’]/g, "'");
  const possessive = normalized.match(/^(.+)'s$/);
  if (possessive) {
    if (possessive[1] === 'lion') return 'aslanın';
    if (possessive[1] === 'myanmar') return "Myanmar'ın";
    return `${translations[possessive[1]] || possessive[1]} (aitlik eki)`;
  }
  const lookup = normalized;
  if (translations[lookup]) return translations[lookup];
  if (/^\d/.test(lookup)) return lookup;
  const withoutEnding = lookup.replace(/(s|es|ed|ing)$/i, '');
  return translations[withoutEnding] || translations[lookup.replace(/[’']/g, '')] || 'Bu kelime için Türkçe anlam';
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
        <h3 class="story-title">${story.title}</h3><p class="story-desc">${story.deck}</p>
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
  currentWord = { english, turkish };
  document.querySelectorAll('.word-token.selected').forEach((el) => el.classList.remove('selected'));
  if (button) button.classList.add('selected');
  $('#wordPlaceholder').classList.add('hidden');
  $('#wordResult').classList.remove('hidden');
  $('#wordEnglish').textContent = english;
  $('#wordPronunciation').textContent = 'Dokunarak seslendir';
  $('#wordTurkish').textContent = turkish;
  const isSaved = savedWords.some((word) => word.english.toLowerCase() === english.toLowerCase());
  $('#saveWord').innerHTML = isSaved ? '<span>✓</span> Kelime kaydedildi' : '<span>＋</span> Kelimeyi kaydet';
  $('#inlineCaption').textContent = 'KELİME ANLAMI';
  $('#inlineEnglish').textContent = english;
  $('#inlineTurkish').textContent = turkish;
  placeInlineTranslation(sentenceElement);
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
  placeInlineTranslation(sentenceElement);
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
  $('#savedWordsList').innerHTML = preview.length ? preview.map((word) => `<div class="saved-word-row"><button data-saved-word="${word.english.replace(/"/g, '&quot;')}"><b>${word.english}</b><small>${word.turkish}</small></button><span>EN → TR</span></div>`).join('') : '<div class="saved-empty">Kaydettiğin kelimeler burada görünür.</div>';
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

function renderDailyWord() {
  const now = new Date();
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
  gameRound = gameRounds[gameLevel];
  gameStatus = gameRound.map(() => null);
  gameIndex = 0;
  $('#questionPanel').classList.remove('hidden');
  $('#gameFinish').classList.add('hidden');
  $('#gameFeedback').textContent = '';
  $('#gameAnswer').value = '';
  $('#gameMic').classList.remove('listening');
  $('#gameTitle').textContent = 'Hazır mısın?';
  $('#micNote').textContent = 'Yazmak varsayılan. Mikrofonu istersen kullanabilirsin.';
  renderGame();
}

function renderGame() {
  const ring = $('#letterRing');
  const center = '<div class="wheel-center"><span class="wheel-caption">DOĞRU</span><strong id="gameScore">0</strong><span class="wheel-total">/ 10</span><div class="wheel-progress"><span id="wheelProgress"></span></div></div>';
  ring.innerHTML = center;
  const radius = Math.max(110, ring.getBoundingClientRect().width * 0.41);
  const score = gameStatus.filter((status) => status === 'correct').length;
  gameRound.forEach(([letter], index) => {
    const angle = (Math.PI * 2 * index / gameRound.length) - Math.PI / 2;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'wheel-letter';
    if (gameStatus[index] === 'correct') button.classList.add('letter-correct');
    if (gameStatus[index] === 'skip') button.classList.add('letter-skipped');
    if (index === gameIndex && gameStatus[index] !== 'correct') button.classList.add('letter-current');
    button.style.left = `${ring.clientWidth / 2 + Math.cos(angle) * radius - 17}px`;
    button.style.top = `${ring.clientHeight / 2 + Math.sin(angle) * radius - 17}px`;
    button.textContent = letter;
    button.setAttribute('aria-label', `${letter}, ${gameStatus[index] === 'correct' ? 'doğru cevaplandı' : gameStatus[index] === 'skip' ? 'pas geçildi' : 'cevap bekliyor'}`);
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
  $('#wheelProgress').style.width = `${score * 10}%`;
  const current = gameRound[gameIndex];
  if (!current) return;
  $('#questionLevel').textContent = gameLevel;
  $('#questionNumber').textContent = `${gameIndex + 1} / ${gameRound.length}`;
  $('#questionLetter').textContent = current[0];
  $('#questionClue').textContent = current[2];
  $('#clueTranslationText').textContent = gameClueTranslations[gameLevel][gameIndex];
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
  const expected = gameRound[gameIndex][1];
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
  const bookmark = event.target.closest('[data-bookmark]');
  const read = event.target.closest('[data-read]');
  if (bookmark) toggleStorySave(bookmark.dataset.bookmark);
  if (read) renderReader(stories.find((story) => story.id === read.dataset.read));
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
$('#saveWord').addEventListener('click', () => {
  if (!currentWord) return;
  const exists = savedWords.some((word) => word.english.toLowerCase() === currentWord.english.toLowerCase());
  if (exists) {
    savedWords = savedWords.filter((word) => word.english.toLowerCase() !== currentWord.english.toLowerCase());
    showToast('Kelime defterinden kaldırıldı.');
  } else {
    savedWords.push(currentWord);
    showToast('Kelime defterine eklendi.');
  }
  storage.write('words', savedWords);
  renderSavedWords();
  $('#saveWord').innerHTML = exists ? '<span>＋</span> Kelimeyi kaydet' : '<span>✓</span> Kelime kaydedildi';
});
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
$('#viewSaved').addEventListener('click', () => {
  selectedFilter = 'saved';
  document.querySelectorAll('.filter-tab').forEach((tab) => tab.classList.toggle('active', tab.dataset.filter === 'saved'));
  renderStories();
  document.querySelector('.library-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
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
