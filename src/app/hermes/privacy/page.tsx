import type { Metadata } from 'next';
import AppShell from '../../components/AppShell';
import styles from '../../yasal/page.module.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Hikayeci Hermes — Gizlilik Politikası',
  description: 'Hikayeci Hermes hangi verileri saklar ve hangilerini, ne zaman gönderir.',
};

export default function HermesPrivacyPage() {
  return (
    <AppShell
      appName="Hikayeci Hermes"
      icon="/hermes-icon.png"
      lang="tr"
      footerLinks={[
        { href: '/hermes', label: 'Destek' },
        { href: 'mailto:ozd.ilker@gmail.com', label: 'İletişim' },
      ]}
    >
      <div className={styles.wrap}>
        <header className={styles.masthead}>
          <h1 className={styles.pageTitle}>Gizlilik</h1>
          <span className={styles.updated}>Son güncelleme: 5 Aralık 2026</span>
        </header>

        <article className={styles.doc}>
          <h2 className={styles.docTitle}>Gizlilik Politikası</h2>
          <p>Hikayeci Hermes, astrologlar için bir mesleki çalışma aracıdır. Geliştirici: İlker Özdemir. İletişim: <a href="mailto:ozd.ilker@gmail.com">ozd.ilker@gmail.com</a></p>

          <h3 className={styles.h}>Geliştiriciye gelen veri</h3>
          <p>Uygulamanın geliştiriciye ait bir sunucusu yoktur. Girdiğin veriler geliştiriciye gönderilmez. Uygulamada reklam, analitik ya da izleme aracı bulunmaz.</p>

          <h3 className={styles.h}>Cihazında ve iCloud&apos;unda duran veri</h3>
          <p>Danışan bilgileri (ad, doğum tarihi, saati ve yeri), anket ve görüşme notları, soru haritaları, gönderiler ve marka dosyaları cihazında saklanır. iCloud senkronu açıksa Apple&apos;ın yalnızca senin Apple hesabına açık özel iCloud veritabanında tutulur. API anahtarları ve sosyal medya erişim anahtarları yalnızca o cihazın anahtar zincirinde saklanır.</p>

          <h3 className={styles.h}>Cihazından dışarı çıkan veri</h3>
          <ul>
          <li><strong>Anthropic (Claude):</strong> yalnızca izin verirsen ve yapay zekâ özelliğini kullanırsan; anket metni, soru metni, hesaplanan harita bulguları, gönderi metni ve yazım tarzı notları gönderilir. Metnin içinde kişisel bilgi varsa o da gider.</li>
          <li><strong>OpenAI ya da Google:</strong> görsel üretirken görsel tarifi ve, karakterli tarzlarda, eklediğin en çok 3 referans fotoğraf gönderilir.</li>
          <li><strong>Meta (Instagram ve Facebook):</strong> hesabını bağlayıp yayınla dediğinde gönderinin görseli, videosu ve metni gönderilir.</li>
          <li><strong>Supabase:</strong> Instagram yayını için medya, senin kendi Supabase projendeki herkese açık depoya geçici olarak yüklenir ve yayından sonra silinmesi istenir.</li>
          <li><strong>Apple:</strong> yer adından koordinat bulmak için yazdığın yer adı Apple&apos;ın konum arama servisine gider.</li>
          </ul>
          <p>Bu hizmetlere kendi hesabın ve anahtarınla bağlanırsın; veriler o şirketlerin kendi gizlilik koşullarına göre işlenir. Sunucuları Türkiye dışında olabilir.</p>

          <h3 className={styles.h}>İzin ve geri alma</h3>
          <p>Yapay zekâya veri gönderimi açık iznine bağlıdır. İzni Ayarlar → Gizlilik bölümünden istediğin zaman geri alabilirsin. Sosyal medya hesabını Ayarlar&apos;dan kaldırabilirsin.</p>

          <h3 className={styles.h}>Danışan verileri</h3>
          <p>Danışanlarına ait bilgileri uygulamaya sen girersin. Bu bilgiler için gerekli aydınlatmayı yapmak ve onayı almak (KVKK kapsamında) senin sorumluluğundadır.</p>

          <h3 className={styles.h}>Saklama ve silme</h3>
          <p>Veriler sen silene kadar durur. Kayıtları uygulama içinden silebilirsin; uygulamayı ve iCloud verisini Apple&apos;ın depolama ayarlarından tümüyle kaldırabilirsin. Üçüncü taraflara daha önce gönderilmiş veriler için o şirketlere başvurman gerekir.</p>

          <h3 className={styles.h}>Haklarınız ve sorular</h3>
          <p>6698 sayılı KVKK kapsamındaki talep ve soruların için <a href="mailto:ozd.ilker@gmail.com">ozd.ilker@gmail.com</a> adresine yazabilirsin.</p>
        </article>
      </div>
    </AppShell>
  );
}
