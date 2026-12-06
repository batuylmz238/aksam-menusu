# Akşam Menüsü: Claude hesabı olmadan kurulum

Bu klasör uygulamanın bağımsız sürümüdür. Herhangi bir web sitesinde çalışır. Telefona ve bilgisayara uygulama olarak yüklenebilir, internet yokken de açılır. Aile senkronu için ücretsiz bir Firebase projesi kullanır.

Bu kurulumu bir kez sen yaparsın. Aile üyelerinin hiçbir hesap açması gerekmez.

## 1. Firebase (aile senkronu), yaklaşık 10 dakika
1. https://console.firebase.google.com adresine Google hesabınla gir ve **Proje oluştur**'a tıkla. Proje adını örneğin `aksam-menusu` yap. Google Analytics gerekmez.
2. Proje ana sayfasında **</>** (Web) simgesine tıkla. Uygulamaya bir takma ad ver ve kaydet. Ekranda görünen `firebaseConfig` içindeki `apiKey`, `authDomain`, `projectId` ve `appId` değerlerini **config.js** dosyasına yapıştır.
3. **Authentication** bölümüne gir ve **Başlarken**'e tıkla. **Sign-in method** sekmesinden **Anonim (Anonymous)** yöntemini etkinleştir.
4. **Firestore Database** bölümünden **Veritabanı oluştur**'a tıkla. Konum olarak `europe-west` seç ve **üretim modunda** başlat.
5. Firestore'un **Kurallar** sekmesine **firestore.rules** dosyasının içeriğini yapıştır ve **Yayınla**'ya bas.

## 2. Yayınlama (GitHub Pages, ücretsiz)
1. https://github.com adresinde bir hesap aç ve **New repository** ile `aksam-menusu` adında **Public** bir depo oluştur.
2. Depoda **Add file → Upload files**'a tıkla. Bu klasördeki her şeyi, `fotolar` klasörü dahil, sürükleyip bırak ve **Commit**'e bas.
3. **Settings → Pages** bölümüne git. **Branch** olarak `main` ve `/ (root)` seç, sonra kaydet. Bir iki dakika içinde adres oluşur: `https://KULLANICIADIN.github.io/aksam-menusu/`
4. Firebase'e geri dön. **Authentication → Settings → Authorized domains** bölümüne `KULLANICIADIN.github.io` adresini ekle.

## 3. Aileyle kullanım
1. Uygulamayı aç ve **Aile ve tercihler → Aileyle paylaşım → Yeni aile oluştur**'a tıkla.
2. **Bağlantıyı kopyala** ile aldığın bağlantıyı aile üyelerine gönder. Bağlantıyı açan cihaz aileye otomatik katılır.
3. Uygulamayı yüklemek için:
   - **iPhone:** Safari'de **Paylaş → Ana Ekrana Ekle**.
   - **Android:** Chrome'da **⋮ → Uygulamayı yükle**.
   - **Bilgisayar:** Chrome adres çubuğundaki yükleme simgesine tıkla.

## Bilmen gerekenler
- Aile kodunu bilen herkes planı görebilir ve değiştirebilir. Kodu yalnızca ailenle paylaş.
- Kendi eklediğin fotoğraflar yalnızca o cihazda kalır. Hazır tarif fotoğrafları herkeste görünür.
- Bu sürümde "Claude'dan tarif iste" özelliği yok. Daha önce eklenen tarifler çalışmaya devam eder.
- Firebase ücretsiz planı bir ailenin kullanımı için fazlasıyla yeterlidir.
- Fotoğraflar Wikimedia Commons'tan alındı. Eser sahipleri ve lisansları tarif ekranında yazar.
