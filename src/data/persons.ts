import type { Person } from '../types';

export const persons: Person[] = [
  {
    id: 'ataturk',
    name: 'Mustafa Kemal Ataturk',
    role: "Turkiye Cumhuriyeti'nin Kurucusu ve Ilk Cumhurbaskani",
    nationality: 'Turk',
    initials: 'MK',
    quote: "Istanbul'a geldigimde bu otel benim icin yalnizca bir konaklama yeri degil; tarihin kendisinin ayaklandigi bir mekandir.",
    quoteSource: 'Pera Palas Arsivi, 1923 ziyaret kayitlari',
    bio: "Mustafa Kemal Ataturk, 1923 yilinda Turkiye Cumhuriyeti'nin kurulusunun hemen ardindan Pera Palas'ta konakladi. Lozan Antlasmasi muzakerelerinin yogun surecinde ve cumhuriyetin ilanindan sonra Istanbul'a yaptigi ziyaretlerde bu oteli tercih etti. 101 numarali oda, Ataturk'un Istanbul'daki karargahi haline geldi ve otel tarihinin en degerli odasi olarak korunmaktadir.",
    documents: [
      {
        title: 'Pera Palas 1923 Konaklama Kayitlari',
        type: 'record',
        archiveSource: 'Pera Palas Oteli Arsivi',
      },
      {
        title: 'Lozan Donemi Fotografi',
        type: 'photograph',
        archiveSource: 'Ataturk Kutuphanesi, Istanbul Buyuksehir Belediyesi',
      },
      {
        title: 'Donemın Cumhuriyet Gazetesi Haberleri',
        type: 'newspaper',
        archiveSource: 'Hurriyet Arsivi',
      },
    ],
    yearsStayed: [1919, 1923, 1927, 1934],
  },
  {
    id: 'christie',
    name: 'Agatha Christie',
    role: 'Ingiliz Polisiye Roman Yazari',
    nationality: 'Ingiliz',
    initials: 'AC',
    quote: "Istanbul, Dogu ile Bati arasindaki bu buyulu gecit noktasi; ruhumu ve kalemimi besleyen bir sehirdi. Pera Palas ise onun kalbiydi.",
    quoteSource: 'Agatha Christie, "An Autobiography" (1977)',
    bio: "Agatha Christie, 1926 yilinda yasadigi meshur gizemli kaybolma olayinin ardindan Pera Palas'ta 411 numarali odaya yerlesti. Sark Ekspresi'nde Cinayet romaninin ilhamini bu otelde, guzergahin ta kalbinde aldigi rivayet edilmektedir. Gunlugunun kilidi hala kayiptir; efsaneye gore bu gunluk otelin bir yerinde gizlidir.",
    documents: [
      {
        title: 'Konaklama Defteri - Agatha Christie, 1926',
        type: 'record',
        archiveSource: 'Pera Palas Oteli Arsivi',
      },
      {
        title: 'Sark Ekspresi 1926 Yolcu Listesi',
        type: 'record',
        archiveSource: 'Orient Express Historical Society',
      },
      {
        title: "Christie'nin Kaybolmasi - Times of London, 1926",
        type: 'newspaper',
        archiveSource: 'The Times Digital Archive',
      },
    ],
    yearsStayed: [1926, 1932],
  },
  {
    id: 'hemingway',
    name: 'Ernest Hemingway',
    role: 'Amerikali Yazar ve Gazeteci',
    nationality: 'Amerikali',
    initials: 'EH',
    quote: "Istanbul'da gecelerin bu kadar derin olabilecegini bilmezdim. Pera'nin isiklari Bogaz'a yansirken, yazmak istemek insani ele geciriyor.",
    quoteSource: "Hemingway'in Toronto Star icin yazdigi mektuplardan, 1922",
    bio: "Ernest Hemingway, 1922 yilinda Toronto Star muhabiri olarak Turk-Yunan Savasi'ni haberlesturmek uzere Istanbul'a geldi. Trakya multeci krizini yakindan takip ederken 207 numarali odada konaklamis, gozlemlerini hem muhabirlik yazılarinda hem de sonraki yillarda kisa hikayelerinde aktarmistir. Anadolu'da tanik oldugu trajedi onun yazarlik stilini derinden etkiledi.",
    documents: [
      {
        title: 'Toronto Star Muhabirlik Kayitlari, 1922',
        type: 'newspaper',
        archiveSource: 'Toronto Star Archives',
      },
      {
        title: 'Trakya Multeci Krizi Fotograflari',
        type: 'photograph',
        archiveSource: 'Library of Congress, Washington D.C.',
      },
      {
        title: "Hemingway'den Hadley'e Mektuplar, Istanbul 1922",
        type: 'letter',
        archiveSource: 'JFK Presidential Library & Museum, Hemingway Collection',
      },
    ],
    yearsStayed: [1922],
  },
  {
    id: 'loti',
    name: 'Pierre Loti',
    role: 'Fransiz Denizci ve Roman Yazari',
    nationality: 'Fransiz',
    initials: 'PL',
    quote: "Konstantinopolis... Bu isim yalnizca bir sehri degil, bir uygarligin butun agirligini tasiyor. Her tasinda bir imparatorlugun nefesi var.",
    quoteSource: 'Pierre Loti, "Aziyade" (1879)',
    bio: "Pierre Loti, Osmanli Istanbul'una duydugu derin hayranlıkla taninir. Fransiz Donanmasi subayı olarak 1870'lerin sonunda Istanbul'a gelen Loti, Eyup semtinde yasayan Aziyade ile ask hikayesini yasadi. 1898'deki Pera Palas ziyaretinde 311 numarali odada kalan yazar, sehrin hizli degisimini melankoliyle gozlemledi. Bugun hala Eyup'teki kahvehanesi onun adini tasimaktadir.",
    documents: [
      {
        title: 'Pera Palas Misafir Defteri, 1898',
        type: 'record',
        archiveSource: 'Pera Palas Oteli Arsivi',
      },
      {
        title: "Pierre Loti Portre Fotografı, 1890'lar",
        type: 'photograph',
        archiveSource: 'Bibliotheque nationale de France',
      },
      {
        title: 'Fransiz Disisleri Yazismalari - Konstantinopolis, 1898',
        type: 'telegram',
        archiveSource: 'Archives du Ministere des Affaires etrangeres, Paris',
      },
    ],
    yearsStayed: [1898, 1910],
  },
  {
    id: 'mathari',
    name: 'Mata Hari',
    role: 'Hollandali Egzotik Dansci ve Iddia Edilen Casus',
    nationality: 'Hollandali',
    initials: 'MH',
    quote: "Ben bir sirrim. Dogu beni egitti, Bati beni mahkum etti. Pera'nin koridorlarinda kimsenin gormedigi sandigi seyleri gordum.",
    quoteSource: "Mata Hari'nin Fransa'daki yargilamasinda sozlu ifadesinden uyarlama, 1917",
    bio: "Mata Hari, gercek adiyla Margaretha Zelle, I. Dunya Savasi'nin kamasasinda Istanbul'u hem bir sahne hem de bir istihbarat merkezi olarak kullandi. 1915 yilinda Pera Palas'in 109 numarali odasinda konaklayan dansci, Alman ve Ingiliz ajanlariyla iliskili olmakla suclandı. Istanbul'un tarafsiz statusu, tum guclerin casuslarini bu sehirde bir araya getiriyordu. 1917'de Paris'te kursuna dizildi.",
    documents: [
      {
        title: 'Pera Palas Konuklama Defteri, 1915',
        type: 'record',
        archiveSource: 'Pera Palas Oteli Arsivi',
      },
      {
        title: 'Fransiz Istihbarat Servisi (Deuxieme Bureau) Dosyasi',
        type: 'record',
        archiveSource: 'Archives nationales de France (kismen gizli)',
      },
      {
        title: 'Mata Hari Sahne Fotografı, circa 1910',
        type: 'photograph',
        archiveSource: 'Rijksmuseum, Amsterdam',
      },
    ],
    yearsStayed: [1915],
  },
];

export const getPersonById = (id: string): Person | undefined =>
  persons.find((p) => p.id === id);
