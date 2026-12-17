/* =====================================================================
   SAHNE TASARIMLARI — her sahne, menüdeki kendi butonunun alt menüsü
   üzerine kurulur. Arka plan ve geçiş, senin menü videondan alınır;
   aşağıdaki öğeler oyundaki İngilizce yazıların üstünü aynı renk ve
   şekildeki kutularla örtüp Türkçe içeriği yazar.

   Öğe biçimi: [tür, x, y, genişlik, yükseklik, açı, ayarlar]
     'b'     → yazılı kutu   { bg, fg, f:'imp'|'body'|'heavy', s:yazı boyu, t:yazı, a:'l'|'c'|'r', it:eğik }
     'ill'   → anlatıcı çizim çerçevesi { key }
     'sahne' → COMMAND yazısının yerine gelen "SAHNE" paneli
     'row'   → görev satırı { bg, stamp, t, grade }
     'pr'    → persona satırı { bg, sub, t }
     'rn'    → fidye notu harfleri { t, mode, s, sel }
     'panel' → siyah bilgi paneli { title, t, ill }
   n: geçişteki kare sayısı, cover: Türkçe örtülerin geldiği kare (0'dan sayılır),
   idle: geçiş bitince ileri-geri oynayan boşta döngünün kare sayısı
   Koordinatlar 1920x1080 sahneye göredir.
   ===================================================================== */
