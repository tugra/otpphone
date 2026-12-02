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
window.SOURCES=[
["incident","2021-09-13","Citizen Lab · FORCEDENTRY","A zero-click spyware exploit documented in the wild.","Sahada belgelenmiş zero-click casus yazılım açığı.","https://citizenlab.ca/research/forcedentry-nso-group-imessage-zero-click-exploit-captured-in-the-wild/"],
["incident","2023-09-07","Citizen Lab · BLASTPASS","A zero-click, zero-day iPhone exploit; publication September 2023.","Zero-click ve zero-day iPhone açığı; yayın Eylül 2023.","https://citizenlab.ca/blastpass-nso-group-iphone-zero-click-zero-day-exploit-captured-in-the-wild/"],
["incident","2026-03-18","Google GTIG · DarkSword","Report on a full-chain iOS exploit using multiple zero-days.","Birden fazla zero-day kullanan iOS saldırı zinciri raporu.","https://cloud.google.com/blog/topics/threat-intelligence/darksword-ios-exploit-chain"],
["incident","2026-05-11","Google GTIG · AI-assisted exploitation","GTIG reports an observed zero-day it assesses was developed with AI; this is an assessment, not a general claim.","GTIG, yapay zekâ ile geliştirildiğini değerlendirdiği bir zero-day gözlemlediğini bildiriyor; bu genel bir iddia değil, değerlendirmedir.","https://cloud.google.com/blog/topics/threat-intelligence/ai-vulnerability-exploitation-initial-access"],
["foundation","1949","Claude E. Shannon · Communication Theory of Secrecy Systems","Mathematical foundation of perfect secrecy.","Mükemmel gizliliğin matematiksel temeli.","https://doi.org/10.1002/j.1538-7305.1949.tb00928.x"],
["foundation","1981","Wegman & Carter · New Hash Functions and Their Use in Authentication and Set Equality","Universal hashing and authentication.","Evrensel karma ve doğrulama.","https://doi.org/10.1016/0022-0000(81)90033-7"],
["standard","2007","IETF · RFC 4949","Established RED/BLACK security terminology.","Yerleşik RED/BLACK güvenlik terminolojisi.","https://datatracker.ietf.org/doc/html/rfc4949"],
["standard","2018","NIST · SP 800-90B","Entropy source design and validation; not an automatic proof of OTP quality.","Entropi kaynağı tasarımı ve doğrulama; OTP kalitesinin otomatik ispatı değildir.","https://csrc.nist.gov/pubs/sp/800/90/b/final"],
["standard","2024","NIST · FIPS 203","ML-KEM: standardized post-quantum key encapsulation under computational assumptions.","ML-KEM: hesaplamalı varsayımlara dayanan standart post-kuantum anahtar kapsülleme.","https://csrc.nist.gov/pubs/fips/203/final"],
["standard","2025","NIST · SP 800-88 Rev. 2","Media sanitization guidance; flash storage requires careful verification.","Medya sanitizasyonu rehberi; flash depolama dikkatli doğrulama gerektirir.","https://csrc.nist.gov/pubs/sp/800/88/r2/final"],
["tool","—","Qubes OS · Security design goals","Security by compartmentalization, documented by the project.","Projenin belgelediği bölümlendirme yoluyla güvenlik.","https://doc.qubes-os.org/en/latest/developer/system/security-design-goals.html"],
["tool","—","Tor Project · Browser safety","Official guidance describes limits of anonymity protections.","Resmî rehber anonimlik önlemlerinin sınırlarını açıklar.","https://support.torproject.org/tor-browser/security/using-tb-safely/"],
["tool","—","SimpleX · Security policy","Project threat model and vulnerability scope.","Projenin tehdit modeli ve güvenlik açığı kapsamı.","https://simplex.chat/security/"]
];
window.SOURCES.push(
["incident","2020-12-20","Citizen Lab · The Great iPwn","Incident: July-August 2020. Citizen Lab documented Pegasus infections on 36 Al Jazeera staff phones; the report identifies the suspected zero-click chain.","Olay: Temmuz-Ağustos 2020. Citizen Lab, 36 Al Jazeera çalışanının telefonundaki Pegasus bulaşmalarını ve şüphelenilen zero-click zincirini belgeledi.","https://citizenlab.ca/research/the-great-ipwn-journalists-hacked-with-suspected-nso-group-imessage-zero-click-exploit/"],
["standard","2026-10-27","NIST · IR 8547","Final transition roadmap from quantum-vulnerable public-key standards to PQC; this does not establish a practical break of PQC.","Kuantuma karşı savunmasız açık anahtarlı standartlardan PQC'ye geçişin nihai yol haritası; PQC'nin pratik olarak kırıldığını göstermez.","https://csrc.nist.gov/pubs/ir/8547/final"],
["tool","2025","Signal · Post-Quantum Ratchets","Official SPQR announcement: quantum resilience with forward secrecy and post-compromise recovery goals.","Resmî SPQR duyurusu: ileri gizlilik ve ihlal sonrası toparlanma hedefleriyle kuantuma direnç.","https://signal.org/blog/spqr/"],
["tool","n.d.","Tails · Using untrusted computers","Official English documentation strings explain firmware and physical hardware compromises.","Resmî İngilizce dokümantasyon metinleri firmware ve fiziksel donanım ihlallerini açıklar.","https://translate.tails.net/projects/tails/wikisrcdocaboutwarningscomputerpo/en/"]
);
window.SOURCES.sort((a,b)=>a[0]===b[0]?b[1].localeCompare(a[1]):0);

