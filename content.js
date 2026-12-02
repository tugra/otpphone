'use strict';
window.COPY={
  "en": {
    "skip": "Skip to content",
    "nav": [
      "Threat",
      "Mathematics",
      "Architecture",
      "Evidence",
      "Research"
    ],
    "navFull": [
      "Threat",
      "Future",
      "Math",
      "Architecture",
      "Engineering",
      "Comparison",
      "Evidence",
      "Research"
    ],
    "navLabel": "Explore chapters",
    "kicker": "INDEPENDENT RESEARCH / OTPPHONE",
    "hero": [
      "Privacy.",
      "Proven by math."
    ],
    "lead": "Can private communication survive an adversary with superhuman computational and cyber capabilities? A research concept combining one-time pads with physically separated hardware.",
    "cta": "Discover the architecture",
    "status": "Open research · Design concept",
    "stage": "CONCEPTUAL SYSTEM / NOT A SCHEMATIC",
    "stageFoot": "Only authenticated encrypted frames are intended to cross the boundary.",
    "stats": [
      [
        "One-Time Pad",
        "Perfect secrecy, grounded in mathematics"
      ],
      [
        "RED / BLACK",
        "Two isolated hardware domains"
      ],
      [
        "Open research",
        "Noncommercial. No trackers."
      ]
    ],
    "chapters": [
      [
        "01",
        "Encryption is only half the story.",
        "A message is readable before encryption and after decryption. If the device is compromised, an attacker may not need to break the cipher."
      ],
      [
        "02",
        "The age of surveillance.",
        "Every connection leaves traces. AI can make it easier to link those traces, interpret conversations and discover software vulnerabilities."
      ],
      [
        "03",
        "Beyond computational security.",
        "A one-time pad protects a message by a mathematical property, not by making decryption expensive. Its guarantee rests on the key."
      ],
      [
        "04",
        "Two systems. One device.",
        "The network belongs to BLACK. Your voice, display and secret keys belong to RED. Light is the only intended data path between them."
      ],
      [
        "05",
        "Every bit counts.",
        "Perfect secrecy has a material cost: one fresh secret bit for every encrypted bit. Explore how much key material a conversation needs."
      ],
      [
        "06",
        "Security, layer by layer.",
        "Signal, SimpleX, Tor and Qubes solve important problems. See what their protection covers and where otpphone takes a different approach."
      ],
      [
        "07",
        "The evidence.",
        "Read the original reports, trace documented incidents and explore the science behind the design."
      ],
      [
        "08",
        "Built to be questioned.",
        "Open research means making the design, assumptions and verification work available for independent scrutiny."
      ]
    ],
    "flowModes": [
      "Normal E2EE",
      "Compromised endpoint",
      "Separated hardware"
    ],
    "flowNodes": [
      [
        "Sender",
        "Plaintext",
        "Network",
        "Ciphertext",
        "Recipient",
        "Plaintext"
      ],
      [
        "Sender",
        "Exposed text",
        "Network",
        "Ciphertext",
        "Recipient",
        "Plaintext"
      ],
      [
        "RED",
        "Plaintext",
        "BLACK",
        "Ciphertext",
        "Network",
        "Ciphertext"
      ]
    ],
    "flowNotes": [
      "A network observer sees ciphertext; the two devices still handle readable messages.",
      "A compromised device can expose the message at either end. No cipher needs to be broken.",
      "RED keeps plaintext and keys outside the network computer. BLACK handles encrypted frames by design."
    ],
    "flowTitle": "Follow a message",
    "flowAside": "A secure channel is not a secure device.",
    "flowText": "A zero-day is a vulnerability without an effective available fix. A zero-click exploit requires no action from the target. Real incidents illustrate why the device itself matters.",
    "flowDetail": "Who needs endpoint protection?",
    "flowDetailText": "Private conversations matter to everyone. Journalists, lawyers, researchers and public officials may face especially capable adversaries. A useful design starts with the actual threats, not the name of the app.",
    "panels": [
      [
        "Observe",
        "Timing, location and contact patterns can reveal more than the content of a single message."
      ],
      [
        "Connect",
        "Separate observations become more revealing when they are combined."
      ],
      [
        "Infer",
        "AI can help identify patterns and accelerate vulnerability research. Its inferences are not always correct."
      ]
    ],
    "mathIntro": "In 1949 Claude Shannon formalized perfect secrecy. With an independent, uniform, secret key of the same length as the message, used exactly once, every possible message of that length has a matching key. Ciphertext alone supplies no additional information about the message.",
    "secretTitle": "One ciphertext, many possible messages",
    "secretHelp": "Choose a possible two-character message. Each one has a key that produces the same two encrypted bytes.",
    "secretLabels": [
      "Fixed ciphertext",
      "Possible message",
      "Matching key"
    ],
    "stageAria": "Two independent RED and BLACK domains linked by directional optical paths",
    "mathTitle": "XOR laboratory",
    "mathHelp": "Toggle message and key bits. The ciphertext and recovered message update instantly. These are eight teaching bits, never real keys.",
    "bitLabels": [
      "Message",
      "Key",
      "Cipher",
      "Recovered"
    ],
    "proof": "Why all messages remain possible",
    "proofText": "For a fixed message m and ciphertext c, exactly one key k = m XOR c produces c. A uniform n-bit key therefore gives P(C=c | M=m)=2⁻ⁿ. This is independent of m, so Bayes' rule yields P(M=m | C=c)=P(M=m) whenever the conditional probability is defined. Length and metadata require separate treatment.",
    "macTitle": "Protect the message from alteration.",
    "macText": "OTP provides confidentiality. Wegman–Carter authentication adds integrity using independent secret material and a suitable universal hash family. Its forgery probability is bounded even against unlimited computation.",
    "macButton": "Alter one ciphertext bit",
    "macReset": "Restore original packet",
    "macOriginal": "Original packet: authentication accepts in this illustration.",
    "macAltered": "Altered packet: authentication rejects in this illustration. Real forgery probability depends on the chosen construction and parameters.",
    "macNote": "Conceptual illustration, not an implementation of Wegman–Carter.",
    "red": [
      "RED / trusted",
      "Plaintext and keys",
      "Microphone and audio output",
      "Display and input",
      "Independent CPU, RAM and battery",
      "No Wi-Fi, cellular, NFC or Bluetooth hardware"
    ],
    "black": [
      "BLACK / untrusted",
      "Encrypted frames only",
      "Wi-Fi; optional cellular and SIM",
      "No microphone, camera or audio output",
      "Independent CPU, RAM and battery",
      "No shared electrical data path"
    ],
    "optic": "OPTICAL",
    "archNote": "RED and BLACK are established engineering terms. Separate optical transmit and receive paths preserve electrical isolation while allowing data exchange. Voice is the first design target; video follows.",
    "archMore": "Engineering requirements and residual risks",
    "archMoreText": "The optical receiver must validate frames, authenticate before release, and reject replays. The bidirectional link is not a strict air gap. Parser defects, side channels, supply chain, power coupling and physical access require verification.",
    "budgetTitle": "Key budget",
    "rate": "Per-direction bitrate",
    "capacity": "Total pad per device (GB)",
    "duration": "Call length (hours)",
    "used": "Pad consumed",
    "available": "Estimated call capacity",
    "budgetNote": "Two directions, decimal GB. Assumes fixed payload rate and excludes authentication, headers, padding and wasted reserved ranges. No production key generation occurs.",
    "engineering": [
      [
        "Entropy",
        "Physical noise needs a measured entropy model. Acoustic noise alone may be observable or manipulated. A deterministic generator cannot create information-theoretic entropy from a short seed."
      ],
      [
        "Key lifecycle",
        "Separate directional pools and authentication material. Consume each range once, persist allocation safely across interruption, and fail closed on exhaustion."
      ],
      [
        "Physical security",
        "Independent power and a minimal trusted stack are goals. Removable storage, firmware provenance and safe media sanitization need testing. An emergency protection control is an unvalidated requirement."
      ]
    ],
    "compareHead": [
      "Tool",
      "Protects",
      "Does not establish"
    ],
    "compare": [
      [
        "Signal / SimpleX",
        "E2EE; distinct metadata designs",
        "Security of a fully compromised endpoint"
      ],
      [
        "Tails",
        "Amnesic operating system and Tor-oriented workflows",
        "Trust in compromised firmware or hardware"
      ],
      [
        "Tor Browser",
        "Network privacy and anonymity protections",
        "Perfect anonymity or trusted local hardware"
      ],
      [
        "Qubes OS",
        "Isolation between security domains",
        "Immunity to all hardware or hypervisor compromises"
      ],
      [
        "PQC",
        "Resistance to known quantum attack methods under assumptions",
        "Information-theoretic secrecy"
      ],
      [
        "otpphone",
        "Research goal: conditional perfect secrecy plus hardware separation",
        "Validated whole-device security, anonymity or resistance to physical coercion"
      ]
    ],
    "sourceLink": "Primary source ↗",
    "filter": [
      "All",
      "Incidents",
      "Foundations",
      "Standards",
      "Tools"
    ],
    "sourceIntro": "Explore original reports, research papers and standards. The incident atlas distinguishes event dates from publication dates.",
    "research": [
      [
        "Proven property",
        "OTP perfect secrecy under its exact assumptions; information-theoretic authentication with an explicit forgery bound."
      ],
      [
        "Proposed architecture",
        "Independent RED and BLACK domains, optical frames, offline key provisioning, voice first and video later."
      ],
      [
        "Open questions",
        "Entropy assurance, key rollover, parser safety, traffic analysis, electromagnetic leakage, physical tampering, reproducible firmware and independent audit."
      ]
    ],
    "manifesto": "Privacy should not depend on an adversary’s computing power.",
    "manifestoBody": "Private communication is not a privilege. It should be a right. otpphone is an independent, noncommercial research project exploring how mathematics and hardware can protect that right.",
    "footer": "Research edition · R2.0 · 2026",
    "footer2": "No tracking. No accounts. Independent research."
  },
  "tr": {
    "skip": "İçeriğe geç",
    "nav": [
      "Tehdit",
      "Matematik",
      "Mimari",
      "Kanıtlar",
      "Araştırma"
    ],
    "navFull": [
      "Tehdit",
      "Gelecek",
      "Matematik",
      "Mimari",
      "Mühendislik",
      "Karşılaştırma",
      "Kanıtlar",
      "Araştırma"
    ],
    "navLabel": "Bölümleri keşfet",
    "kicker": "BAĞIMSIZ ARAŞTIRMA / OTPPHONE",
    "hero": [
      "Mahremiyet,",
      "matematikle korunur."
    ],
    "lead": "Özel iletişim, insanüstü hesaplama ve siber saldırı kapasitesine sahip bir düşman karşısında varlığını sürdürebilir mi? Tek kullanımlık anahtarları fiziksel olarak ayrılmış donanımla birleştiren bir araştırma.",
    "cta": "Mimariyi keşfedin",
    "status": "Açık araştırma · Konsept tasarım",
    "stage": "KAVRAMSAL SİSTEM / DEVRE ŞEMASI DEĞİL",
    "stageFoot": "Sınırdan yalnızca doğrulanmış şifreli paketlerin geçmesi hedefleniyor.",
    "stats": [
      [
        "One-Time Pad",
        "Matematiksel olarak kanıtlanmış gizlilik"
      ],
      [
        "RED / BLACK",
        "Birbirinden yalıtılmış iki donanım alanı"
      ],
      [
        "Açık araştırma",
        "Kâr amacı yok. Takip yok."
      ]
    ],
    "chapters": [
      [
        "01",
        "Şifreleme tek başına yetmez.",
        "Mesajınız şifrelenmeden önce ve şifresi çözüldükten sonra okunabilir. Cihaz ele geçirilirse saldırganın şifreyi kırmasına gerek kalmayabilir."
      ],
      [
        "02",
        "Gözetim çağında mahremiyet.",
        "Her bağlantı bir iz bırakır. Yapay zekâ bu izleri birleştirmeyi, konuşmaları analiz etmeyi ve yazılım açıklarını keşfetmeyi kolaylaştırabilir."
      ],
      [
        "03",
        "Hesaplama gücünün ötesinde.",
        "One-Time Pad (OTP), mesajın gizliliğini şifre çözmeyi zorlaştırarak değil, matematiksel bir güvenceyle korur. Bu güvencenin temeli anahtardır."
      ],
      [
        "04",
        "İki sistem. Tek cihaz.",
        "Ağ bağlantısı BLACK alanına, sesiniz, ekranınız ve gizli anahtarlarınız RED alanına ait. İki alan arasında veri aktarımı için yalnızca ışık kullanılması hedefleniyor."
      ],
      [
        "05",
        "Her bit önemli.",
        "Mükemmel gizliliğin somut bir bedeli var: şifrelenen her bit için yeni bir gizli anahtar biti. Bir görüşmenin ne kadar anahtar gerektirdiğini hesaplayın."
      ],
      [
        "06",
        "Güvenliğin farklı katmanları.",
        "Signal, SimpleX, Tor ve Qubes önemli sorunları çözüyor. Bu araçların hangi tehditlere karşı koruma sağladığını ve otpphone'un nerede farklılaştığını keşfedin."
      ],
      [
        "07",
        "Kanıtlar.",
        "Orijinal raporları okuyun, belgelenmiş olayları inceleyin ve tasarımın dayandığı bilimi keşfedin."
      ],
      [
        "08",
        "Bağımsız incelemeye açık.",
        "Açık araştırma, tasarımın, varsayımların ve doğrulama çalışmalarının herkes tarafından incelenebilmesi demektir."
      ]
    ],
    "flowModes": [
      "Uçtan uca şifreleme",
      "Ele geçirilmiş cihaz",
      "Fiziksel ayrım"
    ],
    "flowNodes": [
      [
        "Gönderici",
        "Açık metin",
        "Ağ",
        "Şifreli metin",
        "Alıcı",
        "Açık metin"
      ],
      [
        "Gönderici",
        "Açığa çıkan metin",
        "Ağ",
        "Şifreli metin",
        "Alıcı",
        "Açık metin"
      ],
      [
        "RED",
        "Açık metin",
        "BLACK",
        "Şifreli metin",
        "Ağ",
        "Şifreli metin"
      ]
    ],
    "flowNotes": [
      "Ağdaki gözlemci şifreli veriyi görür. Mesajın iki ucundaki cihazlar ise okunabilir içeriği işler.",
      "Ele geçirilmiş cihaz, mesajı şifrelenmeden önce veya şifresi çözüldükten sonra açığa çıkarabilir. Şifreyi kırmak gerekmez.",
      "Tasarımda RED, açık metni ve anahtarları ağ bilgisayarından uzak tutar. BLACK yalnızca şifreli paketleri işler."
    ],
    "flowTitle": "Mesajın yolculuğu",
    "flowAside": "Güvenli bir kanal, güvenli bir cihaz demek değildir.",
    "flowText": "Zero-day, etkili bir yaması henüz bulunmayan güvenlik açığıdır. Zero-click saldırısı ise kullanıcının hiçbir işlem yapmasını gerektirmez. Belgelenmiş olaylar cihazın neden önemli olduğunu gösteriyor.",
    "flowDetail": "Uç nokta güvenliği kimin için önemli?",
    "flowDetailText": "Özel konuşmalar herkes için değerlidir. Gazeteciler, avukatlar, araştırmacılar ve kamu görevlileri özellikle güçlü saldırganlarla karşılaşabilir. Güvenlik, kullanılan uygulamanın isminden önce gerçek tehditleri anlamakla başlar.",
    "panels": [
      [
        "Gözlem",
        "Zamanlama, konum ve iletişim örüntüleri, tek bir mesajın içeriğinden daha fazlasını ortaya çıkarabilir."
      ],
      [
        "İlişkilendirme",
        "Ayrı gözlemler birleştirildiğinde daha anlamlı hale gelir."
      ],
      [
        "Çıkarım",
        "Yapay zekâ örüntüleri belirlemeyi ve güvenlik açığı araştırmalarını hızlandırabilir. Çıkarımları her zaman doğru değildir."
      ]
    ],
    "mathIntro": "Claude Shannon, 1949'da mükemmel gizliliğin matematiksel temelini ortaya koydu. Mesajla aynı uzunlukta, ondan bağımsız, eşit olasılıkla seçilmiş gizli bir anahtar yalnızca bir kez kullanıldığında, her olası mesaja karşılık gelen bir anahtar vardır. Şifreli metin tek başına mesaj hakkında ek bilgi vermez.",
    "secretTitle": "Aynı şifreli metin, farklı mesajlar",
    "secretHelp": "İki karakterli olası bir mesaj seçin. Her mesaj için aynı şifreli iki baytı üreten farklı bir anahtar vardır.",
    "secretLabels": [
      "Şifreli metin",
      "Olası mesaj",
      "Karşılık gelen anahtar"
    ],
    "stageAria": "Yönlü optik kanallarla bağlanan iki bağımsız RED ve BLACK alanı",
    "mathTitle": "XOR laboratuvarı",
    "mathHelp": "Mesajın veya anahtarın bitlerini değiştirin. Şifreli metin ve çözülen mesaj anında güncellenecek. Bu değerler yalnızca eğitim amaçlıdır.",
    "bitLabels": [
      "Mesaj",
      "Anahtar",
      "Şifreli",
      "Çözülen"
    ],
    "proof": "Neden her mesaj mümkün?",
    "proofText": "Sabit m mesajı ve c şifreli metni için yalnızca k = m XOR c anahtarı c'yi üretir. Eşit olasılıklı n bitlik anahtar P(C=c | M=m)=2⁻ⁿ olasılığını verir. Bu değer m'den bağımsızdır. Dolayısıyla koşullu olasılık tanımlı olduğunda Bayes kuralıyla P(M=m | C=c)=P(M=m) elde edilir. Uzunluk ve metaveri ayrıca ele alınmalıdır.",
    "macTitle": "Mesajı değiştirilmeye karşı korumak.",
    "macText": "OTP mesajın gizliliğini sağlar. Wegman–Carter doğrulaması ise ayrı gizli doğrulama verileri ve uygun bir evrensel karma ailesiyle mesajın bütünlüğünü korur. Saldırganın hesaplama gücü sınırsız olsa bile sahte etiketin kabul edilme olasılığı sınırlandırılabilir.",
    "macButton": "Şifreli paketin bir bitini değiştir",
    "macReset": "Orijinal paketi geri getir",
    "macOriginal": "Orijinal paket: doğrulama başarılı.",
    "macAltered": "Değiştirilen paket: bu örnekte doğrulama başarısız. Gerçek sahtecilik olasılığı seçilen yönteme ve parametrelerine bağlıdır.",
    "macNote": "Kavramsal gösterim; Wegman–Carter uygulaması değildir.",
    "red": [
      "RED / güvenilen alan",
      "Açık metin ve anahtarlar",
      "Mikrofon ve ses çıkışı",
      "Ekran ve fiziksel kontroller",
      "Bağımsız işlemci, bellek ve batarya",
      "Ağ bağlantısı için donanım yok"
    ],
    "black": [
      "BLACK / ağ alanı",
      "Yalnızca şifreli paketler",
      "Wi-Fi veya isteğe bağlı SIM bağlantısı",
      "Mikrofon, kamera ve ses çıkışı yok",
      "Bağımsız işlemci, bellek ve batarya",
      "RED ile ortak elektriksel veri yolu yok"
    ],
    "optic": "OPTİK",
    "archNote": "RED ve BLACK yerleşik güvenlik mühendisliği terimleridir. Ayrı optik gönderme ve alma kanalları elektriksel yalıtımı koruyarak haberleşmeyi sağlar. İlk tasarım hedefi sesli görüşme, sonraki hedef görüntülü iletişimdir.",
    "archMore": "Mühendislik koşulları ve kalan riskler",
    "archMoreText": "Optik alıcı paket biçimini denetlemeli, veriyi sunmadan önce doğrulamalı ve tekrar gönderilen paketleri reddetmelidir. Çift yönlü bağlantı tam bir air-gap değildir. Ayrıştırıcı kusurları, yan kanallar, tedarik zinciri, güç sistemleri ve fiziksel erişim doğrulama gerektirir.",
    "budgetTitle": "Ne kadar anahtar gerekir?",
    "rate": "Her yöndeki veri hızı",
    "capacity": "Cihaz başına anahtar kapasitesi (GB)",
    "duration": "Görüşme süresi (saat)",
    "used": "Gerekli anahtar miktarı",
    "available": "Tahmini toplam görüşme süresi",
    "budgetNote": "İki yönlü, sabit veri hızı ve ondalık GB üzerinden hesaplanır. Protokol başlıkları, doğrulama verileri, dolgu ve kullanılamayan anahtar aralıkları dahil değildir.",
    "engineering": [
      [
        "Rastgelelik",
        "Güvenlik anahtarın kalitesiyle başlar. Fiziksel gürültünün ne kadar öngörülemez olduğu ölçülmelidir. Ortam sesi tek başına yeterli sayılmaz; kısa bir tohumdan deterministik üreteçle gerçek OTP elde edilemez."
      ],
      [
        "Anahtar yönetimi",
        "Her iletişim yönü için ayrı anahtar havuzu ve ayrı doğrulama verileri gerekir. Bir kez ayrılan anahtar aralığı güç kesintisinden sonra dahi tekrar kullanılmamalıdır."
      ],
      [
        "Donanım güvenliği",
        "Bağımsız güç sistemleri, mümkün olduğunca küçük bir güvenilen yazılım tabanı ve güvenli anahtar saklama tasarımın parçasıdır. Depolama ortamının temizlenmesi ve acil durum koruması doğrulanmalıdır."
      ]
    ],
    "compareHead": [
      "Araç",
      "Sağladığı koruma",
      "Koruma kapsamı dışında"
    ],
    "compare": [
      [
        "Signal / SimpleX",
        "E2EE; farklı metaveri tasarımları",
        "Tamamen ele geçirilmiş uç noktanın güvenliği"
      ],
      [
        "Tails",
        "İz bırakmamayı hedefleyen işletim sistemi ve Tor odaklı iş akışları",
        "Ele geçirilmiş firmware veya donanıma güven"
      ],
      [
        "Tor Browser",
        "Ağ mahremiyeti ve anonimlik önlemleri",
        "Mükemmel anonimlik veya güvenilen yerel donanım"
      ],
      [
        "Qubes OS",
        "Güvenlik alanları arasında izolasyon",
        "Her donanım veya hypervisor ihlaline karşı dokunulmazlık"
      ],
      [
        "PQC",
        "Varsayımlar altında bilinen kuantum saldırılarına direnç",
        "Bilgi teorik gizlilik"
      ],
      [
        "otpphone",
        "Araştırma hedefi: koşullu mükemmel gizlilik ve donanım ayrımı",
        "Doğrulanmış bütün cihaz güvenliği, anonimlik veya fiziksel zorlamaya direnç"
      ]
    ],
    "sourceLink": "Orijinal kaynak ↗",
    "filter": [
      "Tümü",
      "Olaylar",
      "Temeller",
      "Standartlar",
      "Araçlar"
    ],
    "sourceIntro": "Orijinal raporlar, akademik çalışmalar ve standartlar. Vaka arşivinde olay ve yayın tarihleri ayrı gösterilir.",
    "research": [
      [
        "Matematik",
        "OTP'nin mükemmel gizliliği ve uygun doğrulama yöntemlerinin sahtecilik olasılığı için matematiksel güvenceler."
      ],
      [
        "Mimari",
        "Bağımsız RED ve BLACK alanları, optik veri aktarımı, çevrimdışı anahtar temini. Önce sesli, ardından görüntülü iletişim."
      ],
      [
        "Doğrulama",
        "Entropi, anahtar yönetimi, optik arayüz güvenliği, trafik analizi, yan kanallar, firmware ve bağımsız denetim."
      ]
    ],
    "manifesto": "Mahremiyet, saldırganların hesaplama gücüne bağlı olmamalı.",
    "manifestoBody": "Özel iletişim bir ayrıcalık değil, bir hak olmalı. otpphone, matematiğin ve donanımın bu hakkı nasıl koruyabileceğini araştıran bağımsız, kâr amacı gütmeyen bir proje.",
    "footer": "Araştırma sürümü · R2.0 · 2026",
    "footer2": "Takip yok. Hesap yok. Bağımsız araştırma."
  }
};
window.SOURCES=window.OTPRegisterData.sources;
