/**
 * Sum Spa — Verified Google Maps Business Information, Listing Photos,
 * Curated Treatment Menu & Bilingual Copy
 * Location: 15 Lâm Hoành, An Hải, Đà Nẵng, Vietnam (50000)
 * Hotline / WhatsApp: +84 934 893 156
 * Hours: Daily 8:30 AM – 11:00 PM (08:30–23:00)
 */

export const BUSINESS_INFO = Object.freeze({
  name: 'Sum Spa',
  tagline: Object.freeze({
    en: 'Open your mind — Relax your body',
    vn: 'Thư giãn tâm trí — Tái tạo năng lượng',
  }),
  address: '15 Lâm Hoành, An Hải, Đà Nẵng, Vietnam',
  districtLabel: 'An Hải • Đà Nẵng',
  postalCode: '50000',
  plusCode: '367W+25 An Hải, Đà Nẵng',
  coordinates: Object.freeze({
    lat: 16.0625337,
    lng: 108.245411,
  }),
  hoursDisplay: '8:30 AM – 11:00 PM',
  hours24: '08:30–23:00',
  openTime: '08:30',
  closeTime: '23:00',
  phoneDisplay: '+84 934 893 156',
  phoneHref: 'tel:+84934893156',
  whatsappNumber: '84934893156',
  zaloUrl: 'https://zalo.me/84934893156',
  email: 'booking@sumspadanang.com',
  mapsUrl:
    'https://www.google.com/maps/place/Sum+Spa/@16.0625337,108.245411,17z/data=!3m1!4b1!4m6!3m5!1s0x31421756e486f9b7:0x98bf727c6bbb9a1e!8m2!3d16.0625337!4d108.245411!16s%2Fg%2F11txxwjv_g',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Sum+Spa,+15+L%C3%A2m+Ho%C3%A0nh,+An+H%E1%BA%A3i,+%C4%90%C3%A0+N%E1%BA%B5ng&t=&z=17&ie=UTF8&iwloc=&output=embed',
  rating: 4.9,
  reviewCount: 5140,
  photoCount: 2420,
});

/**
 * Real Google Maps guest review mention tags with target treatment menu category mapping.
 */
export const LISTING_HIGHLIGHTS = Object.freeze([
  Object.freeze({
    id: 'foot',
    label: Object.freeze({ en: 'Foot massage', vn: 'Massage chân' }),
    mentions: 205,
    targetCategory: 'foot',
  }),
  Object.freeze({
    id: 'hot-stone',
    label: Object.freeze({ en: 'Hot stone massage', vn: 'Massage đá nóng' }),
    mentions: 89,
    targetCategory: 'body',
  }),
  Object.freeze({
    id: 'refreshing',
    label: Object.freeze({ en: 'Refreshing massage', vn: 'Thư giãn toàn thân' }),
    mentions: 72,
    targetCategory: 'rituals',
  }),
  Object.freeze({
    id: 'aroma',
    label: Object.freeze({ en: 'Aroma massage', vn: 'Massage tinh dầu' }),
    mentions: 65,
    targetCategory: 'body',
  }),
]);

/**
 * Filter categories for the Live Google Maps Listing Photo Showcase.
 */
export const LISTING_CATEGORIES = Object.freeze([
  Object.freeze({ id: 'all', en: 'All', vn: 'Tất Cả' }),
  Object.freeze({ id: 'atmosphere', en: 'Atmosphere', vn: 'Không Gian' }),
  Object.freeze({ id: 'treatments', en: 'Treatments & Oils', vn: 'Liệu Trình & Tinh Dầu' }),
  Object.freeze({ id: 'hospitality', en: 'Hospitality', vn: 'Đón Tiếp' }),
]);

/**
 * Eight curated local photos from Sum Spa's verified Google Maps listing (./assets/maps/).
 */