window.SOURCES.push(...[["incident","2023-04-18","Citizen Lab · Triple Threat","Forensic analysis identified three Pegasus zero-click chains used during 2022 against civil-society targets.","Adli inceleme 2022 boyunca sivil toplum hedeflerine karşı kullanılan üç Pegasus zero-click zincirini ortaya koydu.","https://citizenlab.ca/research/nso-groups-pegasus-spyware-returns-in-2022/"],["incident","2024-08-29","Google TAG · Watering-hole campaigns","Google reported campaigns on compromised Mongolian government websites that targeted older mobile software with already-patched vulnerabilities.","Google ele geçirilmiş Moğolistan hükûmeti sitelerinde, yamaları yayımlanmış açıklarla eski mobil yazılımları hedefleyen kampanyalar bildirdi.","https://blog.google/threat-analysis-group/state-backed-attackers-and-commercial-surveillance-vendors-repeatedly-use-the-same-exploits/"],["incident","2025-06-12","Citizen Lab · Graphite Caught","Forensic findings linked two journalists to Paragon’s Graphite targeting; one device had a confirmed compromise in January and early February.","Adli bulgular iki gazetecinin Paragon Graphite ile hedeflendiğini gösterdi; bir cihazda ocak ve şubat başında doğrulanmış ihlal vardı.","https://citizenlab.ca/research/first-forensic-confirmation-of-paragons-ios-mercenary-spyware-finds-journalists-targeted/"],["standard","2024","NIST · What is post-quantum cryptography?","Overview of quantum risk and harvest-now-decrypt-later.","Kuantum riski ve bugün topla, sonra çöz yaklaşımı.","https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography"]]);

