// Offers data. To add an offer: copy one entry in OFFERS.
// To start a new round: change ROUND.start (one date for the whole page).
// hidden: true keeps an offer in the file but off the site until it is posted.
window.MARO_OFFERS_CONFIG = {
  ROUND: {
    start: '2026-12-04T00:00:00+02:00',
    days: 7
  },
  WHATSAPP: '201038087724',
  GIFT_BADGE: 'هدية الموقع',
  GIFT_LINE: 'التصميم علينا',
  GIFT_SUB: 'اطلب من الموقع وتصميمك هدية مننا',
  OFFERS: [
    {
      id: 'corporate-gift-89',
      name: 'هدية الشركة',
      image: 'photos/offers/corporate-gift-89.jpg',
      thumb: 'photos/offers/thumb-89.jpg',
      specs: [
        'شنطة كرتون',
        'كوستر أكريليك',
        'قلم بلاستيك مطبوع',
        'نوت بوك 50 ورقة بغلاف 300 جرام وسلوفان'
      ],
      price: '89 جنيه',
      message: 'عايز أطلب عرض هدية الشركة'
    },
    {
      id: 'corporate-gift-94',
      name: 'هدية الشركة بالميدالية',
      image: 'photos/offers/corporate-gift-94.jpg',
      thumb: 'photos/offers/thumb-94.jpg',
      specs: [
        'شنطة كرتون',
        'كوستر أكريليك',
        'ميدالية أكريليك',
        'نوت بوك 50 ورقة بغلاف 300 جرام وسلوفان'
      ],
      price: '94 جنيه',
      message: 'عايز أطلب عرض هدية الشركة بالميدالية'
    },
    {
      id: 'your-mug',
      hidden: true, // not posted yet
      name: 'المج بتاعك',
      image: 'photos/offers/mug-coaster.jpg',
      thumb: 'photos/offers/mug-coaster.jpg',
      specs: [
        'مج وكوستر بلوجو شركتك أو اسمك',
        'اشرب الهوت شوكليت بتاعك في المج بتاعك',
        'التسليم خلال 48 ساعة'
      ],
      price: null, // null shows "السعر مفاجأة"
      message: 'عايز أطلب عرض المج بتاعك'
    }
  ]
};