export const LISTING_PHOTOS = Object.freeze([
  Object.freeze({
    id: 'facade',
    src: './assets/maps/facade-noir.jpg',
    category: 'atmosphere',
    featured: true,
    relatedTreatmentId: 'sum-spa-signature-package',
    title: Object.freeze({
      en: 'Illuminated Noir Storefront',
      vn: 'Mặt Tiền Sum Spa Về Đêm',
    }),
    caption: Object.freeze({
      en: 'Fluted walnut & glowing golden lotus at 15 Lâm Hoành — steps from Mỹ Khê Beach.',
      vn: 'Biểu tượng sen vàng nổi bật tại 15 Lâm Hoành — vài bước ra biển Mỹ Khê.',
    }),
  }),
  Object.freeze({
    id: 'oils',
    src: './assets/maps/aromatherapy-flight.jpg',
    category: 'treatments',
    featured: false,
    relatedTreatmentId: 'coastal-aroma-oil-massage',
    title: Object.freeze({
      en: '5-Essence Aroma Flight',
      vn: 'Bộ 5 Tinh Dầu Thiên Nhiên',
    }),
    caption: Object.freeze({
      en: 'Guests select their signature oil before treatment: Peony, Sweet Orange, Vietnamese Coffee, Lemongrass, or Peppermint.',
      vn: 'Khách chọn tinh dầu trước liệu trình: Mẫu Đơn, Cam Ngọt, Cà Phê, Chanh Sả hoặc Bạc Hà.',
    }),
  }),
  Object.freeze({
    id: 'suite',
    src: './assets/maps/treatment-suite.jpg',
    category: 'atmosphere',
    featured: false,
    relatedTreatmentId: 'traditional-vietnamese-massage',
    title: Object.freeze({
      en: 'Serene Treatment Suites',
      vn: 'Phòng Trị Liệu Yên Tĩnh',
    }),
    caption: Object.freeze({
      en: 'Charcoal-draped treatment beds, privacy curtains, fresh lotus-folded linens, and warm towel cabinets.',
      vn: 'Giường trị liệu tông xám thanh lịch, rèm riêng tư, khăn xếp hoa sen và tủ ủ khăn ấm.',
    }),
  }),
  Object.freeze({
    id: 'foot-soak',
    src: './assets/maps/herbal-foot-soak.jpg',
    category: 'treatments',
    featured: false,
    relatedTreatmentId: 'aromatic-foot-reflexology',
    title: Object.freeze({
      en: 'Herbal & Rose-Petal Foot Soak',
      vn: 'Ngâm Chân Thảo Mộc & Cánh Hồng',
    }),
    caption: Object.freeze({
      en: 'Warm wooden basin infused with fresh lemongrass, ginger, lime, and rose petals before every session.',
      vn: 'Chậu gỗ ấm với sả tươi, gừng, chanh và cánh hoa hồng giúp thả lỏng đôi chân.',
    }),
  }),
  Object.freeze({
    id: 'tea',
    src: './assets/maps/welcome-tea-ritual.jpg',
    category: 'hospitality',
    featured: false,
    relatedTreatmentId: 'hot-coastal-stone-therapy',
    title: Object.freeze({
      en: 'Welcome Herbal Tea & Chilled Towel',
      vn: 'Trà Thảo Mộc & Khăn Lạnh Hoa Sứ',
    }),
    caption: Object.freeze({
      en: 'Complimentary warm botanical infusion and chilled frangipani towel served on arrival.',
      vn: 'Trà thảo mộc ấm cùng khăn lạnh ướp hương hoa sứ đón tiếp ngay khi vừa đến.',
    }),
  }),
  Object.freeze({
    id: 'reception',
    src: './assets/maps/reception-lotus.jpg',
    category: 'atmosphere',
    featured: false,
    relatedTreatmentId: 'deep-tissue-muscle-recovery',
    title: Object.freeze({
      en: 'Golden Lotus Reception',
      vn: 'Quầy Lễ Tân Sen Vàng',
    }),
    caption: Object.freeze({
      en: 'Warm teak reception, botanical apothecary shelves, and attentive multilingual hosts.',
      vn: 'Không gian gỗ ấm cúng, kệ thảo dược tự nhiên và đội ngũ lễ tân chu đáo.',
    }),
  }),
  Object.freeze({
    id: 'lounge',
    src: './assets/maps/lounge-sanctuary.jpg',
    category: 'hospitality',
    featured: false,
    relatedTreatmentId: 'an-hai-coastal-sanctuary-ritual',
    title: Object.freeze({
      en: 'Post-Treatment Relaxation Lounge',
      vn: 'Không Gian Nghỉ Dưỡng Sau Liệu Trình',
    }),
    caption: Object.freeze({
      en: 'Tufted mahogany seating and quiet lotus artwork for unhurried tea and recovery.',
      vn: 'Ghế da tông nâu trầm cùng tranh sen thanh tịnh để thưởng trà thư giãn.',
    }),
  }),
  Object.freeze({
    id: 'entryway',
    src: './assets/maps/dusk-entryway.jpg',
    category: 'atmosphere',
    featured: false,
    relatedTreatmentId: 'after-beach-leg-sole-recovery',
    title: Object.freeze({
      en: 'Evening Sanctuary Arrival',
      vn: 'Lối Vào Sum Spa Buổi Tối',
    }),
    caption: Object.freeze({
      en: 'Open daily until 11:00 PM for unhurried post-beach and late-evening sessions.',
      vn: 'Mở cửa đến 23:00 mỗi ngày cho những buổi trị liệu thư giãn sau biển và buổi tối.',
    }),
  }),
]);

export const TREATMENT_CATEGORIES = Object.freeze([
  { id: 'all', en: 'All Treatments', vn: 'Tất Cả Liệu Trình' },
  { id: 'body', en: 'Body Massage', vn: 'Massage Toàn Thân' },
  { id: 'foot', en: 'Foot & Recovery', vn: 'Chân & Phục Hồi' },
  { id: 'rituals', en: 'Wellness Rituals', vn: 'Nghi Thức Trị Liệu' },
  { id: 'addons', en: 'Targeted Add-Ons', vn: 'Liệu Pháp Bổ Trợ' },
]);