window.SOURCES.push(...[["incident","2016-08-24","Citizen Lab · The Million Dollar Dissident","Researchers analyzed an attempted Pegasus intrusion targeting a human rights defender in the UAE and reproduced the attack on a test device.","Araştırmacılar BAE'deki bir insan hakları savunucusunu hedefleyen Pegasus girişimini analiz etti ve saldırıyı bir test cihazında yeniden üretti.","https://citizenlab.ca/research/million-dollar-dissident-iphone-zero-day-nso-group-uae/"],["incident","2018-09-18","Citizen Lab · Hide and Seek","Internet measurements identified suspected Pegasus infrastructure and operations associated with 45 countries.","İnternet ölçümleri 45 ülkeyle ilişkilendirilen şüpheli Pegasus altyapısını ve faaliyetlerini ortaya koydu.","https://citizenlab.ca/research/hide-and-seek-tracking-nso-groups-pegasus-spyware-to-operations-in-45-countries/"],["incident","2021-12-16","Citizen Lab · Pegasus vs. Predator","Forensic analysis confirmed Predator infections in two devices; one was also infected with Pegasus.","Adli inceleme iki cihazda Predator enfeksiyonunu doğruladı; cihazlardan birinde Pegasus da bulundu.","https://citizenlab.ca/research/pegasus-vs-predator-dissidents-doubly-infected-iphone-reveals-cytrox-mercenary-spyware/"],["incident","2023-09-22","Citizen Lab · Predator in the Wires","Researchers documented repeated targeting of a former Egyptian MP, including network injection. They attributed the network injection to the Egyptian government with high confidence.","Araştırmacılar eski bir Mısırlı milletvekilinin ağ üzerinden müdahale dahil tekrarlanan saldırılarla hedeflendiğini belgeledi. Ağ müdahalesini yüksek güvenle Mısır hükûmetine atfettiler.","https://citizenlab.ca/research/predator-in-the-wires-ahmed-eltantawy-targeted-with-predator-spyware-after-announcing-presidential-ambitions/"],["incident","2026-04-08","Access Now · Espionage for Repression","Access Now reported attempts to compromise the online accounts of two Egyptian civil-society figures. Neither account was ultimately compromised in those attempts.","Access Now iki Mısırlı sivil toplum mensubunun çevrimiçi hesaplarını ele geçirme girişimlerini bildirdi. Bu girişimler iki hesabı da ele geçiremedi.","https://www.accessnow.org/mena-phishing-2026/"],["incident","2021-07-18","Amnesty International · Pegasus forensic methodology","Mobile forensic research and methodology for detecting traces of Pegasus.","Pegasus izlerini tespit etmek için mobil adli araştırma ve yöntemler.","https://www.amnesty.org/en/documents/doc10/4487/2021/en/"],["foundation","2005","IETF · RFC 4086","Randomness requirements for security and pitfalls of insufficient entropy.","Güvenlik için rastgelelik gereksinimleri ve yetersiz entropinin riskleri.","https://www.rfc-editor.org/info/rfc4086/"],["standard","2024-08-13","NIST · FIPS 204","ML-DSA digital signature standard.","ML-DSA dijital imza standardı.","https://csrc.nist.gov/pubs/fips/204/final"],["standard","2024-08-13","NIST · FIPS 205","SLH-DSA stateless hash-based signature standard.","SLH-DSA durum tutmayan karma tabanlı imza standardı.","https://csrc.nist.gov/pubs/fips/205/final"],["tool","n.d.","Signal · Double Ratchet specification","Ratchet protocol design and protection against later key compromise.","Ratchet protokolünün tasarımı ve sonradan anahtar ihlaline karşı koruma.","https://signal.org/docs/specifications/doubleratchet/"],["tool","n.d.","SimpleX · Chat protocol","Technical message formats and protocol definitions.","Teknik mesaj biçimleri ve protokol tanımları.","https://simplex.chat/docs/protocol/simplex-chat.html"],["tool","n.d.","Tor · Remaining attacks on onion routing","Official discussion of traffic correlation and timing limitations.","Trafik ilişkilendirme ve zamanlama risklerinin resmî açıklaması.","https://support.torproject.org//about-tor/security/attacks-on-onion-routing/"],["tool","n.d.","Qubes OS · FAQ","Compartmentalization and the role of the hypervisor.","Bölümlere ayırma yaklaşımı ve hipervizörün rolü.","https://doc.qubes-os.org/en/latest/introduction/faq.html"]]);

