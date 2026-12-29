# Persona 5 Sunumu — Kullanım Kılavuzu

## Nasıl açılır?
`index.html` dosyasına çift tıkla. **Chrome** ya da **Edge** önerilir. İnternet gerekmez, her şey klasörün içinde.

> Sınavdan önce sunumu, sunum yapacağın bilgisayarda bir kez açıp dene. Klasörün **tamamını** (USB vb. ile) götür, sadece `index.html`'i değil.

## Akıllı tahtada kullanım
- Klasörün **tamamını** USB ile götür, `index.html`'i tahtanın tarayıcısında (Chrome/Edge) aç. İnternet gerekmez.
- "SUNUMA BAŞLA"ya dokununca tam ekrana geçer. **Tam ekrandan çıkmak için** ekrana dokun ya da fareyi oynat: sağ üstte bir düğme belirir (3 sn görünür kalır), ona bas. Aynı düğme tekrar tam ekrana alır.
- **Menüde:** Sahne adına dokun, sahne açılır.
- **Sahnede:** Sağ alttaki **GERİ / İLERİ** düğmeleri. Parmakla sola (ileri) / sağa (geri) kaydırmak da çalışır.
- İLERİ'ye basınca menü bir an görünür, imleç bir sonraki sahneye kayar ve o sahne açılır (oyundaki gibi).
- Sınavdan önce mutlaka tahtada bir kez dene. Tahtanın tarayıcısı çok eskiyse bilgisayarı HDMI ile bağlayıp oradan aç.

## Ekranlar
1. **Giriş:** Smash Bros fragmanındaki alevli logo animasyonu (senin `opening.mp4` dosyanın 18,6–23 sn arası, 1080p, sessiz döngü). Altta "SUNUMA BAŞLA".
2. **Menü açılışı:** Menü videondaki gerçek açılış animasyonu.
3. **Ana menü:** Sağda gerçek menü (Joker); yalnız "MENÜ" kutusu ve altındaki sahne numarası Türkçe, gerisi oyundaki hâliyle. Solda Türkçe sahne listesi ve SÜRE sayacı. Sağ alttaki oyunun "✕ Confirm" yazısına dokunmak da seçili sahneyi açar. Sağdaki diğer yazılara da Türkçe kutular istersen `js/content.js` içinde `menuYazilari: true` yap.
4. **Sahneler:** Her sahne, oyundaki ana menünün farklı bir butonunun alt menüsünde geçer ve o butonun kendi giriş geçişiyle açılır. Geçiş bitince ekran oyundaki gibi o alt menüde kalır; Türkçe içerik o menünün kendi parçalarına yazılır:

   | Bölüm | Oyundaki alt menü | Konuşma (paragraf) | Ekranda |
   |---|---|---|---|
   | 01 BAŞLANGIÇ | EQUIP | Metro, olay gecesi, sabıka | Ren metroda (video), sabıka fotoğrafı (video) |
   | 02 TOKYO | CONFIDANT | Sojiro'nun kafesi, uygulama | Leblanc, telefondaki uygulama |
   | 03 ŞATO | STATS | Okulun ilk günü, şato | "OKULUN İLK GÜNÜ", Shujin Akademisi, şatoya giriş (video) |
   | 04 UYANIŞ | PERSONA | Bilişsel dünya, maske, Persona, Morgana | Kral Kamoshida, maskenin sökülmesi (video), Arsène, Morgana |
   | 05 KAMOSHİDA | ITEM | Kamoshida'nın geçmişi, Ryuji, hazine | Kırmızı şeritte "KAMOSHİDA'NIN GERÇEK YÜZÜ"; Kamoshida, Ryuji'nin uyanışı, hazine |
   | 06 SHİHO | SKILL | Shiho, Kamoshida'nın tehdidi | Shiho ve Ann |
   | 07 ÇAĞRI KARTI | REQUEST | Ann'in uyanışı, kart, taç, canavar | Kırmızı şeritte "KALBİNİ ÇALACAĞIZ"; Ann (video), çağrı kartı, taç, canavar |
   | 08 KAPANIŞ | SYSTEM | İtiraf + teşekkür | İtiraf (video), Joker karesi, "DİNLEDİĞİNİZ İÇİN TEŞEKKÜRLER!" |

   Konuşma notları senin metninden kısaltıldı (N tuşu ya da `metin.html`). Toplam ≈ 520 kelime (≈ 4 dk 20 sn).

5. **Geri / sonraki sahne:** Türkçe yazılar kayarak çekilir, o butonun geçişi tersten oynar ve ana menüye dönülür. İLERİ'de imleç bir sonraki sahneye kayıp onun geçişiyle açılır.

## Kısayollar
| Tuş | İşlev |
|---|---|
| ENTER / → / boşluk / PageDown | Seç · sonraki sahne |
| ↑ ↓ | Menüde gez |
| ← / PageUp / ESC | Menüye dön |
| 1 – 8 | Menüde o sahneye atla |
| **N** | Konuşma notlarını aç/kapat (prova için) |
| F | Tam ekran aç/kapat |
| M | Sesi kapat/aç |
| H | Kısayol yardımı |