export const TREATMENTS = Object.freeze([
  {
    id: 'traditional-vietnamese-massage',
    category: 'body',
    signature: true,
    intensity: { en: 'Medium – Firm', vn: 'Vừa – Chuyên sâu' },
    name: {
      en: 'Traditional Vietnamese Massage',
      vn: 'Massage Truyền Thống Việt Nam',
    },
    description: {
      en: 'Warm herbal compresses, traditional rhythmic kneading, and targeted meridian pressure points to restore effortless balance.',
      vn: 'Chườm thảo mộc ấm, xoa bóp nhịp nhàng truyền thống kết hợp bấm huyệt chuyên sâu giúp cơ thể phục hồi cân bằng tự nhiên.',
    },
    tags: {
      en: ['Warm Herbal Compress', 'Acupressure'],
      vn: ['Chườm Thảo Mộc Ấm', 'Bấm Huyệt'],
    },
    durations: [
      { minutes: 60, priceVnd: 420000 },
      { minutes: 90, priceVnd: 580000 },
    ],
  },
  {
    id: 'hot-coastal-stone-therapy',
    category: 'body',
    signature: true,
    intensity: { en: 'Medium', vn: 'Vừa' },
    name: {
      en: 'Hot Coastal Stone Therapy',
      vn: 'Trị Liệu Đá Nóng Biển Khơi',
    },
    description: {
      en: 'Smooth volcanic ocean stones paired with pure essential oils to melt away deep muscle tension and calm the nervous system.',
      vn: 'Đá núi lửa tự nhiên giữ nhiệt hòa quyện cùng tinh dầu nguyên chất giúp giải tỏa căng cơ sâu và xoa dịu hệ thần kinh.',
    },
    tags: {
      en: ['Volcanic Stones', 'Essential Oils'],
      vn: ['Đá Núi Lửa', 'Tinh Dầu Thiên Nhiên'],
    },
    durations: [{ minutes: 90, priceVnd: 650000 }],
  },
  {
    id: 'deep-tissue-muscle-recovery',
    category: 'body',
    signature: true,
    intensity: { en: 'Firm', vn: 'Chuyên sâu' },
    name: {
      en: 'Deep Tissue & Muscle Recovery',
      vn: 'Trị Liệu Mô Sâu & Phục Hồi Cơ',
    },
    description: {
      en: 'Focused therapeutic pressure and slow myofascial release for fatigue relief—ideal after long beach days, flights, and travel.',
      vn: 'Lực ấn trị liệu chuyên sâu kết hợp giải phóng cơ mỏi, lý tưởng để phục hồi thể lực sau ngày dài dạo biển hay di chuyển.',
    },
    tags: {
      en: ['Travel Recovery', 'Myofascial Relief'],
      vn: ['Phục Hồi Sau Chuyến Bay', 'Giải Tỏa Cơ Sâu'],
    },
    durations: [
      { minutes: 60, priceVnd: 480000 },
      { minutes: 90, priceVnd: 660000 },
    ],
  },
  {
    id: 'aromatic-foot-reflexology',
    category: 'foot',
    signature: true,
    intensity: { en: 'Gentle – Medium', vn: 'Nhẹ nhàng – Vừa' },
    name: {
      en: 'Aromatic Foot Reflexology',
      vn: 'Bấm Huyệt Chân Thảo Mộc',
    },
    description: {
      en: 'Begins with a restorative lemongrass, ginger, lime, and rose-petal herbal foot soak, followed by focused reflexology pressure across the soles and calves.',
      vn: 'Khởi đầu bằng chậu ngâm chân sả gừng, chanh và cánh hoa hồng ấm áp, tiếp nối với kỹ thuật bấm huyệt lòng bàn chân và bắp chân đầy thư thái.',
    },
    tags: {
      en: ['Rose & Herbal Foot Soak', 'Reflexology'],
      vn: ['Ngâm Chân Thảo Mộc', 'Bấm Huyệt Bàn Chân'],
    },
    durations: [
      { minutes: 45, priceVnd: 320000 },
      { minutes: 60, priceVnd: 390000 },
    ],
  },
  {
    id: 'coastal-aroma-oil-massage',
    category: 'body',
    signature: false,
    intensity: { en: 'Gentle – Medium', vn: 'Nhẹ nhàng – Vừa' },
    name: {
      en: 'Coastal Aroma Oil Massage',
      vn: 'Massage Tinh Dầu Thiên Nhiên',
    },
    description: {
      en: 'Long, flowing aromatherapy strokes using your choice from our 5-essence oil flight—Peony, Sweet Orange, Vietnamese Coffee, Lemongrass, or Peppermint—for serene relaxation.',
      vn: 'Những đường vuốt dài uyển chuyển kết hợp tinh dầu tự chọn từ bộ 5 hương thiên nhiên—Mẫu Đơn, Cam Ngọt, Cà Phê Việt Nam, Chanh Sả hoặc Bạc Hà—mang lại sự thư giãn sâu lắng.',
    },
    tags: {
      en: ['5-Essence Oil Flight', 'Stress Relief'],
      vn: ['Chọn 5 Tinh Dầu', 'Thư Giãn Toàn Diện'],
    },
    durations: [
      { minutes: 60, priceVnd: 450000 },
      { minutes: 90, priceVnd: 620000 },
    ],
  },
  {
    id: 'bamboo-ginger-warmth',
    category: 'body',
    signature: false,
    intensity: { en: 'Medium – Firm', vn: 'Vừa – Chuyên sâu' },
    name: {
      en: 'Bamboo & Ginger Warmth',
      vn: 'Trị Liệu Ống Tre & Gừng Ấm',
    },
    description: {
      en: 'Heated Vietnamese bamboo stalks and warming ginger oil knead tired shoulders and lower back while encouraging healthy circulation.',
      vn: 'Ống tre Việt Nam làm ấm kết hợp tinh dầu gừng giúp xua tan hàn khí, thả lỏng vai gáy và kích thích tuần hoàn máu.',
    },
    tags: {
      en: ['Warm Bamboo', 'Circulation'],
      vn: ['Tre Nóng', 'Lưu Thông Khí Huyết'],
    },
    durations: [
      { minutes: 75, priceVnd: 540000 },
      { minutes: 90, priceVnd: 640000 },
    ],
  },
  {
    id: 'after-beach-leg-sole-recovery',
    category: 'foot',
    signature: false,
    intensity: { en: 'Medium', vn: 'Vừa' },
    name: {
      en: 'After-Beach Leg & Sole Recovery',
      vn: 'Phục Hồi Chân Sau Ngày Dạo Biển',
    },
    description: {
      en: 'Mineral sea-salt scrub, cooling peppermint wrap, and rejuvenating calf-to-toe drainage designed for walkers exploring An Hải and Mỹ Khê.',
      vn: 'Tẩy tế bào chết muối biển khoáng, đắp thảo mộc bạc hà mát dịu và thư giãn cẳng chân dành riêng cho đôi chân sau ngày khám phá biển Mỹ Khê.',
    },
    tags: {
      en: ['Cooling Mint', 'Sea-Salt Polish'],
      vn: ['Bạc Hà Mát Dịu', 'Muối Biển Khoáng'],
    },
    durations: [
      { minutes: 45, priceVnd: 340000 },
      { minutes: 60, priceVnd: 420000 },
    ],
  },
  {
    id: 'sum-spa-signature-package',
    category: 'rituals',
    signature: false,
    intensity: { en: 'Customizable', vn: 'Tùy chỉnh lực' },
    name: {
      en: 'Sum Spa Signature Package',
      vn: 'Gói Trị Liệu Đặc Trưng Sum Spa',
    },
    description: {
      en: 'Our celebrated 165-minute guest favorite on Google Maps: welcome herbal tea & chilled frangipani towel, rose-petal herbal foot soak, aromatic body scrub, full-body hot stone or aroma oil massage, refreshing facial care, and unhurried lounge tea.',
      vn: 'Gói trị liệu 165 phút được yêu thích hàng đầu trên Google Maps: trà thảo mộc & khăn lạnh hoa sứ, ngâm chân hoa hồng thảo mộc, tẩy da chết toàn thân, massage đá nóng hoặc tinh dầu tự chọn, chăm sóc da mặt dịu nhẹ và thưởng trà thư giãn.',
    },
    tags: {
      en: ['Guest Favorite • 165 Mins', 'Full Sanctuary Immersion'],
      vn: ['Được Yêu Thích • 165 Phút', 'Trọn Gói Cao Cấp'],
    },
    durations: [{ minutes: 165, priceVnd: 1150000 }],
  },
  {
    id: 'an-hai-coastal-sanctuary-ritual',
    category: 'rituals',
    signature: false,
    intensity: { en: 'Customizable', vn: 'Tùy chỉnh lực' },
    name: {
      en: 'An Hải Coastal Sanctuary Ritual',
      vn: 'Nghi Thức Thư Giãn An Hải Toàn Diện',
    },
    description: {
      en: 'Our flagship two-hour immersion: warm herbal foot welcome, botanical sea-salt body polish, full-body hot stone or Vietnamese massage, and quiet lotus tea service.',
      vn: 'Hành trình 120 phút đặc trưng tại Sum Spa: ngâm chân thảo mộc, tẩy da chết muối biển, massage đá nóng hoặc truyền thống và thưởng trà sen thanh tịnh.',
    },
    tags: {
      en: ['Full Immersion', 'Lotus Tea Service'],
      vn: ['Trọn Gói 120 Phút', 'Trà Sen Thư Giãn'],
    },
    durations: [{ minutes: 120, priceVnd: 980000 }],
  },
  {
    id: 'sun-kissed-aloe-cool-jade-recovery',
    category: 'rituals',
    signature: false,
    intensity: { en: 'Gentle', vn: 'Dịu nhẹ' },
    name: {
      en: 'Sun-Kissed Aloe & Cool Jade Recovery',
      vn: 'Làm Dịu Da Nha Đam & Ngọc Bích Mát',
    },
    description: {
      en: 'Soothing fresh aloe vera and cucumber wrap paired with chilled jade rollers and gentle hydrating massage to calm sun-exposed coastal skin.',
      vn: 'Ủ dưỡng nha đam tươi cùng dưa leo dịu mát, kết hợp thanh lăn ngọc bích lạnh và massage cấp ẩm nhẹ nhàng cho làn da sau nắng biển.',
    },
    tags: {
      en: ['After-Sun Care', 'Cool Jade'],
      vn: ['Chăm Sóc Sau Nắng', 'Ngọc Bích Mát'],
    },
    durations: [{ minutes: 75, priceVnd: 620000 }],
  },
  {
    id: 'herbal-compress-enhancement',
    category: 'addons',
    signature: false,
    intensity: { en: 'Gentle – Warm', vn: 'Ấm dịu' },
    name: {
      en: 'Herbal Compress Enhancement',
      vn: 'Chườm Túi Thảo Mộc Bổ Trợ',
    },
    description: {
      en: 'Hand-tied steamed pouches of lemongrass, turmeric, ginger, and kaffir lime pressed gently along tight back and shoulder meridians.',
      vn: 'Túi thảo mộc hấp nóng gồm sả, nghệ, gừng và lá chanh chườm dọc vùng lưng vai giúp làm dịu nhanh cơn căng mỏi.',
    },
    tags: {
      en: ['Steamed Botanicals', 'Add-On'],
      vn: ['Thảo Mộc Hấp Nóng', 'Liệu Pháp Kèm Theo'],
    },
    durations: [{ minutes: 20, priceVnd: 180000 }],
  },
  {
    id: 'head-neck-shoulder-destress',
    category: 'addons',
    signature: false,
    intensity: { en: 'Medium – Firm', vn: 'Vừa – Chuyên sâu' },
    name: {
      en: 'Head, Neck & Shoulder De-Stress',
      vn: 'Thư Giãn Đầu, Cổ & Vai Gáy',
    },
    description: {
      en: 'Targeted upper-body release for desk posture, travel stiffness, and tension headaches using warm aromatic balm and scalp acupressure.',
      vn: 'Tập trung giải phóng áp lực vùng cổ vai gáy, cải thiện mỏi cơ do di chuyển và giảm đau đầu bằng bấm huyệt da đầu thư thái.',
    },
    tags: {
      en: ['Upper Body Focus', 'Scalp Acupressure'],
      vn: ['Chuyên Sâu Vai Gáy', 'Bấm Huyệt Đầu'],
    },
    durations: [{ minutes: 30, priceVnd: 260000 }],
  },
  {
    id: 'warm-sea-salt-foot-soak',
    category: 'addons',
    signature: false,
    intensity: { en: 'Gentle', vn: 'Nhẹ nhàng' },
    name: {
      en: 'Warm Sea-Salt Foot Soak',
      vn: 'Ngâm Chân Muối Biển & Thảo Mộc Ấm',
    },
    description: {
      en: 'A quiet fifteen-minute coastal ritual with mineral sea salt, bruised lemongrass, and citrus peel to soften and ground tired feet.',
      vn: '15 phút lắng đọng với nước ấm pha muối biển khoáng, sả đập dập và vỏ cam quýt giúp mềm da và xua tan mệt mỏi bàn chân.',
    },
    tags: {
      en: ['Coastal Minerals', 'Quick Reset'],
      vn: ['Muối Biển Khoáng', 'Khởi Động Dịu Êm'],
    },
    durations: [{ minutes: 15, priceVnd: 140000 }],
  },
]);