window.SOURCES.push(...[["incident","2019-10-29","Citizen Lab · WhatsApp targeting","Researchers identified more than 100 civil-society members targeted in the WhatsApp spyware campaign.","Araştırmacılar WhatsApp üzerinden yürütülen casus yazılım kampanyasında hedef alınan 100'den fazla sivil toplum mensubunu tespit etti.","https://citizenlab.ca/research/nso-q-cyber-technologies-100-new-abuse-cases/"],["incident","2021-08-24","Citizen Lab · From Pearl to Pegasus","Forensic analysis identified nine Bahraini activists whose iPhones were compromised; some cases involved zero-click exploits.","Adli inceleme dokuz Bahreynli aktivistin iPhone cihazlarının ele geçirildiğini ortaya koydu. Bazı vakalarda zero-click açıkları kullanıldı.","https://citizenlab.ca/research/bahrain-hacks-activists-with-nso-group-zero-click-iphone-exploits/"],["incident","2022-05-19","Google TAG · Android Predator campaigns","Google documented three campaigns targeting Android users and assessed with high confidence that Cytrox packaged the exploits.","Google, Android kullanıcılarını hedefleyen üç kampanyayı belgeledi ve açıkların Cytrox tarafından paketlendiğini yüksek güvenle değerlendirdi.","https://blog.google/threat-analysis-group/protecting-android-users-from-0-day-attacks/"],["incident","2023-04-11","Citizen Lab · Sweet QuaDreams","Investigators identified at least five civil-society victims and evidence of a suspected iOS zero-click mechanism associated with QuaDream.","Araştırmacılar en az beş sivil toplum mağdurunu ve QuaDream ile ilişkilendirilen şüpheli bir iOS zero-click mekanizmasının izlerini belirledi.","https://citizenlab.ca/research/spyware-vendor-quadream-exploits-victims-customers/"],["incident","2025-03-19","Citizen Lab · Virtue or Vice?","Researchers examined Paragon infrastructure and forensic evidence; WhatsApp notified approximately 90 accounts of suspected targeting.","Araştırmacılar Paragon altyapısını ve adli kanıtları inceledi; WhatsApp yaklaşık 90 hesaba hedef alınmış olabileceklerini bildirdi.","https://citizenlab.ca/research/a-first-look-at-paragons-proliferating-spyware-operations/"],["incident","2026-07-03","Citizen Lab · European Parliament espionage","Citizen Lab confirmed repeated Pegasus infections of a former European Parliament member while serving on its spyware inquiry committee.","Citizen Lab, casus yazılımları inceleyen komitede görev yaptığı dönemde bir Avrupa Parlamentosu üyesinin cihazının defalarca Pegasus ile ele geçirildiğini doğruladı.","https://citizenlab.ca/research/member-of-committee-investigating-spyware-hacked-with-pegasus/"],["incident","2026-09-02","Citizen Lab · Serbian student activist","Citizen Lab and SHARE Foundation reported high-confidence forensic indicators of Pegasus infection through an iMessage zero-click exploit.","Citizen Lab ve SHARE Foundation, iMessage zero-click açığı üzerinden Pegasus enfeksiyonuna ilişkin yüksek güvenilirlikte adli bulgular bildirdi.","https://citizenlab.ca/research/pegasus-spyware-infection-of-serbian-activist/"],["incident","2026-10-15","Citizen Lab · AdFection","Investigators linked targeted advertising to Candiru infections at Al Jazeera; at least 45 devices were targeted during the campaigns.","Araştırmacılar Al Jazeera'daki Candiru enfeksiyonlarını hedefli reklamlarla ilişkilendirdi. Kampanyalarda en az 45 cihaz hedef alındı.","https://citizenlab.ca/research/how-discover-tech-turned-targeted-ads-into-a-pipeline-for-spyware/"],["standard","2025","NIST · SP 800-90C","Random bit generator constructions combining entropy sources with generator mechanisms. A deterministic expansion alone does not supply fresh OTP entropy.","Entropi kaynaklarıyla üreteç mekanizmalarını birleştiren rastgele bit üreteci yapıları. Deterministik genişletme tek başına yeni OTP entropisi sağlamaz.","https://csrc.nist.gov/pubs/sp/800/90/c/final"],["standard","2018","NIST · SP 800-193","Guidelines for protecting, detecting unauthorized changes to and recovering platform firmware.","Platform firmware'ini koruma, yetkisiz değişiklikleri tespit etme ve kurtarma rehberi.","https://csrc.nist.gov/pubs/sp/800/193/final"],["tool","2023","Signal · PQXDH specification","Post-quantum key agreement specification and its security assumptions.","Kuantum sonrası anahtar anlaşması belirtimi ve güvenlik varsayımları.","https://signal.org/docs/specifications/pqxdh/"],["tool","2018-10-29","Signal · Sealed sender","Design intended to reduce sender metadata available to the service.","Servisin görebildiği gönderici metaverisini azaltmaya yönelik tasarım.","https://signal.org/blog/sealed-sender/"],["incident","2024","Google TAG · Buying Spying","Research into the commercial surveillance vendor ecosystem, rather than a count of all victims.","Tüm mağdurların sayımı değil, ticari gözetim şirketlerinin ekosistemi üzerine araştırma.","https://blog.google/threat-analysis-group/commercial-surveillance-vendors-google-tag-report/"],["incident","2023","Google TAG · Spyware vendors use 0-days and n-days","Reported campaigns targeting mobile platforms using both newly discovered and previously patched vulnerabilities.","Hem yeni keşfedilen hem daha önce yamalanan açıkları kullanan mobil saldırı kampanyaları.","https://blog.google/threat-analysis-group/spyware-vendors-use-0-days-and-n-days-against-popular-platforms/"],["incident","2022-07-27","Google TAG · Efforts to counter spyware","Congressional testimony on the commercial spyware market and defensive efforts.","Ticari casus yazılım pazarı ve savunma çalışmaları hakkında Kongre'ye sunulan ifade.","https://blog.google/threat-analysis-group/googles-efforts-to-identify-and-counter-spyware/"]]);

