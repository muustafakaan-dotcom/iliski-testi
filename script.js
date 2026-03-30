const allQuestions = [
    {
        q: "İlk aklına gelen ile, en sevdiğin tatil türü hangisi?",
        options: ["Deniz, kum, güneş (Sahil)", "Doğa ve kamp", "Kültür ve şehir turu", "Evde sakinlik"]
    },
    {
        q: "Bir tartışma sonrası ilk adımı genelde kim atar?",
        options: ["Kesinlikle ben", "Genelde o atar", "Hiçbirimiz, zamanla düzelir", "Duruma ve konuya göre değişir"]
    },
    {
        q: "Hangi film türünü senin daha çok izlediğini düşünüyorsun?",
        options: ["Komedi / Romantik", "Aksiyon / Macera", "Bilim Kurgu / Fantastik", "Korku / Gerilim"]
    },
    {
        q: "Cevabını düşünmeden! İlk aklına gelen abur cubur tercihin?",
        options: ["Çikolata / Tatlı krizleri", "Cips / Tuzlu atıştırmalıklar", "Meyve çeşitleri", "Kuruyemişler"]
    },
    {
        q: "İdeal bir hafta sonu planına en uygun olanı hangisi?",
        options: ["Dışarıda gezmek, yeni yerler", "Evde dizi/film izlemek", "Arkadaşlar/Aile ile buluşmak", "Spor/hobi ile ilgilenmek"]
    },
    {
        q: "Fazladan paran olsa, ilk nereye harcamayı tercih ederdin?",
        options: ["Kıyafet ve alışveriş", "Yemek yemek ve dışarı çıkmak", "Araçlar, teknoloji veya oyun", "Seyahat ve etkinlikler"]
    },
    {
        q: "Bir süper gücün olsa hangisini seçerdin?",
        options: ["Görünmez olmak", "Uçabilmek", "İnsanların zihnini okumak", "Zamanda yolculuk yapmak"]
    },
    {
        q: "Sabahları uyanmakla aran nasıldır?",
        options: ["Alarm çaldığında hemen kalkarım", "Defalarca ertelerim", "Biraz huysuz ve sessiz uyanırım", "Kahve/Çay içmeden kendime gelemem"]
    },
    {
        q: "Partnerinle ilk buluşmanızda en çok aklında ne kaldı?",
        options: ["Görünüşü/Tarzı", "Sohbeti ve karakteri", "Buluştuğunuz ortam/ambiyans", "Birlikteyken hissettiğim heyecan"]
    },
    {
        q: "İlişkinizi en iyi hangi kelimenin özetlediğini düşünüyorsun?",
        options: ["Tutkulu", "Eğlenceli", "Huzurlu", "Maceracı / Çılgın"]
    },
    // Yeni eklenen 20 soru:
    {
        q: "Hangi mevsimde yapılan aktivitelerden daha çok keyif alırsın?",
        options: ["Kavurucu Yaz", "Dondurucu Kış", "Canlandırıcı İlkbahar", "Romantik Sonbahar"]
    },
    {
        q: "İlişkinizde en inatçı taraf kimdir?",
        options: ["Kesinlikle o", "İtiraf ediyorum, ben", "İkimiz de inatçıyız", "İkimiz de uyumluyuz"]
    },
    {
        q: "En sevdiğin içecek türü hangisi?",
        options: ["Çay / Kahve (Sıcak İçecekler)", "Kola / Gazoz (Gazlı)", "Meyve Suyu / Ayran", "Alkollü İçecekler"]
    },
    {
        q: "Hayalindeki birlikte yaşanacak ev sence nerede olmalı?",
        options: ["Deniz kenarında yazlık", "Orman ya da Dağ evi", "Büyük şehrin göbeği", "Sakin bir banliyö evi"]
    },
    {
        q: "Telefonun olmadan ne kadar süre dayanabilirsin?",
        options: ["Birkaç saat", "Tam 1 gün", "Birkaç gün kalabilirim", "Günlerce, hiç aramam"]
    },
    {
        q: "Hangi aktivite seni daha çok dinlendirir?",
        options: ["Kitap veya Dergi okumak", "Yürüyüş ve hafif spor", "Müzik/Podcast dinlemek", "Sadece uyumak"]
    },
    {
        q: "İlişkinizde sürprizleri kim daha çok yapar?",
        options: ["Genellikle Ben", "Genellikle O", "Karşılıklı yaparız", "Sürpriz pek yapmayız"]
    },
    {
        q: "Birlikte bir sipariş verseydik, genellikle seçimin ne olurdu?",
        options: ["Kebap / Lahmacun", "Burger / Fastfood", "Pizza / Makarna", "Ev Yemekleri / Çorba"]
    },
    {
        q: "Sabah ilk uyandığında ilk yaptığın şey nedir?",
        options: ["Telefona bakmak", "Gidip yüzümü yıkamak", "Bir bardak su içmek", "Sarılıp uyumaya devam etmek"]
    },
    {
        q: "Bir hayvana dönüşecek olsaydın, karakterine hangisi uyardı?",
        options: ["Özgür bir Kuş", "Uykucu bir Kedi", "Sadık bir Köpek", "Yırtıcı bir Kaplan"]
    },
    {
        q: "Gece geç saatte en çok ne yapmayı seversin?",
        options: ["Birlikte dedikodu/sohbet", "Oyun oynamak", "Atıştırmalık yemek", "Dümdüz uyumak"]
    },
    {
        q: "Birlikte tatile çıksak valizini ne zaman hazırlarsın?",
        options: ["Aylar veya haftalar öncesinden", "Yolculuktan 1 gece önce", "Aynı sabah alelacele", "Birisinin yapmasını beklerim"]
    },
    {
        q: "Mutfakta kim daha hünerlidir?",
        options: ["Sen", "Ben", "İkimiz de ustayız", "İkimiz de dışarıdan söyleriz"]
    },
    {
        q: "Gelecekte hediyeler konusunda tercihin hangisi olur?",
        options: ["Tamamen sürpriz hediye", "İhtiyacım olan spesifik bir şey", "El yapımı, manevi bir şey", "Beraber gidip seçmek"]
    },
    {
        q: "Senin için en büyük korku/kabus hangisidir?",
        options: ["Telefonumu kaybetmek", "Önemli bir günde rezil olmak", "Karanlık/kapalı yerde kalmak", "Bir yalanı yakalamak"]
    },
    {
        q: "Ev işlerinden en çok hangisine üşenirsin?",
        options: ["Bulaşık / Çamaşır", "Ütü yapmak", "Evi süpürmek/silmek", "Yemek veya sofra kurmak"]
    },
    {
        q: "Gelecekte çocuk konusunda ne düşünüyorsun?",
        options: ["Hiç düşünmüyorum", "1 tane yeter", "2 tane ideal", "3 veya daha kalabalık"]
    },
    {
        q: "Stresli bir durumla en iyi nasıl başa çıkarsın?",
        options: ["Bağırıp çağırıp deşarj olurum", "İçime atar sessiz kalırım", "Yürüyüşe veya spora giderim", "Biriyle dertleşmeye ihtiyacım olur"]
    },
    {
        q: "Sosyal medyada en çok vaktini nerede harcarsın?",
        options: ["Instagram", "TikTok", "Twitter(X)", "Youtube / Diğer"]
    },
    {
        q: "Beraber yapmaktan sence en hoşlandığımız şey nedir?",
        options: ["Hiçbir şey yapmadan durmak", "Dışarı çıkıp gezip yemek", "Bir şeyler izlemek", "Saatlerce sohbet etmek"]
    },
    {
        q: "Bir partide veya kalabalık bir ortamda genellikle nasıl davranırsın?",
        options: ["Köşede sakince otururum", "Herkesle sohbet edip kaynaşırım", "Sadece tanıdıklarımla takılırım", "Ortamın yıldızı, en enerjiği olurum"]
    },
    {
        q: "Gelecekte ne tür bir evcil hayvan beslemek istersin?",
        options: ["Uykucu bir Kedi", "Hareketli bir Köpek", "Kuş, Balık vb.", "Hiçbiri, evcil hayvan istemem"]
    },
    {
        q: "Bir tartışmadan sonra barışmak için en sevdiğin yöntem nedir?",
        options: ["Tatlı bir mesaj/not", "Sıkıca, içten sarılmak", "Küçük veya el yapımı bir hediye", "Komik bir video yollayıp güldürmek"]
    },
    {
        q: "Müzik dinlediğinde genel ruh halini yansıtan tür hangisidir?",
        options: ["Hareketli / Pop", "Damar / Arabesk / Slow", "Rock / Metal / Alternatif", "Klasik / Enstrümantal"]
    },
    {
        q: "Seni daha çok hangisi heyecanlandırır?",
        options: ["Spontane (anlık) bir kaçamak", "Aylarca planlanmış uzun tatil", "Sürpriz romantik akşam yemeği", "Birlikte bir konserde bağırmak"]
    },
    {
        q: "Bir kavgada/tartışmada en çok neye sinirlenirsin?",
        options: ["Karşı tarafın tamamen susmasına", "Geçmişteki konuların açılmasına", "Ses tonunun yüksek olmasına", "Umursamaz veya alaycı tavırlara"]
    },
    {
        q: "Senin için en 'Awww!' dedirten romantik jest hangisidir?",
        options: ["Kendi elleriyle yaptığı güzel bir yemek", "Beklenmedik bir anda alınan çiçek/çikolata", "Pahalı ve özel düşünülmüş bir hediye", "Gözlerimin içine bakarak söylenen tatlı sözler"]
    },
    {
        q: "İkimizin bir hikayesi - filmi çekilse türü ne olurdu?",
        options: ["Bol aksiyon ve macera", "Kahkahalı bir Komedi", "Aşk dolu, duygusal bir Romantik", "Derin ve sürükleyici bir Drama"]
    },
    {
        q: "En çok hangi konuda kendine güvenirsin?",
        options: ["Pratik zeka / Problem çözümü", "İletişim, ikna ve tatlı dil", "Giyim, makyaj ve tarz", "Mutfak / Yemek yapma yeteneği"]
    },
    {
        q: "Yirmi dört saat boyunca vazgeçemeyeceğin eşya nedir?",
        options: ["Telefonum ve kulaklığım", "Makyaj/Cilt bakım vb. malzemeler", "Kahve kupam / Termosum", "Kitabım / Özel bir eşyam"]
    },
    {
        q: "Sence bizim ilişkimizin en güçlü yanı hangisi?",
        options: ["Sonsuz güven ve şeffaflık", "Aynı mizahı yapıp çok gülmemiz", "Tükenmeyen tutku ve fiziksel çekim", "Ortak zevkleri ve hobileri paylaşmamız"]
    },
    {
        q: "Asla tahammül edemediğin insan tipi hangisidir?",
        options: ["Yalan söyleyenler", "Aşırı kibirli ve burnu havada olanlar", "Hep çıkarcı ve cimri davrananlar", "Her şeye sürekli şikayet edenler"]
    },
    {
        q: "Hayatının sonuna kadar tek bir tarz yemek yiyecek olsan?",
        options: ["Mantı, Kebap, Lahmacun (Ağır)", "Burger, Pizza, Patates (Fastfood)", "Ağırlıklı olarak sadece Tatlılar", "Salata, Sebze (Sağlıklı şeyler)"]
    },
    {
        q: "İkimizden birisi zombi olsa, ilk ne olurdu?",
        options: ["Kesin o ilk beni ısırırdı", "Acımam, ilk onu ısırırdım", "Birlikte başkalarını ısırırdık", "Isırmak yerine aşık zombiler olurduk"]
    },
    {
        q: "Sınırsız bir uçak biletin olsa, nereye gitmek isterdin?",
        options: ["Uzak Doğu (Japonya, G. Kore vb.)", "Romantik bir Avrupa turu", "Deniz/Kum/Güneş dolu Tropikal Adalar", "Amerika veya fantastik bir büyük şehir"]
    },
    {
        q: "İkimiz aynı anda tamamen aynı şeyi düşündüğümüzde ilk tepkin ne olur?",
        options: ["Büyük bir gülme krizine girmek", "'Benim Aklımı Okudun!' demek", "Sadece bakışıp gülümsemek", "Şaşkınlıkla birbirimize beşlik çakmak"]
    },
    {
        q: "Hangi alışkanlığından asla vazgeçemiyorsun?",
        options: ["Gece çok geç saatte uyumaktan", "Tatlı/Şeker olan her şeye düşmekten", "Sabahın o ilk kahvesinden/çayından", "Sosyal medyada saatlerce kaydırmaktan"]
    },
    {
        q: "Günlük hayatta seni en çok ne gerer/strese sokar?",
        options: ["Kalabalık insan grupları", "Geç kalmak / Birini bekletmek", "Planların aniden değişmesi", "Para ve iş sıkıntıları"]
    },
    {
        q: "Bir ilişkiyi ayakta tutan en önemli parça sence nedir?",
        options: ["Dürüstlük ve İletişim", "Saygı ve Bağlılık", "Romantizm ve Heyecan", "Kusurları olduğu gibi kabul etmek"]
    },
    {
        q: "Hangi kokuyu duyduğunda aklına daha çok güzel anılar gelir?",
        options: ["Taze çekilmiş kahve kokusu", "Yağmur sonrası toprak kokusu", "Yeni yıkanmış çarşaf/yumuşatıcı", "Deniz ve iyot kokusu"]
    },
    {
        q: "Birlikte bir dükkan/iş kursak sence ne tarz bir yer olurdu?",
        options: ["Şirin bir kafe/restoran", "Giyim & Butik dükkanı", "Teknoloji veya Oyun salonu", "Sanatsal ve el yapımı şeyler"]
    },
    {
        q: "Haftanın sence en güzel ve heyecanlı günü hangisidir?",
        options: ["Cuma (Hafta sonu başlıyor!)", "Cumartesi (Tam tatil günü)", "Pazar (Dinlenme günü)", "Pazartesi (Yeni bir başlangıç)"]
    },
    {
        q: "İnternette veya TV'de boş vakitte en çok ne tür videolar izlersin?",
        options: ["Gezi / Yemek programları (Vlog)", "Belgesel veya Bilgi videoları", "Komik skeçler ve Oyun videoları", "Ev Dekorasyonu / Moda / Makyaj"]
    },
    {
        q: "İkimiz ıssız bir adaya düşsek kriz yönetimini ilk kim ele alır?",
        options: ["Ben hemen plan ve barınak yaparım", "O sakin kalıp her şeyi organize eder", "İkimiz de panikler, sıfır kalırız", "Gerek yok, birinin bizi kurtarmasını bekleriz"]
    },
    {
        q: "Çocukluğuna dair en özlediğin şey nedir?",
        options: ["Hiçbir büyük sorumluluğun olmaması", "Sokakta sabahtan akşama oyun oynamak", "Okul yılları ve o eski arkadaşlar", "Aileyle geçirilen nostaljik bayramlar"]
    },
    {
        q: "Senin için en 'rahatlatıcı' ve huzurlu ortam hangisidir?",
        options: ["Sıcak bir banyo veya uzun bir duş", "Şömine / Kamp ateşi başında oturmak", "Sevdiğimle battaniye altı televizyon keyfi", "Güzel müzik çalan sahildeki bir kafe"]
    },
    {
        q: "Gelecekte bir Karavan alıp dünyayı gezme fikri sana nasıl geliyor?",
        options: ["En büyük hayalim! Hemen yapalım.", "Olabilir ama otel konforunu tercih ederim.", "En fazla birkaç gün dayanabilirim.", "Asla bana göre değil, eziyet."]
    },
    {
        q: "Ev işleri içinde en sinir olduğun ve yapmaktan nefret ettiğin hangisi?",
        options: ["Tuvalet/Banyo temizlemek", "Camları silmek", "Eşyaların tozunu almak", "Makinedeki temiz bulaşıkları yerleştirmek"]
    },
    {
        q: "Birlikte dev bir süpermarket alışverişine çıksak sepeti gereksiz kim doldurur?",
        options: ["Kesinlikle o doldurur", "Ben dayanamaz her gördüğümü alırım", "İkimiz de abartır, arabayı taşırırız", "Sadece listedekileri alır hemen çıkarız"]
    },
    {
        q: "İkimizden biri televizyondaki bir yarışma programına katılsa bu hangisi olurdu?",
        options: ["Bilgi yarışması (Kim Milyoner Olmak İster)", "Mutfak / Masterchef tarzı yemek yarışması", "Survivor tarzı fiziksel ve macera", "O Ses / Yetenek tarzı bir şey"]
    },
    {
        q: "İtiraf et, gün içinde aynaya ne sıklıkla bakarsın?",
        options: ["Fırsat buldukça sürekli bakarım", "Sadece sabah kalkınca ve akşam", "Bir yere gitmek için hazırlanırken mecburen", "Ayna ile pek işim/aram olmaz"]
    },
    {
        q: "İlk tanıştığımız (veya ilk fark ettiğin) anlardaki izlenimin neydi?",
        options: ["Çok havalı/ulaşılmaz görünüyordu", "Çok komik, eğlenceli ve tatlıydı", "Biraz soğuk ve mesafeli gelmişti", "Görür görmez ilk görüşte aşk!"]
    },
    {
        q: "Kıyafet dolabının içine baksak en çok hangi renk/tarz göze çarpar?",
        options: ["Siyah, Gri ve koyu asil tonlar", "Beyaz, Krem ve açık pastel tonlar", "Canlı ve dikkat çekici renkler (Kırmızı vb.)", "Desenli, kareli veya karışık figürler"]
    },
    {
        q: "Ne tarz oyunlar senin her zaman daha çok ilgini çeker?",
        options: ["Kutu veya Masa oyunları (Monopoly, Uno vs.)", "Konsol / Bilgisayar / Mobil oyunlar", "Kelime, Sudoku veya Sayı bulmacaları", "Oyun oynamayı hiç sevmem"]
    },
    {
        q: "Bir biletin/şansın olsa tarihte hangi döneme gidip dortada 1 gün yaşamak isterdin?",
        options: ["Eski Mısır veya Roma imparatorluk zamanı", "1920'lerin o gösterişli partileri (Gatsby)", "1980'ler veya 90'ların pop kültür dönemi", "Geçmişe değil, uzak geleceğe gitmek isterdim"]
    },
    {
        q: "Genel olarak en sevdiğin seyahat ve ulaşım aracı hangisidir?",
        options: ["Uçak (Hemen gideyim, bitsin)", "Araba (Yol şarkıları, sohbet ede ede)", "Tren (Manzarayı izleye izleye gitmek)", "Gemi / Feribot (Denizden vazgeçmem)"]
    },
    {
        q: "Sahip olduğun veya ustası olduğun en 'gereksiz' yeteneğin sence hangisi?",
        options: ["Bütün şarkı sözlerini veya diyalogları ezberlemek", "İnsanların burcunu hemen tahmin etmek", "Çok alakasız magazin/genel kültür bilgileri tutmak", "Vitrandaki bir şeyin/hesabın fiyatını tam bilmek"]
    },
    {
        q: "Bir karar alırken veya bir şey alırken genelde nasıl davranırsın?",
        options: ["Hemen içgüdülerimle ilk saniyede karar veririm", "Saatlerce hatta günlerce her detayı araştırıp düşünürüm", "Karar vermeden önce etrafımdaki herkese fikir sorarım", "Karar vermek beni yorar, başkasının benim adıma karar vermesini beklerim"]
    },
    {
        q: "Aynı evde yaşarken fatura, kira gibi işlerin takibini kim yapar?",
        options: ["Kesinlikle ben yaparım", "Daha planlı olduğu için o yapar", "Beraber takip eder ve paylaşırız", "Sürekli son günü bekler, ucu ucuna hallederiz"]
    },
    {
        q: "Birlikte bir konsere gitsek sence nerede durmayı tercih ederdik?",
        options: ["En önde delice zıplayıp eşlik ederek", "Sakin bir köşede içeceğimizi yudumlayarak", "Oturmalı alanda rahat rahat izleyerek", "Arkalarda bağıra çağıra şarkı söyleyerek"]
    },
    {
        q: "Birimiz hastalandığında diğeri genelde nasıl tepki verir?",
        options: ["Başından ayrılmaz, her şeye koşturur", "Sürekli ıhlamur, çorba falan yapar", "Panik olur, ne yapacağını tam bilemez", "Biraz uzaktan sever, mikrop kapmak istemez"]
    },
    {
        q: "Gelecekte yaşlanıp emekli olduğumuzda bizi nerede hayal ediyorsun?",
        options: ["Ege'de bir sahil kasabasında bahçeli evde", "Avrupa'da karavanla dünyayı gezerken", "Torun torba sahibi, aynı şehirde huzurla", "Memlekete ya da sakin bir köye dönmüş şekilde"]
    },
    {
        q: "Birlikte bir diziye başlasak ne tür bir ihanet daha olasıdır?",
        options: ["Bensiz gizlice yeni bölümleri izlemesi", "Dizinin sonunu/spoiler'ını gidip okuması", "Dizi izlerken hep uyuyakalması", "Diziyi beğenmeyip yarıda bırakması"]
    },
    {
        q: "Evdeki hangi teknolojik alet senin için en vazgeçilmezdir?",
        options: ["Televizyon / Oyun Konsolu", "Kahve Makinesi", "Robot Süpürge", "Bilgisayar / Tablet"]
    },
    {
        q: "Hangi tatlıya kelimenin tam anlamıyla 'asla hayır' diyemezsin?",
        options: ["Bol çikolatalı sufle veya brownie", "Sütlaç, kazandibi gibi sütlü tatlılar", "Baklava veya şerbetli tatlılar", "Cheesecake veya meyveli turtalar"]
    },
    {
        q: "İkimizden biri bir günlüğüne görünmez olsa, ilk ne yapardı?",
        options: ["İnsanlara gizli gizli şakalar yapıp korkuturdu", "Banka soyup zengin olurdu", "Benim hakkımda ne konuşulduğunu dinlerdi", "Sadece bütün gün bedava gezerdi"]
    },
    {
        q: "Birlikte yemek yaparken mutfakta nasıl bir dinamiğimiz olur?",
        options: ["Uyumlu bir ekip oluruz, şef ve yamağı gibi", "Sürekli tartışırız, herkes kendi bildiğini okur", "Biri yapar, diğeri sadece yemeği bekler", "Ortalığı savaş alanına çevirir sonra dışarıdan söyleriz"]
    },
    {
        q: "Gece uyurken nasıl bir pozisyonda olmayı tercih edersin?",
        options: ["Sırt sırta dönüp kendi alanımda uyumak", "Bütün gece sımsıkı sarılarak uyumak", "Yatağın tamamını kaplayıp yayılmak", "El ele tutuşup bacak bacak üstüne uykuya dalmak"]
    },
    {
        q: "Sence ilişkideki 'en komik ve eğlenceli' kişi kim?",
        options: ["Kesinlikle ben", "O hep beni güldürür", "İkimiz de bazen çok absürt oluyoruz", "Biz komik değil gayet ciddi ve ağırbaşlıyız"]
    },
    {
        q: "Yolda yürürken yerde yüklü miktarda para bulsak ilk tepkin ne olur?",
        options: ["Hemen polise teslim ederim", "Hiç sesimi çıkarmadan alıp cüzdana atarım", "Olduğu yerde bırakır hiç dokunmam", "Etrafta kamera var mı diye panik yaparım"]
    },
    {
        q: "Telefonda konuşurken genel tarzın nasıldır?",
        options: ["Saatlerce bıkmadan detaylı detaylı konuşurum", "Kısa ve öz, işimi halledip hemen kapatmak isterim", "Sadece mesajlaşmayı sevdiğim için açmam", "Görüntülü konuşmadan yapamam"]
    },
    {
        q: "Tatil için otel seçerken en çok neye dikkat edersin?",
        options: ["Her şey dahil açık büfe bolluğuna", "Havuzuna, doğasına ve denize yakınlığına", "Fiyatının uygun ve bütçeye dost olmasına", "Odaların lüks, temiz ve manzaralı olmasına"]
    },
    {
        q: "Biri için hediye alırken hangisine daha çok önem verirsin?",
        options: ["Gösterişli, şık ve popüler markalı olmasına", "Birebir ihtiyacı olan bir şey olmasına", "Uzun zamandır istediğini bildiğim bir şey olmasına", "El emeği, manevi ve özel düşünülmüş olmasına"]
    },
    {
        q: "Hangi veya ne tür bir enstrümanı çalabilmeyi çok isterdin?",
        options: ["Gitar (Akustik / Elektro)", "Piyano veya Klavye", "Bateri / Ritim enstrümanları", "Keman veya nefesli bir çalgı"]
    },
    {
        q: "Bir günlüğüne başka birinin hayatını yaşayacak olsan, kim olmak isterdin?",
        options: ["Çok ünlü bir Hollywood yıldızı / Fenomen", "Dünyanın en zengin iş insanlarından biri", "Sevdiğim bir sanatçı veya elit bir sporcu", "Hiç kimse, sadece kendi hayatımdan memnunum"]
    },
    {
        q: "Araba kullanırken genelde nasıl bir sürücüsündür? (veya yolcusundur)",
        options: ["Kurallara harfiyen uyan, gayet sakin sürücü", "Biraz agresif, sürekli sinirlenen ve kornaya basan", "Hep şarkı söyleyerek neşeyle süren eğlenceli sürücü", "Ben sürmem, hep yan koltukta DJ/navigasyon olurum"]
    },
    {
        q: "Uykuya dalmakta zorlandığında genellikle ne yaparsın?",
        options: ["Deli gibi sağa sola dönüp tavana bakarım", "Telefonda sosyal medyada takılırım veya video izlerim", "Kitap okur veya sakin bir müzik/podcast açarım", "Kalkıp dolaptan bir şeyler atıştırırım"]
    },
    {
        q: "Sence mükemmel ve eksiksiz bir Pazar kahvaltısının olmazsa olmazı nedir?",
        options: ["Sucuklu yumurta veya menemenli bol çeşitli sofra", "Sıcacık gevrek simit ve taze demlenmiş bir çay", "Krep, pankek tarzı tatlı ağırlıklı bir şölen", "Sadece sert bir kahve ve hızlı ufak tefek atıştırmalık"]
    },
    {
        q: "Birimiz uzaylılar tarafından kaçırılsa, diğeri ne yapar?",
        options: ["Uzay gemisine gizlice sızıp kurtarmaya çalışır", "Pazarlık edip onu geri getirmelerini söyler", "Yokluğunu fark edene kadar birkaç gün geçer", "Kendini de kaçırmalarını ister, beraber gidelim der"]
    },
    {
        q: "Sabahları uyanır uyanmaz ilk kim konuşmaya başlar?",
        options: ["Kesinlikle ben, hemen enerji doluyum", "O susmak bilmez, sabahın köründe sohbet açar", "İkimiz de zombi gibiyiz, saatlerce konuşmayız", "Sadece günaydın der, kimse pek konuşmaz"]
    },
    {
        q: "Bir adaya düşsek yanımıza alacağımız 3 şeyden birisi kesinlikle ne olurdu?",
        options: ["Sınırsız internet erişimli bir telefon", "Kutu kutu atıştırmalık ve yemek", "Ömrümüz boyunca yetecek kadar kahve/çay", "Sıcak ve rahat bir yatak"]
    },
    {
        q: "Eski sevgililer konusu açıldığında genelde nasıl tepki verirsin?",
        options: ["Bütün detayları merak edip sorarım, kıskanırım", "Konunun açılmasından hiç hoşlanmam, hemen kapatırım", "Gayet olgun karşılar, normal bir sohbet gibi dinlerim", "Konu oraya gelmez, eski eskide kalmıştır"]
    },
    {
        q: "Birbirimizin telefon şifresini biliyor muyuz?",
        options: ["Evet, her şeyimiz ortadadır", "Biliyorum ama asla kurcalamam", "Hayır, herkesin özeli kendine", "Sadece gerektiğinde, acil durumlarda kullanırız"]
    },
    {
        q: "En sevdiğin kıyafetini yanlışlıkla mahvetsem tepkin ne olur?",
        options: ["Kıyameti koparırım, çok sinirlenirim", "İçim kan ağlar ama 'canın sağolsun' derim", "Bana yenisini almanı şart koşarım", "Hata olduğunu bildiğim için hemen affederim"]
    },
    {
        q: "Sence hangimiz parayı daha iyi yönetir ve tasarruf yapar?",
        options: ["Ben tam bir maliye bakanıyım", "O her kuruşun hesabını bilir", "İkimiz de eline geçeni harcayan tipleriz", "Bazen ben, bazen o (dönem dönem değişir)"]
    },
    {
        q: "Aynı anda aynı şarkıyı söylemeye başlasak ne hissederdin?",
        options: ["Ruh eşim olduğunu bir kez daha anlardım", "Benim aklımı okudun diye bağırırdım", "Beraber gülme krizine girerdik", "Bunun çok sık olduğunu düşünüp normal karşılardım"]
    },
    {
        q: "Hangimiz bir sırrı daha iyi saklar?",
        options: ["Ben tam bir kapalı kutuyum", "O sır tutma konusunda çok daha iyidir", "İkimiz de dayanamaz birilerine anlatırız", "Sadece ikimizin olduğu sırlar güvendedir"]
    },
    {
        q: "Gelecekte hangi hobi/kurs için birlikte vakit geçirmek isterdin?",
        options: ["Dans kursu (Tango, Salsa vb.)", "Seramik veya resim atölyesi", "Yeni bir dil veya kodlama öğrenmek", "Aşçılık ve gastronomi eğitimi"]
    },
    {
        q: "Sabit bir rutini mi seversin yoksa sürekli değişen bir hayatı mı?",
        options: ["Her günümün planlı ve rutin olmasını", "Arada ufak sürprizler ve sapmalar olmasını", "Tamamen belirsiz, anı yaşayarak ilerlemeyi", "Hafta içi rutin, hafta sonu çılgın olmayı"]
    },
    {
        q: "Kendi aramızda kullandığımız o 'özel dil' veya kelime sence nasıl ortaya çıktı?",
        options: ["Komik bir tesadüf veya dil sürçmesi sonucu", "İzlediğimiz bir film/diziden alıntı yaparak", "Tamamen kendi uydurduğumuz bir saçmalıktan", "Bizim pek öyle özel bir dilimiz yok"]
    },
    {
        q: "Bir oyun (PlayStation/PC) oynarken rekabet ortamı nasıldır?",
        options: ["Kan çıkar, acımasızca kazanmaya çalışırız", "Biri diğerine acır veya bilerek yenilir", "Birlikte başka takımlara karşı savaşırız (Co-op)", "Oyun oynamak yerine sadece biri oynar diğeri izler"]
    },
    {
        q: "Sence ilişkimizin 'akıl hocası' ve sakinleştiren tarafı kim?",
        options: ["Mantıklı kararları hep ben alırım", "O daha olgun ve beni hep frenleyendir", "Duruma göre değişir, dengeyi kurarız", "İkimiz de felaket tellalıyız, sakinleşemeyiz"]
    },
    {
        q: "Alışveriş merkezine gittiğimizde genelde nereye takılırız?",
        options: ["Kıyafet ve ayakkabı mağazalarına", "Yemek katına", "Teknoloji / Kitap mağazalarına", "Sadece yürüyüp hiçbir şey almadan döneriz"]
    },
    {
        q: "Hangi süper kahraman evrenine dahil olmak isterdin?",
        options: ["Marvel Sinematik Evreni (Yenilmezler vb.)", "DC Evreni (Batman, Superman vb.)", "Harry Potter (Büyücülük Dünyası)", "Yüzüklerin Efendisi / Game of Thrones (Fantastik)"]
    },
    {
        q: "Hata yaptığında özür dilemek senin için ne kadar zordur?",
        options: ["Çok zordur, gurur yaparım", "Gurur yapmam ama haklılık payı ararım", "Hemen anlar, anında özür dilerim", "Sorunu şakaya vurup konuyu kapatırım"]
    },
    {
        q: "İlk kimin 'Seni Seviyorum' dediğini hatırlıyor musun?",
        options: ["Tabii ki ben söyledim!", "İlk o söylemişti, çok iyi hatırlıyorum", "Aynı anda söyledik", "Tam anını hatırlamıyorum, zamanla gelişti"]
    },
    {
        q: "Kışın karlı bir günde dışarıda mısın, içeride mi?",
        options: ["Dışarıda kar topu savaşı ve kardan adam!", "Cam kenarında sıcak battaniye ve kahve...", "Sadece mecbursam dışarı çıkarım", "Kar veya soğuğu hiç sevmem, yaz gelse keşke"]
    },
    {
        q: "Birbirimizin ailesinin yanında nasıl davranırız?",
        options: ["Aşırı resmi ve hanımeli/kibar beyefendi", "Rahat, sanki kendi ailemizmiş gibi", "Biraz utangaç ve sessiz", "Sürekli espri yapıp ortamı şenlendiren tipleriz"]
    },
    {
        q: "Birlikte lunaparka gitsek ilk koşa koşa bineceğin oyuncak hangisi olur?",
        options: ["Hız treni rüzgarı hissetmek (Roller Coaster)", "Korku Tüneli gerilimi", "Çarpışan arabalar", "Dönme dolap manzarası"]
    },
    {
        q: "Yıl dönümü kutlaması için ideal konsept sence nedir?",
        options: ["Şık bir restoranda romantik akşam yemeği", "Sürpriz ve baş başa hafta sonu tatili", "Evde loş ışıklar, şarap ve özel hazırlanan yemek", "Pahalı ve özel hediyeler alınması"]
    },
    {
        q: "Ev taşıma veya tadilat gibi stresli durumlarda tutumun nasıl olur?",
        options: ["Her detayı en ince noktasına kadar planlarım", "Sinirlerim bozulur, sürekli gergin olurum", "Fiziksel kısmı sen hallet, ben yönetimi yaparım derim", "İşleri son ana bırakıp paniğe kapılırım"]
    },
    {
        q: "Büyük bir kavga/tartışma esnasında sence kimin daha yıkıcı sözleri olur?",
        options: ["Öfkemi kontrol edemem, ağır konuşan ben olurum", "Ağır ve tam yerinden vuran lafları olan odur", "İkimiz de saçmalarız, sınırı aşarız", "Kimse ağır konuşmaz, genelde hep sessizleşiriz"]
    },
    {
        q: "Gece vakti dolapta tek bir dilim son favori tatlınız kalsa ne yaparsın?",
        options: ["Vicdan azabı çeker, bölüp ikiye ayırırım", "Hiç acımam tek lokmada kendim bitiririm", "O 'sen ye aşkım' diyene kadar beklerim", "Onun yemesi için açıkça fedakarlık yaparım"]
    },
    {
        q: "Birlikte bir masa oyunu oynarken mızıkçılık yapıp kazananın keyfini kaçıran kim olur?",
        options: ["Yenilgiyi hazmedemeyen kesinlikle benim", "O kaybedince kuralları değiştirmeye kalkar", "İkimiz de hırslıyız, işin sonu hep kavgaya gider", "Sakin kalır, kaybedenin bile eğlendiği bir oyun oynarız"]
    },
    {
        q: "Sence hangimiz kıskançlığı daha iyi gizler (ya da gizleyemez)?",
        options: ["Ben zerre gizleyemem, hemen suratım düşer", "Tam bir profesyonel gibi içime atar hiç çaktırmam", "O hiç gizleyemez, tavrından hemen anlarım", "İkimiz de pek kıskançlık yapmayız"]
    },
    {
        q: "Sokaktaki kedi veya köpekleri gördüğündeki ilk tepkin nedir?",
        options: ["Anında eğilip hepsini tek tek severim", "Gülümseyip uzaktan 'oy kurban olsunlar' derim", "Yemek veya su arayışına girerim", "Sevmem ya da biraz çekinir, korkarım"]
    },
    {
        q: "Uzun süre görüşmediğimizde (mesela ayrı tatillere gittiğimizde) iletişimi kim sıcak tutar?",
        options: ["Aklım kalıyor, sürekli mesajlaştıran benim", "Aramayı ve görüntülü konuşmayı sevmeyen benim", "O gün içinde ne yediğine kadar sürekli fotoğraf atar", "Akşamları bir kez konuşup gün özetini geçeriz"]
    },
    {
        q: "Hangimizin hafızası (özel günler, söylediklerimiz, anılar konusunda) daha iyidir?",
        options: ["Asla unutmayan, 'Sen o gün şunu demiştin' diyen benim", "Benim balık hafızam var, iki gün öncesini hatırlamam", "Ondaki hafıza kimsede yok, tarih tarih hatırlar", "Sadece kendi işimize geleni iyi hatırlarız"]
    },
    {
        q: "Bir gece aniden uyanıp karanlıkta bir gölge (elbise dolabı vs.) görsen nasıl tepki verirsin?",
        options: ["Çığlık atıp üstüme yorganı çekerim", "Onu dürtüp uyandırır, 'orada biri var!' derim", "Sakin kalıp gözlerimi kısarak dikkatlice bakarım", "Elime sert bir şeyler alıp savunmaya geçerim"]
    },
    {
        q: "Birlikte karaoke yapmaya gitsek sahne performansı en iyi olan kim olur?",
        options: ["Mikrofonu kimseye vermem, sürekli ben söylerim", "Heyecanlanıp seyretmeyi ve eşlik etmeyi tercih ederim", "Beraber şahane bir düet yapar salonu coştururuz", "O çok yetenekli, sesi harikadır, dinlemek bana yeter"]
    },
    {
        q: "Beraber tatile gittiğimizde güneşlenirken veya şezlongda uzanırken nasıl zaman geçirirsin?",
        options: ["Kulaklığımı takar, podcast / kitap falan okurum", "Gözlerimi kapatır saatlerce mayışıp uyurum", "Suda oynamayı tercih ederim, uzun süre sıcakta yatamam", "Sipariş verip sürekli buz gibi bir şeyler yer/içerim"]
    },
    {
        q: "Sinemaya gitmişiz ve film tahminimizden çok daha kötü çıktı. Ne yaparsın?",
        options: ["Para verdim diyip inatla sonuna kadar izlerim", "Daha ikinci yarı başlamadan hadi çıkalım derim", "Oraya kıvrılır salonda mışıl mışıl uyurum", "Filmin ortasında homurdanıp sürekli eleştiririm"]
    },
    {
        q: "Acıkınca sinir krizi geçirip tahammülsüzleşen 'açlık canavarı' ikimizden hangisidir?",
        options: ["Ben! Açken asla kendimde olamıyorum", "Tam olarak odur, açlık direkt başına vurur", "İkimiz de açken çok huysuz ve tahammülsüz oluruz", "Bizde pek fark etmez, soğukkanlıyızdır"]
    },
    {
        q: "Telefonun galerisinde muhtemelen en çok neyin fotoğrafı veya ekran görüntüsü bulunur?",
        options: ["Kendi yüzlerce selfiem veya ayna pozlarım", "İkimizin de yer aldığı özel, tatlı anı ve pozlarımız", "Komik capsler veya atılacak videolar", "Alışveriş, fiyat araştırması ya da iş görüntüleri"]
    },
    {
        q: "İkimiz bir restorana gittiğimizde hesabı ödeme aşamasında yaşanan rekabeti kim kazanır?",
        options: ["Erkenden davranıp kaşla göz arasında ben öderim", "O izin vermez, kaba kuvvetle bile olsa o öder", "Zaten ortak kartımız veya cüzdanımız vardır", "Sırayla öderiz veya hesap kitapla adil bölüşürüz"]
    },
    {
        q: "Hastalandığın için yatak döşek yatıyorsan diğerinden beklentin tam olarak nedir?",
        options: ["Sürekli tepemde dursun, 'nasılsın' diye sorsun", "Sessiz ve sakin bir şekilde uzakta dinlenmeme izin versin", "İnternette araştırıp alternatif bitki çayları vs yapsın", "Sadece ilaçlarımı unutturmasın ve yemeğimi hazırlasın"]
    },
    {
        q: "Sosyal çevre içinde kendi kendine beyaz yalanlar (bahane) uydurma konusunda kim daha yeteneklidir?",
        options: ["Mecbur hissettiğimde mükemmel bahaneler bulan benim", "O bu konularda aşırı inandırıcı ve süper yeteneklidir", "İkimizin de yüzü kızarır anlaşılırız, hiç beceremeyiz", "Biz dürüstüz, açıkça 'gelmiyoruz, istemiyoruz' deriz"]
    },
    {
        q: "Bir karara varırken (ev kiralama / araba alma vb.) duygularından çok mantığı ile hareket eden kim?",
        options: ["Ben tam bir mantık insanıyım, rakamlara bakarım", "O olaylara çok soğukkanlı ve mantık çerçevesinde yaklaşır", "İkimiz de duygusalız, hissettiğimiz anca bağlanıp alırız", "Birisinin mantığı devre dışı kaldığında öteki onu dengeler"]
    },
    {
        q: "İkimiz aynı iş yerinde çalışıyor olsak aramızdaki ilişki nasıl olurdu?",
        options: ["Harika bir ekip oluruz, işleri hızla bitiririz", "Sürekli patronculuk oynar, tartışırız", "Çalışırken birbirimizi tanımamazlıktan geliriz", "Geyik yapmaktan sürekli patrona yakalanırız"]
    },
    {
        q: "Birlikte çok uzak ve egzotik bir ülkeye taşınmaya karar verdik. En çok hangimiz zorlanır?",
        options: ["Ben! Bildiğim düzenden asla vazgeçemem", "O zorlanır, konfor alanından çıkmayı hiç sevmez", "İkimiz de anında adapte oluruz", "İlk birkaç hafta ikimiz de ağlayarak dönmek isteriz"]
    },
    {
        q: "Kendi aramızda hiç kimsenin bilmediği o gizli takma adlar (lakaplar) daha çok kim tarafından uydurulur?",
        options: ["Hayal gücüm geniş olduğu için genelde ben", "Onun komik dil sürçmeleri sebebiyle o çıkarır", "Zamanla ortaklaşa ve tesadüfen oluşur", "Öyle utanç verici lakaplarımız yoktur"]
    },
    {
        q: "Sabah kalktığında ilk iş pencereleri açıp havalandırmayı seven 'oksijen aşığı' kim?",
        options: ["Aynen öyle, kış bile olsa evi havalandıran benim", "Temiz hava takıntısıyla her yeri donduran odur", "İkimiz de sıcağı severiz, cam filan açmayız", "Aklımıza bile gelmez, çıkarken açarız"]
    },
    {
        q: "Geç saatte gelen ani bir 'hadi çıkıp dolaşalım' teklifine genelde ne tepki verirsin?",
        options: ["Hemen hazırlanıp enerjik bir şekilde çıkarım", "Gecenin körü deyip sıcak yataktan çıkmayı reddederim", "Onu kırmamak için gönülsüz de olsa gelirim", "Asıl gecenin o saatinde teklifi hep ben sunarım!"]
    },
    {
        q: "Aşkın, aranızdaki en garip ama en güçlü göstergesi sence nedir?",
        options: ["Aynı anda tamamen saçma yüz ifadeleri yaparak anlaşmak", "Bütün gece osuruk/geğirme gibi şeylerden iğrenmemek", "Birbirimizin en dağınık ve çirkin haline bile hayranlıkla bakmak", "Göz teması kurduğumuz an söyleyeceği şeyi bilmek"]
    },
    {
        q: "Aynı eve çıktıktan sonra koltuğun 'favori uyuya kalma noktası' kime aittir?",
        options: ["Dizi açılır açılmaz orada ilk sızan benim", "Televizyonun karşısında battaniye altında hep o uyuyakalır", "Biz yatağımız dışında hiçbir yerde uyuyamayız", "Dönüşümlü olarak kim yorgunsa o uyuyakalır"]
    },
    {
        q: "Dışarıda beklenmedik şiddette bir yağmur ve fırtınaya yakalansak tepkiniz ne olur?",
        options: ["Romantikleşip yağmur altında koşturmak ve öpüşmek", "Sırılsıklam olduğumuz için birbirimize sinirlenmek", "İlk gördüğümüz saçak altına sığınıp taksi aramak", "Gülme krizine girip sırılsıklam halde eve yürümek"]
    },
    {
        q: "Bir süpermarkette kaybolsak beni bulmak için ilk bakacağın reyon hangisi olur?",
        options: ["Abur cubur, tatlı ve çikolata reyonu", "Kozmetik, bakım veya giyim tarafı", "Teknoloji veya hobi ürünleri reyonu", "Manav veya sağlıklı gıdalar (Diyet) kısmı"]
    },
    {
        q: "En sevdiğin kıyafetine bilerek uymayan o komik pijamayı giyip karşına çıksam?",
        options: ["Dalga geçer ve bol bol videonu çekerim", "Çok tatlı bulur, aşık gözlerle bakarım", "'Bu ne hal?' deyip hemen git çıkar derim", "Uyumu bozmamak için ben de saçma sapan bir şeyler giyerim"]
    },
    {
        q: "Arabayla uzun bir tatile çıkıyoruz. DJ kim, harita (navigasyon) sorumlusu kim?",
        options: ["Ben müzikleri ayarlarım, o ise yolu bulur", "O müziği seçer, ben hem sürer hem yolu takip ederim", "Şarkılar karışık çalar, kavga etmemek için haritayı dinleriz", "İkimiz de hem müziğe hem yola karıştığımız için atışırız"]
    },
    {
        q: "Sabahları uyandığında en sevmediğin huysuzluk sebebi nedir?",
        options: ["Sonsuz kere çalan ama kapatılmayan o iğrenç alarm", "Uykumun ortasında sürekli dürtülerek uyandırılmak", "Ben daha gözümü açmadan ardı arkasına soru sorulması", "Hep onun uyanmak zorunda olduğu için söylenmesi"]
    },
    {
        q: "Evde çok önemli bir eşyayı (anahtar, cüzdan) kaybettiğimizde suçluyu nasıl ararız?",
        options: ["Hemen kendimi aklayıp onu suçlamaya başlarım", "O sürekli 'sen oraya koymuşsundur' der", "Büyük bir dedektif gibi omuz omuza her deliği ararız", "Kimse üstlenmez, yenisini yaptırana kadar laf sokarız"]
    },
    {
        q: "İlişkimizin ilk başladığı dönemlerde beni etkilemek için yaptığın, sonradan bıraktığın o 'havalı' şey neydi?",
        options: ["Sürekli pahalı veya farklı mekanlar bulup sürpriz yapmak", "Mesajlarıma anında dönüp uzun uzun paragraflar yazmak", "Evde hep aşırı derli toplu ve şık görünmeye çalışmak", "Her yediğime, her esprime kusursuz tepkiler vermek (Sonra öze döndük)"]
    },
    {
        q: "Birbirimizin giyim tarzına veya seçtiği kıyafete ilk kim müdahale eder?",
        options: ["'O renk hiç olmamış' diyerek ilk önce ben!", "Ütüsüz veya uyumsuz diyerek hep o karışır", "Birbirimizin tarzına büyük saygı duyarız, asla karışmayız", "İkimiz de inatçıyız ama birbirimizin 'bunu giyme'sine gizliden uyarız"]
    },
    {
        q: "Hangi darmadağın evcil alışkanlık seni benden daha çok tiksindirir veya rahatsız eder?",
        options: ["Çorapların veya eşyaların gelişigüzel etrafa atılması", "Yenilen abur cuburların veya bardakların ortada bırakılması", "Banyodan sonra ıslak yerlerin/havlunun öylece bırakılması", "Beni hiçbir hareketin rahatsız edemez, o kadar alıştım!"]
    },
    {
        q: "Gece korkunç bir rüya görüp uyandığında ilk tepkin ne olur?",
        options: ["Ona sımsıkı sarılıp rüyamı anlatırım", "Korkmadığımı kanıtlamak için ses çıkarmam, içimde yaşarım", "Uyanır uyanmaz bir bardak su içer, onu da uyandırmam", "Uyandırırım ama 'çok korktum' diyemem, başka bahane bulurum"]
    },
    {
        q: "Gelecekte bizi yansıtacak en ikonik çift aşağıdakilerden hangisidir?",
        options: ["Sürekli atışan ama asla kopamayan klasik Türk dizisi çifti", "Büyük ihtiraslı, tehlikeli ama kopamayan bir çift (Aşk-ı Memnu gibi)", "Tatlı tatlı dalga geçen komedi filmi partnerleri", "Sessiz, sakin ve sadece sarılmayı seven o masum tatlı çift"]
    },
    {
        q: "İnternetten sürekli sipariş verip her gün kapıya kargocu gelmesini sağlayan online alışveriş bağımlısı kim?",
        options: ["Her akşam 'indirimdeymiş' diyerek sepet dolduran benim", "Sürekli teknolojik veya alakasız şeyler sipariş eden odur", "İkimiz de maaşı anında online alışverişe harcarız", "Biz çok tutumluyuz, mağazaya gitmeden, görmeden para harcamayız"]
    },
    {
        q: "Sence sonsuza kadar beraber kalmamızı garantileyen o sihirli ve kopmaz bağ nedir?",
        options: ["Aynı basit ve saçma şeylere saniyelerce hatta saatlerce kahkaha atabilmemiz", "Büyük kavgalar etsek bile kısa süre sonra hiçbir şey olmamış gibi sarılmamız", "Sessizliği bile büyük bir huzur ve konforla paylaşabilip konuşmadan anlaşmamız", "Bizim kopmamız imkansız, bizi birbirimize mühürleyen fiziksel/ruhsal bir çekim var"]
    }
];

