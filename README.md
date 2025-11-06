
# Tahterevalli Uygulaması

Bu projede, bir **tahterevalli (seesaw)** simülasyonu oluşturdum. 
Amaç, kullanıcıların rastgele ağırlıkları tahterevallinin sol veya sağ tarafına ekleyebilmesi ve sistemin bu ağırlık farkına göre eğilme açısını dinamik olarak hesaplamasıydı. 
Ayrıca eklenen ağırlıklar ve tahterevallinin durumu **localStorage** üzerinden kaydediliyor, böylece sayfa yenilendiğinde aynı durumda kalıyor.

---

## Süreç ve Düşünce Yapım

Projeyi adım adım ilerleterek tamamladım:

1. **Tahterevallinin Kodlanması ve Tasarımı:**  
   İlk olarak tahterevallinin temel HTML yapısını ve CSS tasarımını oluşturdum.  
   Görsel olarak bana örnek olarak iletilen web sitesinden ilham alıp benzer bir görünüm elde etmeye çalıştım.

2. **HTML Düzeni ve CSS İşlenmesi:**  
   İstatistik kartları, ağırlık log alanı ve buton gibi bileşenleri ekledim.  
   Genel tasarımı sade, anlaşılır ve düzenli olacak şekilde ayarladım.

3. **Ağırlık Ekleme Fonksiyonu (`addWeight`):**  
   Kullanıcının mouse hareketiyle ağırlığın nereye ekleneceğini görebilmesini ve tıklamayla ağırlığın eklenmesini sağladım.

4. **Loglama Fonksiyonu (`addWeightToList`):**  
   Her eklenen ağırlığı bir listeye kaydettim.  
   Ayrıca her log satırına “Delete” butonu ekleyerek tek tek silinebilmesini sağladım.

5. **Sayfa İlk Açıldığında Başlangıç Durumu:**  
   Aşağıdaki kodla sayfa açıldığında otomatik olarak bir sonraki ağırlığın belirlenmesini sağladım:  
   ```js
   document.addEventListener("DOMContentLoaded", function () {
     loadSaveState();
     nextWeight = generateWeight();
     document.getElementById("next-weight").textContent = `${nextWeight}kg`;
     addWeight();
   });
   ```

6. **Eğilme Açısının Hesaplanması (`calculateAngle`):**  
   Sol ve sağ taraftaki ağırlıkların moment farkına göre tahterevallinin eğilme açısını hesapladım.  
   Bu açı CSS `transform: rotate()` üzerinden animasyonlu şekilde uygulanıyor.

7. **LocalStorage Kullanımı (`saveState`, `loadSaveState`):**  
   Kullanıcının eklediği ağırlıklar, açı değeri ve log durumu localStorage’a kaydediliyor.  
   Böylece sayfa yenilendiğinde aynı görünüm ve veriler korunuyor.

---

## Kullandığım Teknolojiler

- **HTML5** – Yapısal iskelet  
- **CSS3** – Görsel tasarım ve animasyonlar  
- **JavaScript (Vanilla, ES6)** – Etkileşim ve mantık  
- **LocalStorage API** – Kalıcı veri saklama

---

## Karşılaştığım Zorluklar ve Yaptığım Tercihler

Projeyi geliştirirken beni en çok zorlayan iki kısım oldu:

- **LocalStorage Kaydı:**  
  Kaydedilen verilerin tekrar yüklenmesi sırasında bazı hatalarla karşılaştım.  
  Özellikle tahterevalli üzerindeki ağırlıkların doğru konumlarda görünmesi için state yapısını dikkatlice düzenlemem gerekti.

- **Ağırlıkların Hizalanması:**  
  Ağırlıkları tahterevalli üzerinde tam olarak hizalamak beklediğimden daha zor oldu.  
  Piksel hassasiyetini ve merkeze olan mesafeyi doğru hesaplayabilmek için deneme-yanılma yöntemiyle ayarlama yaptım.

---

## AI Desteği

Bu projede yapay zeka desteğini bazı bölümlerde kullandım:

- Ağırlıkların tahterevalli üzerinde doğru hizalanması konusunda yardım aldım.  
- LocalStorage kontrollerinin hatasız çalışması için öneriler aldım.  

Tüm proje mantığını ve temel kodlamayı ise kendim gerçekleştirdim.

---

## Nasıl Çalıştırılır?

1. Tüm dosyaları aynı klasörde bulundur:  
   ```
   index.html  
   style.css  
   script.js
   ```
2. Tarayıcıda `index.html` dosyasını aç.  
3. Fareyle tahterevalli üzerinde hareket edip tıklayarak ağırlık ekle.  
4. Sağ ve sol taraftaki ağırlık farkına göre tahterevalli otomatik olarak eğilecektir.  
5. “Clear Weights” butonuna basarak tüm ağırlıkları sıfırlayabilirsin.

