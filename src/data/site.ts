/**
 * ЕДИНЫЙ ИСТОЧНИК ФАКТОВ САЙТА.
 * Контакты, цены, дела, правовые цифры берутся только отсюда, чтобы на всех страницах было одинаково.
 * Откуда каждый факт и что надо проверить: seo/BRANDCORE.md
 */

export const SITE_URL = 'https://bankrotstvo70.ru';

/** Дата последней содержательной проверки контента (видна на страницах и уходит в dateModified). */
export const CONTENT_UPDATED = '2026-11-13';

/**
 * true — когда Ю. А. Антонец вычитал тексты. Тогда на страницах появится
 * «Проверено: Антонец Ю. А., арбитражный управляющий». До этого подпись — «Редакция сайта».
 */
export const CONTENT_REVIEWED_BY_EXPERT = false;

export const person = {
  name: 'Антонец Юрий Анатольевич',
  short: 'Ю. А. Антонец',
  givenName: 'Юрий',
  familyName: 'Антонец',
  job: 'Арбитражный управляющий',
  sinceYear: 1999,
  citizensSinceYear: 2016,
  /** подтверждено Антонцем 18.11.2026 */
  proceduresText: 'более 250 процедур банкротства организаций и граждан',
  // ✖ заполнить до запуска: без этих данных не показываются (блоки скрываются)
  sro: 'СМОО «Ассоциация антикризисных управляющих»', // по определению по делу А67-9775/2024, актуальность подтверждена 18.11.2026
  registryNumber: '207', // рег. номер в сводном реестре АУ (прислал Антонец 18.11.2026)
  inn: '702100629211',
  // Ссылка от Антонца (old.bankrot.fedresurs.ru/ArbitrManagerCard.aspx?ID=7d9f2349-6b3f-457d-86c5-43c398be2e0a) не открывается — 18.11.2026 убрана, ждём рабочую с fedresurs.ru
  fedresursUrl: '', // карточка АУ в ЕФРСБ
};

export const contacts = {
  city: 'Томск',
  region: 'Томская область',
  postalCode: '634061',
  street: 'ул. Тверская, д. 14, оф. 1',
  addressFull: '634061, г. Томск, ул. Тверская, д. 14, оф. 1',
  // ✔ актуальные номера подтверждены дизайнером 17.11.2026
  phone: '+7 (3822) 30-02-15',
  phoneHref: 'tel:+73822300215',
  phoneE164: '+73822300215',
  phone2: '+7 (913) 889-35-36',
  phone2Href: 'tel:+79138893536',
  phone2E164: '+79138893536',
  // единственная почта для сайта — подтвердила дизайнер 18.11.2026 (antonece@mail.ru со старого сайта не используем)
  email: 'arbitomsk@gmail.com',
  email2: '',
  /** ◐ график из макета дизайнера (17.11.2026), подтвердить у Антонца; после подтверждения заполнить hoursSchema */
  hours: 'Пн–Пт с 9:00 до 18:00, по предварительной записи',
  hoursDays: 'Пн–Пт с 9:00 до 18:00',
  hoursNote: 'по предварительной записи',
  hoursSchema: '', // напр. 'Mo-Fr 09:00-18:00'
  // мессенджеры: пустая строка = кнопка не выводится
  telegram: '',
  whatsapp: '',
  max: '',
  yandexMapsUrl: 'https://yandex.ru/maps/?pt=84.971674,56.483464&z=17&l=map',
  geo: { lat: 56.483464, lon: 84.971674 }, // координаты карточки офиса в 2ГИС (18.11.2026)
};

/** ◐ цены со старого сайта 2020–2022 — подтвердить перед запуском */
export const pricing = {
  /** минимальная цена юридического сопровождения банкротства гражданина — «от»; сообщил Антонец 18.11.2026 */
  citizenTurnkey: 125000,
  citizenInstallmentFrom: 10000,
  consultation: 'бесплатно',
};

/** Обязательные расходы по закону (не гонорар). Сверено 13.11.2026, см. BRANDCORE. */
export const law = {
  fuDeposit: 25000, // депозит на вознаграждение финансового управляющего
  fuPercent: 7, // % от сумм, вырученных от реализации имущества и погашения требований
  citizenDutyThreshold: 500000, // долг, при котором гражданин ОБЯЗАН подать заявление
  companyThreshold: 2000000, // порог для дела о банкротстве юрлица (107-ФЗ от 29.05.2024)
  restructuringYears: 3,
  realizationMonths: 6,
  challengePeriodYears: 3, // глубина оспаривания сделок
};

