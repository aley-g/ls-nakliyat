
import { useState } from "react";
import {
  Truck,
  Package,
  Recycle,
  HardHat,
  MapPin,
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  ShieldCheck,
  ClipboardList,
  Route,
  Clock,
  MessageCircle
} from "lucide-react";

import "./App.css";

const services = [
  {
    id: "01",
    title: "Şehir İçi Yük Taşımacılığı",
    description:
      "Bireysel ve ticari yükleriniz için ihtiyaçlarınıza uygun, planlı ve güvenli taşıma çözümleri.",
    icon: Truck,
    image: "/images/yuk.jpg"
  },
  {
    id: "02",
    title: "Hurda Taşımacılığı",
    description:
      "Metal ve hurda malzemelerinizin yük özelliklerine uygun araçlarla taşınması.",
    icon: Recycle,
    image: "/images/hurda.jpg"
  },
  {
    id: "03",
    title: "Moloz ve Atık Taşımacılığı",
    description:
      "İnşaat, tadilat ve yıkım çalışmalarından kaynaklanan molozların taşınması.",
    icon: HardHat,
    image: "/images/moloz.jpg"
  },
  {
    id: "04",
    title: "Parsiyel Taşımacılık",
    description:
      "Tam araç gerektirmeyen yükleriniz için esnek ve ekonomik taşıma seçenekleri.",
    icon: Package,
    image: "/images/parsiyel.jpg"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const navLinks = [
    ["Ana Sayfa", "#anasayfa"],
    ["Kurumsal", "#kurumsal"],
    ["Hizmetlerimiz", "#hizmetler"],
    ["Araç Filomuz", "#filo"],
    ["Hizmet Bölgelerimiz", "#bolgeler"],
    ["İletişim", "#iletisim"]
  ];

  return (
    <>
      {/* ÜST BİLGİ ÇUBUĞU */}

      <div className="top-bar">
        <div className="container top-bar-content">
          <span>
            <MapPin size={15} />
            İstanbul ve Marmara Bölgesi
          </span>

          <span>
            Profesyonel Yük ve Atık Taşımacılığı
          </span>
        </div>
      </div>

      {/* NAVİGASYON */}

      <header className="navbar">
        <div className="container nav-content">
          <a href="#anasayfa" className="brand">
            <img
  src="/images/ls-mavi.png"
  alt="LS Nakliyat"
  className="logo"
/>
          </a>

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            {navLinks.map(([label, link]) => (
              <a
                key={link}
                href={link}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>

          <a href="#teklif" className="quote-button">
            Teklif Al
            <ArrowUpRight size={19} />
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menüyü aç veya kapat"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>

        {/* ANA SAYFA */}

        <section className="hero" id="anasayfa">
          <div className="container hero-content">

            <span className="eyebrow">
              İSTANBUL'DAN MARMARA'YA
            </span>

            <h1>
              Her yük için
              <br />
              doğru çözüm.
              <br />
              <span>Her taşımada güven.</span>
            </h1>

            <p>
              Şehir içi yük, hurda, moloz ve parsiyel
              taşımacılık ihtiyaçlarınıza profesyonel
              çözümler sunuyoruz.
            </p>

            <div className="hero-actions">
              <a href="#teklif" className="hero-button">
                Fiyat Teklifi Al
                <ArrowUpRight size={22} />
              </a>

              <a href="#hizmetler" className="outline-button">
                Hizmetlerimizi Keşfedin
                <ArrowRight size={19} />
              </a>
            </div>

          </div>
        </section>

        {/* GÜVEN ALANI */}

        <section className="trust-bar">
          <div className="container trust-grid">

            <div className="trust-item">
              <ShieldCheck size={35} />
              <div>
                <h3>Güven Odaklı Hizmet</h3>
                <p>Yükünüze gereken özen</p>
              </div>
            </div>

            <div className="trust-item">
              <Clock size={35} />
              <div>
                <h3>Planlı Taşımacılık</h3>
                <p>Zamanınızı önemsiyoruz</p>
              </div>
            </div>

            <div className="trust-item">
              <Truck size={35} />
              <div>
                <h3>Esnek Araç Seçenekleri</h3>
                <p>Farklı yükler için dört araç seçeneği</p>
              </div>
            </div>

          </div>
        </section>

        {/* KURUMSAL */}

        <section className="about section" id="kurumsal">
          <div className="container about-grid">

            <div className="about-image">
              <div className="about-image-label">
                LS NAKLİYAT
                <span>Güvenle taşıyoruz.</span>
              </div>
            </div>

            <div className="about-content">

              <span className="section-label">
                01 / KURUMSAL
              </span>

              <h2>
                Yükünüzü önemsiyor,
                <br />
                çözüm üretiyoruz.
              </h2>

              <p>
                LS Nakliyat olarak İstanbul ve Marmara
                Bölgesi genelinde bireysel ve kurumsal
                müşterilerimizin taşıma ihtiyaçlarına
                yönelik hizmetler sunuyoruz.
              </p>

              <p>
                Farklı araç seçeneklerimizle
                farklı büyüklükteki yükler için uygun
                taşıma çözümleri geliştiriyor, her
                taşıma sürecini yükün özelliklerine
                göre planlıyoruz.
              </p>

              <a href="#iletisim" className="quote-button">
                Bizimle İletişime Geçin
                <ArrowUpRight size={19} />
              </a>

            </div>
          </div>
        </section>

        {/* HİZMETLER */}

        <section className="services section" id="hizmetler">
          <div className="container">

            <div className="section-heading">
              <span className="section-label">
                02 / HİZMETLERİMİZ
              </span>

              <h2>
                Her ihtiyaca uygun
                <br />
                taşıma çözümleri.
              </h2>

              <p>
                Farklı yük türlerine ve taşıma ihtiyaçlarına
                yönelik profesyonel hizmetlerimizi keşfedin.
              </p>
            </div>

            <div className="services-grid">

              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    className="service-card"
                    key={service.id}
                  >
                    <div
                      className="service-image"
                      style={{
                        backgroundImage: `url(${service.image})`
                      }}
                    >
                      <span className="service-number">
                        {service.id}
                      </span>
                    </div>

                    <div className="service-content">
                      <Icon size={34} />

                      <h3>{service.title}</h3>

                      <p>{service.description}</p>

                      <a
                        href="#teklif"
                        onClick={() =>
                          setSelectedService(service.title)
                        }
                      >
                        Teklif Al
                        <ArrowUpRight size={18} />
                      </a>
                    </div>
                  </article>
                );
              })}

            </div>
          </div>
        </section>

        {/* ARAÇ FİLOSU */}

        <section className="fleet section" id="filo">
          <div className="container">

            <div className="section-heading">

              <span className="section-label">
                03 / ARAÇ FİLOMUZ
              </span>

              <h2>Doğru yük, doğru araç.</h2>

              <p>
                Yükünüzün büyüklüğüne ve taşıma
                koşullarına uygun araç seçenekleri.
              </p>

            </div>

            <div className="fleet-grid">

              <article className="fleet-card">
                <div className="fleet-image truck-image"></div>

                <div className="fleet-content">
                  <Truck size={32} />
                  <h3>Kamyonet</h3>
                  <p>
                    Küçük ve orta ölçekli yükler ile
                    şehir içi ve parsiyel taşıma
                    ihtiyaçlarına uygun çözümler.
                  </p>
                </div>
              </article>

              <article className="fleet-card">
                <div className="fleet-image van-image"></div>

                <div className="fleet-content">
                  <Truck size={32} />
                  <h3>Kamyon</h3>
                  <p>
                    Büyük hacimli yükler, hurda ve
                    moloz taşımacılığı için araç
                    seçeneklerimiz.
                  </p>
                </div>
              </article>

              <article className="fleet-card">
                <div className="fleet-image curtain-image"></div>
                <div className="fleet-content">
                  <Truck size={32} />
                  <h3>Kayar Perdeli Kamyon</h3>
                  <p>Yan taraftan kolay yükleme ve boşaltma imkânı sunan, paletli ve hacimli yükler için uygun araç seçeneğimiz.</p>
                </div>
              </article>

              <article className="fleet-card">
                <div className="fleet-image sliding-image"></div>
                <div className="fleet-content">
                  <Truck size={32} />
                  <h3>Kayar Kasa</h3>
                  <p>İş makineleri, araçlar ve uygun ağır yükler için kolay yükleme imkânı sağlayan araç seçeneğimiz.</p>
                </div>
              </article>

            </div>
          </div>
        </section>

        {/* ÇALIŞMA SÜRECİ */}

        <section className="process section">
          <div className="container">

            <div className="section-heading">
              <span className="section-label">
                04 / NASIL ÇALIŞIYORUZ?
              </span>

              <h2>Üç adımda taşımacılık.</h2>
            </div>

            <div className="process-grid">

              <div className="process-card">
                <span>01</span>
                <ClipboardList size={45} />
                <h3>Talebinizi İletin</h3>
                <p>
                  Yükünüzün türünü, miktarını ve
                  taşıma adreslerini bizimle paylaşın.
                </p>
              </div>

              <div className="process-card">
                <span>02</span>
                <Route size={45} />
                <h3>Taşımayı Planlayalım</h3>
                <p>
                  İhtiyacınıza uygun aracı ve taşıma
                  sürecini birlikte belirleyelim.
                </p>
              </div>

              <div className="process-card">
                <span>03</span>
                <Truck size={45} />
                <h3>Yükünüzü Taşıyalım</h3>
                <p>
                  Planlanan taşıma işlemini
                  gerçekleştirelim.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* HİZMET BÖLGELERİ */}

        <section className="regions section" id="bolgeler">
          <div className="container">

            <span className="section-label">
              05 / HİZMET BÖLGELERİMİZ
            </span>

            <h2>İstanbul'dan Marmara'ya.</h2>

            <p>
              İstanbul merkezli taşımacılık hizmetlerimizle
              Marmara Bölgesi genelindeki taşıma
              taleplerinizi değerlendiriyoruz.
            </p>

            <div className="region-grid">
              {[
                "İstanbul",
                "Kocaeli",
                "Tekirdağ",
                "Bursa",
                "Sakarya",
                "Yalova",
                "Edirne",
                "Kırklareli",
                "Balıkesir",
                "Çanakkale",
                "Bilecik"
              ].map((city) => (
                <div className="region-item" key={city}>
                  <MapPin size={20} />
                  {city}
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* TEKLİF FORMU */}

        <section className="quote-section section" id="teklif">
          <div className="container quote-grid">

            <div className="quote-info">

              <span className="section-label">
                06 / FİYAT TEKLİFİ
              </span>

              <h2>
                Yükünüz için
                <br />
                birlikte plan yapalım.
              </h2>

              <p>
                Taşıma ihtiyacınızın detaylarını paylaşın.
                Size uygun taşıma seçeneklerini
                değerlendirelim.
              </p>

            </div>

            <form
              className="quote-form"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const message = [
                  "Merhaba, LS Nakliyat'tan fiyat teklifi almak istiyorum.",
                  "",
                  `Ad Soyad: ${data.get("fullName")}`,
                  `Telefon: ${data.get("phone")}`,
                  `Hizmet Türü: ${data.get("service")}`,
                  `Yükleme Adresi: ${data.get("pickup")}`,
                  `Teslimat Adresi: ${data.get("delivery")}`,
                  `Yük Detayları: ${data.get("details")}`
                ].join("\n");
                window.open(`https://wa.me/905323942929?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
              }}
            >

              <h3>Taşıma Talebi Oluşturun</h3>

              <label>Adınız Soyadınız</label>
              <input name="fullName" type="text" required />

              <label>Telefon Numaranız</label>
              <input name="phone" type="tel" required />

              <label>Hizmet Türü</label>

              <select
                name="service"
                required
                value={selectedService}
                onChange={(e) =>
                  setSelectedService(e.target.value)
                }
              >
                <option value="">Hizmet seçiniz</option>

                {services.map((service) => (
                  <option
                    key={service.id}
                    value={service.title}
                  >
                    {service.title}
                  </option>
                ))}

              </select>

              <label>Yükleme Adresi</label>
              <input name="pickup" type="text" required />

              <label>Teslimat Adresi</label>
              <input name="delivery" type="text" required />

              <label>Yük Detayları</label>
              <textarea
                name="details"
                rows="4"
                placeholder="Yük türü, miktarı, ağırlığı ve diğer bilgiler..."
                required
              />

              <button type="submit" className="quote-button">
                <MessageCircle size={21} />
                WhatsApp Üzerinden Teklif Al
              </button>

            </form>
          </div>
        </section>

      </main>

      {/* ALT BİLGİ */}

      <footer className="footer" id="iletisim">
        <div className="container footer-grid">

          <div className="footer-brand">
            <img
              src="/images/ls-mavi.png"
              alt="LS Nakliyat"
            />

            <p>
              İstanbul ve Marmara Bölgesi'nde
              profesyonel yük ve atık taşımacılığı.
            </p>
          </div>

          <div>
            <h3>Hızlı Bağlantılar</h3>

            {navLinks.map(([label, link]) => (
              <a key={link} href={link}>
                {label}
              </a>
            ))}
          </div>

          <div>
            <h3>Hizmetlerimiz</h3>

            {services.map((service) => (
              <a key={service.id} href="#hizmetler">
                {service.title}
              </a>
            ))}
          </div>

          <div>
            <h3>İletişim</h3>

            <p>İstanbul, Türkiye</p>
            <p>Telefon: <a href="tel:+905323942929">0532 394 29 29</a></p>

            <a href="#teklif">
              Fiyat Teklifi Alın
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <div className="container">
            © {new Date().getFullYear()} LS Nakliyat.
            Tüm hakları saklıdır.
          </div>
        </div>
      </footer>
      <a
        href="https://wa.me/905323942929"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp üzerinden iletişime geçin"
        title="WhatsApp üzerinden iletişime geçin"
        style={{ position: "fixed", right: 20, bottom: 20, zIndex: 1000,
          width: 58, height: 58, borderRadius: "50%", background: "#128C4A",
          color: "white", display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 16px rgba(0,0,0,0.22)" }}
      >
        <MessageCircle size={30} />
      </a>
    </>
  );
}

export default App;
