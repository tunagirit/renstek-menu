/* Canlı demo için örnek menü (Renstek POS'un örnek ürünlerinden) */
const DEMO_MENU = (() => {
  const cats = [['kah', 'Kahvaltı'], ['bas', 'Başlangıç'], ['ana', 'Ana yemek'], ['tat', 'Tatlı'], ['sic', 'Sıcak içecek'], ['sog', 'Soğuk içecek']];
  const P = [
    ['kah', 'Serpme kahvaltı (2 kişilik)', 1450], ['kah', 'Menemen', 340, ['Soğan', 'Biber']], ['kah', 'Omlet', 320], ['kah', 'Simit tabağı', 260],
    ['bas', 'Mercimek çorbası', 260], ['bas', 'Humus', 290], ['bas', 'Sezar salata', 480, ['Tavuk', 'Kruton', 'Parmesan', 'Sezar sos']], ['bas', 'Paçanga böreği', 360],
    ['ana', 'Izgara köfte', 680, ['Közlenmiş biber', 'Domates', 'Soğan', 'Pilav']], ['ana', 'Cheeseburger', 640, ['Cheddar', 'Marul', 'Domates', 'Turşu', 'Soğan']], ['ana', 'Levrek ızgara', 890, [], [], false], ['ana', 'Margherita pizza', 520, ['Mozzarella', 'Fesleğen']],
    ['tat', 'Künefe', 380], ['tat', 'Fırın sütlaç', 240], ['tat', 'Dondurma (3 top)', 210, [], ['Çikolata', 'Vanilya', 'Çilek', 'Limon']],
    ['sic', 'Çay', 70], ['sic', 'Türk kahvesi', 160, [], ['Sade', 'Az şekerli', 'Orta şekerli', 'Şekerli']], ['sic', 'Latte', 220],
    ['sog', 'Su (50 cl)', 60], ['sog', 'Kola', 140, [], ['Normal', 'Zero']], ['sog', 'Ayran', 90], ['sog', 'Limonata', 190]
  ];
  const tables = [];
  [['Salon', 'S', 6], ['Teras', 'T', 4]].forEach(([area, pre, n]) => { for (let i = 1; i <= n; i++) tables.push({ id: 'rest-' + pre + i, n: pre + i, area, outlet: 'rest' }); });
  return { name: 'Örnek Restoran', cats: cats.map(([id, n]) => ({ id, n })), outlets: [{ id: 'rest', n: 'Restoran' }], tables,
    prods: P.map(([cat, n, price, ing = [], vars = [], on = true], i) => ({ id: 'p' + i, cat, n, price, ing, vars, on })) };
})();