const fmt = new Intl.NumberFormat('ru-RU');
export const rub = (n: number) => `${fmt.format(n)} ₽`;

export type CaseItem = {
  number: string;
  amount: number;
  finished: string; // ISO или год
  finishedLabel: string;
  debtor: string;
  /** прямая ссылка на определение о завершении в картотеке kad.arbitr.ru (PDF) — даёт Антонец */
  pdf?: string;
};

/** Завершённые дела. Проверяются по номеру в картотеке kad.arbitr.ru. */
export const cases: CaseItem[] = [
  { number: 'А67-3303/2021', amount: 3326575, finished: '2022-02-15', finishedLabel: '15 февраля 2022', debtor: 'гражданин', pdf: 'https://kad.arbitr.ru/Document/Pdf/4ca849da-36a9-4afe-9771-8687541fa7dc/c218aa2e-f4c9-4e6a-82cf-4c3cd9600113/A67-3303-2021_20220215_Opredelenie.pdf?isAddStamp=True' },
  { number: 'А67-8326/2021', amount: 2791442, finished: '2022-05-06', finishedLabel: '6 мая 2022', debtor: 'гражданин', pdf: 'https://kad.arbitr.ru/Document/Pdf/da44e7e8-840d-4629-ad12-b94a16ca347e/9248ae77-7a0e-480e-bbd2-b54afc492551/A67-8326-2021_20220506_Opredelenie.pdf?isAddStamp=True' },
  { number: 'А67-9850/2020', amount: 14204473, finished: '2021-12-02', finishedLabel: '2 декабря 2021', debtor: 'гражданин', pdf: 'https://kad.arbitr.ru/Document/Pdf/a32c32e4-ffd3-4836-9581-4206a289def6/bc3196bc-cff6-47f7-95cb-b3deecd72381/A67-9850-2020_20211202_Opredelenie.pdf?isAddStamp=True' },
  { number: 'А67-5022/2020', amount: 2613849, finished: '2021-08-27', finishedLabel: '27 августа 2021', debtor: 'гражданин', pdf: 'https://kad.arbitr.ru/Document/Pdf/a6a0591c-10c8-4a4e-b408-ad79d5782a1f/4486d5a6-6146-4691-9a7a-379d479b0e34/A67-5022-2020_20210827_Opredelenie.pdf?isAddStamp=True' },
  { number: 'А67-2702/2017', amount: 14955006, finished: '2019-04-03', finishedLabel: '3 апреля 2019', debtor: 'гражданин', pdf: 'https://kad.arbitr.ru/Document/Pdf/3324b8a5-d3dd-4456-b105-5e58c0f8dad2/37d6f0d9-9f8b-4575-a263-15c8f6d6c387/A67-2702-2017_20190403_Opredelenie.pdf?isAddStamp=True' },
  { number: 'А67-5442/2015', amount: 46289387, finished: '2019-09-18', finishedLabel: '18 сентября 2019', debtor: 'гражданин (ИП)', pdf: 'https://kad.arbitr.ru/Document/Pdf/3697d764-c081-41d9-9397-579d6da831da/ceea7a9d-e444-412a-8644-358af5f140b6/A67-5442-2015_20190918_Opredelenie.pdf?isAddStamp=True' },
  { number: 'А67-1160/2016', amount: 116540735, finished: '2018-09-27', finishedLabel: '27 сентября 2018', debtor: 'гражданин', pdf: 'https://kad.arbitr.ru/Document/Pdf/c83873d9-b17b-4d91-8038-07aa987a084d/216b1fe9-f003-44be-9bc2-4a939d77b720/A67-1160-2016_20180927_Opredelenie.pdf?isAddStamp=True' },
  { number: 'А67-2085/2016', amount: 54119373, finished: '2017-03-09', finishedLabel: '9 марта 2017', debtor: 'гражданин', pdf: 'https://kad.arbitr.ru/Document/Pdf/a955e0de-3bf5-4834-a963-81be597c2eea/fcb2c879-3d77-4231-9c75-557d9dc2f4a9/A67-2085-2016_20170309_Opredelenie.pdf?isAddStamp=True' },
];

export const KAD_URL = 'https://kad.arbitr.ru/';

