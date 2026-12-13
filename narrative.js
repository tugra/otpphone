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
    "eyebrow": "BAĞIMSIZ MÜHENDİSLİK PROJESİ · ARAŞTIRMA AŞAMASI",
    "hero": "Dinlenmeye karşı tasarlanan telefon",
    "lead": "otpphone, özel görüşmeler için geliştirilen bir telefon konsepti. Doğru kullanılan tek kullanımlık anahtarlarla şifreli konuşmayı süper bilgisayarlar ve kuantum bilgisayarlar bile çözemez. Casus yazılım riskini azaltmak için ses ve gizli anahtarlar, internete bağlanan donanımdan fiziksel olarak ayrılır.",
    "start": "Nasıl çalıştığını gör",
    "expert": "Araştırmayı incele",
    "concept": "Cihaz konsepti · henüz üretilmedi",
    "chapters": [
      {
        "n": "01",
        "id": "why",
        "label": "NEDEN",
        "title": "Dijital gözetim ve yapay zeka",
        "paragraphs": [
          "George Orwell'in 1984'ü, her an gözetlenebileceğini bilen insanların düşüncelerini ve konuşmalarını nasıl sınırladığını anlatır. Edward Snowden'ın 2013'teki ifşaatları, devletlerin gözetim programlarını dünya gündemine taşıdı. ABD Mahremiyet ve Sivil Özgürlükler Denetim Kurulu (PCLOB), toplu telefon kayıtlarını ve diğer gözetim yetkilerini inceledi. Bir telefon görüşmesinin [[metadata]] bilgileri bile insanların ilişkilerini ve alışkanlıklarını ortaya çıkarabilir.",
          "En etkili saldırı yöntemleri yıllarca gizli kalabilir. EternalBlue 2017'de kamuoyunun gündemine geldi ve Microsoft'un yama yayımlamasından sonra WannaCry saldırısında kullanıldı. Citizen Lab 2021'de iMessage üzerinden casus yazılım bulaştırmak için kullanılan FORCEDENTRY adlı [[zero-click]] saldırısını belgeledi. Bir [[zero-day]], kamuoyu haberdar olmadan çok önce istismar edilebilir. Ağa bağlı cihazlara bağımlı olduğumuz sürece keşfedilmemiş güvenlik açıklarını da hesaba katmamız gerekir.",
          "Yapay zeka, kriptanalizde yeni olanaklar yaratıyor. Anthropic Temmuz 2026'da HAWK imza adayı ve AES'in azaltılmış turlu sürümü üzerinde ilerleme bildirdi. Kasım sonundaki araştırması, [[pqc]] yöntemlerinin dayandığı kafes varsayımlarını ele aldı. Birleşik Krallık NCSC, 1 Aralık'taki değerlendirmesinde mevcut ML-KEM ve ML-DSA standartlarına duyduğu güveni korudu. Gelecekteki matematiksel keşifler, finans sistemlerinin ve özel iletişimin dayandığı güvenlik varsayımlarını değiştirebilir.",
          "2 Aralık 2026'da NSA, ileri düzey yapay zeka şirketlerinin kullanımda olan bazı kriptografik sistemleri etkileyen keşiflerini ABD hükümetine bildirdiğini açıkladı. Ulusal güvenlik sistemlerinde kuantum sonrası kriptografiye geçişin hızlandırılmasını istedi. Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI ve Oracle ortak açıklamayla NIST standartlarına daha hızlı geçişi destekledi. Matematiksel keşiflerin hızı artık devletlerin ve teknoloji sektörünün somut gündeminde. Özel iletişim, birbirini izleyen hesaplama teknolojisi nesilleri boyunca güvenliğini nasıl koruyabilir?",
          "METR, yapay zeka ajanlarının tamamlayabildiği görevlerin süresini ve karmaşıklığını takip ediyor. International AI Safety Report 2026, gelişen siber yetenekleri ve gelecekte insan kontrolünün kaybına ilişkin farklı bilimsel değerlendirmeleri bir araya getiriyor. Dario Amodei'nin denemeleri ve Future of Life Institute'un 2023 tarihli açık mektubu da bu teknolojinin sonuçlarına dikkat çekiyor. Laboratuvarlar, şirketler ve devletler arasındaki rekabetin hızlandırdığı buluşları kim kontrol edecek?",
          "Gelecekte bir [[asi]], devlet veya araştırma laboratuvarının çok daha verimli bir matematiksel algoritma keşfettiğini düşün. Böyle bir buluş stratejik üstünlük sağlamak için gizli tutulabilir. Henüz çözülmemiş [[pnp]] problemi hesaplamaya ilişkin temel sorulardan biri; bu problem çözülmeden de belirli bir kriptografik varsayım geçersiz hale gelebilir. Özel iletişimimizin temeli, saldırganın hesaplama gücü sınırsız hale gelse bile geçerliliğini koruyabilmelidir."
        ]
      },
      {
        "n": "02",
        "id": "endpoint",
        "label": "UÇ NOKTA GÜVENLİĞİ",
        "title": "Uç nokta güvenliği",
        "paragraphs": [
          "Alice, Bob'u aradığında telefonu sesini kaydeder, şifreler ve ağ üzerinden gönderir. Bob'un telefonu şifreyi çözer ve sesi çalar. [[e2ee]] aktarım sırasında içeriği korur. İki cihaz da [[plaintext]] işlediği için [[endpoint]] aynı derecede önemlidir. Eve ağdaki iletişimi dinleyen pasif gözlemcidir; Mallory ise iletileri değiştirebilen, engelleyebilen veya yeniden gönderebilen aktif saldırgandır.",
          "Android, iOS, Windows, macOS ve Linux değerli güvenlik mekanizmaları sunar. Signal, SimpleX, Session, Threema, Element, Briar ve Delta Chat şifreli iletişim sunar; Qubes OS güvenlik alanlarını birbirinden ayırır; Tails ve Tor Browser mahremiyeti ve anonimliği güçlendirir. Bu yaklaşımların tümü, okunabilir veriyi işleyen bileşenlerin güvenilirliğine dayanır. O ortamı kontrol eden bir saldırgan konuşmayı kaynağında ele geçirebilir. GrapheneOS, desteklenen cihazlarda istismar azaltma mekanizmaları, uygulama izolasyonu ve donanım destekli korumalarla Android'i güçlendirir.",
          "Ele geçirilmiş bir mikrofon, firmware bileşeni veya ayrıcalıklı süreç, konuşmayı henüz şifrelenmeden kaydedebilir. Güncellemeler ve bölümlendirme bilinen saldırılara karşı maruziyeti azaltır. [[airgap]] ilkesinden esinlenen fiziksel ayrım, hassas donanımın doğrudan ağ erişimini ortadan kaldırmanın bir yoludur.",
          "Konuşmanın yapıldığı fiziksel ortam da önemlidir. Yakındaki telefonlar, saatler, bilgisayarlar ve mikrofonlar sesi kaydedebilir. Ele geçirilmiş, enerjisi bulunan bir cihaz çevrimdışıyken kayıt yapıp yeniden bağlantı kurduğunda aktarabilir. Faraday çantaları radyo sinyallerini hedefler; akustik gizlilik için kayıt yapabilen gereksiz cihazları ortamdan uzak tutmak gibi ayrı önlemler gerekir.",
          "otpphone bu ilkeyi kendi işlemcisi, güç kaynağı, ses arayüzleri ve gizli depolaması olan, elektriksel olarak yalıtılmış RED alanıyla uyguluyor. BLACK ağ iletişimini üstleniyor. İki ayrı tek yönlü optik bağlantı, alanlar arasında doğrulamalı şifreli çerçeveleri taşıyor. Alıcı RED, açık veriyi üretmeden önce çerçevenin biçimini, sıra bilgisini ve Wegman–Carter doğrulama etiketini kontrol ediyor. Bu mimari ağ bilgisayarının hassas işlemlere erişimini ciddi ölçüde sınırlandırmak için tasarlandı. Veri ayrıştırıcı, firmware ve fiziksel sınır mühendislik doğrulamasının temel hedefleri."
        ]
      },
      {
        "n": "03",
        "id": "math",
        "label": "ONE-TIME PAD",
        "title": "One-time pad ile mükemmel gizlilik",
        "paragraphs": [
          "Claude Shannon 1949'da mükemmel gizlilik olarak bilinen matematiksel özelliği biçimsel olarak ortaya koydu. Doğru kullanılan [[otp]], [[its]] sağlar: anahtar koşulları sağlandığında sabit uzunluktaki şifreli mesaj, sınırsız hesaplama gücüne sahip saldırgana bile içeriği hakkında sıfır ek bilgi verir.",
          "Bilgisayarsız deneyelim. Bir alfabe seçip her karaktere sıfırdan başlayan bir sayı ver. Her mesaj sayısına karşılık gelen gizli anahtar sayısını ekle; alfabenin sonunda başa dön. Alıcı aynı anahtar sayılarını çıkarır.",
          "Her eşit uzunluktaki mesaj için onu üreten tam bir anahtar vardır. Anahtar eşit olasılıklı rastgele, mesajdan bağımsız, gizli ve tek kullanımlıysa gözlenen şifreli metnin olasılığı her olası mesaj için aynıdır. Saldırgan gerçek mesaj hakkında ek bilgi edinmez.",
          "otpphone'un amacı bu matematiksel özelliği donanıma taşımak. Çevrimdışı anahtar üretimi, güvenli eşleştirme, bilgi teorik mesaj doğrulama ve fiziksel ayrım, önerilen cihazın mühendislik temelini oluşturuyor."
        ]
      },
      {
        "n": "04",
        "id": "authentication",
        "label": "MESAJ DOĞRULAMA",
        "title": "Mesaj doğrulama",
        "paragraphs": [
          "Alice'in şifreli mesajını ele geçiren Mallory, verinin bir kısmını değiştirirse Bob'un çözdüğü mesaj da değişebilir. Bob'un mesajın Alice'ten geldiğini ve değiştirilmediğini kontrol edebilmesi gerekir. Bunun için gizliliğe ek olarak mesaj doğrulaması kullanılır.",
          "Wegman–Carter yaklaşımı bunun için ayrı gizli doğrulama malzemesi kullanır. Gönderici mesajdan ve gizli malzemeden bir etiket üretir. Alıcı aynı kontrolü yapar; uyuşmayan veriyi kabul etmez.",
          "Wegman–Carter doğrulaması, mesajdan hesaplanan etiketi yeni bir gizli maskeyle korur. Çerçeveyi değiştiren saldırganın geçerli bir etiket de üretmesi gerekir. Kullanılan hash ailesi, etiket uzunluğu ve izin verilen doğrulama denemeleri sahtecilik olasılığının üst sınırını belirler."
        ]
      },
      {
        "n": "05",
        "id": "device",
        "label": "DONANIM MİMARİSİ",
        "title": "RED ve BLACK donanım alanları",
        "paragraphs": [
          "Önerilen cihazın RED alanında ağ arayüzü ve kablosuz iletişim donanımı bulunmaz. İnternet bağlantısı BLACK alanına aittir. İki alan arasındaki veri geçişi, belirlenmiş optik arayüzlerle sınırlandırılır.",
          "RED mikrofonu, kablolu ses çıkışını, ekranı ve gizli anahtar depolamasını yönetir. Kamera, ileride görüntülü iletişim araştırılırsa RED'e ait olacaktır. RED ve BLACK kendi işlemcilerine, belleklerine ve güç kaynaklarına sahiptir.",
          "Her yön için ayrı bir optik verici ve alıcı kullanarak iki bilgisayar arasındaki elektriksel ayrımı koruyoruz. RED veriyi şifreler ve doğrulama etiketi ekler. BLACK ortaya çıkan okunamayan çerçeveyi taşır. Karşıdaki RED çerçevenin biçimini, boyutunu, sıra bilgisini ve doğrulama etiketini kontrol ettikten sonra sesi çözer. Normal iletişim sırasında tasarlanan tek veri yolları bu dar kapsamlı optik arayüzlerdir."
        ]
      },
      {
        "n": "06",
        "id": "keys",
        "label": "ANAHTARLARIN YAŞAM DÖNGÜSÜ",
        "title": "Çevrimdışı anahtar üretimi ve eşleştirme",
        "paragraphs": [
          "Hedeflenen kullanımda Alice bir düğmeye basar; RED içindeki fiziksel rastgelelik modülü anahtar materyalini çevrimdışı üretip kendi microSD kartına yazar. Bu işlemin ayrı bir bilgisayar gerektirmemesi amaçlanır.",
          "Fiziksel kaynak yeterli gizli entropi sağlamalıdır. Kaynak sağlık testleri ve uygun matematiksel çıkarım uygulanır; kısa bir tohumdan uzun anahtar türetilmez. Kaynak arızasında üretim durur, hesaplamalı şifrelemeye geçilmez.",
          "Alice ve Bob yüz yüze buluşup eşleşmelerine özel iki yönlü rezervleri ve ayrı doğrulama materyalini RED bağlantısıyla paylaşır. Her yön için ayrılan gizli bitler yalnızca bir kez kullanılır."
        ]
      },
      {
        "n": "07",
        "id": "call",
        "label": "BİR GÖRÜŞMENİN YOLCULUĞU",
        "title": "Özel iletişim ve anahtar tüketimi",
        "paragraphs": [
          "Alice ve Bob güvenli eşleştirmeden sonra farklı yerlere gider. Alice konuştuğunda kendi RED alanı ses verisini kodlar, yeni anahtar bitleriyle şifreler ve doğrulama etiketi ekler.",
          "Alice'in BLACK bilgisayarı çerçeveyi ağ üzerinden Bob'un BLACK bilgisayarına taşır. Bob'un RED alanı çerçeveyi kontrol eder, ilgili anahtarla çözer ve sesi kablolu kulaklığa verir. Bob'dan Alice'e giden iletişim ayrı rezerv kullanır.",
          "Ağ taşıyıcısının güvenilir olmasını gerektirmeyen bir iletişim mimarisi kurmak istiyoruz. Bunun pratik karşılığı sonlu gizli rezervleri dikkatle yönetmek ve güvenilen donanımı korumaktır.",
          "Sesli görüşme ilk donanım hedefi. Görüntülü arama, yazılı mesaj, ses kaydı, fotoğraf, video ve dosya aktarımı aynı OTP ilkesini kullanabilir; bunlar sonraki arayüz, depolama ve performans hedefleridir."
        ]
      },
      {
        "n": "08",
        "id": "research",
        "label": "ARAŞTIRMA",
        "title": "Bilimsel ve teknik araştırma",
        "paragraphs": [
          "otpphone araştırma ve tasarım aşamasındadır. Matematiksel sonuçları bir iletişim cihazına taşımak için anahtar üretimi, fiziksel ayrım ve mesaj doğrulama birlikte geliştirilir.",
          "Doğrulama programımız güvenilen donanımı, anahtar yaşam döngüsünü, firmware'i, veri ayrıştırıcıyı, bileşenlerin kaynağını, fiziksel ve elektromanyetik sızıntıları ve trafik meta verisini kapsıyor. Altı fiziksel doğrulama alanı, önerilen mimarinin değerlendirilmesi için gerekli deneysel kanıtları tanımlıyor.",
          "Araştırma merkezi, matematiksel ispatları, bileşen seçeneklerini, protokol tasarımını, risklere karşı mühendislik önlemlerini ve hangi deneylerin yapılması gerektiğini bir araya getirir."
        ]
      }
    ],
    "endpointLabels": [
      "Alice'in telefonu",
      "Ağ",
      "Bob'un telefonu",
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
      "key": "Eğitim anahtarı",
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
      "privacy": "Hesaplama tarayıcıda yapılır. Gerçek gizli anahtarlarını girme.",
      "inputRow": "Girdi",
      "keyRow": "Anahtar",
      "outputRow": "Sonuç",
      "prior": "Aynı şifreli metnin iki farklı mesajla uyumlu olduğunu gör. Önceden hangi mesajın daha olası olduğuna ilişkin bilgin değişmez; şifreli metin yeni bilgi sağlamaz.",
      "bitTitle": "Bilgisayarda aynı fikir: XOR",
      "bitText": "İkili sistemde alfabe sadece 0 ve 1'dir. Mod 2 toplama XOR ile aynıdır. Aynı anahtarı XOR işlemiyle ikinci kez uygulamak mesajı geri getirir. Gerçek iletişimde her mesaj biti için yeni bir gizli bit gerekir. Bu yüzden gerçek cihazda harf alfabesi yerine dijital bitlerle çalışıyoruz.",
      "cipherInput": "Şifreli mesaj",
      "lengthHelp": "Mesajın uzunluğu değişince eğitim anahtarı ve alternatif mesaj da uyarlanır. İkisini de düzenleyebilirsin."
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
        "176 kayıtlı teknik araştırma dizini",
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
      "intro": "Üretim MAC'i değil, özellikle küçük seçilmiş bir eğitim modeli: 17 değer, gizli a ve b, t = (a × x + b) mod 17 etiketi. a ve b bağımsız ve eşit olasılıkla seçilir. Saldırgan x = 5, t = 8 geçerli çiftini görür ve x değerini 9 ile değiştirmek ister.",
      "guess": "Saldırganın tahmin ettiği etiket",
      "pairs": "Gözlemle uyumlu gizli anahtar çiftleri",
      "match": "Tahmini kabul eden çift",
      "prob": "Eğitim modelinde tek tahmin",
      "explain": "17 olası gizli çiftin her biri eşit olasılıklıdır. Hangi etiket seçilirse seçilsin yalnızca bir çift kabul eder. Bütün çiftleri hesaplamak saldırgana hangisinin kullanıldığını söylemez.",
      "detail": "1/17 sonucu yalnızca tek gözlemli bu afin modele aittir. Gerçek Wegman–Carter yapısı uygun bir hash ailesi, bağımsız maskeler ve tüm doğrulama denemeleri için bir sınır gerektirir.",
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
      "explain": "Adil ve bağımsız zarların 36 eşit olasılıklı sonucu vardır. İlk 32 sonuç beş uniform bit üretir; kalan dört sonuç atılır.",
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
      "note": "Ondalık GB/MB; sürekli iki yönlü ses, bayta yuvarlanmış yük. Hash anahtarı hazırlığı, dolgu, kayıp rezervler ve protokol ekleri hariçtir."
    },
    "journey": {
      "title": "Bir çerçeveyi iki cihaz arasında takip et",
      "intro": "Alice'in sesini temsil eden dört bit, RED alanında şifrelenir. Bob'a ulaşan çerçeveyi adım adım takip et; Mallory çerçeveyi değiştirdiğinde veya tekrar gönderdiğinde ne olduğunu gör.",
      "modes": [
        "Normal iletim",
        "Değiştirilmiş çerçeve",
        "Tekrar gönderilen çerçeve"
      ],
      "steps": [
        "Alice · RED",
        "Alice · BLACK",
        "İnternet",
        "Bob · BLACK",
        "Bob · RED"
      ],
      "details": [
        "Ses örneği ve yeni gizli bitler Alice'in RED alanındadır. Şifreli veri ve etiket burada hesaplanır.",
        "Işık üzerinden taşınan çerçeve, BLACK'in okuyabileceği açık ses veya anahtar içermez.",
        "Eve ağdaki şifreli çerçeveyi gözlemleyebilir. Mallory çerçeveyi değiştirebilir, geciktirebilir veya tekrar gönderebilir.",
        "Bob'un BLACK bilgisayarı aldığı çerçeveyi RED'e iletir. Gelen veri güvenilmez kabul edilir.",
        "RED çerçeveyi biçim, etiket ve tekrar açısından kontrol eder; yalnızca başarılı olursa ses örneğini geri elde eder."
      ],
      "normal": "Ağ orijinal çerçeveyi taşıyor.",
      "tamper": "Mallory şifreli verinin bir bitini değiştiriyor; orijinal etiket korunuyor.",
      "replay": "Mallory daha önce kabul edilmiş aynı çerçeveyi yeniden gönderiyor.",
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
      "note": "Yalnızca eğitim gösterimi: dört bitlik XOR, mod 257 etiket ve sayaç kontrolü. 257 ve örnek etiket, üretim güvenlik parametresi değildir."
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
      "note": "Kapasite kişi ve yönlere eşit bölünür; GB/MB ondalıktır. Doğrulama maskeleri dahil, hash anahtarı kurulumu, onay trafiği, dolgu ve diğer protokol ekleri hariçtir. Sıfır bit maske, yalnızca şifreleme maliyetini gösterir.",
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
      "outgoing": "Alice → Bob tüketimi",
      "incoming": "Bob → Alice tüketimi",
      "outRemaining": "Alice → Bob kalan",
      "inRemaining": "Bob → Alice kalan",
      "mixedNote": "Canlı aramalar her iki yönde aynı süre ve bit hızıyla hesaplanır. Diğer türlerde adet her seçili yön için ayrı ayrı uygulanır. Her satırdaki boyut bir işlem içindir. Aynı bit hızı, çerçeve ve maske varsayımları geçerlidir. Bu plan bir kişinin rezervini hesaplar; diğer kişilerin anahtarları kullanılmaz.",
      "redCharge": "RED giriş şarj gücü (W)",
      "blackCharge": "BLACK giriş şarj gücü (W)",
      "chargeEff": "Örnek şarj verimi (%)",
      "chargeResult": "İki pil paralel şarj edilirse ideal süre",
      "chargeNote": "Sabit ortalama giriş gücü, ayrı şarj kaynakları, boş pilden tam doluma ideal hesap; şarj eğrisi, ısı, cihaz çalışırken tüketim ve batarya güvenliği hariç. Ortak güç bağlantısı varsayılmaz.",
      "help": {
        "mode": "İletişim türü, hangi verinin ve yönlerin anahtar tükettiğini belirler.",
        "gb": "Kartın toplam kapasitesi. 1 GB = 1 milyar bayt.",
        "peers": "Her kişiyle ayrı anahtar paylaşılır. Kullanılabilir kapasite kişilere eşit bölünür.",
        "reserve": "Dosya sistemi ve diğer ihtiyaçlar için anahtara ayrılmayan yüzde.",
        "audio": "Bir saniyelik sıkıştırılmış sesin bit miktarı. 16 kbps = saniyede 16.000 bit, yani 2.000 bayt. Daha yüksek hız genellikle daha çok veri ve anahtar tüketir. Canlı aramada her yön ayrı hesaplanır.",
        "video": "Sese eklenen görüntü verisi. 1.000 kbps = saniyede 125.000 bayt görüntü; kalite kodeğe ve sahneye bağlıdır.",
        "minutes": "Bir arama veya kaydın dakika cinsinden süresi.",
        "mb": "Tek fotoğraf, video veya dosyanın boyutu. 1 MB = 1 milyon bayt.",
        "textBytes": "Mesajın UTF-8 kodlamasındaki bayt sayısı. Bir harf birden fazla bayt olabilir.",
        "count": "Belirtilen boyut veya süredeki işlemin kaç defa yapıldığı.",
        "frame": "Canlı verinin çerçevelere ayrılma aralığı. 20 ms = saniyede 50 çerçeve.",
        "tag": "Her çerçeve veya parçanın doğrulama etiketi için harcanan gizli maske. 128 bit = 16 bayt. Sıfır yalnız şifreleme maliyetini gösterir.",
        "chunk": "Birlikte doğrulanan dosya veya mesaj parçasının bayt boyutu. Küçük parçalar daha çok etiket gerektirir.",
        "linkMbps": "Fiziksel bağlantıda saniyede aktarılan milyon bit. 10 Mbps = 1,25 MB/s.",
        "entropyMbps": "Fiziksel kaynaktan çıkarım sonrası net gizli bit hızı, ham örnekleme hızı değil.",
        "redWh": "RED pilinin enerjisi. 15 Wh, ideal olarak 1 W yükü 15 saat besler.",
        "blackWh": "BLACK pilinin enerjisi. 15 Wh, ideal olarak 1 W yükü 15 saat besler.",
        "redW": "RED'in ortalama güç tüketimi.",
        "blackW": "BLACK'in ortalama güç tüketimi.",
        "eff": "Kullanılabilir enerjiye dönüşen yüzde.",
        "powerReserve": "Pilin kullanılmadan bırakılan yüzdesi.",
        "redCharge": "RED pilinin ortalama giriş şarj gücü.",
        "blackCharge": "BLACK pilinin ortalama giriş şarj gücü.",
        "chargeEff": "Giriş enerjisinin pilde depolanan yüzdesi.",
        "genGb": "Üretilecek yerel gizli materyalin ondalık GB cinsinden miktarı.",
        "genRate": "Çıkarım sonrasında saniyede elde edilen milyon gizli bit. Ham kaynak hızı değildir.",
        "genWrite": "microSD karta saniyede yazılabilen milyon bayt.",
        "genLink": "Fiziksel bağlantı üzerinden saniyede aktarılan milyon bit."
      },
      "info": "Açıklama",
      "close": "Kapat"
    },
    "pairing": {
      "title": "Kişi bazında fiziksel eşleştirme",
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
      "note": "Aktarım bütünlüğü, iki cihazda tutarlı durum ve artık kopyaların yönetimi eşleştirme protokolünün gereksinimleridir.",
      "visual": {
        "title": "RED alanları arasında anahtar aktarımı",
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
      "caption": "RED ve BLACK donanım alanları",
      "assembled": "Birleştirilmiş",
      "exploded": "Katmanlarına ayrılmış",
      "slider": "Montajın ayrılma düzeyi",
      "layers": [
        [
          "Ön panel",
          "Dokunmatik ekran, mikrofon ve güvenilen kontroller RED'e aittir; kamera gelecekte değerlendirilecek bir seçenek."
        ],
        [
          "RED",
          "Çevrimdışı bilgisayar sesi, gizli anahtarları ve fiziksel rastgeleliği işler; kendi güç kaynağı vardır."
        ],
        [
          "Optik sınır",
          "İki ayrı ışıklı veri yolu alanları bağlar; ortak elektriksel veri yolu yoktur."
        ],
        [
          "BLACK",
          "Ağ bilgisayarı şifreli çerçeveleri taşır ve kendi güç kaynağına sahiptir. Açık konuşmayı işlemesi öngörülmez."
        ]
      ],
      "note": "",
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
            "Korumalı acil koruma düğmesi iletişimi durdurmayı, rezervleri iptal etmeyi ve anahtar medyasının doğrulanabilir imhasını hedefler. Fiziksel imha dahil seçenekler araştırılmalı; tüm yerel anahtar kopyalarının geri getirilemezliği ve kullanıcı güvenliği doğrulanmalıdır."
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
        "note": ""
      },
      "interfaces": {
        "title": "Fiziksel bağlantılar ve kart yuvaları",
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
        "detail": ""
      },
      "rotation": "Cihazı döndür"
    },
    "library": {
      "title": "Araştırma belgeleri ve teknik kayıtlar",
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
      "endpointIntro": "Alice mesajı şifreler, Bob paylaşılan anahtarla açar. Eve ağ üzerinden taşınan şifreli veriyi gözlemler. Üç erişim noktasını karşılaştır.",
      "locations": [
        "Alice'in uç noktası",
        "İnternet",
        "Bob'un uç noktası"
      ],
      "nodes": [
        "Alice",
        "Şifreli taşıma",
        "Bob"
      ],
      "sample": "GEL",
      "visible": "Saldırganın erişebildiği veri",
      "views": [
        "GEL",
        "Şifreli veri",
        "GEL"
      ],
      "outcomes": [
        "Göndericinin açık veriyi işleyen ortamı tamamen ele geçirilirse mesaj şifrelenmeden önce okunabilir.",
        "Eve şifreli veriyi ve gözlemlenebilir trafik bilgilerini görür.",
        "Alıcının açık veriyi işleyen ortamı tamamen ele geçirilirse mesaj çözüldükten sonra okunabilir."
      ],
      "endpointTake": "Çözüm: şifreleme ile uç nokta ayrımını birlikte tasarlamak.",
      "proofTitle": "Sınırsız hesaplama neden yetmiyor?",
      "proofIntro": "Dört bitlik sabit bir şifreli metin düşün. Eve bütün 16 anahtarı denesin. Her olası dört bitlik mesaj tam bir kez ortaya çıkar.",
      "cipher": "Şifreli metin",
      "message": "Olası mesaj",
      "key": "Onu üreten anahtar",
      "proofResult": "16 anahtar, 16 farklı mesaj. Şifreli veri hiçbir adayı diğerlerinden daha olası yapmaz.",
      "proofNote": "Önceden bilinen mesaj olasılıkları değişmez; adayların kendiliğinden eşit olasılıklı olması gerekmez. Örnek sabit uzunluklu, bağımsız ve uniform OTP anahtarı varsayar.",
      "maskTitle": "Wegman–Carter fikri: hash sonucunu gizle",
      "maskIntro": "Yalnızca eğitim modeli: tüm olasılıkları ekranda gösterebilmek için küçük bir asal sayı olan 17'yi seçiyoruz. Değerler 0–16 arasındadır; mod 17, 17'ye bölündüğünde kalan sayıdır. hₐ(x)=a×x mod 17, etiket t=(hₐ(x)+r) mod 17.",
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
      "maskPossible": "Gözlemle uyumlu gizli hash anahtarları",
      "maskConclusion": [
        "17 adayın tamamı mümkün. Bu küçük eğitim modelinde değiştirilmiş mesaj için tek bir sahte etiket tahmini 1/17 (yaklaşık %5,88) olasılıkla başarılı olur. Bu, ne şifre çözme olasılığıdır ne de otpphone'un güvenliğine ilişkin bir tahmindir.",
        "Maske tekrarlandığında etiket farkı maskeyi ortadan kaldırır. 17 adaydan yalnızca biri kalır; saldırgan hash anahtarını öğrenir."
      ],
      "maskNote": "Mod 17 deneyi sabit uzunluklu, tek sembollü mesajları örnekler; gerçek etiket boyutlarını göstermez. Gerçek sahtecilik sınırını hash ailesi, bağımsız maskeler ve toplam doğrulama denemeleri belirler.",
      "advanced": "Matematiksel ayrıntı: bir sahte etiket tahmini",
      "authPlain": "Bob, gizli doğrulama bilgisiyle beklenen etiketi hesaplar. Bu etiketi mesaja ait gizli bir kontrol kodu gibi düşünebilirsin. Mallory mesajı değiştirirse sahte etiketin de bu kontrolden geçmesi gerekir. Aşağıdaki deneylerde kullanılan 17, matematiği kolayca göstermek için seçilmiş küçük bir eğitim örneğidir; otpphone'un güvenlik parametresi veya ölçülmüş güvenlik sonucu değildir.",
      "authToy": "Yalnızca eğitim modeli",
      "authIdeal": "İdeal 128 bitlik etiket örneği",
      "authScale": "Doğru 128 bitlik etiket eşit olasılıklı ve tahmin edilemez ise 2¹²⁸ olası etiket vardır. Tek bir kör tahminin başarı olasılığı 1/2¹²⁸ ≈ 2,94 × 10⁻³⁹ olur. Varsayımsal olarak 13,8 milyar yıl boyunca saniyede bir trilyon bağımsız tahmin yapılsa bile en az bir başarı olasılığı yaklaşık 780 milyonda bir olur.",
      "authCaveat": "128 bitlik örnek, otpphone için kesinleşmiş bir parametre veya Wegman–Carter yönteminin genel sahtecilik garantisi değildir. Gerçek sınır hash ailesine, mesaj kodlamasına, bağımsız gizli maskelere, izin verilen deneme sayısına ve uygulamaya bağlıdır. Bu seçimler ve doğrulamaları araştırma aşamasındadır."
    },
    "story": {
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
      ]
    },
    "reserveLesson": {
      "title": "Anahtar rezervasyonu ve kesinti yönetimi",
      "intro": "Her eşleşmede gönderme ve alma için ayrı rezervler bulunur. Aşağıdaki küçük modelde her yönde 12 örnek birim var. Gönderimden önce üç birimi kalıcı olarak ayırıyoruz; belirsizlik oluşursa o birimleri yeniden kullanmıyoruz.",
      "direction": "İletişim yönü",
      "directions": [
        "Alice → Bob",
        "Bob → Alice"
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
      "note": "Güvenilir kalıcı kayıt ve bağımsız geri alma algılama mekanizması gerekir. Rezervi iptal etmek fiziksel silme anlamına gelmez."
    },
    "detail": {
      "xor": "Bitlerle şifrelemeyi ve matematiksel ispatı incele",
      "reserve": "Kesintilerde anahtar yönetimi",
      "budget": "İletişim ve anahtar kapasitesini hesapla",
      "mask": "Doğrulama matematiğini deneyerek öğren",
      "summary": "Gizlilik, doğrulama ve fiziksel ayrım birlikte çalışır."
    },
    "generation": {
      "title": "Cihaz içi anahtar üretimi",
      "intro": "Üretimi başlatmak için tek dokunuş yeterlidir. Entropi toplama, çıkarım ve depolama RED içinde gerçekleşir.",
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
      "button": "Anahtarları üret",
      "fault": "Kaynak arızasını göster",
      "reset": "Sıfırla",
      "states": [
        "Başlatmaya hazır",
        "Yerel rezerv hazır. Fiziksel eşleştirme gerekli.",
        "Kaynak hatası: üretim durdu. Yeni materyal onaylanmadı.",
        "Depolama hatası: yeni rezerv onaylanmadı. Belirsiz materyal yeniden tahsis edilmez."
      ],
      "note": "Arıza sonrasında kaynak ve rezerv yeniden doğrulanmalıdır.",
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
      "calcNote": "Ondalık GB. Üretim hızı çıkarım sonrası net hızı ifade eder. Hedef cihazın yazma süresi ve protokol ek yükleri dahil değildir.",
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
      "done": "Tamamlandı",
      "blocked": "Durduruldu"
    },
    "daily": {
      "title": "Kişiye özel anahtar rezervleri",
      "intro": "Alice, eşleştirdiği Bob, Carol veya Dave'i seçerek mesaj gönderebilir ya da görüşme başlatabilir. Cihaz ilgili eşleşmenin iki yönlü anahtar rezervini denetler. Her eşleşmenin rezervi bağımsızdır.",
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
      "open": "İletişim arayüzünü incele",
      "contacts": "Eşleşmeler",
      "names": [
        "Bob",
        "Carol",
        "Dave"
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
        "Bir kişi ve işlem seç.",
        "Anahtar tüketimi rezervden düşüldü.",
        "Yetersiz anahtar rezervi. İşlem başlatılmadı."
      ],
      "reset": "Sıfırla",
      "note": "Hesaplama: 500 bayt mesaj, yön başına 16 kbps ses, 20 ms çerçeve, 128 bit maske ve 4096 bayt parça. Protokol ek yükleri hariçtir.",
      "detail": "Bir çerçevenin ağdaki yolculuğunu incele",
      "low": "Rezerv az",
      "ready": "Eşleşti",
      "used": "Son işlemde harcanan",
      "none": "Henüz işlem yok"
    },
    "glossary": {
      "metadata": [
        "meta veri",
        "İçerikten farklı olarak iletişimin zamanı, boyutu, adresleri ve diğer bilgileri."
      ],
      "zero-day": [
        "zero-day",
        "Savunucuların henüz yama uygulama fırsatı bulamadığı güvenlik açığı."
      ],
      "zero-click": [
        "zero-click",
        "Kurbanın bağlantıya tıklamak gibi bir işlem yapmasını gerektirmeyen saldırı."
      ],
      "endpoint": [
        "uç nokta güvenliği",
        "Okunabilir mesajları veya sesi işleyen cihaz ve ortamların korunması."
      ],
      "e2ee": [
        "uçtan uca şifreleme",
        "İçeriğin iletişim kuran uç noktalarda şifrelenip çözülmesini sağlayan yöntem. Açık verinin güvenliği cihazın güvenilirliğine dayanır."
      ],
      "pqc": [
        "kuantum sonrası kriptografi",
        "Bilinen kuantum ve klasik saldırılara dayanmak üzere tasarlanan, hesaplamalı varsayımlara dayalı algoritmalar."
      ],
      "pnp": [
        "P ve NP",
        "Çözümü verimli doğrulanabilen her karar probleminin verimli çözülüp çözülemeyeceğine ilişkin açık problem. P = NP, standart hesaplamalı tek yönlü fonksiyonları asimptotik olarak olanaksız kılar; P ≠ NP tek başına bu fonksiyonların varlığını göstermez. Pratik sonuçlar algoritma maliyetlerine bağlıdır."
      ],
      "asi": [
        "yapay süper zeka",
        "Geniş bir yelpazedeki bilişsel görevlerde insan yeteneklerini aşması öngörülen yapay zeka."
      ],
      "airgap": [
        "air gap",
        "Hassas bir sistemin ağlardan fiziksel olarak ayrılması. otpphone bu ilkeyi ağ donanımı bulunmayan RED, bağımsız güç kaynakları ve doğrulamalı şifreli veriyi taşıyan optik bağlantılarla uygular. Optik bağlantı kontrollü bir veri yolu oluşturur."
      ],
      "otp": [
        "one-time pad",
        "Mesaj kadar uzun, mesajdan bağımsız, eşit olasılıklı rastgele ve gizli, tekrar kullanılmayan anahtar."
      ],
      "its": [
        "bilgi teorik gizlilik",
        "Saldırganın hesaplama kapasitesinden bağımsız olarak elindeki bilginin matematiksel sınırlarına dayanan gizlilik."
      ],
      "plaintext": [
        "açık veri",
        "Şifreleme öncesindeki ya da şifre çözme sonrasındaki okunabilir içerik."
      ]
    },
    "contextSources": {
      "title": "Belgeler ve kaynaklar",
      "more": "Belgelenmiş olayları ve kaynakları incele",
      "items": [
        [
          "PCLOB · ABD gözetim denetimi",
          "https://www.pclob.gov/Oversight"
        ],
        [
          "Citizen Lab · FORCEDENTRY (2021)",
          "https://citizenlab.ca/research/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/"
        ],
        [
          "Microsoft · WannaCrypt açıklaması (2017)",
          "https://www.microsoft.com/en-us/msrc/blog/2017/05/customer-guidance-for-wannacrypt-attacks"
        ],
        [
          "Anthropic · Kriptografik zayıflıklar (Temmuz 2026)",
          "https://www.anthropic.com/research/discovering-cryptographic-weaknesses"
        ],
        [
          "NCSC · Kuantum sonrası araştırma değerlendirmesi (1 Aralık 2026)",
          "https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research"
        ],
        [
          "Clay Matematik Enstitüsü · P ve NP",
          "https://www.claymath.org/millennium/p-vs-np/"
        ],
        [
          "METR · Görev zaman ufukları",
          "https://metr.org/time-horizons/"
        ],
        [
          "Dario Amodei · The Adolescence of Technology",
          "https://darioamodei.com/essay/the-adolescence-of-technology"
        ],
        [
          "Future of Life Institute · Duraklatma mektubu (2023)",
          "https://futureoflife.org/open-letter/pause-giant-ai-experiments/"
        ],
        [
          "Qubes OS · Güvenlik hedefleri",
          "https://doc.qubes-os.org/en/latest/developer/system/security-design-goals.html"
        ],
        [
          "Tails · Sınırlamalar",
          "https://tails.net/doc/about/warnings/index.en.html"
        ],
        [
          "Tor Project · Güvenli kullanım",
          "https://support.torproject.org/tor-browser/security/using-tb-safely/"
        ],
        [
          "Shannon · Mükemmel gizlilik (1949)",
          "https://doi.org/10.1002/j.1538-7305.1949.tb00928.x"
        ],
        [
          "Citizen Lab · Graphite adli bilişim doğrulaması (Haziran 2025)",
          "https://citizenlab.ca/research/first-forensic-confirmation-of-paragons-ios-mercenary-spyware-finds-journalists-targeted/"
        ],
        [
          "Classen ve diğerleri · Evil Never Sleeps (2022)",
          "https://arxiv.org/abs/2205.06114"
        ],
        [
          "SimpleX · Güvenlik denetimi ve süreç (24 Kasım 2026)",
          "https://simplex.chat/blog/20261121-simplex-chat-security-audit-trail-of-bits-security-process.html"
        ],
        [
          "ESET · LoJax (27 Eylül 2018)",
          "https://www.eset.com/us/about/newsroom/corporate-blog/what-you-need-to-know-about-lojax-the-new-stealthy-malware-from-fancy-bear-1/"
        ],
        [
          "Kokotajlo ve diğerleri · AI 2027 (2025)",
          "https://ai-2027.com/"
        ],
        [
          "Birleşmiş Milletler · Güvenlik Konseyi yapay zeka konuşması (19 Aralık 2024)",
          "https://www.un.org/sg/en/content/sg/statements/2024-12-19/secretary-generals-remarks-the-security-council-artificial-intelligence-bilingual-delivered"
        ],
        [
          "NSA · Kuantum sonrası kriptografiye acil geçiş",
          "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
        ],
        [
          "ONCD, NSA ve CISA · Ortak kriptografi güvenliği açıklaması",
          "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/"
        ],
        [
          "Sekiz teknoloji şirketi · Ortak kuantum sonrası geçiş açıklaması",
          "https://www.anthropic.com/news/joint-statement-post-quantum-cryptography"
        ]
      ]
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
    "eyebrow": "INDEPENDENT ENGINEERING PROJECT · RESEARCH STAGE",
    "hero": "A phone designed for private calls",
    "lead": "otpphone is a phone concept designed to resist eavesdropping. With correctly used one-time keys, even supercomputers and quantum computers cannot decipher the encrypted conversation. To reduce spyware risks, the design physically separates voice and secret keys from the hardware connected to the internet.",
    "start": "See how it works",
    "expert": "Explore the research",
    "concept": "Device concept · not yet built",
    "chapters": [
      {
        "n": "01",
        "id": "why",
        "label": "WHY",
        "title": "Digital surveillance and artificial intelligence",
        "paragraphs": [
          "George Orwell's Nineteen Eighty-Four describes a society in which the possibility of constant observation changes how people think and speak. Edward Snowden's disclosures in 2013 brought government surveillance programs into public debate. The US Privacy and Civil Liberties Oversight Board investigated bulk telephone records and other surveillance authorities. Even the [[metadata]] of a call can expose relationships and habits.",
          "The most capable attacks may remain secret for years. EternalBlue became widely known in 2017 and was used in WannaCry after Microsoft released a patch. In 2021, Citizen Lab documented FORCEDENTRY, an iMessage [[zero-click]] exploit used to deliver spyware. A [[zero-day]] may be exploited long before its discovery becomes public. As long as we depend on connected devices, undiscovered vulnerabilities remain part of our threat model.",
          "Artificial intelligence is opening new possibilities in cryptanalysis. In July 2026, Anthropic reported advances against the HAWK candidate signature scheme and reduced-round AES. Its late-November research addressed lattice assumptions underlying [[pqc]]. The UK NCSC assessed the theoretical result on 1 December and maintained its confidence in deployed ML-KEM and ML-DSA. Future mathematical discoveries could change the security assumptions on which financial systems and private communications depend.",
          "On 2 December 2026, the NSA reported that frontier AI companies had disclosed discoveries affecting some cryptographic systems in use. It urged national security system operators to accelerate their transition to post-quantum cryptography. Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle responded with a joint endorsement of faster migration to NIST standards. The pace of mathematical discovery is now a concrete concern for governments and the technology industry. How can private communication remain secure across successive generations of computing power?",
          "METR tracks the duration and complexity of tasks AI agents can complete. The International AI Safety Report 2026 brings together evidence on growing cyber capabilities and differing scientific assessments of possible future loss of control. Dario Amodei's essays and the Future of Life Institute's 2023 open letter also draw attention to the consequences of these technologies. Who will control breakthroughs accelerated by competition between laboratories, companies and states?",
          "Imagine a future [[asi]], a state or a research laboratory discovering a much more efficient mathematical algorithm. Such a breakthrough could be kept secret for strategic advantage. The unresolved [[pnp]] problem illustrates the deeper questions about computation; even without resolving it, a discovery can invalidate a particular cryptographic assumption. Private communication deserves a foundation that remains valid even if an adversary's computing power becomes unlimited."
        ]
      },
      {
        "n": "02",
        "id": "endpoint",
        "label": "ENDPOINT SECURITY",
        "title": "Endpoint security",
        "paragraphs": [
          "When Alice calls Bob, her phone captures her voice, encrypts it and sends it across the network. Bob's phone decrypts the data and plays the sound. [[e2ee]] protects content in transit. Both devices handle [[plaintext]], so their [[endpoint]] is equally important. Eve is a passive observer of network traffic; Mallory is an active adversary who can alter, block or replay messages.",
          "Android, iOS, Windows, macOS and Linux offer valuable security mechanisms. Signal, SimpleX, Session, Threema, Element, Briar and Delta Chat offer encrypted communication, Qubes OS separates security domains, and Tails and Tor Browser improve privacy and anonymity. All of these approaches depend on the integrity of the components that handle readable data. An attacker controlling that environment can capture a conversation at its source. GrapheneOS hardens Android through exploit mitigations, application isolation and hardware-backed protections on supported devices.",
          "A compromised microphone, firmware component or privileged process can capture a conversation before encryption. Updates and compartmentalization reduce exposure to known attacks. Physical separation, inspired by the [[airgap]] principle, offers a way to remove direct network access from the sensitive hardware itself.",
          "The physical environment matters too. Nearby phones, watches, laptops and microphones can record speech. A compromised powered device could store recordings offline and transmit them when it reconnects. Radio-shielding bags address radio signals; acoustic privacy requires separate precautions, including keeping unnecessary recording devices away.",
          "otpphone applies this principle through an electrically isolated RED domain with its own processor, power supply, audio interfaces and secret storage. BLACK handles networking. Two dedicated directional optical links carry authenticated encrypted frames between the domains. The receiving RED validates frame structure, freshness and the Wegman–Carter authentication tag before releasing plaintext. This combination is designed to sharply restrict the network computer's access to sensitive operations; the parser, firmware and physical boundary are explicit engineering verification targets."
        ]
      },
      {
        "n": "03",
        "id": "math",
        "label": "ONE-TIME PAD",
        "title": "Perfect secrecy with the one-time pad",
        "paragraphs": [
          "In 1949, Claude Shannon formalized a property known as perfect secrecy. A correctly used [[otp]] achieves [[its]]: under the precise key assumptions, the ciphertext of a fixed-length message gives an adversary zero additional information about its content, even with unlimited computation.",
          "Try it without a computer. Choose an alphabet and number each symbol from zero. Add each message number to its corresponding secret key number, wrapping at the end of the alphabet. The receiver subtracts those same key numbers.",
          "For every equal-length message there is exactly one matching key. If the pad is uniform, independent of the message, secret and never reused, the observed ciphertext has the same likelihood for every possible message. The attacker learns nothing additional about which message was sent.",
          "The task of otpphone is to embody this mathematical property in hardware. Offline key generation, secure pairing, information-theoretic authentication and physical separation form the engineering foundation of the proposed device."
        ]
      },
      {
        "n": "04",
        "id": "authentication",
        "label": "MESSAGE AUTHENTICATION",
        "title": "Message authentication",
        "paragraphs": [
          "If Mallory changes part of Alice's ciphertext, the message Bob decrypts can change as well. Bob needs to check that the message came from Alice and has not been altered. Message authentication provides this additional protection.",
          "The Wegman–Carter approach uses separate secret authentication material. The sender generates a tag from the message and secret material. The receiver performs the corresponding check and rejects data that fails it.",
          "Wegman–Carter authentication protects a message-derived tag with a fresh secret mask. An attacker changing a frame must produce a valid tag as well. The selected hash family, tag length and permitted verification attempts determine the forgery bound."
        ]
      },
      {
        "n": "05",
        "id": "device",
        "label": "HARDWARE ARCHITECTURE",
        "title": "RED and BLACK hardware domains",
        "paragraphs": [
          "The proposed RED domain has no network interface or wireless communication hardware. Internet connectivity belongs to BLACK. Data crossing the boundary is restricted to designated optical interfaces.",
          "RED handles the microphone, wired audio output, display and secret key storage. A camera would belong to RED if future video communication is pursued. RED and BLACK have independent processors, memory and power supplies.",
          "Each direction uses a dedicated optical transmitter and receiver, preserving electrical separation between the two computers. RED encrypts the payload and adds an authentication tag. BLACK transports the resulting opaque frame. At the other end, RED enforces frame size and format, verifies freshness and authentication, and then decodes the audio. These narrow optical interfaces are the only intended data paths during normal communication."
        ]
      },
      {
        "n": "06",
        "id": "keys",
        "label": "THE KEY LIFECYCLE",
        "title": "Offline key generation and pairing",
        "paragraphs": [
          "In the intended workflow, Alice presses one button. A physical randomness module inside RED generates secret material offline and writes it to its own microSD card. The aim is to carry out this operation without a separate computer.",
          "The physical source must supply sufficient secret entropy. Source health tests and appropriate mathematical extraction are applied; a short seed is never expanded into a long pad. If the source fails, generation stops, with no computational fallback.",
          "Alice and Bob meet in person and share pair-specific directional reserves and separate authentication material over the RED connection. Secret bits allocated to each direction are used only once."
        ]
      },
      {
        "n": "07",
        "id": "call",
        "label": "THE JOURNEY OF A CALL",
        "title": "Private communication and key consumption",
        "paragraphs": [
          "After secure pairing, Alice and Bob go their separate ways. When Alice speaks, her RED domain encodes the audio, encrypts it with fresh key bits and adds an authentication tag.",
          "Alice's BLACK computer transports the frame over the network to Bob's BLACK computer. Bob's RED domain checks the frame, decrypts it with the matching key and plays the audio through wired headphones. Traffic from Bob to Alice uses a separate reserve.",
          "The aim is a communication architecture that does not require a trusted network carrier. In practice, that means carefully managing finite secret reserves and protecting the trusted hardware.",
          "Voice is the first hardware target. Video calls, text messages, voice recordings, photos, videos and file transfers can use the same OTP principle; they are subsequent interface, storage and performance targets."
        ]
      },
      {
        "n": "08",
        "id": "research",
        "label": "RESEARCH",
        "title": "Scientific and engineering research",
        "paragraphs": [
          "otpphone is at the research and design stage. Key generation, physical separation and authentication are developed together to bring the mathematical results into a communication device.",
          "Our verification program focuses on the trusted hardware, key lifecycle, firmware, parser, component provenance, physical and electromagnetic leakage and traffic metadata. Six physical verification gates define the evidence required before the proposed architecture can be qualified.",
          "The research library brings together mathematical proofs, candidate components, protocol design, engineering countermeasures and the experiments needed to evaluate them."
        ]
      }
    ],
    "endpointLabels": [
      "Alice's phone",
      "Network",
      "Bob's phone",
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
      "key": "Teaching key",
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
      "privacy": "Calculated in your browser. Do not enter real secret keys.",
      "inputRow": "Input",
      "keyRow": "Key",
      "outputRow": "Result",
      "prior": "See how one ciphertext fits two different messages. Prior knowledge about which message was more likely remains unchanged; the ciphertext adds no new information.",
      "bitTitle": "The same idea in a computer: XOR",
      "bitText": "In binary the alphabet contains only 0 and 1. Addition modulo 2 is XOR. Applying the same key with XOR a second time recovers the message. Real communication requires a fresh secret bit for every message bit. This is why the actual device uses digital bits rather than a letter alphabet.",
      "cipherInput": "Ciphertext",
      "lengthHelp": "When message length changes, the teaching key and alternate message resize too. Both remain editable."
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
        "Technical research register: 176 records",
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
      "intro": "A deliberately small teaching model, not a production MAC: 17 values, secret a and b, tag t = (a × x + b) mod 17. Choose a and b independently and uniformly. The attacker sees a valid pair x = 5, t = 8 and tries to replace x with 9.",
      "guess": "Attacker's guessed tag",
      "pairs": "Secret key pairs consistent with the observation",
      "match": "Pairs accepting the guess",
      "prob": "One guess in the teaching model",
      "explain": "All 17 possible secret pairs are equally likely. Whichever tag is guessed, exactly one pair accepts it. Computing all pairs does not tell the attacker which was used.",
      "detail": "The 1/17 result belongs only to this single-observation affine model. A real Wegman–Carter construction needs an appropriate hash family, independent masks and a bound across verification attempts.",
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
      "explain": "Independent fair dice have 36 equally likely outcomes. The first 32 outcomes yield five uniform bits; the remaining four are discarded.",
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
      "note": "Decimal GB/MB; continuous two-way voice, byte-rounded payload. Excludes hash-key setup, padding, discarded reserves and protocol overhead."
    },
    "journey": {
      "title": "Follow one frame between the two devices",
      "intro": "Four bits representing Alice's voice are encrypted in RED. Follow the frame to Bob, then see what happens when Mallory modifies or replays it.",
      "modes": [
        "Normal transport",
        "Modified frame",
        "Replayed frame"
      ],
      "steps": [
        "Alice · RED",
        "Alice · BLACK",
        "Internet",
        "Bob · BLACK",
        "Bob · RED"
      ],
      "details": [
        "The sound sample and fresh secret bits are in Alice's RED domain. Ciphertext and tag are calculated here.",
        "The optical frame contains neither plaintext audio nor the keys for BLACK to read.",
        "Eve can observe the encrypted frame. Mallory can modify, delay or replay it.",
        "Bob's BLACK computer forwards the frame to RED. Incoming data is treated as untrusted.",
        "RED checks the frame's format, tag and replay state; only on success does it recover the audio sample."
      ],
      "normal": "The network carries the original frame.",
      "tamper": "Mallory flips one ciphertext bit while retaining the original tag.",
      "replay": "Mallory sends an already accepted frame again.",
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
      "note": "Teaching demonstration only: four-bit XOR, modulo-257 tag and counter check. Neither 257 nor the example tag is a production security parameter."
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
      "note": "Capacity is divided equally by contact and direction; GB/MB are decimal. Authentication masks are included; hash-key setup, acknowledgements, padding and other protocol overhead are excluded. A zero-bit mask shows encryption cost only.",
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
      "outgoing": "Alice → Bob consumption",
      "incoming": "Bob → Alice consumption",
      "outRemaining": "Alice → Bob remaining",
      "inRemaining": "Bob → Alice remaining",
      "mixedNote": "Live calls use the same duration and bitrate in both directions. For other types, the count applies separately to each selected direction. Each size is per operation. The same bitrate, frame and mask assumptions apply. This plans one contact's reserve; other contacts' keys are not used.",
      "redCharge": "RED charging input power (W)",
      "blackCharge": "BLACK charging input power (W)",
      "chargeEff": "Illustrative charging efficiency (%)",
      "chargeResult": "Ideal time if both batteries charge in parallel",
      "chargeNote": "Constant average input power, separate charging sources, ideal empty-to-full calculation; excludes charging curves, heat, active device consumption and battery safety. No shared power connection assumed.",
      "help": {
        "mode": "Communication type determines which data and directions consume keys.",
        "gb": "Total card capacity. 1 GB = one billion bytes.",
        "peers": "Each contact has separate keys. Usable capacity is divided equally.",
        "reserve": "Percentage kept for filesystem and other needs.",
        "audio": "Bits in one second of compressed audio. 16 kbps = 16,000 bits or 2,000 bytes per second. Higher rates generally consume more data and keys. Live calls count each direction separately.",
        "video": "Video data added to audio. 1,000 kbps = 125,000 bytes per second; quality depends on the codec and scene.",
        "minutes": "Duration of one call or recording in minutes.",
        "mb": "Size of one photo, video or file. 1 MB = one million bytes.",
        "textBytes": "Message size in UTF-8 bytes. A character may occupy multiple bytes.",
        "count": "Number of operations of the specified size or duration.",
        "frame": "Interval between live frames. 20 ms = 50 frames per second.",
        "tag": "Secret mask consumed per authentication tag. 128 bits = 16 bytes. Zero shows encryption cost alone.",
        "chunk": "Size in bytes of each authenticated file or message chunk. Smaller chunks need more tags.",
        "linkMbps": "Millions of bits transferred per second. 10 Mbps = 1.25 MB/s.",
        "entropyMbps": "Net secret-bit rate after extraction, not raw sampling rate.",
        "redWh": "RED battery energy. Ideally 15 Wh powers 1 W for 15 hours.",
        "blackWh": "BLACK battery energy. Ideally 15 Wh powers 1 W for 15 hours.",
        "redW": "Average RED power consumption.",
        "blackW": "Average BLACK power consumption.",
        "eff": "Percentage converted into usable energy.",
        "powerReserve": "Percentage of battery energy kept unused.",
        "redCharge": "Average RED charging input power.",
        "blackCharge": "Average BLACK charging input power.",
        "chargeEff": "Percentage of input energy stored in the battery.",
        "genGb": "Amount of local secret material to generate, in decimal GB.",
        "genRate": "Millions of secret bits per second after extraction, not raw source speed.",
        "genWrite": "Millions of bytes written to microSD per second.",
        "genLink": "Millions of bits transferred per second over the physical link."
      },
      "info": "Explanation",
      "close": "Close"
    },
    "pairing": {
      "title": "Physical pairing per contact",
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
      "note": "Transfer integrity, consistent state on both devices and residual copy management are pairing protocol requirements.",
      "visual": {
        "title": "Key transfer between RED domains",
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
      "caption": "RED and BLACK hardware domains",
      "assembled": "Assembled",
      "exploded": "Exploded view",
      "slider": "Assembly separation",
      "layers": [
        [
          "Front panel",
          "The touchscreen, microphone and trusted controls belong to RED; a camera is a future option."
        ],
        [
          "RED",
          "The offline computer processes voice, secret keys and physical randomness; it has its own power supply."
        ],
        [
          "Optical boundary",
          "Two separate light-based data paths connect the domains without a shared electrical data path."
        ],
        [
          "BLACK",
          "The network computer transports encrypted frames and has its own power supply. No plaintext voice is intended here."
        ]
      ],
      "note": "",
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
            "A guarded emergency control aims to stop communication, retire reserves and enable verifiable destruction of key media. Physical destruction is among the options to investigate; irrecoverability of all local key copies and user safety must be validated."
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
        "note": ""
      },
      "interfaces": {
        "title": "Physical connections and card slots",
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
        "detail": ""
      },
      "rotation": "Rotate device"
    },
    "library": {
      "title": "Research documents and technical records",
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
      "endpointIntro": "Alice encrypts the message and Bob recovers it using their shared key. Eve observes the encrypted data crossing the network. Compare the three observation points.",
      "locations": [
        "Alice's endpoint",
        "Internet",
        "Bob's endpoint"
      ],
      "nodes": [
        "Alice",
        "Encrypted transport",
        "Bob"
      ],
      "sample": "GO ",
      "visible": "Data accessible to the adversary",
      "views": [
        "GO ",
        "Encrypted data",
        "GO "
      ],
      "outcomes": [
        "If the sender's plaintext-processing environment is fully compromised, the message can be read before encryption.",
        "Eve sees the ciphertext and observable traffic information.",
        "If the recipient's plaintext-processing environment is fully compromised, the message can be read after decryption."
      ],
      "endpointTake": "The solution: design encryption and endpoint separation together.",
      "proofTitle": "Why is unlimited computation not enough?",
      "proofIntro": "Consider a fixed four-bit ciphertext. Let Eve try all 16 keys. Every possible four-bit message appears exactly once.",
      "cipher": "Ciphertext",
      "message": "Possible message",
      "key": "Matching key",
      "proofResult": "16 keys, 16 different messages. The ciphertext makes no candidate more likely than before.",
      "proofNote": "Prior message probabilities remain unchanged; messages themselves need not be equally probable. This example assumes a fixed-length, independent, uniform OTP key.",
      "maskTitle": "The Wegman–Carter idea: mask the hash",
      "maskIntro": "Teaching model only: we deliberately choose the small prime 17 so every possibility can be shown on screen. Values range from 0 to 16; modulo 17 is the remainder after division by 17. hₐ(x)=a×x mod 17, tag t=(hₐ(x)+r) mod 17.",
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
      "maskPossible": "Secret hash keys consistent with observations",
      "maskConclusion": [
        "All 17 candidates remain possible. In this small teaching model, one forged tag guess for a changed message succeeds with probability 1/17 (about 5.88%). That is neither a decryption probability nor an estimate of otpphone security.",
        "Reusing a mask cancels it in the tag difference. Only one of 17 candidates remains; the attacker learns the hash key."
      ],
      "maskNote": "The modulo-17 experiment illustrates fixed-length, single-symbol messages, not real tag sizes. The hash family, independent masks and total verification attempts determine the real forgery bound.",
      "advanced": "Mathematical detail: guessing a forged tag",
      "authPlain": "Bob uses secret authentication material to calculate an expected tag, like a secret check code for the message. If Mallory changes a message, the forged tag must also pass this check. The number 17 in the experiments below is a deliberately small teaching example, not a security parameter or a measured result for otpphone.",
      "authToy": "Teaching model only",
      "authIdeal": "Ideal 128-bit tag example",
      "authScale": "If the correct 128-bit tag is uniformly unpredictable, there are 2¹²⁸ possible tags and one blind guess succeeds with probability 1/2¹²⁸ ≈ 2.94 × 10⁻³⁹. Even a hypothetical trillion independent guesses per second for 13.8 billion years would give a success probability of only about 1 in 780 million.",
      "authCaveat": "The 128-bit example is not an adopted otpphone parameter or a general Wegman–Carter forgery guarantee. The real bound depends on the hash family, message encoding, independent secret masks, permitted attempts and implementation. These choices and their validation remain research work."
    },
    "story": {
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
      ]
    },
    "reserveLesson": {
      "title": "Key reservation and interruption handling",
      "intro": "Every pairing has separate sending and receiving reserves. In this small model there are 12 illustrative units in each direction. Before sending, we durably reserve three units; if uncertainty arises, we never use those units again.",
      "direction": "Communication direction",
      "directions": [
        "Alice → Bob",
        "Bob → Alice"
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
      "note": "Requires durable records and independent rollback detection. Retiring a reserve does not imply physical erasure."
    },
    "detail": {
      "xor": "Explore bit encryption and the mathematical proof",
      "reserve": "Key management during interruptions",
      "budget": "Calculate communication and key capacity",
      "mask": "Explore authentication mathematics",
      "summary": "Confidentiality, authentication and physical separation work together."
    },
    "generation": {
      "title": "On-device key generation",
      "intro": "One touch starts generation. Entropy collection, extraction and storage take place inside RED.",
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
      "button": "Generate keys",
      "fault": "Show source failure",
      "reset": "Reset",
      "states": [
        "Ready to start",
        "Local reserve ready. Physical pairing required.",
        "Source error: generation stopped. No new material approved.",
        "Storage error: no new reserve approved. Uncertain material is not reallocated."
      ],
      "note": "After a fault, the source and reserve must be revalidated.",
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
      "calcNote": "Decimal GB. Generation rate means net output after extraction. Destination writing time and protocol overhead are excluded.",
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
      "done": "Complete",
      "blocked": "Stopped"
    },
    "daily": {
      "title": "Per-contact key reserves",
      "intro": "Alice can select Bob, Carol or Dave to send a message or start a call. The device checks the two directional key reserves of that pairing. Each pairing has an independent reserve.",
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
      "open": "Explore the communication interface",
      "contacts": "Pairings",
      "names": [
        "Bob",
        "Carol",
        "Dave"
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
        "Choose a contact and operation.",
        "Key consumption deducted from the reserve.",
        "Insufficient key reserve. Operation not started."
      ],
      "reset": "Reset",
      "note": "Calculation: 500-byte messages, 16 kbps voice per direction, 20 ms frames, 128-bit masks and 4096-byte chunks. Protocol overhead excluded.",
      "detail": "Follow a frame across the network",
      "low": "Low reserve",
      "ready": "Paired",
      "used": "Last operation cost",
      "none": "No operation yet"
    },
    "glossary": {
      "metadata": [
        "metadata",
        "Time, size, addresses and other information about communication rather than its content."
      ],
      "zero-day": [
        "zero-day",
        "A vulnerability for which defenders have not yet had an effective opportunity to patch."
      ],
      "zero-click": [
        "zero-click",
        "An attack requiring no action from the victim, such as clicking a link."
      ],
      "endpoint": [
        "endpoint security",
        "Protecting devices and environments that handle readable messages or audio."
      ],
      "e2ee": [
        "end-to-end encryption",
        "Encryption in which communicating endpoints encrypt and decrypt content. Plaintext security depends on the integrity of those devices."
      ],
      "pqc": [
        "post-quantum cryptography",
        "Algorithms designed against known quantum and classical attacks, still based on computational assumptions."
      ],
      "pnp": [
        "P versus NP",
        "An open problem asking whether every efficiently verifiable decision problem has an efficient solution. P = NP would rule out standard computational one-way functions asymptotically; P ≠ NP alone does not establish their existence. Practical consequences depend on algorithm costs."
      ],
      "asi": [
        "artificial superintelligence",
        "A hypothetical form of AI exceeding human ability across a broad range of cognitive tasks."
      ],
      "airgap": [
        "air gap",
        "Physical disconnection of a sensitive system from networks. otpphone applies this principle through radio-free RED hardware, independent power and optical links carrying authenticated encrypted data. The optical interfaces form controlled data paths."
      ],
      "otp": [
        "one-time pad",
        "A uniform, independent, secret pad at least as long as the message, never reused."
      ],
      "its": [
        "information-theoretic secrecy",
        "Confidentiality grounded in mathematical limits on the information available to an adversary, independent of computing power."
      ],
      "plaintext": [
        "plaintext",
        "Readable content before encryption or after decryption."
      ]
    },
    "contextSources": {
      "title": "Evidence and sources",
      "more": "Explore documented events and sources",
      "items": [
        [
          "PCLOB · US surveillance oversight",
          "https://www.pclob.gov/Oversight"
        ],
        [
          "Citizen Lab · FORCEDENTRY (2021)",
          "https://citizenlab.ca/research/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/"
        ],
        [
          "Microsoft · WannaCrypt guidance (2017)",
          "https://www.microsoft.com/en-us/msrc/blog/2017/05/customer-guidance-for-wannacrypt-attacks"
        ],
        [
          "Anthropic · Cryptographic weaknesses (July 2026)",
          "https://www.anthropic.com/research/discovering-cryptographic-weaknesses"
        ],
        [
          "NCSC · Post-quantum research assessment (1 Dec 2026)",
          "https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research"
        ],
        [
          "Clay Mathematics Institute · P versus NP",
          "https://www.claymath.org/millennium/p-vs-np/"
        ],
        [
          "METR · Task time horizons",
          "https://metr.org/time-horizons/"
        ],
        [
          "Dario Amodei · The Adolescence of Technology",
          "https://darioamodei.com/essay/the-adolescence-of-technology"
        ],
        [
          "Future of Life Institute · Pause letter (2023)",
          "https://futureoflife.org/open-letter/pause-giant-ai-experiments/"
        ],
        [
          "Qubes OS · Security goals",
          "https://doc.qubes-os.org/en/latest/developer/system/security-design-goals.html"
        ],
        [
          "Tails · Limitations",
          "https://tails.net/doc/about/warnings/index.en.html"
        ],
        [
          "Tor Project · Safe use",
          "https://support.torproject.org/tor-browser/security/using-tb-safely/"
        ],
        [
          "Shannon · Perfect secrecy (1949)",
          "https://doi.org/10.1002/j.1538-7305.1949.tb00928.x"
        ],
        [
          "Citizen Lab · Graphite forensic confirmation (June 2025)",
          "https://citizenlab.ca/research/first-forensic-confirmation-of-paragons-ios-mercenary-spyware-finds-journalists-targeted/"
        ],
        [
          "Classen et al. · Evil Never Sleeps (2022)",
          "https://arxiv.org/abs/2205.06114"
        ],
        [
          "SimpleX · Security audit and process (24 November 2026)",
          "https://simplex.chat/blog/20261121-simplex-chat-security-audit-trail-of-bits-security-process.html"
        ],
        [
          "ESET · LoJax (27 September 2018)",
          "https://www.eset.com/us/about/newsroom/corporate-blog/what-you-need-to-know-about-lojax-the-new-stealthy-malware-from-fancy-bear-1/"
        ],
        [
          "Kokotajlo et al. · AI 2027 (2025)",
          "https://ai-2027.com/"
        ],
        [
          "United Nations · Security Council debate on AI (19 December 2024)",
          "https://www.un.org/sg/en/content/sg/statements/2024-12-19/secretary-generals-remarks-the-security-council-artificial-intelligence-bilingual-delivered"
        ],
        [
          "NSA · Immediate transition to post-quantum cryptography",
          "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
        ],
        [
          "ONCD, NSA and CISA · Joint cryptographic security statement",
          "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/"
        ],
        [
          "Eight technology companies · Joint PQC transition statement",
          "https://www.anthropic.com/news/joint-statement-post-quantum-cryptography"
        ]
      ]
    }
  }
};
