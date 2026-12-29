/* =====================================================================
   SUNUM İÇERİĞİ — Yazıların hepsini buradan değiştirebilirsin.
   ---------------------------------------------------------------------
   • 8 bölüm = oyundaki ana menünün 8 butonu. Her bölüm bir hikâye sahnesi.
   • Konuşma metni: senin yazdığın metnin kısaltılmış hâli, bölümlere dağıtıldı.
   • Görseller ve ekrandaki kısa etiketler: js/scenes.js
   • Sahne slaytının alanları:
       baslik    → metin.html sayfasındaki başlık
       not       → o sahnede SÖYLEYECEĞİN metin (N tuşuyla açılır,
                   metin.html sayfasında toplu görünür)
   ===================================================================== */

window.SUNUM = {
  sunan: "",                                // ← Adını yaz, ör. "Ayşe Yılmaz"
  sinav: "TÜRKÇE KONUŞMA SINAVI",
  tamEkran: true,
  sureGoster: true,
  menuYazilari: false,                      // true yaparsan ana menünün sağındaki diğer oyun yazılarının da (KALBİNİZİ ÇALACAĞIM, KALP HIRSIZLARI, SAHNE) üstüne Türkçe kutular gelir

  giris: {
    logo: "assets/menu/intro-still.jpg",    // Video açılamazsa gösterilen sabit kare
    video: "assets/menu/intro-loop.mp4",    // Smash fragmanından kesilen sessiz döngü
    buton: "SUNUMA BAŞLA",
    ipucu: "TIKLA ya da ENTER"
  },

  etiket: {
    ust1: "KALBİNİZİ",
    ust2: "ÇALACAĞIM!",
    ekip: "KALP HIRSIZLARI",
    menu: "MENÜ",
    menuAlt: "BİR SAHNE SEÇ",
    komut: "SAHNE",
    sure: "SÜRE"
  },

  bolumler: [
    /* ------------------------------------------------------------ 01 */
    {
      ad: "BAŞLANGIÇ",
      alt: "equip",
      aciklama: "Ren Amamiya, haksız yere suçlu.",
      slaytlar: [{ baslik: "BAŞLANGIÇ", not: "Hikâye, Ren Amamiya adında bir lise öğrencisinin metroda uyanmasıyla başlıyor. Ren’in buraya gelme sebebi şu: Bir gece, sarhoş bir adamın bir kadını istismar etmeye çalıştığını görüyor ve araya giriyor. Ama bu adam nüfuzlu bir siyasetçi; kadını Ren’in aleyhine ifade vermeye zorluyor ve suçlu Ren oluyor. Sabıka kaydı alıyor, okulundan atılıyor ve bir yıllık denetimli serbestlik için Tokyo’da yeni bir okula gönderiliyor." }]
    },

    /* ------------------------------------------------------------ 02 */
    {
      ad: "TOKYO",
      alt: "conf",
      aciklama: "Sojiro'nun kafesi ve silinmeyen uygulama.",
      slaytlar: [{ baslik: "TOKYO", not: "Tokyo’da Sojiro adında bir adamın kafesinde, tavan arasında kalmaya başlıyor. Sojiro ilk gün ona “Bir sorun çıkarırsan seni geri gönderirim” diyor. Bu sırada Ren’in telefonunda tuhaf bir uygulama beliriyor. Ren siliyor ama uygulama her seferinde geri geliyor." }]
    },

    /* ------------------------------------------------------------ 03 */
    {
      ad: "ŞATO",
      alt: "stats",
      aciklama: "İlk gün: okulun yerinde bir şato.",
      slaytlar: [{ baslik: "ŞATO", not: "Okulun ilk günü Ren yağmurun dinmesini beklerken yanına Ann adında bir kız geliyor. Derken okulun beden eğitimi hocası Kamoshida arabasıyla yanaşıyor ve Ann istemeye istemeye biniyor. Arabanın arkasından Ryuji adında bir çocuk “Sapık herif, okulu kendi şatosu sanıyor” diye söyleniyor. İşte o an telefondaki uygulama bu kelimeleri algılayıp kendiliğinden çalışıyor. Ren’le Ryuji okula vardıklarında karşılarında okul yok, kocaman bir şato var." }]
    },

    /* ------------------------------------------------------------ 04 */
    {
      ad: "UYANIŞ",
      alt: "persona",
      aciklama: "Bilişsel dünya, maske ve Persona.",
      slaytlar: [{ baslik: "UYANIŞ", not: "Bu şato aslında Kamoshida’nın kafasının içi. Hikâyede buna bilişsel dünya deniyor, yani bir insanın dünyayı kafasında nasıl gördüğü. Kamoshida okulu kendi krallığı, öğrencileri de kölesi gibi gördüğü için burada taçlı bir kral. Askerler Ren’le Ryuji’yi yakalıyor ve Kamoshida, Ryuji’nin öldürülmesini emrediyor. Tam o anda Ren’in yüzünde bir maske beliriyor. Ren o maskeyi söküp atınca Persona’sı uyanıyor. Persona, kısaca kişinin içindeki gücün somutlaşmış hâli. Askerleri yeniyorlar ve hücrede tutulan Morgana’nın yardımıyla şatodan kaçıyorlar." }]
    },

    /* ------------------------------------------------------------ 05 */
    {
      ad: "KAMOSHİDA",
      alt: "item",
      aciklama: "Kamoshida'nın gerçek yüzü ve hazine.",
      slaytlar: [{ baslik: "KAMOSHİDA", not: "Gerçek dünyaya döndüklerinde okulda herkes Ren’in sabıkalı olduğunu biliyor. Bunu yayan da Kamoshida. Kamoshida olimpiyat madalyalı eski bir voleybolcu ve okulun gururu, o yüzden kimse ona karşı çıkamıyor. Hatta atletizm takımının yıldızı Ryuji’nin bacağını kırmış, suçu da ona atmış.\nRen’le Ryuji şatoya tekrar giriyor. Ryuji orada işkence edilen öğrencileri görünce dayanamıyor ve o da Persona’sını uyandırıyor. Morgana da onlara şunu anlatıyor: Her şatonun en derininde bir hazine var. Bu hazine, o kişiyi bu hâle getiren çarpık arzunun ta kendisi. Çalınırsa kişi o arzudan kurtuluyor ve yaptıkları için vicdan azabı çekiyor." }]
    },

    /* ------------------------------------------------------------ 06 */
    {
      ad: "SHİHO",
      alt: "skill",
      aciklama: "Shiho'nun düşüşü.",
      slaytlar: [{ baslik: "SHİHO", not: "Bu arada Kamoshida, Ann’e de sürekli baskı yapıyor. Ann onu reddedince Kamoshida hıncını Ann’in en yakın arkadaşı Shiho’dan alıyor. Ertesi gün Shiho, herkesin gözü önünde okulun çatısından atlıyor. Hayatta kalıyor ama ağır yaralanıyor. Ryuji artık kendini tutamıyor, Ren’le birlikte Kamoshida’nın odasına dalıyor. Kamoshida ise hiç oralı olmuyor; ikisini de okuldan attıracağını söylüyor." }]
    },

    /* ------------------------------------------------------------ 07 */
    {
      ad: "ÇAĞRI KARTI",
      alt: "request",
      aciklama: "Kalbini çalacağız.",
      slaytlar: [{ baslik: "ÇAĞRI KARTI", not: "Shiho’nun başına gelenlerden sonra Ann de ekibe katılıyor. Şatoda, Kamoshida’nın gözünde sadece bir oyuncak olduğunu görüyor ve bu öfkeyle o da maskesini söküp Persona’sını uyandırıyor. Ekip sonunda hazine odasına ulaşıyor ama hazine sis gibi, elle tutulamıyor. Çünkü hazine, sahibi onun çalınacağını öğrenmeden somutlaşmıyor. Bu yüzden okulun panolarına “Kalbini çalacağız” yazan kartlar asıyorlar.\nKartı gören Kamoshida paniğe kapılıyor ve hazinesi, yani tacı, ortaya çıkıyor. Ekip tacı çalıyor ama şatodaki Kamoshida canavara dönüşüp onlara saldırıyor. Kamoshida’yı yeniyorlar ama Ann onu öldürmüyor; “Git ve suçlarını itiraf et” deyip bırakıyor. Gerçek dünyaya döndüklerinde taç, Kamoshida’nın en değer verdiği şeye, olimpiyat madalyasına dönüşüyor." }]
    },

    /* ------------------------------------------------------------ 08 */
    {
      ad: "KAPANIŞ",
      alt: "system",
      aciklama: "İtiraf ve teşekkür.",
      slaytlar: [{ baslik: "KAPANIŞ", not: "Birkaç gün sonra okulda bir toplantı yapılıyor. Kamoshida bütün öğrencilerin önüne çıkıyor ve ağlayarak her şeyi itiraf ediyor: öğrencilere şiddet uyguladığını, kızları taciz ettiğini, Shiho’yu o hâle getirenin kendisi olduğunu. Sonunda kendini polise teslim edeceğini söylüyor. Böylece Ren’le Ryuji de okuldan atılmaktan kurtuluyor. Dinlediğiniz için teşekkür ederim." }]
    }
  ]
};