window.SOURCES.push(...[["tool","n.d.","STMicroelectronics · STM32H743ZI","Manufacturer specifications for the candidate RED MCU; hardware and firmware must still be reviewed.","RED mikrodenetleyici adayı için üretici özellikleri; donanım ve firmware ayrıca incelenmeli.","https://www.st.com/en/microcontrollers-microprocessors/stm32h743zi.html"],["tool","2026-04","STMicroelectronics · UM2407 Rev 6 (MB1364)","Development board includes network and debug interfaces, so it is not the final RED platform.","Geliştirme kartı ağ ve debug arayüzleri içerir; nihai RED platformu değildir.","https://www.st.com/resource/en/user_manual/um2407-stm32h7-nucleo144-board-stmicroelectronics.pdf"],["tool","n.d.","Raspberry Pi · Zero 2 W","Development board with wireless LAN and Bluetooth; not the restricted production BLACK design.","Wi-Fi ve Bluetooth içeren geliştirme kartı; kısıtlı üretim BLACK tasarımı değildir.","https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/"],["tool","n.d.","Raspberry Pi · Zero","Alternative bench board; no integrated wireless, still includes unused interfaces.","Alternatif deney kartı; dahili kablosuz bağlantı yok, kullanılmayan arayüzler mevcut.","https://www.raspberrypi.com/products/raspberry-pi-zero/"],["tool","n.d.","SIMCom · SIM7600 family","Cellular module family with GNSS; deferred under the stricter component requirements.","GNSS içeren hücresel modül ailesi; daha katı bileşen şartları nedeniyle ertelendi.","https://www.simcom.com/product/SIM7600.html"],["tool","n.d.","Broadcom · AFBR-1624Z","650 nm optical transmitter candidate for independent short fiber paths.","Bağımsız kısa fiber yolları için 650 nm optik verici adayı.","https://www.broadcom.com/products/fiber-optic-modules-components/industrial/industrial-control-general-purpose/650nm/afbr-1624z"],["tool","n.d.","Broadcom · AFBR-2624Z","Matching optical receiver candidate; integration requires electrical and optical validation.","Eş optik alıcı adayı; entegrasyon elektriksel ve optik doğrulama gerektirir.","https://www.broadcom.com/products/fiber-optic-modules-components/industrial/industrial-control-general-purpose/650nm/afbr-2624z"],["tool","n.d.","Waveshare · WM8960 Audio Board","Audio codec module documentation, including local audio control and data interfaces.","Yerel ses kontrolü ve veri arayüzleri dahil ses kodeki modülü dokümantasyonu.","https://www.waveshare.com/wiki/WM8960_Audio_Board"],["tool","n.d.","Waveshare · 3.5inch Capacitive Touch LCD","Candidate 320 × 480 display with separate display and touch interfaces.","Ayrı ekran ve dokunmatik arayüzleri olan 320 × 480 ekran adayı.","https://www.waveshare.com/wiki/3.5inch_Capacitive_Touch_LCD"],["tool","n.d.","STMicroelectronics · STM32CubeH7","MCU firmware package, proposed only as a minimal reviewed subset without networking in RED.","Mikrodenetleyici firmware paketi; RED için ağ içermeyen incelenmiş asgari alt küme önerilir.","https://www.st.com/en/embedded-software/stm32cubeh7.html"]]);

