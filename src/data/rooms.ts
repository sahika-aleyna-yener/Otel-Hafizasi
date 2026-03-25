import type { RoomYear, Room } from '../types';

// Base room layout — all rooms with their floor assignment
export const baseRooms: Omit<Room, 'state' | 'personId' | 'context'>[] = [
  // Floor 1
  { roomId: '101', floor: 1 },
  { roomId: '102', floor: 1 },
  { roomId: '103', floor: 1 },
  { roomId: '104', floor: 1 },
  { roomId: '105', floor: 1 },
  { roomId: '106', floor: 1 },
  { roomId: '107', floor: 1 },
  { roomId: '108', floor: 1 },
  { roomId: '109', floor: 1 },
  { roomId: '110', floor: 1 },
  // Floor 2
  { roomId: '201', floor: 2 },
  { roomId: '202', floor: 2 },
  { roomId: '203', floor: 2 },
  { roomId: '204', floor: 2 },
  { roomId: '205', floor: 2 },
  { roomId: '206', floor: 2 },
  { roomId: '207', floor: 2 },
  { roomId: '208', floor: 2 },
  { roomId: '209', floor: 2 },
  { roomId: '210', floor: 2 },
  // Floor 3
  { roomId: '301', floor: 3 },
  { roomId: '302', floor: 3 },
  { roomId: '303', floor: 3 },
  { roomId: '304', floor: 3 },
  { roomId: '305', floor: 3 },
  { roomId: '306', floor: 3 },
  { roomId: '307', floor: 3 },
  { roomId: '308', floor: 3 },
  { roomId: '309', floor: 3 },
  { roomId: '310', floor: 3 },
  { roomId: '311', floor: 3 },
  // Floor 4
  { roomId: '401', floor: 4 },
  { roomId: '402', floor: 4 },
  { roomId: '403', floor: 4 },
  { roomId: '404', floor: 4 },
  { roomId: '405', floor: 4 },
  { roomId: '406', floor: 4 },
  { roomId: '407', floor: 4 },
  { roomId: '408', floor: 4 },
  { roomId: '409', floor: 4 },
  { roomId: '410', floor: 4 },
  { roomId: '411', floor: 4 },
];