/**
 * Valid 30-minute appointment arrival windows strictly within daily operating hours (08:30–23:00).
 */
export const TIME_SLOTS = Object.freeze([
  '08:30',
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
  '22:30',
]);

/**
 * Formats integer VND amount as readable currency string (e.g., 420000 -> "420,000 VND").
 * @param {number} amount
 * @returns {string}
 */
export function formatVnd(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '';
  return `${Math.round(num).toLocaleString('en-US')} VND`;
}

/**
 * Formats 24h HH:MM into readable 12h + 24h label if desired.
 * @param {string} slot24
 * @param {'en' | 'vn'} [lang='en']
 * @returns {string}
 */
export function formatTimeSlotLabel(slot24, lang = 'en') {
  const [hStr, mStr] = String(slot24).split(':');
  const h = Number.parseInt(hStr, 10);
  if (!Number.isFinite(h)) return String(slot24);
  if (lang === 'vn') {
    return `${slot24}`;
  }
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${period} (${slot24})`;
}

/**
 * Bilingual UI copy dictionary matching data-i18n attributes in index.html
 * and dynamic UI labels in booking.js / main.js.
 */
export const UI_COPY = Object.freeze({
  en: {
    // Navigation
    'nav.gallery': 'Gallery',
    'nav.showcase': 'Gallery',
    'nav.treatments': 'Treatments',
    'nav.rituals': 'Rituals',
    'nav.about': 'About',
    'nav.reviews': 'Reviews',
    'nav.location': 'Location',
    'nav.faq': 'FAQ',
    'nav.book': 'Book Appointment',

    // Hero
    'hero.eyebrow': 'SUM SPA • AN HẢI, ĐÀ NẴNG',
    'hero.title': 'Natural Serenity by the Da Nang Coast',
    'hero.tagline': 'Open your mind — Relax your body',
    'hero.subtitle':
      'A sanctuary of holistic wellness, traditional Vietnamese massage, and restorative therapy in An Hải, Đà Nẵng. Relax in tranquility just steps from Mỹ Khê Beach.',
    'hero.ctaPrimary': 'Book a Treatment',
    'hero.ctaSecondary': 'View Menu',
    'hero.metaAddress': '15 Lâm Hoành, An Hải, Đà Nẵng',
    'hero.hoursPill': 'Open Daily 8:30 AM – 11:00 PM',
    'hero.metaHours': 'Open Daily 8:30 AM – 11:00 PM',
    'hero.ratingBadge': '★ 4.9 · 5,140 Google Reviews',
    'hero.ratingLabel': '4.9 ★ · 5,140 Google Reviews',

    // Live Google Maps Listing Showcase
    'showcase.eyebrow': 'VERIFIED GOOGLE MAPS LISTING',
    'showcase.title': 'Inside Sum Spa — Live Listing Showcase',
    'showcase.subtitle':
      'Step inside our illuminated 15 Lâm Hoành sanctuary through guest-verified photos—from our bespoke 5-essence aroma bar and herbal foot ritual to private treatment suites.',
    'showcase.verifiedBadge': 'Verified Google Maps Sanctuary',
    'showcase.ratingSummary': '4.9 ★ based on 5,140 guest reviews • 2,420+ listing photos',
    'showcase.reviewsLabel': 'Google Reviews',
    'showcase.photosLabel': 'Guest Photos',
    'showcase.openMaps': 'View on Google Maps ↗',
    'showcase.viewOnMaps': 'View on Google Maps ↗',
    'showcase.highlightsLabel': 'Most Mentioned by Guests',
    'showcase.mentions': 'mentions',
    'showcase.openPhoto': 'Inspect photo',
    'showcase.all': 'All',
    'showcase.atmosphere': 'Atmosphere',
    'showcase.treatments': 'Treatments & Oils',
    'showcase.hospitality': 'Hospitality',

    // Photo Lightbox
    'lightbox.close': 'Close gallery viewer',
    'lightbox.prev': 'Previous photo',
    'lightbox.next': 'Next photo',
    'lightbox.bookExperience': 'Book This Experience',
    'lightbox.viewOnMaps': 'Open in Google Maps ↗',

    // Signature Section
    'signature.eyebrow': 'HOLISTIC CARE',
    'signature.title': 'Signature Treatments',
    'signature.subtitle': 'Handcrafted therapies to restore your natural balance',

    // Full Menu Section
    'menu.eyebrow': 'CURATED THERAPIES',
    'menu.title': 'Treatment Menu',
    'menu.subtitle':
      'Transparent durations and restorative therapies tailored for travelers, beachgoers, and local guests.',

    // Rituals Section
    'rituals.eyebrow': 'THE EXPERIENCE',
    'rituals.title': 'The Sum Spa Ritual',
    'rituals.subtitle':
      'Unrushed coastal hospitality designed around warmth, quiet craft, and natural Vietnamese ingredients.',
    'rituals.pillar1Title': 'Herbal Foot Soak & 5-Essence Aroma Flight',
    'rituals.pillar1Body':
      'Every session opens with complimentary warm herbal tea, a chilled frangipani towel, a rose-petal lemongrass foot soak, and your choice of five pure essential oils.',
    'rituals.pillar2Title': 'Quiet Noir Sanctuary in An Hải',
    'rituals.pillar2Body':
      'Beneath our glowing golden lotus at 15 Lâm Hoành, serene charcoal-draped suites offer acoustic calm, privacy curtains, and warm towel service just steps from Mỹ Khê Beach.',
    'rituals.pillar3Title': 'Tailored Pressure & Recovery Care',
    'rituals.pillar3Body':
      'Before each treatment, our therapists confirm your preferred pressure, focus zones, and sensitivities—whether you need gentle relaxation or deep post-flight recovery.',
    'rituals.cta': 'Reserve Your Session',

    // About / Sanctuary Section
    'about.eyebrow': 'OUR SANCTUARY',
    'about.title': 'Rooted in Calm Along the An Hải Coastline',
    'about.body1':
      'Located at 15 Lâm Hoành, An Hải, Đà Nẵng, Vietnam, Sum Spa is an easy walk from the An Hải and Mỹ Khê beach corridor in Sơn Trà. Rated 4.9 stars across 5,140 Google reviews, our walnut-and-lotus sanctuary welcomes travelers, coastal runners, and Đà Nẵng residents alike.',
    'about.body2':
      'Open daily from 8:30 AM – 11:00 PM (08:30–23:00), our team welcomes guests for morning muscle reset, post-beach cooling therapies, and quiet evening massages after long flights or days exploring Central Vietnam. Every room is privately prepared with fresh linen, natural Vietnamese botanicals, and warm herbal tea.',
    'about.factLocationLabel': 'Address',
    'about.factHoursLabel': 'Daily Hours',
    'about.factSettingLabel': 'Setting',
    'about.factSettingValue': 'Private quiet suites • Steps from An Hải & Mỹ Khê Beach',
    'about.factBookingLabel': 'Availability',
    'about.factBookingValue':
      'Walk-ins welcome daily • Direct reservations recommended for evenings',

    // Reviews
    'reviews.eyebrow': '4.9 ★ GOOGLE REVIEWS (5,140)',
    'reviews.title': 'Quiet Praise From Our Guests',
    'reviews.subtitle':
      'Thoughtful notes from travelers, Đà Nẵng locals, and coastal regulars.',

    // FAQ
    'faq.eyebrow': 'VISITOR INFORMATION',
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle':
      'Helpful answers for planning your visit to Sum Spa in An Hải, Đà Nẵng.',

    // Location & Hours
    'location.eyebrow': 'VISIT SUM SPA',
    'location.title': 'Visit Sum Spa',
    'location.walkinBadge': 'Walk-ins Welcome • Reservation Recommended',
    'location.badge': 'Walk-ins Welcome • Reservation Recommended',
    'location.addressLabel': 'Address',
    'location.hoursLabel': 'Opening Hours',
    'location.phoneLabel': 'Direct Contact',
    'location.contactLabel': 'Direct Contact',
    'location.directions': 'Google Maps Directions',
    'location.call': 'Call Now',
    'location.whatsapp': 'WhatsApp',
    'location.zalo': 'Zalo',
    'location.bookNow': 'Request Booking',
    'location.bookCta': 'Request Booking',
    'location.loadMap': 'Load Interactive Google Map',
    'location.mapFacadeTitle': '15 Lâm Hoành, An Hải, Đà Nẵng',
    'location.mapFacadeHint': 'Plus Code: 367W+25 An Hải, Đà Nẵng • Click to load live map without tracking cookies beforehand',

    // Live Da Nang Status
    'status.openNow': 'Open Now • Closes 11:00 PM',
    'status.opensDaily': 'Opens Daily at 8:30 AM',
    'status.ictLabel': 'ICT',

    // Booking Drawer
    'booking.eyebrow': 'SUM SPA • AN HẢI, ĐÀ NẴNG',
    'booking.title': 'Request a Reservation',
    'booking.treatmentLabel': 'Treatment',
    'booking.durationLabel': 'Duration',
    'booking.dateLabel': 'Preferred Date',
    'booking.timeLabel': 'Preferred Time',
    'booking.hoursHint': 'Daily hours: 8:30 AM – 11:00 PM (08:30–23:00)',
    'booking.guestsLabel': 'Guests',
    'booking.nameLabel': 'Your Name',
    'booking.namePlaceholder': 'e.g., Minh Anh or Alex Rivera',
    'booking.contactLabel': 'Phone, WhatsApp, or Email',
    'booking.contactPlaceholder': '+84 934 893 156 or you@example.com',
    'booking.notesLabel': 'Notes (Optional)',
    'booking.notesPlaceholder': 'Pressure preference, essential oil choice, or arrival note...',
    'booking.submit': 'Send Booking Request',
    'booking.confirmTitle': 'Reservation Inquiry Ready',
    'booking.confirmedTitle': 'Reservation Inquiry Ready',
    'booking.confirmSubtitle':
      'Review your request below and send it directly via WhatsApp (+84 934 893 156) or copy the summary for our reception team at 15 Lâm Hoành.',
    'booking.confirmedLead':
      'Review your request below and send it directly via WhatsApp (+84 934 893 156) or copy the summary for our reception team at 15 Lâm Hoành.',
    'booking.sendWhatsapp': 'Send via WhatsApp',
    'booking.copySummary': 'Copy Booking Summary',
    'booking.copied': 'Copied to Clipboard',
    'booking.newRequest': 'Create Another Request',

    // Footer
    'footer.privacy':
      'Privacy-first experience: we use no intrusive advertising cookies or third-party trackers. Interactive map loads only on request and booking details are prepared directly for your confirmation.',

    // Dynamic Card & Validation Copy
    'card.bookNow': 'Book Now',
    'card.mins': 'mins',
    'card.signature': 'Signature',
    'card.guestSingular': '1 Guest',
    'card.guestPlural': 'Guests',
    'err.summary': 'Please review the highlighted fields below.',
    'err.website': 'Unable to process this submission. Please try again.',
    'err.treatment': 'Please select a valid treatment from our menu.',
    'err.duration': 'Please choose an available treatment duration.',
    'err.date': 'Please select a date between today and 90 days ahead.',
    'err.time': 'Please choose an arrival time within daily hours (8:30 AM – 11:00 PM).',
    'err.guests': 'Please select between 1 and 6 guests.',
    'err.guestName': 'Please enter your name (2–80 letters).',
    'err.contact': 'Enter a valid phone/WhatsApp/Zalo number (7–15 digits) or email address.',
    'err.notes': 'Notes must be 300 characters or fewer.',
  },

  vn: {
    // Navigation
    'nav.gallery': 'Hình Ảnh',
    'nav.showcase': 'Hình Ảnh',
    'nav.treatments': 'Liệu Trình',
    'nav.rituals': 'Nghi Thức',
    'nav.about': 'Giới Thiệu',
    'nav.reviews': 'Đánh Giá',
    'nav.location': 'Địa Chỉ',
    'nav.faq': 'Hỏi Đáp',
    'nav.book': 'Đặt Lịch Ngay',

    // Hero
    'hero.eyebrow': 'SUM SPA • AN HẢI, ĐÀ NẴNG',
    'hero.title': 'An Yên Tự Nhiên Bên Bờ Biển Đà Nẵng',
    'hero.tagline': 'Thư giãn tâm trí — Tái tạo năng lượng',
    'hero.subtitle':
      'Không gian chăm sóc sức khỏe toàn diện, massage truyền thống Việt Nam và trị liệu phục hồi tại 15 Lâm Hoành, An Hải, Đà Nẵng. Thư giãn tĩnh lặng chỉ cách biển Mỹ Khê vài bước chân.',
    'hero.ctaPrimary': 'Đặt Lịch Trị Liệu',
    'hero.ctaSecondary': 'Xem Bảng Liệu Trình',
    'hero.metaAddress': '15 Lâm Hoành, An Hải, Đà Nẵng',
    'hero.hoursPill': 'Mở Cửa Hàng Ngày 08:30 – 23:00',
    'hero.metaHours': 'Mở Cửa Hàng Ngày 08:30 – 23:00',
    'hero.ratingBadge': '★ 4.9 · 5.140 Đánh Giá Google',
    'hero.ratingLabel': '4.9 ★ · 5.140 Đánh Giá Google',

    // Live Google Maps Listing Showcase
    'showcase.eyebrow': 'HỒ SƠ GOOGLE MAPS CHÍNH THỨC',
    'showcase.title': 'Khám Phá Không Gian Sum Spa An Hải',
    'showcase.subtitle':
      'Hình ảnh thực tế từ hồ sơ Google Maps đạt 4.9 sao của Sum Spa — từ mặt tiền gỗ sen vàng rực rỡ về đêm đến bộ 5 tinh dầu và phòng trị liệu yên tĩnh.',
    'showcase.verifiedBadge': 'Hồ Sơ Google Maps Xác Thực',
    'showcase.ratingSummary': '4.9 ★ từ 5.140 đánh giá thực tế • Hơn 2.420 hình ảnh',
    'showcase.reviewsLabel': 'Đánh Giá Google',
    'showcase.photosLabel': 'Hình Ảnh Thực Tế',
    'showcase.openMaps': 'Xem Trên Google Maps ↗',
    'showcase.viewOnMaps': 'Xem Trên Google Maps ↗',
    'showcase.highlightsLabel': 'Được Khách Nhắc Đến Nhiều Nhất',
    'showcase.mentions': 'lượt nhắc',
    'showcase.openPhoto': 'Xem ảnh lớn',
    'showcase.all': 'Tất Cả',
    'showcase.atmosphere': 'Không Gian',
    'showcase.treatments': 'Liệu Trình & Tinh Dầu',
    'showcase.hospitality': 'Đón Tiếp',

    // Photo Lightbox
    'lightbox.close': 'Đóng trình xem ảnh',
    'lightbox.prev': 'Ảnh trước',
    'lightbox.next': 'Ảnh tiếp theo',
    'lightbox.bookExperience': 'Đặt Trải Nghiệm Này',
    'lightbox.viewOnMaps': 'Mở Trên Google Maps ↗',

    // Signature Section
    'signature.eyebrow': 'CHĂM SÓC TOÀN DIỆN',
    'signature.title': 'Liệu Trình Tiêu Biểu',
    'signature.subtitle': 'Những liệu pháp tinh tế giúp khôi phục sự cân bằng tự nhiên',

    // Full Menu Section
    'menu.eyebrow': 'LIỆU PHÁP CHỌN LỌC',
    'menu.title': 'Bảng Liệu Trình',
    'menu.subtitle':
      'Thời lượng và chi phí minh bạch, thiết kế cho du khách, người yêu biển và cư dân Đà Nẵng.',

    // Rituals Section
    'rituals.eyebrow': 'TRẢI NGHIỆM',
    'rituals.title': 'Nghi Thức Tại Sum Spa',
    'rituals.subtitle':
      'Sự đón tiếp thong thả đậm chất miền biển với hơi ấm thảo mộc và nguyên liệu thuần Việt.',
    'rituals.pillar1Title': 'Ngâm Chân Thảo Mộc & Bộ 5 Tinh Dầu',
    'rituals.pillar1Body':
      'Mỗi liệu trình mở đầu bằng trà thảo mộc ấm, khăn lạnh hoa sứ, chậu ngâm chân sả gừng cánh hoa hồng và 5 lựa chọn tinh dầu thiên nhiên tinh khiết.',
    'rituals.pillar2Title': 'Không Gian Trầm Ấm Tĩnh Lặng Tại An Hải',
    'rituals.pillar2Body':
      'Dưới biểu tượng sen vàng tại 15 Lâm Hoành, phòng trị liệu riêng tư có rèm che, khăn ấm và không gian yên tĩnh tách biệt phố xá chỉ cách biển Mỹ Khê vài phút.',
    'rituals.pillar3Title': 'Điều Chỉnh Lực Tay & Phục Hồi Riêng Biệt',
    'rituals.pillar3Body':
      'Trước khi bắt đầu, kỹ thuật viên luôn trao đổi về mức lực, vùng cơ cần chăm sóc và lưu ý riêng—từ thư giãn dịu nhẹ đến phục hồi sâu sau chuyến bay.',
    'rituals.cta': 'Đặt Lịch Trải Nghiệm',

    // About / Sanctuary Section
    'about.eyebrow': 'KHÔNG GIAN CỦA CHÚNG TÔI',
    'about.title': 'Lắng Đọng Giữa Nhịp Biển An Hải',
    'about.body1':
      'Tọa lạc tại 15 Lâm Hoành, An Hải, Đà Nẵng, Việt Nam, Sum Spa chỉ cách tuyến biển An Hải và Mỹ Khê vài phút đi bộ thuộc quận Sơn Trà. Được tin chọn 4.9 sao với 5.140 đánh giá trên Google, Sum Spa là điểm dừng chân thư giãn của du khách và cư dân Đà Nẵng.',
    'about.body2':
      'Mở cửa hàng ngày từ 8:30 AM – 11:00 PM (08:30–23:00), đội ngũ luôn sẵn sàng đón tiếp từ buổi sáng phục hồi cơ, chăm sóc làm dịu sau nắng biển đến buổi tối thư giãn sau những chuyến bay dài. Mỗi phòng đều chuẩn bị khăn linen tinh tươm, thảo mộc Việt Nam và trà ấm.',
    'about.factLocationLabel': 'Địa Chỉ',
    'about.factHoursLabel': 'Giờ Mở Cửa',
    'about.factSettingLabel': 'Không Gian',
    'about.factSettingValue': 'Phòng riêng yên tĩnh • Vài bước ra biển An Hải & Mỹ Khê',
    'about.factBookingLabel': 'Đón Khách',
    'about.factBookingValue':
      'Đón khách trực tiếp hàng ngày • Khuyến khích đặt trước cho buổi tối',

    // Reviews
    'reviews.eyebrow': '4.9 ★ ĐÁNH GIÁ GOOGLE (5.140)',
    'reviews.title': 'Những Lời Khen Tinh Tế Từ Khách Ghé Thăm',
    'reviews.subtitle':
      'Chia sẻ chân thành từ du khách quốc tế, người dân Đà Nẵng và khách quen ven biển.',

    // FAQ
    'faq.eyebrow': 'THÔNG TIN HỮU ÍCH',
    'faq.title': 'Câu Hỏi Thường Gặp',
    'faq.subtitle':
      'Những giải đáp nhanh giúp bạn chuẩn bị cho buổi thư giãn tại Sum Spa, An Hải, Đà Nẵng.',

    // Location & Hours
    'location.eyebrow': 'GHÉ THĂM SUM SPA',
    'location.title': 'Ghé Thăm Sum Spa',
    'location.walkinBadge': 'Đón Khách Trực Tiếp • Khuyến Khích Đặt Trước',
    'location.badge': 'Đón Khách Trực Tiếp • Khuyến Khích Đặt Trước',
    'location.addressLabel': 'Địa Chỉ',
    'location.hoursLabel': 'Giờ Mở Cửa',
    'location.phoneLabel': 'Liên Hệ Trực Tiếp',
    'location.contactLabel': 'Liên Hệ Trực Tiếp',
    'location.directions': 'Chỉ Đường Google Maps',
    'location.call': 'Gọi Ngay',
    'location.whatsapp': 'WhatsApp',
    'location.zalo': 'Zalo',
    'location.bookNow': 'Yêu Cầu Đặt Lịch',
    'location.bookCta': 'Yêu Cầu Đặt Lịch',
    'location.loadMap': 'Mở Bản Đồ Google Maps Tương Tác',
    'location.mapFacadeTitle': '15 Lâm Hoành, An Hải, Đà Nẵng',
    'location.mapFacadeHint': 'Mã định vị: 367W+25 An Hải, Đà Nẵng • Nhấn để tải bản đồ trực tiếp khi cần',

    // Live Da Nang Status
    'status.openNow': 'Đang Mở Cửa • Đóng cửa 23:00',
    'status.opensDaily': 'Mở Cửa Hàng Ngày 08:30',
    'status.ictLabel': 'giờ Đà Nẵng',

    // Booking Drawer
    'booking.eyebrow': 'SUM SPA • AN HẢI, ĐÀ NẴNG',
    'booking.title': 'Yêu Cầu Đặt Lịch',
    'booking.treatmentLabel': 'Liệu Trình',
    'booking.durationLabel': 'Thời Lượng',
    'booking.dateLabel': 'Ngày Dự Kiến',
    'booking.timeLabel': 'Khung Giờ Đến',
    'booking.hoursHint': 'Giờ mở cửa hàng ngày: 8:30 AM – 11:00 PM (08:30–23:00)',
    'booking.guestsLabel': 'Số Khách',
    'booking.nameLabel': 'Họ & Tên',
    'booking.namePlaceholder': 'VD: Nguyễn Minh Anh',
    'booking.contactLabel': 'Điện Thoại, WhatsApp hoặc Email',
    'booking.contactPlaceholder': '+84 934 893 156 hoặc ban@email.com',
    'booking.notesLabel': 'Ghi Chú (Tùy Chọn)',
    'booking.notesPlaceholder': 'Mức lực mong muốn, lựa chọn tinh dầu hoặc lưu ý đến nơi...',
    'booking.submit': 'Gửi Yêu Cầu Đặt Lịch',
    'booking.confirmTitle': 'Yêu Cầu Đặt Lịch Đã Sẵn Sàng',
    'booking.confirmedTitle': 'Yêu Cầu Đặt Lịch Đã Sẵn Sàng',
    'booking.confirmSubtitle':
      'Kiểm tra lại thông tin bên dưới và gửi trực tiếp qua WhatsApp (+84 934 893 156) hoặc sao chép tóm tắt cho lễ tân tại 15 Lâm Hoành.',
    'booking.confirmedLead':
      'Kiểm tra lại thông tin bên dưới và gửi trực tiếp qua WhatsApp (+84 934 893 156) hoặc sao chép tóm tắt cho lễ tân tại 15 Lâm Hoành.',
    'booking.sendWhatsapp': 'Gửi Qua WhatsApp',
    'booking.copySummary': 'Sao Chép Tóm Tắt',
    'booking.copied': 'Đã Sao Chép',
    'booking.newRequest': 'Tạo Yêu Cầu Khác',

    // Footer
    'footer.privacy':
      'Trải nghiệm tôn trọng quyền riêng tư: không sử dụng cookie quảng cáo hay trình theo dõi bên thứ ba. Bản đồ chỉ tải khi bạn nhấn chọn và thông tin đặt lịch được chuẩn bị trực tiếp để bạn xác nhận.',

    // Dynamic Card & Validation Copy
    'card.bookNow': 'Đặt Ngay',
    'card.mins': 'phút',
    'card.signature': 'Đặc Trưng',
    'card.guestSingular': '1 Khách',
    'card.guestPlural': 'Khách',
    'err.summary': 'Vui lòng kiểm tra lại các mục được đánh dấu bên dưới.',
    'err.website': 'Không thể xử lý yêu cầu này. Vui lòng thử lại.',
    'err.treatment': 'Vui lòng chọn một liệu trình hợp lệ từ danh mục.',
    'err.duration': 'Vui lòng chọn thời lượng phù hợp cho liệu trình.',
    'err.date': 'Vui lòng chọn ngày từ hôm nay đến tối đa 90 ngày tới.',
    'err.time': 'Vui lòng chọn khung giờ trong thời gian mở cửa (08:30 – 23:00).',
    'err.guests': 'Vui lòng chọn từ 1 đến 6 khách.',
    'err.guestName': 'Vui lòng nhập họ tên hợp lệ (2–80 ký tự chữ).',
    'err.contact': 'Nhập số điện thoại/Zalo/WhatsApp (7–15 chữ số) hoặc email hợp lệ.',
    'err.notes': 'Ghi chú không vượt quá 300 ký tự.',
  },
});

/**
 * Helper to look up a treatment by ID.
 * @param {string} id
 */
export function getTreatmentById(id) {
  return TREATMENTS.find((t) => t.id === id) || null;
}

/**
 * Helper to translate a UI key safely with English fallback.
 * @param {'en' | 'vn'} lang
 * @param {string} key
 * @returns {string}
 */
export function t(lang, key) {
  const dict = UI_COPY[lang] || UI_COPY.en;
  return dict[key] ?? UI_COPY.en[key] ?? key;
}
