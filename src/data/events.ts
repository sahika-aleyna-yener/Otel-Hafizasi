import type { HistoricalEvent } from '../types';

export const historicalEvents: HistoricalEvent[] = [
  {
    year: 1892,
    title: 'Açılış: Şark Ekspresinin Durağı',
    description:
      'Pera Palas Oteli, Compagnie Internationale des Wagons-Lits tarafından Şark Ekspresi yolcularına konaklama sağlamak amacıyla inşa edildi. Beyoğlu tepesine kurulan bu görkemli bina, Osmanlı başkentinin modern dünyaya açılan kapısı oldu.',
    significance:
      'Avrupa ile Asya arasındaki demiryolu bağlantısının doğal buluşma noktası; dönemin teknoloji ve lüksünün sembolü.',
    istanbulContext:
      'Sultan II. Abdülhamit döneminde İstanbul, Batılılaşma reformlarının ve sansürün aynı anda yaşandığı bir şehirdi. Pera semti, yabancı sefaretlerin ve Levanten tüccarların kalbi olarak büyümeye devam ediyordu.',
  },
  {
    year: 1908,
    title: 'II. Meşrutiyet: Umut ve Devrim',
    description:
      'Jön Türkler\'in baskısıyla II. Abdülhamit anayasayı yeniden yürürlüğe koydu. İttihat ve Terakki Cemiyeti iktidarı ele geçirirken Pera\'nın otelleri ve kafeleri siyasi tartışmaların merkezi hâline geldi.',
    significance:
      'Osmanlı İmparatorluğu\'nun modernleşme sürecindeki en kritik dönemeç; basın özgürlüğü ve anayasal monarşiye geçiş.',
    istanbulContext:
      'Selanik\'ten gelen askeri birlikler İstanbul\'a yürüdü. Pera\'nın Grand Rue\'sünde (bugünkü İstiklal Caddesi) kutlama kalabalıkları toplandı. Rum, Ermeni, Yahudi ve Müslüman İstanbullular kısa süreliğine kardeşlik sarhoşluğu yaşadı.',
  },
  {
    year: 1915,
    title: 'I. Dünya Savaşı: Casuslar ve Sırlar',
    description:
      'Osmanlı İmparatorluğu savaşa Almanya\'nın yanında girdi. İstanbul, tarafsız ülkelerin casuslarının ve büyük güçlerin diplomatlarının buluşma noktasına dönüştü. Pera Palas, her ülkenin temsilcisinin gözetlediği nötr bir zemin oldu.',
    significance:
      'Çanakkale Cephesi, Ermeni Tehcirleri ve İmparatorluğun son nefesinin bir arada yaşandığı felakete dolu dönem.',
    istanbulContext:
      'Boğaz Alman ve Osmanlı donanmasının kontrolündeydi. Yabancı uyruklular şehri terk ederken bir kısmı Pera\'da mahsur kaldı. Otelin koridorları Almanca, Fransızca, İngilizce ve Türkçenin iç içe geçtiği bir kulesi andırıyordu.',
  },
  {
    year: 1923,
    title: 'Cumhuriyet İlanı: Yeni Bir Başlangıç',
    description:
      'Lozan Antlaşması ile Türkiye Cumhuriyeti uluslararası arenada tanındı. 29 Ekim 1923\'te cumhuriyet ilan edildi; Ankara yeni başkent olurken İstanbul yıllarca sürecek bir kimlik arayışına girdi.',
    significance:
      'Modern Türkiye\'nin kuruluşu; Osmanlı hanedanının sürgünü ve laik cumhuriyetin ilanı.',
    istanbulContext:
      'Nüfus mübadelesi kapsamında yüz binlerce insan yerinden edildi. Pera Palas, bu tarihin birinci sıra tanığıydı; Ankara\'ya giden siyasetçiler son geceleri burada geçirdi.',
  },
  {
    year: 1934,
    title: 'Atatürk\'ün Son Ziyareti',
    description:
      'Mustafa Kemal Atatürk, İstanbul\'a yaptığı son ziyaretlerden birinde Pera Palas\'a konaklamak yerine Dolmabahçe Sarayı\'nı tercih etmeye başlamıştı; ancak 101 numaralı oda onun adıyla özdeşleşmişti bile.',
    significance:
      'Atatürk\'ün 1938\'deki ölümünden önce İstanbul\'la kurulan duygusal bağın son perdesinin başlangıcı.',
    istanbulContext:
      'Soyadı Kanunu yürürlüğe girmişti; İstanbullular yeni kimliklerini almaya çalışıyordu. Taksim Meydanı\'nın yeniden düzenlenmesi Pera\'nın siluetini değiştiriyordu.',
  },
  {
    year: 1963,
    title: 'Soğuk Savaş: Casusluk Turizmi',
    description:
      'NATO üyesi Türkiye, Soğuk Savaş\'ın en sıcak cephelerinden birinin ortasında kalmıştı. İstanbul, Sovyet sınırına yakınlığı nedeniyle hem CIA hem de KGB ajanlarının gözde operasyon sahası oldu.',
    significance:
      'Kennedy suikastının dünya gündemini sarstığı bu yıl, İstanbul derin istihbarat ağlarının merkezi hâline gelmişti.',
    istanbulContext:
      'Pera Palas, Batılı gazetecilerin ve diplomatların tercih ettiği otel olmayı sürdürdü. Bosphorus Köprüsü\'nün inşaat projeleri şehrin gündemindeydi; Doğu ile Batı arasındaki gerilim hem siyasi hem de kentsel ölçekte somutlaşıyordu.',
  },
  {
    year: 1984,
    title: 'Son Altın Çağ: Modernleşme Eşiğinde',
    description:
      'Pera Palas, 20. yüzyılın başındaki görkemini yavaş yavaş yitirirken yeni bir restorasyonun eşiğindeydi. Turizm sektörünün yeniden canlanmasıyla birlikte tarihi koridorlar tekrar dolmaya başladı.',
    significance:
      'Türk turizminin uluslararası platforma çıkışı; Pera\'nın mirasını koruma tartışmalarının başlangıcı.',
    istanbulContext:
      '1980 askeri darbesinin ardından sivil hayata yavaş yavaş dönülüyordu. İstanbul\'un tarihi dokusunu koruma kaygısı, kentsel dönüşüm baskısıyla çatışıyordu. Pera Palas bu çatışmanın tam ortasındaydı.',
  },
];

export const getEventByYear = (year: number): HistoricalEvent | undefined =>
  historicalEvents.find((e) => e.year === year);

export const periodYears = historicalEvents.map((e) => e.year);
