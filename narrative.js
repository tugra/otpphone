'use strict';
window.OTPNarrative={
  "tr": {
    "title": "otpphone | Özel iletişimin geleceği",
    "nav": [
      "Neden?",
      "Matematik",
      "Cihaz",
      "Anahtarlar",
      "Araştırma"
    ],
    "language": "Site dili",
    "theme": "Temayı değiştir",
    "skip": "İçeriğe geç",
    "fallback": "Bu dil henüz hazırlanmadı. İngilizce anlatıyı okuyorsun; deneyin alfabesini bağımsız olarak değiştirebilirsin.",
    "eyebrow": "BAĞIMSIZ KRİPTOGRAFİ VE DONANIM ARAŞTIRMASI",
    "hero": "Mahremiyet, hesaplama gücüne bağlı olmamalı.",
    "lead": "İnternete bağlı cihazlara güvenemediğimiz bir dünyada bile özel iletişim mümkün mü? otpphone, mükemmel gizliliğin matematiğini fiziksel olarak ayrılmış donanımla birleştiren bağımsız bir araştırma.",
    "start": "Nasıl çalıştığını öğren",
    "expert": "Teknik araştırmayı incele",
    "concept": "Önerilen cihazın konsept çizimi",
    "chapters": [
      {
        "n": "01",
        "id": "why",
        "label": "NEDEN",
        "title": "Bir gün hiçbir akıllı cihaza güvenemezsek?",
        "paragraphs": [
          "George Orwell'in 1984'ünde Büyük Birader'in gücü, yalnızca insanları izlemesinden değil, insanların her an izlenebileceklerini bilmelerinden geliyordu. Özel konuşma imkânı ortadan kalktığında özgür düşünce de baskı altına girer.",
          "Yapay zekâ, dijital sistemleri analiz etme ve saldırı yeteneklerini geliştirebilir. Bir gün insanüstü siber yeteneklere sahip bir sistemin internete bağlı cihazları geniş ölçekte ele geçirebildiğini düşünelim. otpphone bu ihtimali bir araştırma varsayımı olarak alıyor: hesaplama gücü ne kadar artarsa artsın özel konuşmayı mümkün kılan bir mimari tasarlamak.",
          "Bu sorunun iki ayrı boyutu var: konuşmayı taşıyan şifreli verinin güvenliği ve konuşmanın yapıldığı cihazın güvenliği. İkisini de çözmemiz gerekiyor."
        ]
      },
      {
        "n": "02",
        "id": "endpoint",
        "label": "UÇ NOKTA GÜVENLİĞİ",
        "title": "Saldırganın şifreyi kırmasına gerek kalmayabilir.",
        "paragraphs": [
          "Bir arkadaşına şifreli mesaj gönderdiğini düşün. Telefonun önce mesajı okur, sonra şifreler. Arkadaşının telefonu ise önce şifreyi çözer, sonra mesajı gösterir. Şifreleme ağdaki veriyi korur; telefonun içindeki açık mesajı aynı şekilde koruyamaz.",
          "Telefonun işletim sistemini ve açık veriyi işleyen ortamı tamamen kontrol eden saldırgan, mesajı şifrelenmeden önce veya çözüldükten sonra okuyabilir. Yeni bir uygulama yüklemek, tek başına o ortamın denetimini saldırgandan geri almaz.",
          "Bu yüzden çözümümüz iki soruyu ayrı ayrı ele alıyor: Şifreli veriyi sınırsız hesaplama gücünden nasıl koruruz? Açık veriyi ve anahtarı ağ bilgisayarından nasıl uzak tutarız?"
        ]
      },
      {
        "n": "03",
        "id": "math",
        "label": "ONE-TIME PAD",
        "title": "Şifreli mesajın içinde bulunmayan bilgi, hesaplanarak geri getirilemez.",
        "paragraphs": [
          "Önce bir bilgisayara bile ihtiyacımız yok. Bir alfabe seçelim ve her karaktere sıfırdan başlayan bir sayı verelim. Aynı uzunlukta gizli bir anahtarımız olsun. Her mesaj sayısına anahtar sayısını ekler, alfabenin sonuna geldiğimizde başa döneriz. Alıcı aynı anahtarın sayılarını çıkarır.",
          "Şimdi şifreli mesajı ele geçiren bir saldırganı düşün. Her olası eşit uzunluktaki mesaj için onu üreten tam bir anahtar vardır. Anahtar gerçekten eşit olasılıklı, bağımsız, gizli ve tek kullanımlıysa, şifreli mesaj saldırgana gerçek mesajın hangisi olduğuna ilişkin hiçbir ek bilgi vermez.",
          "Claude Shannon'ın 1949'da biçimsel olarak ortaya koyduğu mükemmel gizlilik tam olarak budur. Bu, şifreyi çözmenin uzun sürmesiyle ilgili değildir. Sınırsız hesaplama bile şifreli metinden eksik bilgiyi çıkaramaz."
        ]
      },
      {
        "n": "04",
        "id": "authentication",
        "label": "MESAJ DOĞRULAMA",
        "title": "Gizlilik ve doğrulama birbirini tamamlar.",
        "paragraphs": [
          "OTP gizliliği sağlar, ancak saldırgan şifreli verinin bir kısmını değiştirdiğinde alıcının çözdüğü mesaj da değişebilir. Alıcının verinin gerçekten göndericiden geldiğini ve değiştirilmediğini kontrol edebilmesi gerekir.",
          "Wegman–Carter yaklaşımı bunun için ayrı gizli doğrulama malzemesi kullanır. Gönderici mesajdan ve gizli malzemeden bir etiket üretir. Alıcı aynı kontrolü yapar; uyuşmayan veriyi kabul etmez.",
          "Wegman–Carter'ın temel fikri, uygun bir hash fonksiyonunun sonucunu her mesaj için yeni bir gizli maskeyle korumaktır. Böylece saldırganın geçerli bir etiketi tahmin etme olasılığı hesaplama hızına değil, matematiksel sınırlara bağlıdır."
        ]
      },
      {
        "n": "05",
        "id": "device",
        "label": "DONANIM MİMARİSİ",
        "title": "İnternete bağlanamayan bir bilgisayar, internete bağlanan bir bilgisayar.",
        "paragraphs": [
          "Bir cam bardağa internet yazılımı yüklemek onu ağa bağlamaz; bunun için gerekli donanımı yoktur. RED bilgisayarının ağ erişimine de aynı mantıkla yaklaşırız: doğrudan ağ bağlantısı için gereken radyo, anten ve ağ arayüzünü tasarımdan çıkarırız.",
          "BLACK bilgisayarının görevi veriyi taşımaktır. Konuşmayı kaydeden mikrofonu, görüntü alan kamerası, ses çıkışı ve gizli anahtar depolaması BLACK'e bağlı değildir. RED ve BLACK kendi işlemcilerine, belleklerine ve güç kaynaklarına sahiptir.",
          "İki bilgisayarı bakır veri kablosuyla birleştirmiyoruz. Bunun yerine, her yön için ayrı bir ışık vericisi ve alıcısı kullanıyoruz. RED şifreleyip doğrulama etiketi ekler; BLACK yalnızca okunamayan çerçeveleri taşır. Alıcı RED, gelen çerçeveyi biçim ve boyut açısından sınırlar, doğrular, sonra sesi çözer. Işık elektriksel ayrımı korur; kontrollü veri yolu olduğu için RED'i bütünüyle bağlantısız bir air-gap cihazı olarak adlandırmıyoruz."
        ]
      },
      {
        "n": "06",
        "id": "keys",
        "label": "ANAHTARLARIN YAŞAM DÖNGÜSÜ",
        "title": "Gizli anahtarlar internet yolculuğuna hiç çıkmasın.",
        "paragraphs": [
          "Kullanıcı bir düğmeye basar. RED içindeki fiziksel rastgelelik modülü anahtar materyalini çevrimdışı üretir ve doğrudan kendi microSD kartına yazar. Ayrı bir bilgisayar, ses kaydı veya zar gerekmez.",
          "Fiziksel kaynak yeterli gizli entropi sağlamalıdır. Kaynak sağlık testleri ve uygun matematiksel çıkarım uygulanır; kısa bir tohumdan uzun anahtar türetilmez. Kaynak arızasında üretim durur, hesaplamalı şifrelemeye geçilmez.",
          "Üretilen materyal henüz ortak anahtar değildir. İki kullanıcı fiziksel olarak buluşur, eşleşmeye özel iki yönlü rezervleri ve ayrı doğrulama malzemesini RED bağlantısıyla paylaşır. Tüketilen bitler yeniden kullanılmaz."
        ]
      },
      {
        "n": "07",
        "id": "call",
        "label": "BİR GÖRÜŞMENİN YOLCULUĞU",
        "title": "İki insan, iki cihaz, bir özel görüşme.",
        "paragraphs": [
          "A ve B yüz yüze buluşur, eşleşen gizli rezervlerini alır ve ayrılır. A konuştuğunda RED ses verisini kodlar, yeni anahtar bitleriyle şifreler ve doğrulama etiketi ekler.",
          "BLACK bu çerçeveyi ağ üzerinden B'nin BLACK bilgisayarına taşır. B'nin RED bilgisayarı çerçeveyi kontrol eder, ilgili anahtarla çözer ve sesi kendi kulaklığına verir. Ters yönde ayrı anahtar rezervi kullanılır.",
          "Ağ taşıyıcısının güvenilir olmasını gerektirmeyen bir iletişim mimarisi kurmak istiyoruz. Bunun pratik karşılığı sonlu gizli rezervleri dikkatle yönetmek ve güvenilen donanımı korumaktır.",
          "Sesli görüşme ilk donanım hedefi. Görüntülü arama, yazılı mesaj, ses kaydı, fotoğraf, video ve dosya aktarımı aynı OTP ilkesini kullanabilir; bunlar sonraki arayüz, depolama ve performans hedefleridir."
        ]
      },
      {
        "n": "08",
        "id": "research",
        "label": "ARAŞTIRMA",
        "title": "Matematikten doğrulanabilir bir cihaza.",
        "paragraphs": [
          "Mükemmel mesaj gizliliği matematiksel bir sonuçtur. otpphone'un görevi bu sonucu doğru anahtar üretimi, fiziksel ayrım ve doğrulama ile bir iletişim cihazına taşımaktır. Proje şu an araştırma ve tasarım aşamasındadır.",
          "Bu aşamada bütün cihazın güvenliğini kanıtlamış değiliz. Güvenilen donanımın veya anahtarların ele geçirilmesi, fiziksel ve elektromanyetik sızıntılar, zararlı üretim bileşenleri ve hatalı uygulamalar ayrı doğrulama konularıdır. Ağdaki iletişimin zamanı ve boyutu da OTP ile gizlenmez.",
          "Araştırma merkezi, matematiksel ispatları, bileşen seçeneklerini, protokol tasarımını, risklere karşı mühendislik önlemlerini ve hangi deneylerin yapılması gerektiğini bir araya getirir."
        ]
      }
    ],
    "endpointLabels": [
      "Gönderici telefon",
      "Ağ",
      "Alıcı telefon",
      "Açık mesaj",
      "Şifreli veri",
      "Açık mesaj",
      "Telefon ele geçirilirse açık veri okunabilir."
    ],
    "otp": {
      "title": "Kâğıt ve kalemle deneyelim",
      "intro": "Alfabenin dizilişi ve karakter sayısı hesaplamayı belirler. Bu bir klavye yerleşimi değil, ortak sembol kümesidir. Kendi klavyeni kullanabilir veya farklı bir küme seçebilirsin.",
      "alphabet": "Şifreleme alfabesi",
      "custom": "Kendi sembol kümem",
      "follow": "Site diline göre seç",
      "sample": "Bu yazı sistemi için örnek sembol kümesi; tam yazı sistemi değildir. İstersen kendi karakterlerini ekle.",
      "customLabel": "Sembolleri sırayla yaz (boşluk dahil olabilir)",
      "apply": "Alfabeyi uygula",
      "size": "Sembol sayısı",
      "msg": "Mesaj",
      "key": "Örnek anahtar",
      "cipher": "Şifreli mesaj",
      "decoded": "Çözülen mesaj",
      "example": "Örneği yeniden yükle",
      "mode": "İşlem",
      "encrypt": "Şifrele",
      "decrypt": "Şifreyi çöz",
      "alternative": "Aynı şifreli veriye başka bir anlam ver",
      "alternativeInput": "Başka bir eşit uzunlukta mesaj",
      "alternateKey": "Bu mesajı üreten anahtar",
      "formula": "Her sütundaki sayıları topla veya çıkar, alfabe boyutuna göre başa dön.",
      "invalid": "Alfabedeki sembolleri kullan; mesaj ve anahtar eşit uzunlukta olmalı (1–64 sembol).",
      "invalidAlphabet": "2–256 farklı, geçerli sembol kullan.",
      "privacy": "Eğitim amaçlı örnek. Hesaplama tarayıcıda yapılır. Gerçek gizli mesaj veya anahtar girme.",
      "inputRow": "Girdi",
      "keyRow": "Anahtar",
      "outputRow": "Sonuç",
      "prior": "Aynı şifreli metnin iki farklı mesajla uyumlu olduğunu gör. Önceden hangi mesajın daha olası olduğuna ilişkin bilgin değişmez; şifreli metin yeni bilgi sağlamaz.",
      "bitTitle": "Bilgisayarda aynı fikir: XOR",
      "bitText": "İkili sistemde alfabe sadece 0 ve 1'dir. Mod 2 toplama XOR ile aynıdır. Aynı anahtarı XOR işlemiyle ikinci kez uygulamak mesajı geri getirir. Gerçek iletişimde her mesaj biti için yeni bir gizli bit gerekir. Bu yüzden gerçek cihazda harf alfabesi yerine dijital bitlerle çalışıyoruz.",
      "cipherInput": "Şifreli mesaj"
    },
    "archLabels": [
      "RED",
      "BLACK",
      "Mikrofon, kulaklık, ekran",
      "Fiziksel entropi, gizli anahtarlar, işlemci",
      "Bağımsız batarya",
      "Ağ işlemcisi",
      "Wi-Fi / hücresel ağ",
      "Bağımsız batarya",
      "İki optik yön",
      "İnternet"
    ],
    "links": [
      [
        "Matematik ve whitepaper",
        "whitepaper/"
      ],
      [
        "Teknik güvenlik modeli",
        "research/tr/"
      ],
      [
        "Anahtar temini ve gelecek",
        "provisioning/tr/"
      ],
      [
        "120 kayıtlı teknik araştırma dizini",
        "technical-register/"
      ],
      [
        "Bütün teknik deneyler ve mühendislik araçları",
        "?lang=tr#topic-guide"
      ]
    ],
    "footer": "Bağımsız, ticari olmayan araştırma. Takip yok. Hesap yok.",
    "bits": {
      "title": "Bitleri değiştir, sonucu gör",
      "msg": "Mesaj bitleri",
      "key": "Anahtar bitleri",
      "cipher": "Şifreli bitler",
      "decoded": "Çözülen bitler",
      "click": "İlk iki satırdaki bitlere dokun. XOR: bitler farklıysa 1, aynıysa 0."
    },
    "auth": {
      "title": "Saldırgan doğru etiketi bulabilir mi?",
      "intro": "Küçük bir eğitim modeli kuralım: 17 elemanlı bir sayı sistemi, gizli a ve b değerleri ve t = (a × x + b) mod 17 etiketi. a ve b bağımsız ve eşit olasılıkla seçiliyor. Saldırgan bir geçerli mesaj-etiket çifti görüyor: x = 5, t = 8. Mesajı 9 ile değiştirmek istiyor.",
      "guess": "Saldırganın tahmin ettiği etiket",
      "pairs": "Gözlemle uyumlu gizli anahtar çiftleri",
      "match": "Tahmini kabul eden çift",
      "prob": "Bir tahminin başarı olasılığı",
      "explain": "17 olası gizli çiftin her biri eşit olasılıklıdır. Hangi etiket seçilirse seçilsin yalnızca bir çift kabul eder. Bütün çiftleri hesaplamak saldırgana hangisinin kullanıldığını söylemez.",
      "detail": "Bu tek kullanımlık evrensel hash ailesi örneği, gerçek Wegman–Carter protokolü değildir. Wegman–Carter yapısında uygun evrensel hash ve bağımsız etiket maskesi gibi ayrı gizli malzemeler kullanılır; gerçek parametreler ve toplam doğrulama denemesi için sahtecilik sınırı ayrıca hesaplanır.",
      "table": [
        "Gizli a",
        "Gizli b",
        "Yeni etiket",
        "Tahmin"
      ],
      "yes": "Kabul",
      "no": "Red",
      "tableToggle": "17 olası anahtar çiftini incele"
    },
    "method": {
      "title": "Güvenliğin bir zincir olarak tasarlanması",
      "items": [
        [
          "Anahtar ağdan çalınabilir",
          "RED içinde çevrimdışı üretim ve yalnızca güvenilen fiziksel aktarım."
        ],
        [
          "Rastgelelik tahmin edilebilir",
          "Fiziksel kaynak modeli, entropi alt sınırı, bağımsızlık, uygun çıkarım ve sağlık testleri. Hata durumunda dur; deterministik genişletme yok."
        ],
        [
          "Aynı anahtar tekrar kullanılabilir",
          "Yönlere ve doğrulamaya ayrı rezerv; tüketimden önce kalıcı rezervasyon, belirsiz aralıkların iptali ve eski durum algılanırsa durma."
        ],
        [
          "Bir paket değiştirilir veya yeniden gönderilir",
          "Ayrı gizli doğrulama malzemesi, doğrulanan sayaçlar ve alıcının doğrulama yapmadan açık veri üretmemesi."
        ],
        [
          "Cihaz ya da anahtar fiziksel olarak ele geçirilir",
          "Fiziksel gözetim, güvenilir saklama, olay sonrası rezervi kullanım dışı bırakma ve yeni fiziksel anahtar temini. Bu kontrollerin doğrulanması gerekir."
        ]
      ],
      "toggle": "Riskler ve mühendislik önlemlerini incele"
    },
    "entropy": {
      "title": "Rastgelelik nereden geliyor?",
      "intro": "İki bağımsız, adil altı yüzlü zar düşün. Birlikte 36 eşit olasılıklı sonuç üretirler. Bunları 0 ile 35 arasında numaralandıralım; 0–31 arasındaki sonuçları kabul edip 5 bit olarak yazalım, kalan dört sonucu atıp yeni zar atalım.",
      "dice1": "Birinci zar",
      "dice2": "İkinci zar",
      "value": "Sonucun numarası",
      "bits": "Elde edilen 5 bit",
      "discard": "Bu sonucu kullanma; yeniden zar at.",
      "accept": "32 kabul edilen sonucun her biri tam olarak bir farklı 5 bitlik diziyi temsil eder.",
      "explain": "Adil ve bağımsız zarlar, sonuçları gizli kaldığında tam eşit olasılıklı bit dizileri üretmek için idealize edilmiş bir örnektir. Girdi sadece rastgele göründüğü için değil, olasılık modeli nedeniyle kullanılır. Burada zar seçiyoruz; gerçek anahtar üretmiyoruz.",
      "tech": "Cihaz içi üretime nasıl uyarlanır?",
      "steps": [
        [
          "Fiziksel kaynağı seç",
          "RED içinde elektronik avalanche gürültüsü veya kuantum olayları aday kaynaklardır. Kullanıcıdan çevre sesi toplaması istenmez."
        ],
        [
          "Entropiyi karakterize et",
          "Ham örnekleri değerlendir, bağımlılıkları ve öngörülebilirliği incele; gerekçeli bir alt sınır belirle. Bir cihazın kütüphane çağrısı veya rastgele görünen çıktı tek başına yeterli kanıt değildir."
        ],
        [
          "Koşullandır ve izle",
          "Varsayımları belirtilmiş uygun çıkarıcı/koşullandırma ve sürekli sağlık testleri kullan. Kısa bir tohumu deterministik olarak genişletmek yeni gizli entropi yaratmaz."
        ],
        [
          "Gizli rezervleri hazırla",
          "Yeterli kaynak entropisi ile hedeflenen dağılımı gerekçelendir; iki yönde ve doğrulamada ayrı rezervleri hazırla, eşleşen kopyaları güvenli fiziksel teslimle dağıt."
        ]
      ],
      "note": "Zar örneğinin eşit olasılık sonucu tamdır; gerçek fiziksel kaynaklar için bu özelliği varsaymak yerine ölçüm, kaynak modeli ve güvenlik analizi gerekir. İstatistik testleri tek başına mükemmel gizlilik ispatı değildir.",
      "source": "NIST SP 800-90B: Entropi kaynakları (İngilizce)"
    },
    "budget": {
      "title": "Bir görüşme ne kadar anahtar tüketir?",
      "intro": "OTP'de anahtar tüketimi gerçek veri miktarına bağlıdır. Bu örnekte her cihazda iki yönün toplam gizli rezervini ve doğrulama için her çerçevede ayrı bir maske varsayıyoruz.",
      "capacity": "Cihaz başına toplam rezerv",
      "rate": "Her yönde ses bit hızı",
      "frame": "Çerçeve süresi",
      "tag": "Çerçeve başına örnek gizli doğrulama maskesi",
      "payload": "Ses için saatlik tüketim",
      "auth": "Doğrulama maskeleri için saatlik tüketim",
      "hours": "İki yönlü tahmini görüşme süresi",
      "note": "Ondalık GB/MB; sabit, sürekli iki yönlü ses, bayta yuvarlanmış yük. Etiket maskesi boyutu bir sahtecilik olasılığı iddiası değildir. Hash anahtarı hazırlığı, dolgu, kayıt kayıpları ve diğer protokol maliyetleri hariç. Ölçülmüş cihaz performansı değil."
    },
    "journey": {
      "title": "Bir çerçeveyi iki cihaz arasında takip et",
      "intro": "Bir ses örneğini temsil eden dört bit, önce göndericinin RED alanında şifrelenir. Adım adım ilerle; sonra ağın çerçeveyi değiştirmesi veya tekrar göndermesi halinde ne olduğunu gör.",
      "modes": [
        "Normal iletim",
        "Değiştirilmiş çerçeve",
        "Tekrar gönderilen çerçeve"
      ],
      "steps": [
        "A · RED",
        "A · BLACK",
        "İnternet",
        "B · BLACK",
        "B · RED"
      ],
      "details": [
        "Ses örneği ve yeni gizli bitler yalnızca A'nın RED alanındadır. Şifreli veri ve etiket burada hesaplanır.",
        "Işık üzerinden taşınan çerçeve, BLACK'in okuyabileceği açık ses veya anahtar içermez.",
        "Ağ, çerçevenin içeriğini görebilir ve kopyalayabilir; ses örneğinin kendisini göremez.",
        "Alıcının BLACK bilgisayarı aldığı çerçeveyi RED'e iletir. Gelen veri güvenilmez kabul edilir.",
        "RED çerçeveyi biçim, etiket ve tekrar açısından kontrol eder; yalnızca başarılı olursa ses örneğini geri elde eder."
      ],
      "normal": "Ağ orijinal çerçeveyi taşıyor.",
      "tamper": "Ağ şifreli verinin bir bitini değiştiriyor; orijinal etiket korunuyor.",
      "replay": "Ağ daha önce kabul edilmiş aynı çerçeveyi yeniden gönderiyor.",
      "accepted": "Kabul edildi: açık ses RED içinde geri elde edildi.",
      "rejected": "Etiket uyuşmadı: açık ses üretilmedi.",
      "duplicate": "Sayaç daha önce kabul edilmiş: tekrar reddedildi.",
      "plain": "Açık örnek",
      "key": "Örnek OTP anahtarı",
      "cipher": "Şifreli örnek",
      "tag": "Etiket",
      "counter": "Sayaç",
      "output": "Alıcı RED'in açık çıktısı",
      "none": "Yok",
      "prev": "Önceki adım",
      "next": "Sonraki adım",
      "note": "Eğitim modeli: dört bitlik XOR, mod 257 tek kullanımlık örnek etiketi ve basit sayaç denetimi. Sabit açık test anahtarları kullanılır. Gerçek ses protokolü, gerçek Wegman–Carter uygulaması veya güvenli taşıma aracı değildir."
    },
    "chapterMenu": "Bölümler",
    "media": {
      "title": "Bir anahtar rezerviyle neler yapabiliriz?",
      "intro": "Ses, görüntü, yazı veya dosya: OTP için hepsi bitlerden oluşur. Anahtar tüketimini belirleyen, şifrelenen verinin boyutudur. Bir görüşmede iki yön de, dosya gönderiminde ise gönderici yönü kendi rezervini kullanır.",
      "modes": [
        "Sesli arama",
        "Görüntülü arama",
        "Yazılı mesaj",
        "Ses kaydı",
        "Fotoğraf",
        "Video dosyası",
        "PDF / diğer dosyalar"
      ],
      "mode": "İletişim türü",
      "gb": "Cihaz başına microSD kapasitesi (GB)",
      "peers": "Eşleştiğin kişi sayısı",
      "reserve": "Anahtara ayrılmayan / yedek alan (%)",
      "audio": "Ses bit hızı (kbps / yön)",
      "video": "Ek görüntü bit hızı (kbps / yön)",
      "minutes": "Bir arama / kayıt süresi (dk)",
      "mb": "Bir dosyanın boyutu (MB)",
      "textBytes": "Bir mesajın UTF-8 boyutu (bayt)",
      "count": "Arama / gönderim adedi",
      "frame": "Örnek canlı çerçeve aralığı (ms)",
      "tag": "Çerçeve / parça başına gizli maske (bit)",
      "chunk": "Dosya / mesaj parçası (bayt)",
      "advanced": "Hesap varsayımlarını değiştir",
      "pair": "Bir kişiye ayrılan iki yönlü rezerv",
      "dir": "Her bir yönün rezervi",
      "used": "Seçilen işlemlerin toplam tüketimi",
      "remaining": "Gönderim yönünde kalan rezerv",
      "limit": "Bir eşleşmede azami tam işlem",
      "hours": "Azami kesintisiz iki yönlü arama",
      "fit": "Seçili işlem bu rezervle yapılabilir.",
      "over": "Seçilen işlem yön rezervini aşıyor; aktarım başlamadan durdurulmalı.",
      "payload": "İşlem başına bir yöndeki veri",
      "auth": "İşlem başına bir yöndeki doğrulama maskesi",
      "copyRate": "Etkin fiziksel aktarım hızı (Mbps)",
      "entropyRate": "Doğrulanmış gizli bit üretim hızı (Mbps)",
      "replenish": "Anahtar hazırlama ve yenileme",
      "copyTime": "Bir kişinin iki yönlü rezervini aktarma süresi",
      "generateTime": "Bu rezervi sıfırdan üretme süresi",
      "mesh": "Herkes herkesle eşleşirse gerekli ayrı çift sayısı",
      "note": "Örnek model: eşit kişi ve yön payları, ondalık GB/MB, canlı akışta bayta yuvarlanmış sabit yük; yazı ve dosyalarda belirtilen bayt boyutu ve parça başına maske. Aynı rezervin eşleşen kopyası her iki cihazda bulunur. Dosya/mesaj için ters yöndeki onay trafiği, hash anahtarı kurulumu, dolgu, protokol ekleri ve kayıp rezervler hariçtir. 0 bit seçeneği yalnızca OTP yükünü gösterir; doğrulanmış iletişim değildir. Görüntü bit hızları örnektir, ölçülmüş değildir.",
      "invalid": "Geçerli aralıkta bir sayı gir.",
      "powerTitle": "Anahtar kapasitesi ile pil ömrü farklıdır",
      "powerIntro": "İki bağımsız pilin tahmini çalışma süresi. Ortalama yükü seçtiğin iletişim türüne göre değiştir; video işlemenin gerçek enerji maliyeti ölçülmelidir.",
      "redWh": "RED pil enerjisi (Wh)",
      "blackWh": "BLACK pil enerjisi (Wh)",
      "redW": "RED ortalama yük (W)",
      "blackW": "BLACK ortalama yük (W)",
      "eff": "Dönüşüm verimi (%)",
      "powerReserve": "Pil enerji rezervi (%)",
      "powerResult": "Bir şarjla tahmini süre",
      "powerNote": "Yalnızca ortalama yük modeli; şarj süresi veya pil tavsiyesi değildir. Anahtar yenileme ve pil şarjı birbirinden bağımsızdır.",
      "mixedTitle": "Bir kişiyle karma kullanım",
      "mixedIntro": "Bir eşleşme seçtiğini düşün: aramalar, gönderilen ve alınan mesajlar ve dosyalar aynı iki bağımsız yön rezervinden düşer. Aşağıdaki örnek boyut ve süreleri değiştirebilirsin.",
      "item": "İletişim türü",
      "amount": "Süre (dk) / boyut (MB veya bayt)",
      "quantity": "Adet",
      "direction": "Yön",
      "directions": [
        "Gönderilen",
        "Alınan",
        "Her iki yön"
      ],
      "outgoing": "A → B tüketimi",
      "incoming": "B → A tüketimi",
      "outRemaining": "A → B kalan",
      "inRemaining": "B → A kalan",
      "mixedNote": "Canlı aramalar her iki yönde aynı süre ve bit hızıyla hesaplanır. Diğer türlerde adet her seçili yön için ayrı ayrı uygulanır. Her satırdaki boyut bir işlem içindir. Aynı bit hızı, çerçeve ve maske varsayımları geçerlidir. Bu plan bir kişinin rezervini hesaplar; diğer kişilerin anahtarları kullanılmaz.",
      "redCharge": "RED giriş şarj gücü (W)",
      "blackCharge": "BLACK giriş şarj gücü (W)",
      "chargeEff": "Örnek şarj verimi (%)",
      "chargeResult": "İki pil paralel şarj edilirse ideal süre",
      "chargeNote": "Sabit ortalama giriş gücü, ayrı şarj kaynakları, boş pilden tam doluma ideal hesap; şarj eğrisi, ısı, cihaz çalışırken tüketim ve batarya güvenliği hariç. Ortak güç bağlantısı varsayılmaz."
    },
    "pairing": {
      "title": "Bir telefon, birden fazla güvenilir kişi",
      "intro": "On beş arkadaşın varsa her biriyle ayrı ayrı buluşup eşleşebilirsin. Bir arkadaşına ayrılan anahtar başka bir arkadaşla konuşmak için kullanılmaz. Her eşleşme kendi iki yönlü gizli rezervine ve ayrı doğrulama malzemesine sahiptir.",
      "you": "Sen",
      "contact": "Kişi",
      "local": "Yerel eşleşmeler",
      "independent": "Her çizgi bağımsız bir anahtar ilişkisi. Arkadaşlarının kendi aralarında konuşması için de kendi eşleşmeleri gerekir.",
      "cableTitle": "Fiziksel buluşmada RED → RED",
      "cableIntro": "Bir seçenek, anahtar aktarımı için iki cihazın yalnızca RED alanına bağlanan özel bir fiziksel bağlantı tasarlamaktır. Ağ bilgisayarlarının bu bağlantıya erişimi olmaz. Diğer seçenek, önceden hazırlanmış eşleşen çıkarılabilir ortamların fiziksel teslimidir.",
      "steps": [
        [
          "Yüz yüze doğrula",
          "İki kişi birbirinin kimliğini ve cihazını doğrular. RED üzerinde ayrı, kullanıcı tarafından başlatılan bir eşleştirme modu açılır."
        ],
        [
          "Gizli malzemeyi hazırla",
          "Cihazın RED alanında önceden üretilmiş yeterli gizli materyalden eşleşmeye özel iki yönlü rezerv ve ayrı doğrulama malzemesi ayrılır."
        ],
        [
          "RED'den RED'e aktar",
          "Aday özel konektör yalnızca RED'e bağlıdır. BLACK bağlantısı yoktur; tercih edilen tasarım elektriksel yalıtımı koruyan özel optik bağlantıdır. Bakır kablo alternatifi ancak izolasyon, güç ve hata koşulları incelenerek değerlendirilebilir."
        ],
        [
          "Eşleşmeyi tamamla",
          "Her iki uç aktarımın tamamlandığını ve doğru ilişkiye bağlandığını yerel olarak doğrular; kesintili veya belirsiz aktarım etkinleştirilmez. Bağlantı sökülür ve eşleştirme portu normal kullanımda kapalı kalır."
        ]
      ],
      "note": "Bu bir aday eşleştirme mimarisi, tamamlanmış bir donanım veya protokol değildir. Özel konektör tek başına güvenlik sağlamaz: sınırlandırılmış veri işleme, güvenilir kaynak, fiziksel erişim, aktarım bütünlüğü, iki uçta tutarlı durum ve kalıntı kopyaların yönetimi doğrulanmalıdır.",
      "visual": {
        "title": "Anahtarlar yalnızca güvenilen alanlarda kalır.",
        "labels": [
          "Cihaz içi üretim",
          "Eşleşen gizli rezervler",
          "Fiziksel buluşma",
          "RED'e özel aktarım",
          "Ayrı ağ alanları"
        ],
        "caption": "Her iki yön için eşleşen gizli rezervler hazırlanır. Önerilen fiziksel bağlantı yalnızca RED alanlarına aittir; BLACK anahtar aktarımına katılmaz."
      }
    },
    "visual": {
      "caption": "Bir kasa, iki bağımsız bilgisayar.",
      "assembled": "Birleştirilmiş",
      "exploded": "Katmanlarına ayrılmış",
      "slider": "Montajın ayrılma düzeyi",
      "layers": [
        [
          "Ön yüz",
          "Dokunmatik ekran, kamera, mikrofon ve güvenilen kullanıcı arayüzü RED'e aittir."
        ],
        [
          "RED",
          "Açık veri, fiziksel entropi modülü, gizli anahtarlar, işlemci ve bağımsız güç."
        ],
        [
          "Optik sınır",
          "İki ayrı yönde ışıkla veri aktarımı; ortak elektriksel veri yolu yok."
        ],
        [
          "BLACK",
          "Ağ işlemcisi ve bağımsız güç. Açık konuşmayı işlemez."
        ]
      ],
      "note": "Kavramsal endüstriyel tasarım; üretim çizimi değildir.",
      "scroll": "Araştırmayı keşfet",
      "touch": {
        "inside": "İçini göster",
        "outside": "Dış görünüm",
        "screen": "Özel iletişim",
        "ready": "Bağlantıya hazır",
        "contacts": "Kişiler",
        "messages": "Mesajlar",
        "keys": "Anahtar rezervi",
        "power": "Güç",
        "emergency": "Acil koruma",
        "ports": "Fiziksel arayüzler",
        "items": [
          [
            "Dokunmatik yüzey",
            "Kamera ve hassas giriş/çıkış yalnızca RED üzerinde."
          ],
          [
            "Acil koruma düğmesi",
            "Korumalı, yanlışlıkla basılmayı önleyen aday kontrol. İletişimi durdurma, rezervi iptal etme ve doğrulanmış güvenli silme ayrı gereksinimlerdir."
          ],
          [
            "microSD / SIM",
            "RED anahtar medyası ve BLACK SIM yuvası fiziksel olarak ayrı, erişilebilir ve karıştırılamayacak biçimde tasarlanır."
          ],
          [
            "Eşleştirme bağlantısı",
            "Yalnız RED'e bağlı özel fiziksel aktarım arayüzü; optik aday. Bağımsız şarj yolları."
          ]
        ],
        "note": "Kavramsal çizim, gerçek 3B CAD modeli veya üretim şeması değildir. Acil güvenli silme henüz doğrulanmadı."
      },
      "interfaces": {
        "title": "Her bağlantının ait olduğu alan belli.",
        "intro": "Gizli anahtarın bulunduğu alanla ağ alanının kart, eşleştirme ve şarj bağlantıları fiziksel olarak ayrılmalıdır.",
        "side": "Yan görünüm · kavramsal yerleşim",
        "labels": [
          "Dokunmatik ekran ve kamera",
          "Korumalı acil koruma",
          "RED microSD",
          "RED eşleştirme",
          "BLACK SIM",
          "RED / BLACK bağımsız şarj"
        ],
        "detail": "Bu yerleşim mimari hedefleri gösterir; bağlantı tipi, fiziksel ölçüler ve güvenli silme yöntemi henüz doğrulanmış değildir."
      }
    },
    "library": {
      "title": "Araştırmanın derinliklerine in",
      "intro": "Ana hikâyenin ardından merak ettiğin konuyu seç.",
      "cards": [
        [
          "Matematik ve bilimsel makale",
          "Shannon'ın teoremi, doğrulama ve mühendislik varsayımları.",
          "whitepaper/tr/"
        ],
        [
          "Güvenlik modeli",
          "Mimari, araştırma hedefleri ve doğrulama sınırları.",
          "research/tr/"
        ],
        [
          "Anahtar temini ve geleceğin cihazı",
          "Fiziksel buluşma, çevrimdışı üretim ve akıllı telefon vizyonu.",
          "provisioning/tr/"
        ],
        [
          "Teknik kayıtlar ve kaynaklar",
          "Donanım, olay kayıtları, kaynaklar ve doğrulama gereksinimleri.",
          "technical-register/tr/"
        ]
      ],
      "open": "İncele"
    },
    "learning": {
      "endpointTitle": "Aynı mesaj, üç farklı erişim noktası",
      "endpointIntro": "Bir saldırganın nerede bulunduğunu seç. Ağdaki şifreli veri ile telefonun içindeki açık veri arasındaki farkı gör.",
      "locations": [
        "Gönderici uç noktası",
        "İnternet",
        "Alıcı uç noktası"
      ],
      "nodes": [
        "Gönderici",
        "Şifreli taşıma",
        "Alıcı"
      ],
      "sample": "GEL",
      "visible": "Saldırganın erişebildiği veri",
      "views": [
        "GEL",
        "RAM",
        "GEL"
      ],
      "outcomes": [
        "Göndericinin açık veriyi işleyen ortamı tamamen ele geçirilirse mesaj şifrelenmeden önce okunabilir.",
        "Pasif ağ gözlemcisi yalnızca örnek şifreli metni görür. Doğru OTP kullanıldığında bu metin, içeriğe ilişkin ek bilgi vermez.",
        "Alıcının açık veriyi işleyen ortamı tamamen ele geçirilirse mesaj çözüldükten sonra okunabilir."
      ],
      "endpointTake": "Çözüm: şifreleme ile uç nokta ayrımını birlikte tasarlamak.",
      "proofTitle": "Sınırsız hesaplama neden yetmiyor?",
      "proofIntro": "Dört bitlik sabit bir şifreli metin düşün. Saldırgan bütün 16 anahtarı denesin. Her olası dört bitlik mesaj tam bir kez ortaya çıkar.",
      "cipher": "Şifreli metin",
      "message": "Olası mesaj",
      "key": "Onu üreten anahtar",
      "proofResult": "16 anahtar, 16 farklı mesaj. Şifreli veri hiçbir adayı diğerlerinden daha olası yapmaz.",
      "proofNote": "Önceden bilinen mesaj olasılıkları değişmez; adayların kendiliğinden eşit olasılıklı olması gerekmez. Örnek sabit uzunluklu, bağımsız ve uniform OTP anahtarı varsayar.",
      "maskTitle": "Wegman–Carter fikri: hash sonucunu gizle",
      "maskIntro": "Bir doğrulama anahtarı a seçelim. Küçük modelimizde mesaj x için hₐ(x)=a×x mod 17 olsun. Her mesaj için bağımsız, yeni bir maske r kullanarak t=(hₐ(x)+r) mod 17 etiketini üretelim.",
      "maskSteps": [
        "Gizli hash anahtarı",
        "Mesaj / çerçeve",
        "Hash sonucu",
        "Tek kullanımlık gizli maske",
        "Gönderilen etiket"
      ],
      "maskFirst": "İlk mesaj",
      "maskSecond": "İkinci mesaj",
      "maskModes": [
        "Yeni maske kullan",
        "Aynı maskeyi tekrar kullan"
      ],
      "maskObserve": "Saldırgan iki mesajı ve iki etiketi biliyor.",
      "maskPossible": "Gözlemle uyumlu hash anahtarları",
      "maskConclusion": [
        "Her hash anahtarı için gözlemlerle uyumlu bir maske çifti vardır. İki gözlem hash anahtarını belirlemez.",
        "Aynı maske iki farklı mesajda kullanılırsa etiket farkından maske yok olur. Bu küçük modelde hash anahtarı tek bir değere düşer."
      ],
      "maskNote": "Bu mod 17 eğitim modeli, sabit uzunluklu tek sembollü mesajlar içindir. Gerçek Wegman–Carter tasarımında uygun hash ailesi, bağımsız maske rezervi ve doğrulama denemelerine bağlı sahtecilik sınırı gerekir. Örnek değerler gizli değildir.",
      "advanced": "Matematiksel ayrıntı: bir sahte etiket tahmini"
    },
    "story": {
      "title": "Gözetim, mesajları okumaktan ibaret değildir.",
      "intro": "Bir ağ gözlemcisinin tek bir kayıttan başlayıp farklı kayıtları birleştirdiğini düşün. Daha güçlü analiz, daha fazla çıkarım yapabilir; fakat gözlemlenmemiş bir bilgiyi kesin olarak yaratamaz.",
      "stages": [
        "Gözlemle",
        "İlişkilendir",
        "Çıkarım yap"
      ],
      "signals": [
        "Bağlantı zamanı",
        "İletişim sıklığı",
        "Ağ adresleri",
        "Aktarılan veri boyutu"
      ],
      "stagesText": [
        "Ayrı gözlemler",
        "Olası iletişim örüntüleri",
        "Olası davranış profili"
      ],
      "explain": [
        "Şifreli içerik okunamasa bile iletişimin ne zaman ve ne kadar gerçekleştiği gözlemlenebilir.",
        "Birden fazla kayıt, örneğin düzenli bağlantı saatlerini ortaya çıkarabilir. Daha fazla veri her zaman doğru bir sonuç anlamına gelmez.",
        "Analiz, davranış hakkında tahminler üretebilir. Bunlar kesin bilgi değildir; doğru OTP'nin sakladığı mesaj içeriği de bu yolla kendiliğinden açığa çıkmaz."
      ],
      "boundary": "İki farklı güvenlik hedefi",
      "goals": [
        [
          "İçerik",
          "Sınırsız hesaplama gücüne karşı mükemmel mesaj gizliliği."
        ],
        [
          "Uç nokta",
          "Açık veriyi ve anahtarları ağ bilgisayarından fiziksel olarak ayırmak."
        ]
      ],
      "note": "Kavramsal gözetim modeli. Trafik metaverisini gizlemek ayrı bir araştırma problemidir; burada gerçek kişilere ait veri kullanılmaz."
    },
    "reserveLesson": {
      "title": "Bir anahtar yalnızca bir kez harcanır.",
      "intro": "Her eşleşmede gönderme ve alma için ayrı rezervler bulunur. Aşağıdaki küçük modelde her yönde 12 örnek birim var. Gönderimden önce üç birimi kalıcı olarak ayırıyoruz; belirsizlik oluşursa o birimleri yeniden kullanmıyoruz.",
      "direction": "İletişim yönü",
      "directions": [
        "A → B",
        "B → A"
      ],
      "scenario": "Olayı seç",
      "scenarios": [
        "Normal gönderim",
        "Elektrik kesintisi",
        "Eski duruma dönme"
      ],
      "steps": [
        "Hazır",
        "Kalıcı rezervasyon",
        "Gönderim / olay",
        "Yeniden başlatma"
      ],
      "legend": [
        "Kullanılabilir",
        "Ayrıldı",
        "Tüketildi",
        "İptal edildi"
      ],
      "remaining": "Kullanılabilir birim",
      "cursor": "Kalıcı ilerleme noktası",
      "anchor": "Bağımsız doğrulanmış ilerleme",
      "other": "Diğer yönün rezervi",
      "prev": "Önceki adım",
      "next": "Sonraki adım",
      "status": [
        "Yeni gönderim için hazır.",
        "Üç birim gönderimden önce kalıcı olarak ayrıldı.",
        "Gönderim tamamlandı; bu birimler artık tekrar kullanılmaz.",
        "Başlatma sonrası bir sonraki güvenli aralıktan devam edilir.",
        "Kesinti sırasında gönderimin sonucu belirsiz. Ayrılan birimler iptal edilir.",
        "Kesinti sonrası iptal edilen aralığa dönülmez.",
        "Eski kayıt geri yüklendi: kayıt, bağımsız ilerleme işaretinin gerisinde.",
        "Uyuşmazlık algılandı. Bu rezervle iletişim durduruldu."
      ],
      "stopped": "Kullanım durduruldu",
      "note": "Bu bir durum yönetimi modeli; kalıcı kayıt ve bağımsız geri alma algılama mekanizmasının gerçekten güvenilir olduğu varsayılıyor. Donanımda bu mekanizmaların tasarlanması ve kesinti testleri gerekir. İptal edilen verinin fiziksel olarak silindiği varsayılmaz."
    },
    "detail": {
      "xor": "Bitlerle şifrelemeyi ve matematiksel ispatı incele",
      "reserve": "Kesintilerde anahtar yönetimi",
      "budget": "İletişim ve anahtar kapasitesini hesapla",
      "mask": "Doğrulama matematiğini deneyerek öğren",
      "summary": "Gizlilik, doğrulama ve fiziksel ayrım birlikte çalışır."
    },
    "generation": {
      "title": "Bir düğme. Fiziksel rastgelelik.",
      "intro": "Cihazın içinde gerçekleşmesi hedeflenen üretim zinciri. Kullanıcı yalnızca üretimi başlatır; teknik işlemler RED içinde kalır.",
      "stages": [
        [
          "Fiziksel kaynak",
          "Elektronik gürültü veya kuantum olayları"
        ],
        [
          "Sağlık testleri",
          "Ham örneklerin sürekli izlenmesi"
        ],
        [
          "Matematiksel çıkarım",
          "Yeterli entropiden sınırlı uzunlukta çıktı"
        ],
        [
          "RED microSD",
          "Yerel, henüz paylaşılmamış rezerv"
        ]
      ],
      "button": "Üretimi canlandır",
      "fault": "Kaynak arızasını göster",
      "reset": "Simülasyonu sıfırla",
      "states": [
        "Başlatmaya hazır",
        "Örnek üretim tamamlandı; henüz eşleşme yok.",
        "Kaynak hatası: üretim durdu. Yeni materyal onaylanmadı.",
        "Depolama hatası: yeni rezerv onaylanmadı. Belirsiz materyal yeniden tahsis edilmez."
      ],
      "note": "Bu bir arayüz simülasyonu. Gerçek anahtar üretmez. Sıfırlama yalnızca gösterimi başa alır; gerçek cihazda arıza sonrası kaynak ve rezerv yeniden doğrulanmalıdır.",
      "calc": "Anahtar üretim süresini hesapla",
      "capacity": "Üretilecek materyal (GB)",
      "rate": "Net çıkarım sonrası hız (Mbit/s, varsayım)",
      "write": "microSD yazma hızı (MB/s, varsayım)",
      "link": "Fiziksel aktarım hızı (Mbit/s, varsayım)",
      "results": [
        "Fiziksel üretim",
        "Yerel microSD yazma",
        "Fiziksel kopyalama (ideal bağlantı)",
        "Toplam ardışık süre"
      ],
      "hours": "saat",
      "minutes": "dk",
      "days": "gün",
      "calcNote": "Ondalık GB. Net çıktı hızı çıkarım sonrası varsayımsal hızdır; ham örnek hızı değildir. Ardışık model üretim ve yazmayı toplar; kopya hedefindeki yazma ve protokol giderleri dahil değildir. Ölçülmüş performans değildir.",
      "deep": "Rastgeleliğin matematiksel temelini incele",
      "principles": [
        "Fiziksel entropi",
        "Deterministik anahtar genişletme yok",
        "Ağ bağımlılığı yok",
        "Hata durumunda dur"
      ],
      "screenTitle": "Anahtar rezervi",
      "screenSub": "Cihaz içi üretim",
      "screenStates": [
        "Hazır",
        "Yerel rezerv hazır",
        "Kaynak hatası",
        "Depolama hatası"
      ],
      "screenNotes": [
        "Tek dokunuşla başlat.",
        "Paylaşmak için fiziksel eşleşme gerekir.",
        "Yeni anahtar üretimi durduruldu.",
        "Yazılan materyal etkinleştirilmedi."
      ],
      "faultDetail": "Arıza senaryolarını incele",
      "storageFault": "Depolama arızasını göster",
      "idle": "Bekliyor",
      "done": "Örnek adım tamam",
      "blocked": "Durduruldu"
    },
    "daily": {
      "title": "Her kişiyle ayrı bir gizli rezerv.",
      "intro": "Önerilen cihazda kişilerini seçip mesaj gönderebilir veya görüşme başlatabilirsin. Uygulama ilgili eşleşmenin kalan iki yönlü rezervini denetler. Bir kişinin rezervi diğerine aktarılmaz.",
      "features": [
        [
          "Sesli görüşme",
          "İlk prototip hedefi"
        ],
        [
          "Görüntülü görüşme",
          "Gelecek hedefi"
        ],
        [
          "Mesaj ve ses kaydı",
          "Gelecek hedefi"
        ],
        [
          "Fotoğraf, video ve dosya",
          "Gelecek hedefi"
        ]
      ],
      "open": "Örnek cihaz arayüzünü deneyimle",
      "contacts": "Eşleşmeler",
      "names": [
        "Deniz",
        "Ece",
        "Mert"
      ],
      "out": "Gönderme",
      "in": "Alma",
      "actions": [
        "1 kısa mesaj gönder",
        "10 dk sesli görüşme",
        "5 MB dosya gönder",
        "5 MB dosya al"
      ],
      "actionNames": [
        "Kısa mesaj",
        "Sesli görüşme",
        "Dosya gönderimi",
        "Dosya alımı"
      ],
      "status": [
        "Bir kişi ve örnek işlem seç.",
        "Örnek işlem rezervden düşüldü.",
        "Yetersiz rezerv. İşlem başlamadı; başka kişinin anahtarı kullanılmadı."
      ],
      "reset": "Örneği sıfırla",
      "note": "Kurgusal kişiler ve örnek rezervler. Gerçek iletişim yok. 500 bayt mesaj, 16 kbps ses/yön, 20 ms çerçeve, 128 bit maske ve 4096 bayt parça varsayımları; protokol ekleri hariç. Gönderme ve alma rezervleri eşin cihazındaki karşılıklarıyla eşleşmelidir. Yenileme fiziksel eşleşme gerektirir.",
      "detail": "Bir çerçevenin ağdaki yolculuğunu incele",
      "low": "Rezerv az",
      "ready": "Eşleşti",
      "used": "Son işlemde harcanan",
      "none": "Henüz işlem yok"
    }
  },
  "en": {
    "title": "otpphone | The future of private communication",
    "nav": [
      "Why?",
      "Mathematics",
      "Hardware",
      "Keys",
      "Research"
    ],
    "language": "Site language",
    "theme": "Change theme",
    "skip": "Skip to content",
    "fallback": "This language is not ready yet. You are reading the English edition; the experiment's alphabet can be changed separately.",
    "eyebrow": "INDEPENDENT CRYPTOGRAPHY AND HARDWARE RESEARCH",
    "hero": "Privacy should not depend on computing power.",
    "lead": "Can private communication survive a world of untrusted connected devices? otpphone is independent research combining the mathematics of perfect secrecy with physically separated hardware.",
    "start": "Learn how it works",
    "expert": "Explore the technical research",
    "concept": "Concept illustration of the proposed device",
    "chapters": [
      {
        "n": "01",
        "id": "why",
        "label": "WHY",
        "title": "What if one day we cannot trust any smart device?",
        "paragraphs": [
          "In George Orwell's Nineteen Eighty-Four, Big Brother's power came not just from watching people, but from making them aware that they might always be watched. When private conversation disappears, freedom of thought comes under pressure.",
          "AI can improve the ability to analyze and attack digital systems. Imagine a future system with superhuman cyber capabilities able to compromise connected devices at scale. otpphone takes that possibility as a research assumption: design an architecture for private conversation regardless of how far computing power advances.",
          "There are two distinct problems: protecting the encrypted data that carries a conversation, and protecting the device where the conversation takes place. We need to address both."
        ]
      },
      {
        "n": "02",
        "id": "endpoint",
        "label": "ENDPOINT SECURITY",
        "title": "An attacker may not need to break the encryption.",
        "paragraphs": [
          "Imagine sending an encrypted message to a friend. Your phone reads the message before encrypting it. Your friend's phone decrypts it before displaying it. Encryption protects the data travelling over the network, not the plaintext inside the phone in the same way.",
          "An attacker with complete control of the operating system and the environment that handles plaintext can read the message before encryption or after decryption. Installing another app cannot, by itself, take control of that environment back from the attacker.",
          "Our solution therefore separates two questions: how do we protect ciphertext against unlimited computation, and how do we keep plaintext and keys away from the network computer?"
        ]
      },
      {
        "n": "03",
        "id": "math",
        "label": "ONE-TIME PAD",
        "title": "Computation cannot recover information that ciphertext does not contain.",
        "paragraphs": [
          "We do not even need a computer to begin. Choose an alphabet and assign a number to each symbol, starting at zero. Take a secret key of the same length as the message. Add each message number to its key number, wrapping around at the end of the alphabet. The receiver subtracts those same key numbers.",
          "Now imagine an attacker who intercepts the ciphertext. For every possible message of equal length, exactly one key produces that ciphertext. If the key is truly uniform, independent, secret and used only once, the ciphertext gives the attacker no additional information about which message was sent.",
          "This is the perfect secrecy Claude Shannon formalized in 1949. It is not about how long decryption takes. Even unlimited computation cannot extract missing information from ciphertext."
        ]
      },
      {
        "n": "04",
        "id": "authentication",
        "label": "MESSAGE AUTHENTICATION",
        "title": "Confidentiality and authentication work together.",
        "paragraphs": [
          "OTP provides confidentiality, but changing part of the ciphertext can change the message the receiver decrypts. The receiver must be able to check whether the data came from the sender and whether it has been altered.",
          "The Wegman–Carter approach uses separate secret authentication material. The sender generates a tag from the message and secret material. The receiver performs the corresponding check and rejects data that fails it.",
          "The core idea of Wegman–Carter is to protect the output of an appropriate hash function with a fresh secret mask for each message. The probability of guessing a valid tag is then bounded mathematically, rather than by computing speed."
        ]
      },
      {
        "n": "05",
        "id": "device",
        "label": "HARDWARE ARCHITECTURE",
        "title": "One computer that cannot connect to the internet. One that can.",
        "paragraphs": [
          "Installing internet software on a glass cannot give it a network connection; the hardware is missing. We approach RED's direct network access in the same way: remove the radio, antenna and network interface needed to connect directly to a network.",
          "BLACK's role is to transport data. The microphone that records the conversation, the camera, audio output and secret key storage are not connected to BLACK. RED and BLACK have their own processors, memory and power systems.",
          "We do not join the computers with a copper data cable. Instead, each direction has its own light transmitter and receiver. RED encrypts and adds an authentication tag; BLACK transports opaque frames. The receiving RED bounds the incoming frame's format and size, verifies it and only then decodes audio. Light preserves electrical separation; the controlled data path means RED is not a completely disconnected air-gapped device."
        ]
      },
      {
        "n": "06",
        "id": "keys",
        "label": "THE KEY LIFECYCLE",
        "title": "Secret keys should never travel over the internet.",
        "paragraphs": [
          "The user presses one button. A physical randomness module inside RED generates key material offline and writes it directly to its own microSD card. No separate computer, audio recording or dice are needed.",
          "The physical source must supply sufficient secret entropy. Source health tests and appropriate mathematical extraction are applied; a short seed is never expanded into a long pad. If the source fails, generation stops, with no computational fallback.",
          "Generated material is not yet a shared key. Two users meet in person and share pair-specific directional reserves and separate authentication material over the RED connection. Consumed bits are never reused."
        ]
      },
      {
        "n": "07",
        "id": "call",
        "label": "THE JOURNEY OF A CALL",
        "title": "Two people, two devices, one private conversation.",
        "paragraphs": [
          "A and B meet in person, receive matching secret reserves and part ways. When A speaks, RED encodes the audio, encrypts it with fresh key bits and adds an authentication tag.",
          "BLACK carries the frame over the network to B's BLACK computer. B's RED checks the frame, decrypts it with the matching key and plays audio through its own headphones. The reverse direction uses a separate reserve.",
          "The aim is a communication architecture that does not require a trusted network carrier. In practice, that means carefully managing finite secret reserves and protecting the trusted hardware.",
          "Voice is the first hardware target. Video calls, text messages, voice recordings, photos, videos and file transfers can use the same OTP principle; they are subsequent interface, storage and performance targets."
        ]
      },
      {
        "n": "08",
        "id": "research",
        "label": "RESEARCH",
        "title": "From mathematics to a verifiable device.",
        "paragraphs": [
          "Perfect message secrecy is a mathematical result. The purpose of otpphone is to bring that result into a communication device through correct key generation, physical separation and authentication. The project is currently at the research and design stage.",
          "We have not established whole-device security. Compromise of trusted hardware or keys, physical and electromagnetic leakage, malicious components and faulty implementations require distinct verification. OTP also does not conceal the timing or size of network traffic.",
          "The research library brings together mathematical proofs, candidate components, protocol design, engineering countermeasures and the experiments needed to evaluate them."
        ]
      }
    ],
    "endpointLabels": [
      "Sender's phone",
      "Network",
      "Receiver's phone",
      "Plaintext",
      "Ciphertext",
      "Plaintext",
      "A compromised phone can expose plaintext."
    ],
    "otp": {
      "title": "Try it with pencil and paper",
      "intro": "The symbol order and alphabet size define the calculation. This is a shared symbol set, not a physical keyboard layout. Use your own keyboard or choose a different set.",
      "alphabet": "Encryption alphabet",
      "custom": "My own symbol set",
      "follow": "Follow site language",
      "sample": "Illustrative symbol set for this writing system, not a complete script. Add your own symbols if needed.",
      "customLabel": "Enter symbols in order (space may be included)",
      "apply": "Apply alphabet",
      "size": "Number of symbols",
      "msg": "Message",
      "key": "Example key",
      "cipher": "Ciphertext",
      "decoded": "Recovered message",
      "example": "Reload example",
      "mode": "Operation",
      "encrypt": "Encrypt",
      "decrypt": "Decrypt",
      "alternative": "Give the same ciphertext another meaning",
      "alternativeInput": "Another message of equal length",
      "alternateKey": "Key that produces this message",
      "formula": "Add or subtract each column, wrapping around at the alphabet size.",
      "invalid": "Use symbols in the alphabet; input and key must be equally long (1–64 symbols).",
      "invalidAlphabet": "Use 2–256 distinct, valid symbols.",
      "privacy": "Educational example calculated in the browser. Do not enter actual secret messages or keys.",
      "inputRow": "Input",
      "keyRow": "Key",
      "outputRow": "Result",
      "prior": "See how one ciphertext fits two different messages. Prior knowledge about which message was more likely remains unchanged; the ciphertext adds no new information.",
      "bitTitle": "The same idea in a computer: XOR",
      "bitText": "In binary the alphabet contains only 0 and 1. Addition modulo 2 is XOR. Applying the same key with XOR a second time recovers the message. Real communication requires a fresh secret bit for every message bit. This is why the actual device uses digital bits rather than a letter alphabet.",
      "cipherInput": "Ciphertext"
    },
    "archLabels": [
      "RED",
      "BLACK",
      "Microphone, headphones, display",
      "Physical entropy, secret keys, processor",
      "Independent battery",
      "Network processor",
      "Wi-Fi / cellular",
      "Independent battery",
      "Two optical directions",
      "Internet"
    ],
    "links": [
      [
        "Mathematics and whitepaper",
        "whitepaper/"
      ],
      [
        "Technical security model",
        "research/en/"
      ],
      [
        "Provisioning and future architecture",
        "provisioning/en/"
      ],
      [
        "Technical research register: 120 records",
        "technical-register/"
      ],
      [
        "All technical experiments and engineering tools",
        "?lang=en#topic-guide"
      ]
    ],
    "footer": "Independent, noncommercial research. No tracking. No accounts.",
    "bits": {
      "title": "Change a bit and watch the result",
      "msg": "Message bits",
      "key": "Key bits",
      "cipher": "Ciphertext bits",
      "decoded": "Recovered bits",
      "click": "Tap the bits in the first two rows. XOR produces 1 for different bits, 0 for identical bits."
    },
    "auth": {
      "title": "Can the attacker guess the correct tag?",
      "intro": "Build a small teaching model: a number system of 17 elements, secret values a and b, and the tag t = (a × x + b) mod 17. Choose a and b independently and uniformly. The attacker sees one valid message-tag pair: x = 5, t = 8, and wants to change the message to 9.",
      "guess": "Attacker's guessed tag",
      "pairs": "Secret key pairs consistent with the observation",
      "match": "Pairs accepting the guess",
      "prob": "Success probability for one guess",
      "explain": "All 17 possible secret pairs are equally likely. Whichever tag is guessed, exactly one pair accepts it. Computing all pairs does not tell the attacker which was used.",
      "detail": "This one-use universal hash family is a teaching example, not the real Wegman–Carter protocol. Wegman–Carter constructions use an appropriate universal hash and separate secret material such as an independent tag mask; actual parameters and the total number of verification attempts determine the forgery bound.",
      "table": [
        "Secret a",
        "Secret b",
        "New tag",
        "Guess"
      ],
      "yes": "Accept",
      "no": "Reject",
      "tableToggle": "Inspect all 17 possible key pairs"
    },
    "method": {
      "title": "Designing security as a chain",
      "items": [
        [
          "Keys could be stolen over a network",
          "Offline generation within RED and trusted physical transfer only."
        ],
        [
          "Randomness could be predictable",
          "Physical source model, entropy lower bound, independence, suitable extraction and health tests. Stop on failure; no deterministic expansion."
        ],
        [
          "A key could be reused",
          "Separate directional and authentication reserves; persistent reservation before consumption, discard uncertain ranges, and stop on detected rollback."
        ],
        [
          "A packet is modified or replayed",
          "Separate secret authentication material, authenticated counters and no plaintext release before verification."
        ],
        [
          "A device or key is physically compromised",
          "Physical custody, trusted storage, retire affected reserves after an incident and provision fresh keys in person. These controls require verification."
        ]
      ],
      "toggle": "Inspect risks and engineering countermeasures"
    },
    "entropy": {
      "title": "Where does randomness come from?",
      "intro": "Imagine two independent, fair six-sided dice. Together they have 36 equally likely outcomes. Number them from 0 to 35; accept values 0–31 and write them as five bits, discard the remaining four and roll again.",
      "dice1": "First die",
      "dice2": "Second die",
      "value": "Outcome number",
      "bits": "Five resulting bits",
      "discard": "Discard this outcome and roll again.",
      "accept": "Each of the 32 accepted outcomes represents exactly one distinct five-bit string.",
      "explain": "Fair independent dice, with outcomes kept secret, are an idealized example of how to obtain exactly uniform bit strings. The probability model matters, not merely how random the input looks. Here you select dice; no actual keys are generated.",
      "tech": "How does this apply to on-device generation?",
      "steps": [
        [
          "Choose a physical source",
          "Electronic avalanche noise or quantum events are candidate sources within RED. Users are not asked to collect ambient audio."
        ],
        [
          "Characterize the entropy",
          "Evaluate raw samples, dependencies and predictability; establish a justified lower bound. A library call or output that looks random is not sufficient evidence."
        ],
        [
          "Condition and monitor",
          "Use suitable extraction/conditioning with stated assumptions and continuous health tests. Deterministically expanding a short seed does not create new secret entropy."
        ],
        [
          "Prepare secret reserves",
          "Justify the target distribution using sufficient source entropy; prepare separate directional and authentication reserves, distributing matching copies through trusted physical transfer."
        ]
      ],
      "note": "The fair-dice result is exact; real physical sources require measurements, a source model and security analysis rather than an assumption of uniformity. Statistical tests alone do not prove perfect secrecy.",
      "source": "NIST SP 800-90B: Entropy sources"
    },
    "budget": {
      "title": "How much key material does a call consume?",
      "intro": "OTP consumes key material according to the data volume. This example uses the combined reserve for both directions per device and assumes a separate authentication mask per frame.",
      "capacity": "Total reserve per device",
      "rate": "Voice bitrate per direction",
      "frame": "Frame duration",
      "tag": "Illustrative secret authentication mask per frame",
      "payload": "Hourly voice consumption",
      "auth": "Hourly authentication-mask consumption",
      "hours": "Estimated two-way call duration",
      "note": "Decimal GB/MB; constant continuous two-way voice, payload rounded up to a byte. Mask length is not a forgery probability claim. Excludes hash-key preparation, padding, discarded reservations and other protocol costs. Not measured device performance."
    },
    "journey": {
      "title": "Follow one frame between the two devices",
      "intro": "Four bits representing a sound sample are encrypted in the sender's RED domain. Advance step by step, then see what happens if the network modifies or replays the frame.",
      "modes": [
        "Normal transport",
        "Modified frame",
        "Replayed frame"
      ],
      "steps": [
        "A · RED",
        "A · BLACK",
        "Internet",
        "B · BLACK",
        "B · RED"
      ],
      "details": [
        "The sound sample and fresh secret bits are only in A's RED domain. Ciphertext and tag are calculated here.",
        "The optical frame contains neither plaintext audio nor the keys for BLACK to read.",
        "The network can see and copy the frame, but not the sound sample itself.",
        "The receiver's BLACK computer forwards the frame to RED. Incoming data is treated as untrusted.",
        "RED checks the frame's format, tag and replay state; only on success does it recover the audio sample."
      ],
      "normal": "The network carries the original frame.",
      "tamper": "The network flips one ciphertext bit while retaining the original tag.",
      "replay": "The network sends an already accepted frame again.",
      "accepted": "Accepted: plaintext audio recovered inside RED.",
      "rejected": "Tag mismatch: no plaintext audio released.",
      "duplicate": "Counter already accepted: replay rejected.",
      "plain": "Plain sample",
      "key": "Example OTP key",
      "cipher": "Encrypted sample",
      "tag": "Tag",
      "counter": "Counter",
      "output": "Receiver RED plaintext output",
      "none": "None",
      "prev": "Previous step",
      "next": "Next step",
      "note": "Teaching model: four-bit XOR, a modulo-257 one-use example tag and a simple counter check. Uses fixed public test keys. Not a real voice protocol, Wegman–Carter implementation or secure transport."
    },
    "chapterMenu": "Chapters",
    "media": {
      "title": "What can we do with a key reserve?",
      "intro": "Voice, video, text or files: to OTP, all are bits. Key consumption follows the encrypted data volume. A call uses each direction's reserve; a file transfer uses the sending direction's reserve.",
      "modes": [
        "Voice call",
        "Video call",
        "Text message",
        "Voice recording",
        "Photo",
        "Video file",
        "PDF / other file"
      ],
      "mode": "Communication type",
      "gb": "microSD capacity per device (GB)",
      "peers": "Number of paired contacts",
      "reserve": "Non-key / spare space (%)",
      "audio": "Audio bitrate (kbps / direction)",
      "video": "Additional video bitrate (kbps / direction)",
      "minutes": "Duration of one call / recording (min)",
      "mb": "Size of one file (MB)",
      "textBytes": "UTF-8 size of one message (bytes)",
      "count": "Number of calls / transfers",
      "frame": "Illustrative live frame interval (ms)",
      "tag": "Secret mask per frame / chunk (bits)",
      "chunk": "File / message chunk (bytes)",
      "advanced": "Adjust calculation assumptions",
      "pair": "Two-way reserve allocated to one contact",
      "dir": "Reserve in each direction",
      "used": "Total consumption for selected operations",
      "remaining": "Remaining sending-direction reserve",
      "limit": "Maximum complete operations per pairing",
      "hours": "Maximum continuous two-way call",
      "fit": "The selected operations fit this reserve.",
      "over": "Selected operations exceed the directional reserve; stop before starting transfer.",
      "payload": "One-direction payload per operation",
      "auth": "One-direction authentication mask per operation",
      "copyRate": "Effective physical transfer rate (Mbps)",
      "entropyRate": "Qualified secret-bit generation rate (Mbps)",
      "replenish": "Preparing and replenishing keys",
      "copyTime": "Time to copy one contact's two-way reserve",
      "generateTime": "Time to generate that reserve from scratch",
      "mesh": "Distinct pairs if everyone pairs with everyone",
      "note": "Illustrative model: equal allocations per contact and direction, decimal GB/MB, byte-rounded fixed live payload; specified byte size and per-chunk mask for messages and files. Both devices hold matching copies of the same pairwise reserve. Reverse acknowledgments for messages/files, hash-key setup, padding, protocol additions and discarded reservations are excluded. Zero-bit masks illustrate OTP payload only, not authenticated communication. Video bitrates are illustrative, not measured.",
      "invalid": "Enter a number within the valid range.",
      "powerTitle": "Key capacity and battery life are different",
      "powerIntro": "Estimated runtime of two independent batteries. Adjust average loads for the selected communication type; real video processing energy must be measured.",
      "redWh": "RED battery energy (Wh)",
      "blackWh": "BLACK battery energy (Wh)",
      "redW": "RED average load (W)",
      "blackW": "BLACK average load (W)",
      "eff": "Conversion efficiency (%)",
      "powerReserve": "Battery energy reserve (%)",
      "powerResult": "Estimated runtime per charge",
      "powerNote": "Average-load model only; not a charging-time estimate or battery recommendation. Key replenishment and battery charging are independent.",
      "mixedTitle": "Mixed usage with one contact",
      "mixedIntro": "Imagine one pairing: calls, sent and received messages and files all draw from its two independent directional reserves. Adjust the illustrative sizes and durations below.",
      "item": "Communication type",
      "amount": "Duration (min) / size (MB or bytes)",
      "quantity": "Count",
      "direction": "Direction",
      "directions": [
        "Sent",
        "Received",
        "Both directions"
      ],
      "outgoing": "A → B consumption",
      "incoming": "B → A consumption",
      "outRemaining": "A → B remaining",
      "inRemaining": "B → A remaining",
      "mixedNote": "Live calls use the same duration and bitrate in both directions. For other types, the count applies separately to each selected direction. Each size is per operation. The same bitrate, frame and mask assumptions apply. This plans one contact's reserve; other contacts' keys are not used.",
      "redCharge": "RED charging input power (W)",
      "blackCharge": "BLACK charging input power (W)",
      "chargeEff": "Illustrative charging efficiency (%)",
      "chargeResult": "Ideal time if both batteries charge in parallel",
      "chargeNote": "Constant average input power, separate charging sources, ideal empty-to-full calculation; excludes charging curves, heat, active device consumption and battery safety. No shared power connection assumed."
    },
    "pairing": {
      "title": "One phone, multiple trusted contacts",
      "intro": "If you have fifteen friends, you can meet and pair with each separately. A reserve assigned to one friend is never used to communicate with another. Each pairing has its own two directional secret reserves and separate authentication material.",
      "you": "You",
      "contact": "Contact",
      "local": "Local pairings",
      "independent": "Each line is an independent key relationship. Friends who want to communicate with each other need their own pairing.",
      "cableTitle": "RED → RED at the physical meeting",
      "cableIntro": "One option is a dedicated physical connection attached only to the RED domains of both devices for key transfer. Network computers have no access to that connection. Another option is physical delivery of matching, prepared removable media.",
      "steps": [
        [
          "Verify in person",
          "Both people verify the other's identity and device. A distinct user-initiated pairing mode opens on RED."
        ],
        [
          "Prepare secret material",
          "Pair-specific directional reserves and separate authentication material are allocated from sufficient secret material previously generated inside RED."
        ],
        [
          "Transfer RED to RED",
          "A candidate dedicated connector is attached only to RED. No BLACK connection; a dedicated optical link preserving electrical isolation is preferred. A copper cable alternative needs review of isolation, power and fault conditions."
        ],
        [
          "Complete pairing",
          "Both endpoints locally confirm the completed transfer is bound to the intended association; interrupted or uncertain transfers are not activated. Disconnect the link and disable the pairing port during normal operation."
        ]
      ],
      "note": "This is a candidate pairing architecture, not completed hardware or a protocol. A special connector alone does not provide security: bounded data handling, trusted origin, physical access, transfer integrity, consistent state and residual copy management require verification.",
      "visual": {
        "title": "Keys remain within the trusted domains.",
        "labels": [
          "On-device generation",
          "Matching secret reserves",
          "In-person meeting",
          "RED-only transfer",
          "Separate network domains"
        ],
        "caption": "Matching secret reserves are prepared for both directions. The proposed physical link belongs only to RED; BLACK does not participate in key transfer."
      }
    },
    "visual": {
      "caption": "One enclosure, two independent computers.",
      "assembled": "Assembled",
      "exploded": "Exploded view",
      "slider": "Assembly separation",
      "layers": [
        [
          "Front",
          "The touchscreen, camera, microphone and trusted user interface belong to RED."
        ],
        [
          "RED",
          "Plaintext, physical entropy module, secret keys, processor and independent power."
        ],
        [
          "Optical boundary",
          "Light carries data in two separate directions; no shared electrical data path."
        ],
        [
          "BLACK",
          "Network processor and independent power. Does not process plaintext conversation."
        ]
      ],
      "note": "Conceptual industrial design, not manufacturing drawings.",
      "scroll": "Explore the research",
      "touch": {
        "inside": "See inside",
        "outside": "Exterior",
        "screen": "Private communication",
        "ready": "Ready to connect",
        "contacts": "Contacts",
        "messages": "Messages",
        "keys": "Key reserve",
        "power": "Power",
        "emergency": "Emergency protection",
        "ports": "Physical interfaces",
        "items": [
          [
            "Touch surface",
            "Camera and sensitive input/output belong only to RED."
          ],
          [
            "Emergency protection button",
            "Guarded candidate control against accidental activation. Stopping communication, retiring reserves and verified secure erasure are distinct requirements."
          ],
          [
            "microSD / SIM",
            "RED key media and BLACK SIM slots are physically separate, accessible and designed to prevent confusion."
          ],
          [
            "Pairing connection",
            "Dedicated RED-only physical transfer interface; optical candidate. Independent charging paths."
          ]
        ],
        "note": "Conceptual illustration, not a true 3D CAD model or manufacturing schematic. Emergency secure erasure has not been validated."
      },
      "interfaces": {
        "title": "Every connection has a defined domain.",
        "intro": "Card, pairing and charging connections of the secret-key domain and the network domain must be physically separated.",
        "side": "Side view · conceptual layout",
        "labels": [
          "Touchscreen and camera",
          "Guarded emergency control",
          "RED microSD",
          "RED pairing",
          "BLACK SIM",
          "Independent RED / BLACK charging"
        ],
        "detail": "This layout illustrates architecture goals; connector types, dimensions and secure-erasure methods are not yet validated."
      }
    },
    "library": {
      "title": "Explore the research in depth",
      "intro": "After the main story, choose the topic you want to explore.",
      "cards": [
        [
          "Mathematics and whitepaper",
          "Shannon's theorem, authentication and engineering assumptions.",
          "whitepaper/"
        ],
        [
          "Security model",
          "Architecture, research goals and verification boundaries.",
          "research/en/"
        ],
        [
          "Provisioning and the future device",
          "Physical meetings, offline generation and smartphone vision.",
          "provisioning/en/"
        ],
        [
          "Technical records and sources",
          "Hardware, documented cases, sources and verification requirements.",
          "technical-register/"
        ]
      ],
      "open": "Explore"
    },
    "learning": {
      "endpointTitle": "One message, three observation points",
      "endpointIntro": "Choose where an adversary has access. See the difference between encrypted network data and plaintext inside a phone.",
      "locations": [
        "Sending endpoint",
        "Internet",
        "Receiving endpoint"
      ],
      "nodes": [
        "Sender",
        "Encrypted transport",
        "Receiver"
      ],
      "sample": "GO ",
      "visible": "Data accessible to the adversary",
      "views": [
        "GO ",
        "QDA",
        "GO "
      ],
      "outcomes": [
        "If the sender's plaintext-processing environment is fully compromised, the message can be read before encryption.",
        "A passive network observer sees only the example ciphertext. Correct OTP reveals no additional information about its content.",
        "If the recipient's plaintext-processing environment is fully compromised, the message can be read after decryption."
      ],
      "endpointTake": "The solution: design encryption and endpoint separation together.",
      "proofTitle": "Why is unlimited computation not enough?",
      "proofIntro": "Consider a fixed four-bit ciphertext. Let an adversary try all 16 keys. Every possible four-bit message appears exactly once.",
      "cipher": "Ciphertext",
      "message": "Possible message",
      "key": "Matching key",
      "proofResult": "16 keys, 16 different messages. The ciphertext makes no candidate more likely than before.",
      "proofNote": "Prior message probabilities remain unchanged; messages themselves need not be equally probable. This example assumes a fixed-length, independent, uniform OTP key.",
      "maskTitle": "The Wegman–Carter idea: mask the hash",
      "maskIntro": "Choose an authentication key a. In this small model, let hₐ(x)=a×x mod 17 for message x. For each message use a fresh independent mask r to form the tag t=(hₐ(x)+r) mod 17.",
      "maskSteps": [
        "Secret hash key",
        "Message / frame",
        "Hash result",
        "One-use secret mask",
        "Transmitted tag"
      ],
      "maskFirst": "First message",
      "maskSecond": "Second message",
      "maskModes": [
        "Use fresh masks",
        "Reuse the same mask"
      ],
      "maskObserve": "The adversary knows both messages and both tags.",
      "maskPossible": "Hash keys consistent with the observations",
      "maskConclusion": [
        "For every hash key, there is a compatible pair of masks. The two observations do not identify the hash key.",
        "Reusing a mask on two different messages cancels the mask in the tag difference. In this small model the hash key is uniquely determined."
      ],
      "maskNote": "This mod-17 teaching model is for fixed-length, single-symbol messages. A real Wegman–Carter design needs an appropriate hash family, independent mask reserves and a forgery bound accounting for verification attempts. The example values are public.",
      "advanced": "Mathematical detail: guessing a forged tag"
    },
    "story": {
      "title": "Surveillance is more than reading messages.",
      "intro": "Imagine a network observer starting with individual records and combining them. More capable analysis may draw more inferences, but cannot create certain knowledge of information that was never observed.",
      "stages": [
        "Observe",
        "Correlate",
        "Infer"
      ],
      "signals": [
        "Connection time",
        "Communication frequency",
        "Network addresses",
        "Transferred data size"
      ],
      "stagesText": [
        "Separate observations",
        "Possible communication patterns",
        "Possible behavioral profile"
      ],
      "explain": [
        "Even when encrypted content cannot be read, the timing and volume of communication may be observed.",
        "Multiple records may reveal patterns such as regular connection times. More data does not always mean a correct conclusion.",
        "Analysis can produce predictions about behavior. These are not certainties; the message content protected by correct OTP does not automatically become known."
      ],
      "boundary": "Two different security goals",
      "goals": [
        [
          "Content",
          "Perfect message secrecy against unlimited computation."
        ],
        [
          "Endpoint",
          "Physically separate plaintext and keys from the network computer."
        ]
      ],
      "note": "Conceptual surveillance model. Hiding traffic metadata is a separate research problem; no real personal data is used."
    },
    "reserveLesson": {
      "title": "A key is spent only once.",
      "intro": "Every pairing has separate sending and receiving reserves. In this small model there are 12 illustrative units in each direction. Before sending, we durably reserve three units; if uncertainty arises, we never use those units again.",
      "direction": "Communication direction",
      "directions": [
        "A → B",
        "B → A"
      ],
      "scenario": "Choose an event",
      "scenarios": [
        "Normal transmission",
        "Power interruption",
        "Restored old state"
      ],
      "steps": [
        "Ready",
        "Durable reservation",
        "Transmission / event",
        "Restart"
      ],
      "legend": [
        "Available",
        "Reserved",
        "Consumed",
        "Retired"
      ],
      "remaining": "Available units",
      "cursor": "Durable progress marker",
      "anchor": "Independent verified progress",
      "other": "Other direction's reserve",
      "prev": "Previous step",
      "next": "Next step",
      "status": [
        "Ready for a new transmission.",
        "Three units are durably reserved before transmission.",
        "Transmission completed; these units will never be used again.",
        "After restart, continue at the next safe range.",
        "The transmission outcome is uncertain after power loss. Retire the reserved units.",
        "After restart, never return to the retired range.",
        "An old record was restored: the record is behind the independent progress marker.",
        "Mismatch detected. Communication with this reserve is stopped."
      ],
      "stopped": "Use suspended",
      "note": "This is a state-management model; it assumes durable records and a trustworthy independent rollback-detection mechanism. These mechanisms require hardware design and interruption tests. Retiring material does not imply physical erasure."
    },
    "detail": {
      "xor": "Explore bit encryption and the mathematical proof",
      "reserve": "Key management during interruptions",
      "budget": "Calculate communication and key capacity",
      "mask": "Explore authentication mathematics",
      "summary": "Confidentiality, authentication and physical separation work together."
    },
    "generation": {
      "title": "One button. Physical randomness.",
      "intro": "The proposed generation chain takes place inside the device. The user starts generation; the technical operations stay within RED.",
      "stages": [
        [
          "Physical source",
          "Electronic noise or quantum events"
        ],
        [
          "Health tests",
          "Continuous monitoring of raw samples"
        ],
        [
          "Mathematical extraction",
          "Bounded output from sufficient entropy"
        ],
        [
          "RED microSD",
          "Local, not yet shared reserve"
        ]
      ],
      "button": "Simulate generation",
      "fault": "Show source failure",
      "reset": "Reset simulation",
      "states": [
        "Ready to start",
        "Illustrative generation complete; not paired yet.",
        "Source error: generation stopped. No new material approved.",
        "Storage error: no new reserve approved. Uncertain material is not reallocated."
      ],
      "note": "This is an interface simulation. It generates no real keys. Reset only restarts the illustration; a real device must revalidate the source and reserve after a fault.",
      "calc": "Calculate key generation time",
      "capacity": "Material to generate (GB)",
      "rate": "Net post-extraction rate (Mbit/s, assumed)",
      "write": "microSD write rate (MB/s, assumed)",
      "link": "Physical transfer rate (Mbit/s, assumed)",
      "results": [
        "Physical generation",
        "Local microSD write",
        "Physical copy (ideal link)",
        "Total sequential time"
      ],
      "hours": "hours",
      "minutes": "min",
      "days": "days",
      "calcNote": "Decimal GB. Net output is an assumed post-extraction rate, not a raw sampling rate. Sequential model adds generation and writing; destination write and protocol costs are excluded from the copy. Not measured performance.",
      "deep": "Explore the mathematics of randomness",
      "principles": [
        "Physical entropy",
        "No deterministic key expansion",
        "No network dependency",
        "Stop on failure"
      ],
      "screenTitle": "Key reserve",
      "screenSub": "On-device generation",
      "screenStates": [
        "Ready",
        "Local reserve ready",
        "Source error",
        "Storage error"
      ],
      "screenNotes": [
        "Start with one touch.",
        "Physical pairing is required to share.",
        "New key generation suspended.",
        "Written material was not activated."
      ],
      "faultDetail": "Explore failure scenarios",
      "storageFault": "Show storage failure",
      "idle": "Waiting",
      "done": "Illustrative step complete",
      "blocked": "Stopped"
    },
    "daily": {
      "title": "A separate secret reserve for every contact.",
      "intro": "On the proposed device, select a contact to send a message or start a call. The interface checks the two directional reserves of that pairing. One contact's reserve cannot be transferred to another.",
      "features": [
        [
          "Voice call",
          "First prototype target"
        ],
        [
          "Video call",
          "Future target"
        ],
        [
          "Messages and recordings",
          "Future target"
        ],
        [
          "Photos, video and files",
          "Future target"
        ]
      ],
      "open": "Explore the example device interface",
      "contacts": "Pairings",
      "names": [
        "Deniz",
        "Ece",
        "Mert"
      ],
      "out": "Send",
      "in": "Receive",
      "actions": [
        "Send one short message",
        "10 min voice call",
        "Send a 5 MB file",
        "Receive a 5 MB file"
      ],
      "actionNames": [
        "Short message",
        "Voice call",
        "File transmission",
        "File reception"
      ],
      "status": [
        "Choose a contact and an example operation.",
        "Illustrative operation deducted from the reserve.",
        "Insufficient reserve. Operation did not start; no other contact's keys were used."
      ],
      "reset": "Reset example",
      "note": "Fictional contacts and illustrative reserves. No real communication. Assumes 500-byte messages, 16 kbps voice per direction, 20 ms frames, 128-bit masks and 4096-byte chunks; excludes protocol overhead. Send and receive reserves must match corresponding copies on the peer device. Replenishment requires physical pairing.",
      "detail": "Follow a frame across the network",
      "low": "Low reserve",
      "ready": "Paired",
      "used": "Last operation cost",
      "none": "No operation yet"
    }
  }
};