window.SOURCES.push(...[["standard","2012-09","IETF · RFC 6716: Opus audio codec","Candidate voice codec reference: frame duration, bit rate and coding tradeoffs. Embedded performance must be measured.","Aday ses kodeki kaynağı: paket süresi, bit hızı ve kodlama ödünleşimleri. Gömülü performans ölçülmeli.","https://www.rfc-editor.org/info/rfc6716/"],["tool","n.d.","Microchip · Getting Started with USART","An 8N1 serial character consists of ten line bits per eight data bits. This is a framing assumption, not a measured optical link.","8N1 seri karakteri sekiz veri biti için on hat biti içerir. Ölçülmüş optik bağlantı değil, çerçeveleme varsayımıdır.","https://onlinedocs.microchip.com/oxy/GUID-78D70ED6-D060-4984-8F25-B119A2A89ABB-en-US-3/GUID-BA123D56-04C4-40CB-93D5-644DF3FD9C1D.html"]]);

window.SOURCES.push(...[["tool","n.d.","STMicroelectronics · STM32H743/753 memory architecture","Manufacturer overview: Cortex-M7, up to 480 MHz, split SRAM banks and 1–2 MB flash in the family.","Üretici genel bakışı: Cortex-M7, 480 MHz'e kadar hız, ayrı SRAM bankaları ve ailede 1–2 MB flash.","https://www.st.com/en/microcontrollers-microprocessors/stm32h743-753.html"],["tool","n.d.","Raspberry Pi · Zero board documentation","Published Zero 2 W board dimensions and memory; dimensions exclude installation clearance.","Zero 2 W için yayımlanan kart ölçüleri ve bellek; ölçüler montaj boşluğunu içermez.","https://www.raspberrypi.com/documentation/computers/zero.html"],["tool","n.d.","Waveshare · 3.5inch Capacitive Touch LCD dimensions","Manufacturer lists the 61 × 92.44 mm module and 48.96 × 73.44 mm display area.","Üretici 61 × 92,44 mm modül ve 48,96 × 73,44 mm ekran alanı belirtir.","https://www.waveshare.com/product/3.5inch-capacitive-touch-lcd.htm"]]);
