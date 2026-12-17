/* =====================================================================
   SUNUM İÇERİĞİ — Yazıların hepsini buradan değiştirebilirsin.
   ---------------------------------------------------------------------
   • 8 bölüm = oyundaki ana menünün 8 butonu. Her bölüm bir hikâye sahnesi.
   • Konuşma metni: senin yazdığın metin, paragraflarına göre bölümlere dağıtıldı.
   • Görseller ve ekrandaki kısa etiketler: js/scenes.js
   • Sahne slaytının alanları:
       baslik    → sahnenin büyük başlığı
       gorsel    → oyun ekran görüntüsü (assets/gorseller/ içine koy)
       cizim     → görsel yoksa gösterilecek hazır anlatıcı çizim
       ipucu     → o görsel için hangi anın ekran görüntüsünü almalısın
       satirlar  → ekranda görünen kısa açıklamalar (en fazla 2-3 kısa satır)
       kisiler   → "kim kimdir" etiketleri [{ad, rol}]
       sema      → hiç bilmeyen biri için basit şema: kutular arası oklar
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
      slaytlar: [{ baslik: "BAŞLANGIÇ", not: "Hikâye, Ren Amamiya adında bir lise öğrencisinin metroda uyanmasıyla başlıyor. Ren’in buraya gelme sebebi şu: Bir gece, sarhoş bir adamın bir kadını istismar etmeye çalıştığını görüyor ve hiç düşünmeden araya giriyor. Adam düşüp başını yaralıyor. Ama bu adam nüfuzlu bir siyasetçi. Kadını Ren’in aleyhine ifade vermeye zorluyor ve sonunda suçlu Ren oluyor. Ren sabıka kaydı alıyor, okulundan atılıyor ve bir yıllık denetimli serbestlik için Tokyo’ya, Shujin Akademisi’ne gönderiliyor." }]
    },

    /* ------------------------------------------------------------ 02 */
    {
      ad: "TOKYO",
      alt: "conf",
      aciklama: "Sojiro'nun kafesi ve silinmeyen uygulama.",
      slaytlar: [{ baslik: "TOKYO", not: "Tokyo’da Sojiro adında bir adamın kafesinde, tavan arasında kalmaya başlıyor. Sojiro da ilk gün ona açık açık “Bir sorun çıkarırsan seni geri gönderirim” diyor. Bu sırada Ren’in telefonunda kendi kendine tuhaf bir uygulama beliriyor. Ren siliyor ama uygulama her seferinde geri geliyor." }]
    },

    /* ------------------------------------------------------------ 03 */
    {
      ad: "ŞATO",
      alt: "stats",
      aciklama: "İlk gün: okulun yerinde bir şato.",
      slaytlar: [{ baslik: "ŞATO", not: "Okulun ilk günü yağmur yağıyor. Ren bir saçağın altında beklerken yanına Ann adında bir kız geliyor. Tam o sırada önlerinde bir araba duruyor. Arabadaki kişi okulun beden eğitimi hocası Kamoshida. Ann’i okula bırakmayı teklif ediyor, Ann de istemeye istemeye biniyor. Sonra Ryuji adında bir çocuk geliyor ve arabanın arkasından “Sapık herif, okulu kendi şatosu sanıyor” diye söyleniyor. İşte o an telefondaki uygulama bu kelimeleri algılıyor ve kendiliğinden çalışıyor. Ren’le Ryuji okula vardıklarında karşılarında okul yok, kocaman bir şato var." }]
    },

    /* ------------------------------------------------------------ 04 */
    {
      ad: "UYANIŞ",
      alt: "persona",
      aciklama: "Bilişsel dünya, maske ve Persona.",
      slaytlar: [{ baslik: "UYANIŞ", not: "Bu şato aslında Kamoshida’nın kafasının içi. Hikayede buna bilişsel dünya deniyor, yani bir insanın dünyayı kafasında nasıl gördüğü. Kamoshida okulu kendi krallığı, öğrencileri de kölesi gibi gördüğü için onun zihninde okul bir şato. Kendisi de orada başında taçla oturuyor ve voleybol takımındaki öğrencilere işkence ettiriyor. Askerler Ren’le Ryuji’yi yakalıyor ve Kamoshida, Ryuji’nin öldürülmesini emrediyor. Bu ağır psikolojik şartlar altında sıkışan Ren’in yüzünde bir maske beliriyor. Ren o maskeyi söküp atınca Persona’sı uyanıyor. Persona, kısaca kişinin içindeki gücün somutlaşmış hâli. Askerleri yeniyorlar, hücrede tutulan Morgana’yı da kurtarıyorlar. Onun yardımıyla şatodan kaçıyorlar." }]
    },

    /* ------------------------------------------------------------ 05 */
    {
      ad: "KAMOSHİDA",
      alt: "item",
      aciklama: "Kamoshida'nın gerçek yüzü ve hazine.",
      slaytlar: [{ baslik: "KAMOSHİDA", not: "Gerçek dünyaya döndüklerinde Ren bir şey fark ediyor: Okulda herkes onun sabıkalı olduğunu biliyor. Bunu yayan da Kamoshida. Kamoshida eskiden olimpiyat madalyası almış bir voleybolcu ve okulun gururu, o yüzden kimse ona karşı çıkamıyor. Ryuji de bir zamanlar atletizm takımının yıldızıymış. Kamoshida takımı kapatmak için onu kışkırtmış. Ryuji ona vurunca da kendini savunuyormuş gibi yapıp Ryuji’nin bacağını kırmış. Sonuçta takım dağılmış, herkes de suçu Ryuji’ye atmış.\nRen ve Ryuji şatoya tekrar giriyorlar. Bu sefer Ryuji işkence edilen öğrencileri görüyor, Kamoshida da onunla alay edince dayanamıyor ve o da Persona’sını uyandırıyor. Sonra Morgana onlara önemli bir şey anlatıyor: Her şatonun en derininde bir hazine var. Bu hazine aslında bir eşya değil, o kişiyi bu hale getiren çarpık arzunun ta kendisi. Bu hazine çalınırsa kişi o arzudan kurtuluyor yaptığı şeylerin suçluluğunu çekiyor." }]
    },

    /* ------------------------------------------------------------ 06 */
    {
      ad: "SHİHO",
      alt: "skill",
      aciklama: "Shiho'nun düşüşü.",
      slaytlar: [{ baslik: "SHİHO", not: "Bu arada Kamoshida, Ann’e de sürekli baskı yapıyor. Ann onu reddedince Kamoshida hıncını Ann’in en yakın arkadaşı Shiho’dan alıyor. Ertesi gün okulda herkes bir anda çatıya bakıyor. Shiho çatının kenarında duruyor ve herkesin gözü önünde aşağı atlıyor. Hayatta kalıyor ama ağır yaralanıyor. Ryuji artık kendini tutamıyor, Ren’le birlikte Kamoshida’nın odasına dalıyor. Kamoshida ise hiç oralı değil; ikisini de birkaç hafta sonraki yönetim kurulu toplantısında okuldan attıracağını söylüyor." }]
    },

    /* ------------------------------------------------------------ 07 */
    {
      ad: "ÇAĞRI KARTI",
      alt: "request",
      aciklama: "Kalbini çalacağız.",
      slaytlar: [{ baslik: "ÇAĞRI KARTI", not: "Shiho’nun başına gelenlerden sonra Ann artık susmak istemiyor ve ekibe katılıyor. Şatoya girdiğinde Kamoshida’nın gözünde kendisinin sadece bir oyuncak olduğunu görüyor. Bu öfkeyle o da maskesini söküyor ve Persona’sını uyandırıyor. Sonunda ekip şatonun en derinindeki hazine odasına ulaşıyor. Ama hazine orada sis gibi duruyor, elle tutulamıyor. Çünkü insanın en çarpık arzusu zihninde soyut bir şey olarak kalıyor. Biri o arzuyu gerçekten hedef aldığında ise zihin onu somut bir şeye dönüştürüyor ve hazine ancak o zaman çalınabiliyor. Bu yüzden ekip, gerçek hayatta Kamoshida’ya bir ültimatom göndermeye karar veriyor ve okulun panolarına “Kalbini çalacağız” yazan kartlar asıyor.\nKartı gören Kamoshida paniğe kapılıyor ve bilişsel dünyadaki hazinesi, yani tacı, ortaya çıkıyor. Ekip tacı çalıyor ama şatodaki Kamoshida canavara dönüşüp onlara saldırıyor. Onu yendiklerinde Ann’in eline Kamoshida’yı bitirme fırsatı geçiyor. Ama Ann onu öldürmüyor; “Git ve suçlarını itiraf et” deyip bırakıyor. Gerçek dünyaya döndüklerinde taç, Kamoshida’nın en değer verdiği şeye, olimpiyat madalyasına dönüşüyor." }]
    },

    /* ------------------------------------------------------------ 08 */
    {
      ad: "KAPANIŞ",
      alt: "system",
      aciklama: "İtiraf ve teşekkür.",
      slaytlar: [{ baslik: "KAPANIŞ", not: "Birkaç gün sonra okulda bir toplantı yapılıyor. Kamoshida bütün öğrencilerin önüne çıkıyor ve ağlayarak her şeyi itiraf ediyor: öğrencilere şiddet uyguladığını, kızları taciz ettiğini, Shiho’yu o hale getirenin kendisi olduğunu. Sonunda kendini polise teslim edeceğini söylüyor. Böylece Ren’le Ryuji de okuldan atılmaktan kurtuluyor. Dinlediğiniz için teşekkür ederim." }]
    }
  ]
};