let questions = [];

// Array karıştırma fonksiyonu
function shuffleArray(array) {
    let shuffled = array.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// App State (Uygulama Durumu)
const state = {
    players: {
        1: { name: "Oyuncu 1", answers: [], score: 0 },
        2: { name: "Oyuncu 2", answers: [], score: 0 }
    },
    phase: "START", 
    currentQuestionIndex: 0,
    currentPlayer: 1, // Oyuncu 1 veya 2
    totalQuestions: 10
};

// DOM Elemanları
const els = {
    screens: document.querySelectorAll('.screen'),
    startBtn: document.getElementById('start-btn'),
    readyBtn: document.getElementById('ready-btn'),
    startGuessBtn: document.getElementById('start-guess-btn'),
    nextGuessBtn: document.getElementById('next-guess-btn'),
    restartBtn: document.getElementById('restart-btn'),

    // Inputlar
    p1Input: document.getElementById('player1-name'),
    p2Input: document.getElementById('player2-name'),
    
    // Pass Ekranı
    passTitle: document.getElementById('pass-title'),
    passMessage: document.getElementById('pass-message'),

    // Quiz Ekranı
    quizProgress: document.getElementById('quiz-progress'),
    quizPlayerName: document.getElementById('current-player-name'),
    quizCounter: document.getElementById('question-counter'),
    quizQuestion: document.getElementById('quiz-question'),
    quizOptions: document.getElementById('quiz-options'),

    // Guess (Yüzleşme) Ekranı
    guessProgress: document.getElementById('guess-progress'),
    guessCounter: document.getElementById('guess-counter'),
    guessQuestion: document.getElementById('guess-question'),
    guesserName: document.getElementById('guesser-name'),
    targetName: document.getElementById('target-name'),
    guessOptions: document.getElementById('guess-options'),
    
    // Feedback
    guessFeedback: document.getElementById('guess-feedback'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackText: document.getElementById('feedback-text'),
    feedbackContentBox: document.getElementById('feedback-content-box'),

    // Sonuç Ekranı
    scoreName1: document.getElementById('score-name-1'),
    scoreVal1: document.getElementById('score-val-1'),
    scoreName2: document.getElementById('score-name-2'),
    scoreVal2: document.getElementById('score-val-2'),
    resultMessage: document.getElementById('result-message'),

    // Genel Butonlar
    endTestBtn: document.getElementById('end-test-btn')
};

function init() {
    bindEvents();
}

function bindEvents() {
    // Ana Ekranda Başla
    els.startBtn.addEventListener('click', () => {
        const p1 = els.p1Input.value.trim() || "Oyuncu 1";
        const p2 = els.p2Input.value.trim() || "Oyuncu 2";
        
        // localStorage'dan daha önce oynanmış soruları al
        let usedQuestions = JSON.parse(localStorage.getItem('usedQuestions')) || [];
        
        // Henüz oynanmamış soruları filtrele
        let availableQuestions = allQuestions.filter(q => !usedQuestions.includes(q.q));
        
        // Eğer havuzda yeterince soru kalmadıysa (10'dan az), sistemi sıfırla
        if (availableQuestions.length < 10) {
            usedQuestions = [];
            availableQuestions = [...allQuestions];
        }
        
        // Kalan sorulardan rastgele 10 tanesini seç
        questions = shuffleArray(availableQuestions).slice(0, 10);
        
        // Bu oyun için seçilen soruları kullanılmışlar listesine ekle ve kaydet
        usedQuestions.push(...questions.map(q => q.q));
        localStorage.setItem('usedQuestions', JSON.stringify(usedQuestions));

        state.totalQuestions = questions.length;
        
        state.players[1].name = p1;
        state.players[2].name = p2;
        state.players[1].answers = [];
        state.players[2].answers = [];
        state.players[1].score = 0;
        state.players[2].score = 0;
        
        state.currentPlayer = 1;
        state.currentQuestionIndex = 0;
        
        showPassScreen();
    });

    // Hazırım Butonu (Sorulara Geçiş)
    els.readyBtn.addEventListener('click', () => {
        startQuiz();
    });

    // Yüzleşme Aşamasına Başla
    els.startGuessBtn.addEventListener('click', () => {
        state.currentQuestionIndex = 0;
        state.currentPlayer = 1; // P1, P2 yi tahmin etmeye başlar
        startGuessPhase();
    });

    // Sıradaki Tahmin (Feedback Modalından)
    els.nextGuessBtn.addEventListener('click', () => {
        els.guessFeedback.classList.add('hidden');
        
        if (state.currentPlayer === 1) {
            // P1 tahmin etti, şimdi P2 kendi sırası için tahmin etmeli
            state.currentPlayer = 2;
            renderGuessQuestion();
        } else {
            // İkisi de aynı soruyu tahmin ettiyse bir sonraki soruya geç
            state.currentQuestionIndex++;
            if (state.currentQuestionIndex < state.totalQuestions) {
                state.currentPlayer = 1;
                renderGuessQuestion();
            } else {
                showResultScreen();
            }
        }
    });

    // Yeniden Başlat
    els.restartBtn.addEventListener('click', () => {
        switchScreen('screen-start');
        els.p1Input.value = state.players[1].name;
        els.p2Input.value = state.players[2].name;
    });

    // Testi Bitir (Kapat/Sıfırla)
    els.endTestBtn.addEventListener('click', () => {
        location.reload(); // Direk sayfa yenilenir ve oyun sıfırlanır
    });
}

// Genel Ekran Değiştirici
function switchScreen(screenId) {
    els.screens.forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');

    // Testi Bitir butonunu Start ve Result ekranında gizle, oyun esnasında göster
    if (screenId === 'screen-start' || screenId === 'screen-result') {
        els.endTestBtn.classList.add('hidden');
    } else {
        els.endTestBtn.classList.remove('hidden');
    }
}

// =================== QUIZ AŞAMASI ===================

function showPassScreen() {
    const activePlayerName = state.players[state.currentPlayer].name;
    const waitingPlayerName = state.currentPlayer === 1 ? state.players[2].name : state.players[1].name;
    
    els.passTitle.textContent = `Sıra Sende, ${activePlayerName}!`;
    els.passMessage.textContent = `Lütfen telefonu ${activePlayerName} alsın. ${waitingPlayerName}, göz ucuyla bile olsa ekrana bakma! 🤫`;
    
    switchScreen('screen-pass');
}

function startQuiz() {
    switchScreen('screen-quiz');
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const qData = questions[state.currentQuestionIndex];
    els.quizPlayerName.textContent = state.players[state.currentPlayer].name;
    els.quizCounter.textContent = `${state.currentQuestionIndex + 1}/${state.totalQuestions}`;
    els.quizQuestion.textContent = qData.q;
    
    // Progress bar hesaplaması
    let prog = ((state.currentQuestionIndex) / state.totalQuestions) * 100;
    els.quizProgress.style.width = `${prog}%`;

    els.quizOptions.innerHTML = '';
    
    qData.options.forEach((optText, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = optText;
        btn.onclick = () => handleQuizAnswer(i);
        els.quizOptions.appendChild(btn);
    });
}

function handleQuizAnswer(optionIndex) {
    // Oyuncunun cevabını kaydet (Index numarasıyla tutuluyor)
    state.players[state.currentPlayer].answers[state.currentQuestionIndex] = optionIndex;
    
    state.currentQuestionIndex++;
    
    if (state.currentQuestionIndex < state.totalQuestions) {
        renderQuizQuestion();
    } else {
        // Bu kişinin soruları bitti
        if (state.currentPlayer === 1) {
            state.currentPlayer = 2; // Sıra 2. oyuncuda
            state.currentQuestionIndex = 0;
            showPassScreen();
        } else {
            // İkisi de cevapladı, yüzleşme intro ekranına geç
            switchScreen('screen-guess-intro');
        }
    }
}

// =================== YÜZLEŞME (GUESS) AŞAMASI ===================

function startGuessPhase() {
    switchScreen('screen-guess');
    renderGuessQuestion();
}

function renderGuessQuestion() {
    const qData = questions[state.currentQuestionIndex];
    
    // Progress bar: Her soruda P1 ve P2 ayrı ayrı döndüğü için 2x hesaplanır
    const step = (state.currentQuestionIndex * 2) + (state.currentPlayer === 1 ? 0 : 1);
    const prog = (step / (state.totalQuestions * 2)) * 100;
    els.guessProgress.style.width = `${prog}%`;

    els.guessCounter.textContent = `Soru ${state.currentQuestionIndex + 1}/${state.totalQuestions}`;
    els.guessQuestion.textContent = qData.q;
    
    const guesserId = state.currentPlayer;
    const targetId = guesserId === 1 ? 2 : 1;
    
    const guesserName = state.players[guesserId].name;
    const targetName = state.players[targetId].name;
    
    els.guesserName.textContent = guesserName;
    els.targetName.textContent = targetName;

    els.guessOptions.innerHTML = '';
    
    qData.options.forEach((optText, i) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = optText;
        btn.onclick = (e) => handleGuessSubmit(i, e.target, targetId);
        els.guessOptions.appendChild(btn);
    });
}

function handleGuessSubmit(guessedIndex, btnEl, targetId) {
    // Başka butona tıklanmasını engelle
    const allBtns = els.guessOptions.querySelectorAll('.option-btn');
    allBtns.forEach(b => b.disabled = true);
    
    btnEl.classList.add('selected');

    // Heyecan katmak için kısa bir gecikme
    setTimeout(() => {
        const actualAnswerIndex = state.players[targetId].answers[state.currentQuestionIndex];
        const isCorrect = (guessedIndex === actualAnswerIndex);
        
        const correctBtn = els.guessOptions.children[actualAnswerIndex];
        
        if (isCorrect) {
            btnEl.classList.add('correct');
            state.players[state.currentPlayer].score += 1;
        } else {
            btnEl.classList.add('wrong');
            correctBtn.classList.add('correct'); // Doğru cevap rengi de yeşil yanar
        }

        // 1 saniye sonra feedback modalını göster (Sonuç metni)
        setTimeout(() => showFeedback(isCorrect, targetId, actualAnswerIndex), 1000);
        
    }, 800);
}

function showFeedback(isCorrect, targetId, actualIndex) {
    const targetName = state.players[targetId].name;
    const actualText = questions[state.currentQuestionIndex].options[actualIndex];
    
    els.feedbackContentBox.className = 'feedback-content'; // class'ları sıfırla
    
    if (isCorrect) {
        els.feedbackContentBox.classList.add('success');
        els.feedbackTitle.textContent = "Doğru! 🎉";
        els.feedbackText.textContent = `${targetName} da aynen böyle söylemişti!`;
    } else {
        els.feedbackContentBox.classList.add('error');
        els.feedbackTitle.textContent = "Yanlış! 😬";
        els.feedbackText.textContent = `${targetName} aslında "${actualText}" cevabını verdi.`;
    }
    
    els.guessFeedback.classList.remove('hidden');
}


// =================== SONUÇ AŞAMASI ===================

function showResultScreen() {
    switchScreen('screen-result');
    
    els.scoreName1.textContent = state.players[1].name;
    els.scoreVal1.textContent = state.players[1].score;
    
    els.scoreName2.textContent = state.players[2].name;
    els.scoreVal2.textContent = state.players[2].score;
    
    const totalScore = state.players[1].score + state.players[2].score;
    const maxPossible = state.totalQuestions * 2;
    const percentage = totalScore / maxPossible;
    
    let msg = "";
    if (percentage > 0.8) {
         msg = "Mükemmel! Birbiriniz için yaratılmışsınız. ❤️ Ruh eşinizi bulmuş gibisiniz.";
    } else if (percentage >= 0.5) {
         msg = "Tebrikler, fena sayılmaz! Ama öğrenecek daha çok şeyiniz var. 😉";
    } else {
         msg = "Eyvah! Konuşacak çok konunuz birikmiş gibi görünüyor... 😅 Biraz daha kaliteli vakit şart.";
    }
    
    els.resultMessage.textContent = msg;
}

// Uygulamayı Başlat
init();