// Year-specific occupancy data
export const roomYearData: RoomYear[] = [
  // === 1892 - Opening Year ===
  { roomId: '101', year: 1892, state: 'occupied', context: 'Açılış yılında konaklamalara açıldı.' },
  { roomId: '207', year: 1892, state: 'occupied', context: 'Şark Ekspresi yolcularına tahsis edildi.' },
  { roomId: '311', year: 1892, state: 'occupied', context: 'Fransız delegasyon üyelerine ayrıldı.' },

  // === 1898 ===
  {
    roomId: '311',
    year: 1898,
    state: 'famous',
    personId: 'loti',
    context:
      'Pierre Loti, Fransız Donanması subayı olarak İstanbul\'a geldi. Şehrin değişen dokusunu gözlemleyerek derin bir nostaljiye kapıldı. Eyüp\'teki kahvehanesini sık ziyaret ediyordu.',
  },
  { roomId: '101', year: 1898, state: 'occupied', context: 'Osmanlı devlet erkânına tahsis edildi.' },
  { roomId: '207', year: 1898, state: 'occupied', context: 'Avrupalı seyyahlara açık oda.' },

  // === 1908 ===
  { roomId: '101', year: 1908, state: 'occupied', context: 'Meşrutiyet tartışmalarının sürdüğü kritik günlerde doluydu.' },
  { roomId: '207', year: 1908, state: 'occupied', context: 'İttihat ve Terakki temsilcilerine yakın çevreler konakladı.' },
  { roomId: '311', year: 1908, state: 'occupied', context: 'Yabancı gazeteciler ve diplomatlar.' },
  { roomId: '411', year: 1908, state: 'occupied', context: 'Avrupa basın mensupları.' },

  // === 1915 ===
  {
    roomId: '109',
    year: 1915,
    state: 'famous',
    personId: 'mathari',
    context:
      'I. Dünya Savaşı\'nın ortasında İstanbul, büyük güçlerin casusluk merkezi hâline gelmişti. Mata Hari, Alman ve İngiliz istihbarat çevreleriyle ilişkisi iddia edilen, gizemli kişiliğiyle Pera Palas koridorlarında dolaştı.',
  },
  { roomId: '207', year: 1915, state: 'occupied', context: 'Alman askeri danışmanları.' },
  { roomId: '311', year: 1915, state: 'occupied', context: 'Tarafsız ülke diplomatları.' },
  { roomId: '411', year: 1915, state: 'occupied', context: 'Avusturya-Macaristan büyükelçilik personeli.' },

  // === 1922 ===
  {
    roomId: '207',
    year: 1922,
    state: 'famous',
    personId: 'hemingway',
    context:
      'Hemingway, Toronto Star muhabiri olarak Türk-Yunan Savaşı\'nı izledi. Trakya\'daki mülteci dramını yakından gözlemledi; tanıklıkları hem muhabirlik yazılarına hem de sonraki romanlarına ilham verdi.',
  },
  { roomId: '109', year: 1922, state: 'occupied', context: 'İngiliz ve Fransız askeri gözlemciler.' },
  { roomId: '311', year: 1922, state: 'occupied', context: 'Dışişleri delegasyonu üyeleri.' },

  // === 1923 ===
  {
    roomId: '101',
    year: 1923,
    state: 'famous',
    personId: 'ataturk',
    context:
      'Lozan Antlaşması\'nın imzalanması ve Türkiye Cumhuriyeti\'nin ilanı öncesinde Atatürk, İstanbul ziyaretlerinde 101 numaralı odayı kullandı. Oda, onun İstanbul\'daki karargahına dönüştü.',
  },
  { roomId: '207', year: 1923, state: 'occupied', context: 'Müttefik devlet temsilcileri.' },
  { roomId: '411', year: 1923, state: 'occupied', context: 'Lozan sonrası diplomatik görüşmeler.' },

  // === 1926 ===
  {
    roomId: '411',
    year: 1926,
    state: 'famous',
    personId: 'christie',
    context:
      'Agatha Christie, gizemli bir biçimde 11 gün kaybolup ortaya çıkmasının ardından Pera Palas\'a geldi. Günlüğü burada kayboldu — ya da gizlendi. "Şark Ekspresi\'nde Cinayet"in tohumları bu odalarda atıldı.',
  },
  { roomId: '101', year: 1926, state: 'occupied', context: 'Türk hükümet yetkilisi.' },
  { roomId: '207', year: 1926, state: 'occupied', context: 'Amerikalı gazeteci.' },
  { roomId: '311', year: 1926, state: 'occupied', context: 'Fransız büyükelçilik yetkilisi.' },

  // === 1934 ===
  {
    roomId: '101',
    year: 1934,
    state: 'famous',
    personId: 'ataturk',
    context:
      'Atatürk\'ün Pera Palas\'taki son konaklama dönemlerinden biri. Otelin modernleşme sürecini gözlemlerken cumhuriyetin ilk on yılındaki dönüşümü değerlendirdi.',
  },
  { roomId: '207', year: 1934, state: 'occupied', context: 'Alman muhabir.' },
  { roomId: '311', year: 1934, state: 'occupied', context: 'Diplomatik heyet.' },

  // === 1963 ===
  { roomId: '101', year: 1963, state: 'occupied', context: 'NATO bağlantılı yetkili.' },
  { roomId: '207', year: 1963, state: 'occupied', context: 'Amerikalı gazeteci, Kennedy suikastını haberleştiriyor.' },
  { roomId: '311', year: 1963, state: 'occupied', context: 'Sovyet Dışişleri gözlemcisi (kaynağa göre).' },
  { roomId: '411', year: 1963, state: 'occupied', context: 'İngiliz istihbarat mensubu (MI6 bağlantılı iddialar).' },

  // === 1984 ===
  { roomId: '101', year: 1984, state: 'occupied', context: 'Restorasyon öncesi son dönemde Türk sanatçı.' },
  { roomId: '207', year: 1984, state: 'occupied', context: 'Avrupalı turist.' },
  { roomId: '311', year: 1984, state: 'occupied', context: 'Japon fotoğrafçı.' },
  { roomId: '411', year: 1984, state: 'occupied', context: 'Alman yazar.' },
];

/**
 * Returns enriched room list for a given year, merging base rooms with year-specific data
 */
export function getRoomsForYear(year: number): Room[] {
  const yearData = roomYearData.filter((r) => r.year === year);
  const yearMap = new Map(yearData.map((r) => [r.roomId, r]));

  return baseRooms.map((base) => {
    const yearSpecific = yearMap.get(base.roomId);
    if (yearSpecific) {
      return {
        roomId: base.roomId,
        floor: base.floor,
        state: yearSpecific.state,
        personId: yearSpecific.personId,
        context: yearSpecific.context,
      };
    }
    return { roomId: base.roomId, floor: base.floor, state: 'empty' as const };
  });
}
