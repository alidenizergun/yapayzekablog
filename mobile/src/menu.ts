// Sitedeki menünün uygulamadaki karşılığı (src/layouts/Base.astro navGroups ile aynı adlar).
export type MenuItem = { label: string; note?: string; path: string };
export type MenuSection = { title: string; items: MenuItem[] };

export const MENU: MenuSection[] = [
  { title: 'Araçlar', items: [
    { label: 'Yapay zeka araçları', note: '100+ aracın rehberi', path: '/arac/' },
    { label: 'Bana uygun aracı bul', path: '/arac-secici/' },
    { label: 'En iyi uygulamalar', path: '/en-iyi-yapay-zeka-uygulamalari/' },
    { label: 'Araç karşılaştırmaları', path: '/karsilastir/' },
    { label: 'Ücretsiz araçlar', path: '/ucretsiz-yapay-zeka-araclari/' },
    { label: 'Yeni çıkan araçlar', path: '/yeni-araclar/' },
    { label: 'Abonelik fiyatları', path: '/yapay-zeka-abonelikleri/' },
    { label: 'Model API fiyatları', path: '/modeller-karsilastirma/' },
    { label: 'API maliyet hesaplayıcı', path: '/api-maliyet-hesaplayici/' },
  ] },
  { title: 'Öğren', items: [
    { label: 'Sözlük', note: 'Yapay zeka terimleri, sade Türkçe', path: '/sozluk/' },
    { label: 'Rehber', path: '/rehber/' },
    { label: 'Yapay zeka eğitimleri', path: '/yapay-zeka-egitimleri/' },
    { label: 'Sektörlerde yapay zeka', path: '/sektor/' },
  ] },
  { title: 'Raporlar ve veriler', items: [
    { label: 'Raporlar', path: '/raporlar/' },
    { label: 'Haftalık özet', path: '/haftalik/' },
    { label: 'Gelişen hikâyeler', path: '/gelisme/' },
    { label: "Türkiye'de yapay zeka", path: '/turkiye-yapay-zeka/' },
    { label: 'Türkiye kullanım payları', path: '/yapay-zeka-kullanim-paylari/' },
    { label: 'Yerli modeller', path: '/yerli-yapay-zeka/' },
    { label: 'Yatırımlar ve satın almalar', path: '/yatirimlar/' },
    { label: 'Şirketler ve kişiler', path: '/konular/' },
    { label: 'Etkinlikler', path: '/etkinlikler/' },
  ] },
  { title: 'YZ Gündemi', items: [
    { label: 'Hakkımızda', path: '/hakkimizda/' },
    { label: 'Yayın ilkeleri', path: '/hakkimizda/#ilkeler' },
    { label: 'Düzeltmeler', path: '/duzeltmeler/' },
    { label: 'Hata bildir', path: '/hata-bildir/' },
    { label: 'Künye', path: '/kunye/' },
    { label: 'Gizlilik', path: '/gizlilik/' },
  ] },
];