/**
 * Замазанный номер — для блока кейсов на главной, где рядом истории. На /dela/ с 22.12.2026 номера полные, как у коллег (решение дизайнера).
 * Номер дела на сайте показываем замазанным (звёздочки вместо цифр перед годом). По полному номеру в картотеке
 * видно ФИО должника, а рядом наши истории с деталями — не раскрываем клиентов без их согласия (решение 18.11.2026).
 */
export const maskCase = (n: string) => n.replace(/^([А-ЯA-Z]\d{2})\s*[-–]\s*\d+\//, '$1-****/');
/** Суд по коду номера дела */
export const courtOf = (n: string) => (n.startsWith('А75') ? 'Арбитражный суд ХМАО — Югры' : 'Арбитражный суд Томской области');

export type NavItem = { href: string; label: string };

export const services: (NavItem & { lead: string })[] = [
  {
    href: '/bankrotstvo-fizicheskih-lic/',
    label: 'Банкротство физических лиц',
    lead: 'Списание долгов через Арбитражный суд Томской области. Под ключ — от 125 000 ₽, рассрочка.',
  },
  {
    href: '/bankrotstvo-ip/',
    label: 'Банкротство ИП',
    lead: 'Списание долгов предпринимателя, включая налоги и долги по бизнесу.',
  },
  {
    href: '/bankrotstvo-ur-lica/',
    label: 'Банкротство организаций',
    lead: 'Ликвидация ООО через банкротство с контролем рисков для директора и участников.',
  },
  {
    href: '/bankrotstvo-ur-lica/subsidiarnaya-otvetstvennost/',
    label: 'Защита от субсидиарной ответственности',
    lead: 'Для директоров, учредителей и главбухов, которых хотят сделать ответчиками по долгам компании.',
  },
  {
    href: '/bankrotstvo-ur-lica/kreditoram/',
    label: 'Сопровождение кредиторов',
    lead: 'Включение в реестр, оспаривание сделок должника, контроль управляющего.',
  },
];

/**
 * Цифры первого экрана (из макета дизайнера, 16.11.2026).
 * «320+ млн ₽» подтверждено Антонцем через дизайнера 18.11.2026 (сумма 8 дел из `cases` — 254,8 млн ₽,
 * итог старого сайта 159 млн ₽ — на 2022 год).
 */
export const heroStats = {
  years: '25+ лет',
  yearsLabel: 'в банкротстве',
  written: '320+ млн ₽',
  writtenLabel: 'списанных долгов',
};

/** Меню новой шапки (макет главной, 16–17.11.2026). icon — ключ иконки в HomeHero.astro. */
export type MenuLink = NavItem & { icon?: string };
export type MenuColumn = { title: string; items: MenuLink[] };
/** href: '' — страницы ещё нет: пункт виден в меню, но без ссылки */
export type NavGroup = NavItem & { children?: MenuLink[]; columns?: MenuColumn[]; promo?: boolean };

/** Широкая панель «Услуги»: две колонки + карточка квиза. Цены — отдельным пунктом. */
export const servicesMenu: MenuColumn[] = [
  // Состав пунктов — по ответу заказчика (24.11.2026)
  {
    title: 'Гражданам',
    items: [
      { href: '/bankrotstvo-fizicheskih-lic/', label: 'Банкротство физических лиц', icon: 'court' },
      { href: '/bankrotstvo-ip/', label: 'Банкротство ИП', icon: 'store' },
      { href: '/konsultaciya-po-bankrotstvu/', label: 'Консультации по вопросам банкротства', icon: 'doc' },
      { href: '/podgotovka-dokumentov-na-bankrotstvo/', label: 'Подготовка документов', icon: 'doc' },
      { href: '/predstavitelstvo-v-dele-o-bankrotstve/', label: 'Представление интересов в арбитражных судах', icon: 'court' },
    ],
  },
  {
    title: 'Бизнесу',
    items: [
      { href: '/bankrotstvo-ur-lica/', label: 'Проведение процедур банкротства ООО и АО', icon: 'briefcase' },
      { href: '/bankrotstvo-ur-lica/subsidiarnaya-otvetstvennost/', label: 'Защита КДЛ от субсидиарной ответственности', icon: 'shield' },
      { href: '/bankrotstvo-ur-lica/kreditoram/', label: 'Представление интересов в делах о банкротстве ЮЛ', icon: 'doc' },
    ],
  },
  {
    title: 'Другие услуги',
    items: [
      { href: '/yuridicheskie-uslugi-v-arbitrazhnyh-sudah/', label: 'Юридические услуги в арбитражных судах', icon: 'court' },
    ],
  },
];

/** Широкая панель «Всё о банкротстве» (структура дизайнера, 17.11.2026). Пустой href — страницы пока нет. */
export const knowMenu: MenuColumn[] = [
  {
    title: 'Как это работает',
    items: [
      { href: '/bankrotstvo-fizicheskih-lic/', label: 'Как проходит банкротство через суд' },
      { href: '/stati/kto-takoj-arbitrazhnyj-upravlyayushchij/', label: 'Кто такой арбитражный управляющий' },
      { href: '/stati/bankrotstvo-ili-restrukturizaciya/', label: 'Банкротство или реструктуризация' },
    ],
  },
  {
    title: 'Ваша ситуация',
    items: [
      { href: '/stati/bankrotstvo-s-ipotekoj/', label: 'Банкротство с ипотекой' },
      { href: '/stati/bankrotstvo-pensionerov/', label: 'Банкротство пенсионеров' },
      { href: '/stati/bankrotstvo-poruchitelya/', label: 'Банкротство поручителя' },
      { href: '/stati/bankrotstvo-s-avtokreditom/', label: 'Банкротство с автокредитом' },
      { href: '/stati/bankrotstvo-suprugov/', label: 'Банкротство супругов' },
    ],
  },
  {
    title: 'Перед тем как решиться',
    items: [
      { href: '/stati/posledstviya-bankrotstva/', label: 'Последствия банкротства' },
      { href: '/stati/dokumenty-dlya-bankrotstva/', label: 'Документы для банкротства' },
      { href: '/stati/mify-o-bankrotstve-grazhdan/', label: 'Мифы о банкротстве' },
      { href: '/stati/kogda-sud-ne-spisyvaet-dolgi/', label: 'Когда суд не списывает долги' },
      { href: '/stati/kak-ne-popast-k-nedobrosovestnoj-firme/', label: 'Как не попасть к недобросовестной фирме' },
    ],
  },
];

export const headerNav: NavGroup[] = [
  {
    href: '/bankrotstvo-fizicheskih-lic/',
    label: 'Услуги',
    columns: servicesMenu,
    promo: true,
    children: servicesMenu.flatMap((c) => c.items),
  },
  {
    href: '/yuridicheskie-uslugi/',
    label: 'Цены',
    // 25.11.2026: общая страница со всеми ценами + «Рассрочка»; калькулятор — позже, когда будут цифры публикаций
    children: [
      { href: '/yuridicheskie-uslugi/', label: 'Стоимость услуг', icon: 'list' },
      { href: '/bankrotstvo-v-rassrochku/', label: 'Рассрочка', icon: 'calendar' },
    ],
  },
  {
    href: '/stati/',
    label: 'Все о банкротстве',
    columns: knowMenu,
    children: knowMenu.flatMap((c) => c.items).filter((i) => i.href),
  },
  {
    href: '/ob-upravlyayushchem/',
    label: 'Обо мне',
    children: [
      { href: '/ob-upravlyayushchem/', label: 'Обо мне', icon: 'award' },
      { href: '/dela/', label: 'Завершённые дела', icon: 'doc' },
    ],
  },
  { href: '/otzyvy/', label: 'Отзывы' },
  { href: '/kontakty/', label: 'Контакты' },
];

export const mainNav: NavItem[] = [
  { href: '/bankrotstvo-fizicheskih-lic/', label: 'Гражданам' },
  { href: '/bankrotstvo-ur-lica/', label: 'Бизнесу' },
  { href: '/dela/', label: 'Дела' },
  { href: '/yuridicheskie-uslugi/', label: 'Цены' },
  { href: '/ob-upravlyayushchem/', label: 'Об управляющем' },
  { href: '/kontakty/', label: 'Контакты' },
];

/**
 * Свежие завершённые дела для блока кейсов на главной (определения прислал дизайнер, 18.11.2026).
 * Факты сверены с определениями Арбитражного суда Томской области; личные данные не переносим.
 * months — от введения процедуры (или принятия заявления) до определения о завершении, округлено.
 */
export interface RecentCase {
  number: string;
  finished: string; // ISO-дата резолютивной части определения о завершении
  debtor: 'гражданин' | 'гражданка';
  months: number;
  title: string;
  text: string;
  img: 'folder' | 'padlock' | 'stamp' | 'keys' | 'binders' | 'phone';
  /** показывать в ленте на главной (остальные — только на /dela/) */
  featured?: boolean;
  /** сумма долга, как в истории дела (округлено) */
  debt?: string;
  /** прямая ссылка на определение о завершении в картотеке kad.arbitr.ru (PDF) — даёт Антонец */
  pdf?: string;
}
export const recentCases: RecentCase[] = [
  { number: 'А67-2576/2026', finished: '2026-11-05', debtor: 'гражданка', months: 7, debt: '1,3 млн ₽', pdf: 'https://kad.arbitr.ru/Document/Pdf/8cd8ff89-3f0e-4c9c-a316-971453f8a69a/21e2cf07-8137-4ae5-bf6e-9db21b3b7010/A67-2576-2026_20261105_Opredelenie.pdf?isAddStamp=True', img: 'binders',
    title: '1,3 млн ₽ долгов перед банками и налоговой списали за полгода',
    text: 'Имущества не было, продавать нечего. Суд освободил от долгов перед тремя банками и налоговой' },
  { number: 'А75-18552/2024', finished: '2026-11-05', debtor: 'гражданин', months: 24, debt: '2,87 млн ₽', pdf: 'https://kad.arbitr.ru/Document/Pdf/b9516b1d-bc9e-4274-8fd7-e683e1d7b051/bef1cc2e-a805-41f5-b166-efc92ce8a86d/A75-18552-2024_20261105_Opredelenie.pdf?isAddStamp=True', img: 'phone', featured: true,
    title: 'Кредиторам вернули 1,2 млн ₽, остаток долга списан',
    text: 'Долги 2,87 млн ₽. Кредиторы получили почти 42 %, от остальных долгов суд освободил' },
  { number: 'А67-1437/2026', finished: '2026-11-02', debtor: 'гражданин', months: 7, debt: '550 тыс. ₽', pdf: 'https://kad.arbitr.ru/Document/Pdf/4d054f59-4587-4cff-a3bb-6f3fec97aa38/3196c22b-6a87-43af-9d4b-9a9540b2c850/A67-1437-2026_20261105_Opredelenie.pdf?isAddStamp=True', img: 'folder', featured: true,
    title: 'Долги 550 тыс. ₽ списали за 7 месяцев',
    text: 'Имущества для продажи не было. Из дохода кредиторам перечислили 36 % долга, от остального суд освободил' },
  { number: 'А67-2627/2026', finished: '2026-10-27', debtor: 'гражданин', months: 6, debt: '780 тыс. ₽', pdf: 'https://kad.arbitr.ru/Kad/PdfDocument/85e0ed43-dd36-497e-9a0f-c2f355d13349/ac9cdd5b-bc0a-406c-b9ec-6a07d90ac6bb/A67-2627-2026_20261027_Opredelenie.pdf', img: 'padlock', featured: true,
    title: '780 тыс. ₽ долга перед банком списали за полгода',
    text: 'Самозанятый, один кредитор, имущества нет. Продавать было нечего, и суд освободил от долга целиком' },
  { number: 'А67-2738/2025', finished: '2026-09-29', debtor: 'гражданка', months: 17, debt: '1,6 млн ₽', pdf: 'https://kad.arbitr.ru/Document/Pdf/bb767227-4ae3-478c-81b1-1952d7b915cc/f2880e8c-c3df-4ae6-ad43-07cf08b420b1/A67-2738-2025_20261007_Opredelenie.pdf?isAddStamp=True', img: 'stamp', featured: true,
    title: 'Ипотечную квартиру сохранили, долги списали',
    text: 'Шесть банков и МФО, 1,6 млн ₽. По ипотеке — отдельное соглашение с банком, участок продали, от остальных долгов суд освободил' },
  { number: 'А67-8334/2025', finished: '2026-08-13', debtor: 'гражданин', months: 10, debt: '17,3 млн ₽', pdf: 'https://kad.arbitr.ru/Kad/PdfDocument/0e462128-a900-40e6-9627-a47e75c21f48/67a6532e-c8bf-4ba3-b84c-f605b5bb8cb1/A67-8334-2025_20260813_Opredelenie.pdf', img: 'keys', featured: true,
    title: 'Списали 17,3 млн ₽ долгов, жильё сохранили',
    text: 'Долги перед двумя банками, имущества для продажи не нашли. Долю в квартире оставили как единственное жильё, суд освободил от всех долгов' },
  { number: 'А67-340/2025', finished: '2026-05-27', debtor: 'гражданка', months: 15, debt: '1,07 млн ₽', pdf: 'https://kad.arbitr.ru/Document/Pdf/89659675-d263-40a6-807d-a11ef51c3c06/01fb4c97-0021-4503-973f-889b4e9d24da/A67-340-2025_20260528_Opredelenie.pdf?isAddStamp=True', img: 'keys',
    title: 'Старый автомобиль продали, 1,07 млн ₽ долгов списали',
    text: 'Три банка. Сначала реструктуризация, потом реализация: автомобиль 2001 года продали, кредиторы получили 14 %, остальное суд списал' },
  { number: 'А67-8303/2024', finished: '2026-03-23', debtor: 'гражданин', months: 17, pdf: 'https://kad.arbitr.ru/Document/Pdf/9f6eea04-d036-4681-9fcd-e65c8298c174/9fc7d147-72ad-4138-9494-d05e39b62d4e/A67-8303-2024_20260323_Opredelenie.pdf?isAddStamp=True', img: 'stamp',
    title: 'Долг перед банком списали после продажи старого трактора',
    text: 'Из дохода и половины выручки от трактора банк получил около трети долга. Вторая половина выручки по закону ушла супругу, остальное суд списал' },
  { number: 'А67-9775/2024', finished: '2025-12-09', debtor: 'гражданин', months: 13, debt: '2,7 млн ₽', pdf: 'https://kad.arbitr.ru/Document/Pdf/07c656af-7bf2-4ec5-a260-b0e80e6f417b/b76fedb7-41bd-4aeb-b6bc-2825fa1c70eb/A67-9775-2024_20251209_Opredelenie.pdf?isAddStamp=True', img: 'binders', featured: true,
    title: 'Освободили от 2,7 млн ₽ долгов перед тремя банками',
    text: 'Самозанятый без дохода. Найденное имущество продали в пользу кредиторов, сделок для оспаривания не было. От остальных долгов суд освободил' },
  { number: 'А67-10001/2024', finished: '2025-10-20', debtor: 'гражданин', months: 11, debt: '206 тыс. ₽', pdf: 'https://kad.arbitr.ru/Document/Pdf/5ed98a89-f64a-4f80-bec1-f824d4c5ba91/034c76bc-29c7-4807-aeda-0bd08ad36496/A67-10001-2024_20251020_Opredelenie.pdf?isAddStamp=True', img: 'padlock',
    title: 'Долг 206 тыс. ₽ списали без продажи имущества',
    text: 'Самозанятый, имущества нет. Реструктуризация не подошла, перешли к реализации, и суд освободил от долгов' },
  { number: 'А67-10153/2024', finished: '2025-10-01', debtor: 'гражданка', months: 11, pdf: 'https://kad.arbitr.ru/Document/Pdf/468a9b72-a815-45b0-bdcb-c621d3f3bf79/1f7386b2-ca6b-4a1a-b07a-8c2d178e58d1/A67-10153-2024_20251007_Opredelenie.pdf?isAddStamp=True', img: 'phone',
    title: 'Реструктуризация не помогла — долг списали',
    text: 'Безработная, имущества нет. Сначала пробовали план реструктуризации, он не сработал. Перешли к реализации, и суд освободил от долгов' },
  { number: 'А67-7358/2024', finished: '2025-08-07', debtor: 'гражданин', months: 12, debt: '257 тыс. ₽', pdf: 'https://kad.arbitr.ru/Document/Pdf/d66f0ed5-b0c5-4692-846e-21f8bb03eec7/0846042d-1df5-4dfe-ba3c-90f7a69004f6/A67-7358-2024_20250807_Opredelenie.pdf?isAddStamp=True', img: 'folder',
    title: 'Из зарплаты погасили 39 %, остальное списали',
    text: 'Работает по найму, один кредитор — банк, 257 тыс. ₽. За год процедуры часть долга погасили из зарплаты, остаток суд списал' },
  { number: 'А67-8119/2024', finished: '2025-07-07', debtor: 'гражданин', months: 5, pdf: 'https://kad.arbitr.ru/Document/Pdf/0e1dedb8-ddcd-4934-b7c7-4ec74b3c9c29/f0e40892-23a7-40d6-bfee-7fd192d81f06/A67-8119-2024_20250707_Opredelenie.pdf?isAddStamp=True', img: 'binders',
    title: 'Долги списали за 5 месяцев, доля в квартире осталась',
    text: 'Работает на полставки, имущества нет, кроме доли в единственном жилье. Ни один кредитор не включился в реестр, суд освободил от долгов' },
];
