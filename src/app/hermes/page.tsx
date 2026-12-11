import type { Metadata } from 'next';
import AppShell from '../components/AppShell';
import styles from '../yasal/page.module.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Hikayeci Hermes — Destek',
  description: 'Astrologlar için mesleki çalışma aracı Hikayeci Hermes: destek ve sık sorulanlar.',
};

export default function HermesPage() {
  return (
    <AppShell
      appName="Hikayeci Hermes"
      icon="/hermes-icon.png"
      lang="tr"
      footerLinks={[
        { href: '/hermes/privacy', label: 'Gizlilik Politikası' },
        { href: 'mailto:ozd.ilker@gmail.com', label: 'İletişim' },
      ]}
    >
      <div className={styles.wrap}>
        <header className={styles.masthead}>
          <h1 className={styles.pageTitle}>Destek</h1>
          <span className={styles.updated}>Mac · iPad · iPhone</span>
        </header>

        <article className={styles.doc}>
          <h2 className={styles.docTitle}>Hikayeci Hermes</h2>
          <p>Soru, hata bildirimi ve öneriler için: <a href="mailto:ozd.ilker@gmail.com">ozd.ilker@gmail.com</a>. Yazarken cihazını, uygulama sürümünü ve ne yaptığında sorun çıktığını belirt.</p>

          <h3 className={styles.h}>Yapay zekâ özellikleri çalışmıyor</h3>
          <p>Ayarlar&apos;da iki şeyi kontrol et: Gizlilik bölümünde izin verilmiş olmalı ve ilgili API anahtarı kaydedilmiş olmalı. Anahtarlar cihaz başınadır; her cihaza ayrıca girilir.</p>

          <h3 className={styles.h}>Mac ve iPad aynı verileri göstermiyor</h3>
          <p>İki cihazda da aynı Apple hesabıyla iCloud&apos;a giriş yapılmış olmalı. İlk eşitleme birkaç dakika sürebilir.</p>

          <h3 className={styles.h}>Instagram&apos;a yayınlanamıyor</h3>
          <p>Hesap profesyonel (işletme ya da içerik üretici) olmalı, erişim anahtarının süresi geçmemiş olmalı ve medya deposu ayarları doldurulmalı.</p>

          <h3 className={styles.h}>Gizlilik</h3>
          <p><a href="/hermes/privacy">Gizlilik politikası</a></p>
        </article>
      </div>
    </AppShell>
  );
}