window.SAHNELER = {

  /* 01 BAŞLANGIÇ — EQUIP (sunum alanı: sağdaki gri bant)
     Ekipman listesi ve ekip isimleri karelerden temizlendi; seçili şeritte "Joker".
     cover 13: "COMMAND" yazısının geldiği kare — SAHNE paneli tam o anda üstüne oturur */
  equip: {
    bg: 'assets/menu/sub/equip.jpg', seq: 'equip', n: 25, cover: 13, idle: 8,
    els: [
      ['foto', 1100, 60, 580, 326, 2, { src: 'assets/gorseller/01-metro.mp4', cap: 'Ren metroda uyanıyor', not: 'Hikâye burada başlıyor: Ren Amamiya, Tokyo yolunda.' }],
      ['foto', 1210, 498, 500, 281, -3, { src: 'assets/gorseller/01-sabika.mp4', cap: 'Haksız yere suçlu', not: 'Kadını sarhoş siyasetçiden korudu, suçlu o oldu: sabıka, okuldan atılma, Tokyo’da 1 yıl denetim.' }],
      ['sahne', 40, 650, 830, 300, -8, {}]
    ]
  },

  /* 02 TOKYO — CONFIDANT (sunum alanı: Arcana altındaki siyah alan)
     Igor'un Türkçe açıklaması kutusuz yazılır, oyundaki yazının yerine oturduğu karede (23) belirir. */
  conf: {
    bg: 'assets/menu/sub/conf.jpg', seq: 'conf', n: 29, cover: 23, idle: 11,
    els: [
      ['foto', 1244, 304, 360, 203, -2, { src: 'assets/gorseller/02-leblanc.jpg', cap: 'Sojiro’nun kafesi', not: 'Tavan arasında kalıyor. Sojiro: “Sorun çıkarırsan seni geri gönderirim.”' }],
      ['foto', 1590, 326, 310, 178, 3, { src: 'assets/gorseller/02-uygulama.jpg', cap: 'Silinmeyen uygulama', not: 'Telefonda kendiliğinden beliriyor, silse de geri geliyor.' }],
      ['b', 146, 898, 720, 170, -3, { fg: '#fff', f: 'desc', s: 33, a: 'l', t: 'Kadife Oda\'nın efendisi. “Özgürlüğe giden rehabilitasyon” adı altında seni izler ve sana yol gösterir.' }]
    ]
  },

  /* 03 ŞATO — STATS (sunum alanı: sol taraf; yıldız oyundaki hâliyle)
     Beyaz LV şeridine başlık yazılır. */
  stats: {
    bg: 'assets/menu/sub/stats.jpg', seq: 'stats', n: 24, cover: 12, idle: 8,
    els: [
      ['b', 290, 178, 540, 88, -7.5, { fg: '#0a0a0a', f: 'imp', s: 62, it: 1, t: 'OKULUN İLK GÜNÜ' }],
      ['foto', 52, 340, 380, 214, -3, { src: 'assets/gorseller/03-okul.jpg', cap: 'Yağmurlu ilk gün', not: 'Kamoshida Ann’i arabasına alıyor. Ryuji: “Okulu kendi şatosu sanıyor.”' }],
      ['foto', 456, 330, 400, 225, 2, { src: 'assets/gorseller/03-sato.mp4', cap: 'Okulun yerinde bir şato', not: 'Uygulama bu sözleri duyup kendiliğinden çalışıyor; Ren ve Ryuji şatoda.' }]
    ]
  },

  /* 04 UYANIŞ — PERSONA (sunum alanı: sağ taraf)
     Sol liste oyundaki hâliyle; en üst satır "Joker · Arsène" (karelere işlendi). */
  persona: {
    bg: 'assets/menu/sub/persona.jpg', seq: 'persona', n: 23, cover: 17, idle: 9,
    els: [
      ['foto', 1440, 86, 420, 236, 3, { src: 'assets/gorseller/04-kral.jpg', cap: 'Kral Kamoshida', not: 'Bilişsel dünya: okulu krallığı, öğrencileri kölesi gibi görüyor.' }],
      ['foto', 812, 104, 560, 315, -2, { src: 'assets/gorseller/04-uyanis.mp4', cap: 'Maske sökülüyor', not: 'Ryuji ölmek üzereyken Ren’in yüzünde maske beliriyor; Ren onu söküp atıyor.' }],
      ['foto', 870, 560, 500, 281, 2, { src: 'assets/gorseller/04-arsene.jpg', cap: 'Persona uyanıyor', not: 'Persona: kişinin içindeki gücün somutlaşmış hâli.' }],
      ['foto', 1442, 480, 420, 236, -2, { src: 'assets/gorseller/04-morgana.jpg', cap: 'Morgana', not: 'Hücrede buldukları Morgana’nın yardımıyla şatodan kaçıyorlar.' }]
    ]
  },

  /* 05 KAMOSHİDA — ITEM (sunum alanı: sağdaki liste paneli; kırmızı şerit başlık)
     cover 12: COMMAND yazısının geldiği kare */
  item: {
    bg: 'assets/menu/sub/item.jpg', seq: 'item', n: 28, cover: 12, idle: 10,
    els: [
      ['b', 1150, 114, 600, 52, -1, { fg: '#fff', f: 'imp', s: 40, a: 'l', t: 'KAMOSHİDA’NIN GERÇEK YÜZÜ' }],
      ['foto', 1096, 188, 360, 203, -2, { src: 'assets/gorseller/05-kamoshida.jpg', cap: 'Okulun “gururu”', not: 'Olimpiyat madalyalı koç; Ren’in sabıkasını yayan da o.' }],
      ['foto', 1478, 196, 316, 177, 3, { src: 'assets/gorseller/05-ryuji.jpg', cap: 'Ryuji uyanıyor', not: 'Kamoshida bacağını kırmış; şatoda Ryuji de uyanıyor.' }],
      ['foto', 1340, 462, 370, 208, 1, { src: 'assets/gorseller/05-hazine.jpg', cap: 'Hazine = çarpık arzu', not: 'Çalınırsa kişi arzusundan kurtulur, yaptıklarının suçluluğunu çeker.' }],
      ['sahne', 660, 752, 640, 270, -10, {}]
    ]
  },

  /* 06 SHİHO — SKILL (sunum alanı: sağdaki siyah alan)
     cover 15: COMMAND yazısının geldiği kare */
  skill: {
    bg: 'assets/menu/sub/skill.jpg', seq: 'skill', n: 26, cover: 15, idle: 17,
    els: [
      ['foto', 1150, 112, 640, 391, -2, { src: 'assets/gorseller/06-shiho.jpg', cap: 'Shiho', not: 'Kamoshida hıncını Ann’in arkadaşı Shiho’dan alıyor; Shiho çatıdan atlıyor, ağır yaralı kurtuluyor. Kamoshida, Ren ve Ryuji’yi okuldan attırmakla tehdit ediyor.' }],
      ['sahne', 640, 722, 700, 292, -11, {}]
    ]
  },

  /* 07 ÇAĞRI KARTI — REQUEST (sunum alanı: sağdaki liste; kırmızı şerit başlık)
     Sol taraf (Phan-Site) oyundaki hâliyle. */
  request: {
    bg: 'assets/menu/sub/request.jpg', seq: 'request', n: 27, cover: 15, idle: 10,
    els: [
      ['b', 900, 286, 760, 56, -0.8, { fg: '#fff', f: 'imp', s: 44, a: 'l', t: 'KALBİNİ ÇALACAĞIZ' }],
      ['foto', 800, 388, 440, 227, -2, { src: 'assets/gorseller/07-ann.mp4', cap: 'Ann de uyanıyor', not: 'Kamoshida’nın gözünde bir oyuncak olduğunu görünce maskesini söküyor.' }],
      ['foto', 1310, 382, 320, 229, 3, { src: 'assets/gorseller/07-kart.jpg', cap: 'Çağrı kartı', not: 'Hazine sis gibi; kart asılınca somutlaşıyor.' }],
      ['foto', 836, 702, 420, 236, 2, { src: 'assets/gorseller/07-tac.jpg', cap: 'Hazine: taç', not: 'Kart Kamoshida’yı korkutuyor; taç ortaya çıkıyor ve çalınıyor.' }],
      ['foto', 1350, 700, 410, 208, -2, { src: 'assets/gorseller/07-canavar.jpg', cap: 'Canavar Kamoshida', not: 'Ann onu öldürmüyor: “Git ve suçlarını itiraf et.” Taç madalyaya dönüşüyor.' }]
    ]
  },

  /* 08 KAPANIŞ — SYSTEM (sunum alanı: sol taraf)
     Sağdaki sistem menüsü oyundaki hâliyle. Solda itiraf sahnesi ve Joker karesi
     (opening.mp4, 77,7. sn), altında çağrı kartı harfleriyle teşekkür.
     giris:'kay' → menü oturunca kartlar kayarak, harfler tek tek düşerek gelir. */
  system: {
    bg: 'assets/menu/sub/system.jpg', seq: 'system', n: 27, cover: 24, idle: 8, giris: 'kay',
    els: [
      ['foto', 70, 70, 620, 349, -3, { src: 'assets/gorseller/08-itiraf.mp4', cap: 'İtiraf', not: 'Kamoshida tüm okulun önünde her şeyi itiraf ediyor; Ren ve Ryuji okulda kalıyor.' }],
      ['foto', 610, 34, 250, 141, 5, { src: 'assets/gorseller/kapanis.jpg' }],
      ['rn', 70, 610, 0, 0, -3, { t: 'DİNLEDİĞİNİZ İÇİN', s: 54, mode: 'box', al: 'l', pop: 250 }],
      ['rn', 96, 700, 0, 0, -3, { t: 'TEŞEKKÜRLER!', s: 86, mode: 'box', al: 'l', pop: 650 }]
    ]
  }
};