Tam ekranda ESC menüye döner. Tam ekrandan çıkmak için **ESC'yi basılı tut** ya da **F**'ye bas.

## Konuşma metni
- `metin.html` dosyası bütün konuşma metnini sırayla gösterir. Toplam kelime sayısını ve tahmini süreyi de hesaplar. "YAZDIR / PDF" ile çıktı alabilirsin.
- Metni değiştirmek için `js/content.js` dosyasını Not Defteri ile aç. Her slaydın `not:` satırı o slaytta söyleyeceğin cümlelerdir.
- `sunan: ""` kısmına adını yazarsan giriş ekranında ve metinde görünür.

## Yazıları değiştirmek
- Konuşma metni ve menüdeki sahne adları: `js/content.js`
- Sahnelerin ekranındaki Türkçe yazılar: `js/scenes.js`. `t: '...'` ekrandaki yazı, `cap:` ve `not:` kartların altındaki başlık ve özettir.
- Değiştirip kaydet, sayfayı yenile (F5).

## Sahne görselleri (assets/gorseller/)
- `01-…` – `08-…` dosyaları: Megami Tensei Fandom vikisinden alınan oyun ekran görüntüleri ve ara sahneler. Hareketli olanlar `.mp4` (sessiz döngü) + aynı adlı `.jpg` (yedek kare).
- `01-metro.mp4`: senin metro videondan. `04-arsene.jpg`, `kapanis.jpg`: senin `opening.mp4` videondan.
- Her görselin altında kısa bir başlık ve o kısımda anlatacağının özeti (hatırlatma) var: `js/scenes.js` içinde `cap:` = başlık, `not:` = özet.
- Bir görseli değiştirmek için aynı adla başka bir dosya koy. Hangi görselin hangi sahnede, nerede durduğu ve altındaki kısa yazı `js/scenes.js` içinde (`foto` satırları, `cap:` = alttaki etiket).
- Bir dosya bulunamazsa kartta "GÖRSEL EKLE" ve dosyanın adı yazar.

## Dosyalar (assets/menu/)
- `intro-loop.mp4` / `intro-still.jpg`: Giriş ekranı döngüsü ve yedek karesi.
- `menu-still.jpg`: Ana menü arka planı.
- `seq/open`: Ana menünün açılış animasyonu. `sc/<menü>`: Her alt menünün giriş geçişi. `idle/`: Boşta ileri-geri dönen döngüler. `sub/`: Alt menülerin son kareleri.
- Kullanılmayan eski geçiş kareleri ve çizimler projeden çıkarıldı; gerekirse GitHub'daki eski sürümlerden (*Commits*) alınabilir.

## İnternete yükleme (GitHub + Railway)
1. **GitHub:** Klasörün tamamını yeni bir depoya yükle. 400'den fazla dosya olduğu için GitHub sitesinin "dosya sürükle" yöntemi yetmez (tek seferde en fazla 100 dosya); **GitHub Desktop** ya da `git` kullan. `.claude/` klasörü `.gitignore` ile dışarıda kalır.
2. **Railway:** New Project → *Deploy from GitHub repo* → depoyu seç. Klasördeki `Dockerfile` ve `Caddyfile` sayesinde Railway siteyi kendisi kurar (Caddy ile statik site). Ek ayar gerekmez. Kareler ve görseller tarayıcıda saklanır; sayfa ve kod her açılışta yenilenir.
   - İnternetten açılınca girişte **YÜKLENİYOR %…** yazar: kareler ve videolar sunum sırasına göre iner, bitince "SUNUMA BAŞLA" açılır. Bittikten sonra internet kesilse bile sunum sonuna kadar çalışır (sayfayı yenileme). Sınavdan önce siteyi tahtada bir kez açıp yüklemenin bitmesini bekle; sonraki açılışlar çok daha hızlı olur.
   - İnternet çok yavaşsa: 20 saniyeden sonra butona 3 kez basınca yükleme bitmeden de başlar (inmemiş sahnelerde sade geçiş oynar).
3. Railway'de *Settings → Networking → Generate Domain* ile adres al; o adresi akıllı tahtanın tarayıcısında aç.
4. Tahtada internet yoksa: klasörü yine USB ile götürüp `index.html`'i açabilirsin.

## Sesler (isteğe bağlı)
`assets/ses/` içine .mp3 ya da .wav olarak:
- İmleç (`imlec.mp3`) ve seçme (`sec.mp3`) sesleri videodan kesildi; arkadaki müzik temizlendi.
- Geri ve başlatma sesleri videoda müzikten ayrılamadığı için site bunları kendisi, müziksiz üretiyor.
- `muzik.mp3`: Arka plan müziği. Menüde normal seste çalar, sen konuşurken kısılır.
- Dosya yoksa site bu sesleri kendisi üretir.
