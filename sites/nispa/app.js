(() => {
  "use strict";

  /* --------------------------------------------------------------------------
     1. Bilingual Translations (English & Vietnamese)
     -------------------------------------------------------------------------- */
  const I18N = {
    en: {
      "nav.rituals": "Rituals",
      "nav.menu": "Menu & Prices",
      "nav.sanctuary": "Sanctuary",
      "nav.reviews": "Reviews",
      "nav.faq": "FAQ",
      "nav.visit": "Visit Us",
      "nav.book": "Book Visit",

      "hero.eyebrow": "An Hải, Đà Nẵng · Steps from My Khe Beach",
      "hero.title": "Warm Vietnamese <em>Herbal Calm</em>, Crafted by Hand.",
      "hero.lead":
        "Step off Dương Đình Nghệ into a quiet sanctuary of handcrafted rattan, warm medicinal herbs, and restorative acupressure. Beloved by locals and travelers alike for nourishing head spa rituals, therapeutic body & foot massage, and Seventh Heaven nail & lash artistry.",
      "hero.ctaMenu": "Explore Service Menu",
      "hero.ctaCall": "Call +84 903 493 727",
      "hero.trustReviews": "91 five-star Google reviews",
      "hero.trustBranch": "Branch 2 · Cơ sở 2",
      "hero.trustHours": "Open until 10–11 PM daily",
      "hero.captionSuite": "Gội Đầu Dưỡng Sinh Suite",

      "ribbon.herbs": "House-Blended Vietnamese Medicinal Herbs",
      "ribbon.acupressure": "Therapeutic Acupressure & Pain Relief",
      "ribbon.nails": "Seventh Heaven Gel Nails & Lashes",
      "ribbon.welcome": "Warm Herbal Tea & Spotless Suites",

      "rituals.kicker": "Our Craft & Offerings",
      "rituals.title": "Four Pillars of Restorative Care",
      "rituals.desc":
        "Whether you arrive seeking relief from long flights and tight shoulders, an hour of herbal scalp bliss, or luminous gel nails and feathery lashes, every visit is unhurried and deeply personal.",
      "rituals.headspaTitle": "Herbal Head Spa",
      "rituals.headspaDesc":
        "Our signature treatment: freshly steeped traditional Vietnamese herbs and leaves paired with rhythmic scalp acupressure, warm neck, shoulder, hand, and foot massage, and a gentle blow-dry.",
      "rituals.massageTitle": "Body & Foot Therapy",
      "rituals.massageDesc":
        "Rooted in real musculoskeletal knowledge—from deep-tissue release for sciatica, hip, and neck tension to soothing foot reflexology and restorative heel scrub (Chà Gót Chân).",
      "rituals.nailsTitle": "Nail Artistry",
      "rituals.nailsDesc":
        "<em>“Beauty is in your hands.”</em> Clean cuticle care, lustrous gel polish, magnetic cat-eye gel, builder gel & tip extensions, custom nail designs, and gentle ingrown corner care.",
      "rituals.lashesTitle": "Eyelash Extensions",
      "rituals.lashesDesc":
        "<em>“You deserve to be beautiful.”</em> Weightless, custom-mapped lash sets designed to flatter your eye shape—paired with quiet hospitality and warm herbal tea in our lounge.",
      "rituals.viewMenu": "View Rituals →",
      "rituals.viewPrices": "See Pricing →",

      "menu.kicker": "Seventh Heaven · Nị Spa Menu",
      "menu.title": "Treatments & Studio Menu",
      "menu.desc":
        "Exact in-studio pricing for our Nail & Eyelash menu, alongside our signature Herbal Head Spa and Therapeutic Massage offerings. Tap <strong>+ Select</strong> on any service to build a quick booking message.",
      "menu.photoBtnTitle": "Original Studio Menu",
      "menu.photoBtnSub": "View laminated menu photo",
      "menu.tabAll": "All Offerings",
      "menu.tabNails": "Nail Services",
      "menu.tabLashes": "Eyelash Services",
      "menu.tabHeadspa": "Herbal Head Spa",
      "menu.tabMassage": "Body & Foot Massage",
      "menu.nailsHeading": "Nail Services",
      "menu.nailsTagline": "Beauty is in your hands",
      "menu.lashesHeading": "Eyelash Services",
      "menu.lashesTagline": "You deserve to be beautiful",
      "menu.lashesNote":
        "Guests love pairing a Deep Tissue Massage with a fresh Lash set in one seamless visit!",
      "menu.headspaHeading": "Herbal Head Spa · Gội Đầu Dưỡng Sinh",
      "menu.headspaTagline": "Freshly brewed Vietnamese herbs",
      "menu.massageHeading": "Body & Foot Massage",
      "menu.massageTagline": "Targeted pressure & relief",
      "menu.massageNote":
        "Massage & Head Spa durations (60 / 75 / 90 min) and seasonal combo packages are confirmed upon booking via phone, Zalo, or WhatsApp.",
      "menu.askInSpa": "In-spa menu",

      "svc.gelPolish": "Gel Polish",
      "svc.gelPolishSub": "Long-wear glossy gel manicure finish",
      "svc.catEye": "Cat Eye Gel",
      "svc.catEyeSub": "Velvet magnetic shimmer gel polish",
      "svc.nailDesign": "Nail Design",
      "svc.nailDesignSub": "Custom art, charms & chrome (depending on complexity)",
      "svc.nailTips": "Nail Extension (Tips)",
      "svc.nailTipsSub": "Sculpted length tailored to your hand shape",
      "svc.builderGel": "Builder Gel Extension",
      "svc.builderGelSub": "Strong, natural-feeling hard gel overlay or extension",
      "svc.cuticle": "Cuticle Care",
      "svc.cuticleSub": "Detailed nail shaping, soaking & clean cuticle grooming",
      "svc.ingrown": "Ingrown Nail Corner Cleaning",
      "svc.ingrownSub": "Gentle hygienic corner relief & care",
      "svc.nailRemove": "Gel / Nail Remove",
      "svc.nailRemoveSub": "Safe, gentle soak-off removal protecting natural nails",
      "svc.lashesFull": "Eyelash Extensions (We Do Lashes)",
      "svc.lashesFullSub": "Classic, natural wispy, or full volume customized to your eye shape",
      "svc.lashesRemove": "Lash Remove",
      "svc.lashesRemoveSub": "Soothing, eye-safe extension removal",
      "svc.headspaSignature": "Signature Nourishing Herbal Head Spa",
      "svc.headspaSignatureSub":
        "Owner’s signature medicinal herb & leaf infusion, deep scalp acupressure, headache relief, plus neck, shoulder, arm & foot massage",
      "svc.headspaRelax": "Relaxing Shampoo & Blow-Dry",
      "svc.headspaRelaxSub": "Gentle cleansing hair wash, soothing scalp massage & soft blow-dry",
      "svc.headspaCombo": "Head Spa + Full-Body Combo",
      "svc.headspaComboSub": "Our guests’ favorite complete reset from crown to toe",
      "svc.deepTissue": "Therapeutic Deep Tissue & Acupressure",
      "svc.deepTissueSub":
        "Focused anatomical work for back, hip, sciatica, and chronic neck-shoulder tension",
      "svc.bodyMassage": "Full-Body Relaxing Massage",
      "svc.bodyMassageSub": "Head-to-toe rhythmic strokes tailored to your preferred pressure",
      "svc.footMassage": "Foot Reflexology Massage",
      "svc.footMassageSub": "Restorative leg & foot pressure-point massage in plush recliners",
      "svc.heelScrub": "Heel Scrub Treatment · Chà Gót Chân",
      "svc.heelScrubSub": "Gentle exfoliation & hydration leaving tired beach feet baby-soft",

      "sanctuary.kicker": "Inside Nị Spa · Cơ sở 2",
      "sanctuary.title": "A Quiet Corner of Warmth & Craft",
      "sanctuary.desc":
        "Every photo here is our real space on Dương Đình Nghệ—handwoven rattan blooms, champagne silk curtains, warm cedar head-spa basins, and Hoi An lanterns welcoming you after sunset.",
      "gal.logoWall": "Woven Rattan Craft & Nị Spa Emblem",
      "gal.treatmentRoom": "Main Treatment Suite",
      "gal.teaLounge": "Welcome Tea Lounge",
      "gal.privateBed": "Private Massage Nook",
      "gal.eveningGlow": "Warm Evening Welcome",
      "gal.hospitality": "Warm, Personal Hospitality",
      "gal.streetSign": "Easy-to-Spot Alley Sign",

      "reviews.summary": "91 out of 91 verified Google reviews are 5 stars",
      "reviews.readGoogle": "Read All on Google Maps ↗",

      "faq.kicker": "Helpful Answers",
      "faq.title": "Frequently Asked Questions",
      "faq.desc":
        "Clear, direct details on our treatments, Nail & Lash pricing, herbal head spa ritual, opening hours, and how to reach us from My Khe Beach.",
      "faq.q1": "What services does Nị Spa – Seventh Heaven Đà Nẵng offer?",
      "faq.a1":
        "Nị Spa – Seventh Heaven Đà Nẵng (Cơ sở 2) offers four core categories: traditional Vietnamese Herbal Head Spa (<em>Gội đầu dưỡng sinh</em>), therapeutic deep-tissue and foot reflexology massage (including <em>Chà gót chân</em> heel scrub), Seventh Heaven gel nail services, and custom eyelash extensions.",
      "faq.q2": "How much do gel nails and eyelash extensions cost at Nị Spa Đà Nẵng?",
      "faq.a2":
        "On our in-studio Seventh Heaven menu, Gel Polish is <strong>150,000 VND</strong>, Cat Eye Gel is <strong>200,000 VND</strong>, Cuticle Care is <strong>100,000 VND</strong>, Nail Extensions (Tips or Builder Gel) are <strong>15,000 VND/nail</strong>, Nail Design is <strong>5,000–30,000 VND/nail</strong>, Ingrown Nail Corner Cleaning is <strong>50,000 VND</strong>, and Gel Removal is <strong>40,000 VND</strong>. Eyelash Extensions are <strong>300,000–400,000 VND</strong> and Lash Removal is <strong>50,000 VND</strong>.",
      "faq.q3": "What is included in Nị Spa’s Herbal Head Spa (Gội Đầu Dưỡng Sinh)?",
      "faq.a3":
        "Our signature <em>Gội đầu dưỡng sinh</em> uses traditional Vietnamese medicinal herbs and leaves freshly blended by the owner, combined with scalp acupressure for headache and fatigue relief, neck, shoulder, arm, and foot massage, and a gentle blow-dry.",
      "faq.q4": "Where is Nị Spa located, and how close is it to My Khe Beach?",
      "faq.a4":
        "Nị Spa (Branch 2 / Cơ sở 2) is at <strong>K35/31 Dương Đình Nghệ, An Hải, Sơn Trà, Đà Nẵng 550000, Vietnam</strong> (Google Plus Code <code>368V+HC</code>)—approximately a 4-minute walk west of My Khe Beach and Võ Nguyên Giáp coastal road.",
      "faq.q5": "What are Nị Spa’s opening hours, and do I need an appointment?",
      "faq.a5":
        "We are open every day: <strong>8:30 AM – 11:00 PM</strong> on Monday, Tuesday, and Sunday; <strong>9:00 AM – 11:00 PM</strong> on Wednesday and Thursday; and <strong>8:30 AM – 10:00 PM</strong> on Friday and Saturday (Vietnam time, GMT+7). Walk-ins are welcome, and booking ahead via phone, WhatsApp, or Zalo at <strong>+84 903 493 727</strong> guarantees your preferred time or therapist.",
      "faq.q6": "Does Nị Spa offer therapeutic massage for back, neck, or sciatica pain?",
      "faq.a6":
        "Yes. Both Da Nang locals and international visitors consistently rate Nị Spa 5.0★ for anatomically grounded deep-tissue and acupressure bodywork that targets neck stiffness, shoulder knots, lower-back tightness, hip discomfort, and sciatica relief.",

      "visit.kicker": "Find Our Sanctuary",
      "visit.title": "Visit Nị Spa in Đà Nẵng",
      "visit.desc":
        "Tucked in peaceful alley K35/31 Dương Đình Nghệ in An Hải, just a 4-minute walk from My Khe Beach. Walk-ins are always welcome, and booking ahead guarantees your favorite therapist.",
      "visit.addressLabel": "Address",
      "visit.copyAddress": "Copy Address",
      "visit.phoneLabel": "Hotline / Zalo / WhatsApp",
      "visit.callNow": "Call Now",
      "visit.copyPhone": "Copy",
      "visit.hoursLabel": "Opening Hours (Vietnam Time · GMT+7)",
      "visit.findUs": "Look for the warm coral Nị Spa butterfly sign & Hoi An lanterns",
      "visit.walkNote": "Just off Dương Đình Nghệ, 4 min walk from My Khe Beach",
      "visit.directions": "Open in Google Maps ↗",

      "day.mon": "Monday",
      "day.tue": "Tuesday",
      "day.wed": "Wednesday",
      "day.thu": "Thursday",
      "day.fri": "Friday",
      "day.sat": "Saturday",
      "day.sun": "Sunday",

      "footer.tagline":
        "Nị Spa – Seventh Heaven Đà Nẵng (Cơ sở 2). Herbal Head Spa, Therapeutic Massage, Nail Artistry & Eyelash Extensions in the heart of An Hải.",
      "footer.explore": "Explore",
      "footer.contact": "Contact",
      "footer.madeWith": "Crafted with warmth for our first digital home.",

      "planner.floating": "Plan Your Visit",
      "planner.title": "Plan & Book Your Visit",
      "planner.selected": "Selected Treatments",
      "planner.clear": "Clear",
      "planner.empty":
        "No treatments selected yet—you can still send a general inquiry or tap “+ Select” on any menu item.",
      "planner.estTotal": "Estimated fixed-price subtotal",
      "planner.name": "Your Name",
      "planner.guests": "Guests",
      "planner.date": "Preferred Date",
      "planner.time": "Preferred Time",
      "planner.notes": "Notes (pressure preference, therapist request, nail style…)",
      "planner.sendWhatsApp": "Send Booking via WhatsApp",
      "planner.copyMsg": "Copy Message",
      "planner.orCall": "Or call directly: +84 903 493 727",
      "select.add": "+ Select",
      "select.added": "✓ Selected"
    },

    vi: {
      "nav.rituals": "Dịch Vụ",
      "nav.menu": "Bảng Giá",
      "nav.sanctuary": "Không Gian",
      "nav.reviews": "Đánh Giá",
      "nav.faq": "Hỏi Đáp",
      "nav.visit": "Liên Hệ",
      "nav.book": "Đặt Lịch",

      "hero.eyebrow": "An Hải, Đà Nẵng · Cách biển Mỹ Khê vài phút đi bộ",
      "hero.title": "Thư Giãn <em>Thảo Mộc Việt</em>, Tận Tâm Từ Đôi Tay.",
      "hero.lead":
        "Rời phố Dương Đình Nghệ để bước vào không gian mây tre ấm cúng, hương thảo dược truyền thống và liệu pháp bấm huyệt chuyên sâu. Điểm hẹn tin cậy của khách địa phương và du khách cho Gội đầu dưỡng sinh, Massage trị liệu, Làm móng & Nối mi Seventh Heaven.",
      "hero.ctaMenu": "Xem Bảng Giá & Dịch Vụ",
      "hero.ctaCall": "Gọi 0903 493 727",
      "hero.trustReviews": "91 đánh giá 5 sao trên Google",
      "hero.trustBranch": "Cơ sở 2 · An Hải",
      "hero.trustHours": "Mở cửa đến 22–23h mỗi ngày",
      "hero.captionSuite": "Khu Gội Đầu Dưỡng Sinh",

      "ribbon.herbs": "Thảo Dược & Lá Thuốc Tự Pha Chế",
      "ribbon.acupressure": "Bấm Huyệt Trị Liệu Đau Mỏi Cổ Vai Gáy",
      "ribbon.nails": "Sơn Gel, Thiết Kế Móng & Nối Mi",
      "ribbon.welcome": "Trà Ấm Đón Khách & Không Gian Sạch Sẽ",

      "rituals.kicker": "Trải Nghiệm Chăm Sóc",
      "rituals.title": "Bốn Dòng Dịch Vụ Chuyên Sâu",
      "rituals.desc":
        "Dù bạn cần giải tỏa đau mỏi lưng hông, một giờ gội đầu thảo dược êm ái, hay bộ móng gel & hàng mi tự nhiên tinh tế, Nị Spa luôn phục vụ chậm rãi và tận tâm.",
      "rituals.headspaTitle": "Gội Đầu Dưỡng Sinh",
      "rituals.headspaDesc":
        "Dịch vụ đặc trưng nhất của Nị Spa: nước gội lá thảo dược nấu riêng, bấm huyệt vùng đầu giảm đau đầu, kết hợp massage cổ vai gáy, tay chân và sấy tóc nhẹ nhàng.",
      "rituals.massageTitle": "Massage Body & Chân",
      "rituals.massageDesc":
        "Kỹ thuật trị liệu am hiểu huyệt đạo và hệ cơ xương—hỗ trợ giảm đau thần kinh tọa, đau lưng, mỏi cổ vai gáy, massage chân thư giãn và Chà gót chân mịn màng.",
      "rituals.nailsTitle": "Chăm Sóc & Làm Móng",
      "rituals.nailsDesc":
        "<em>“Beauty is in your hands.”</em> Nhặt da tỉ mỉ, sơn gel bền màu, sơn mắt mèo, nối móng úp / đắp gel, vẽ nail nghệ thuật và lấy khóe êm nhẹ.",
      "rituals.lashesTitle": "Nối Mi Nghệ Thuật",
      "rituals.lashesDesc":
        "<em>“You deserve to be beautiful.”</em> Thiết kế dáng mi tự nhiên đến quyến rũ, nhẹ mắt bền đẹp trong không gian yên tĩnh cùng tách trà thảo mộc ấm.",
      "rituals.viewMenu": "Xem Dịch Vụ →",
      "rituals.viewPrices": "Xem Bảng Giá →",

      "menu.kicker": "Menu Nị Spa · Seventh Heaven",
      "menu.title": "Danh Mục Dịch Vụ & Bảng Giá",
      "menu.desc":
        "Bảng giá niêm yết chính xác tại tiệm cho dịch vụ Nail & Nối mi, cùng các gói Gội đầu dưỡng sinh & Massage trị liệu. Nhấn <strong>+ Chọn</strong> để tạo nhanh tin nhắn đặt lịch.",
      "menu.photoBtnTitle": "Ảnh Menu Gốc Tại Tiệm",
      "menu.photoBtnSub": "Xem trực tiếp ảnh bảng giá",
      "menu.tabAll": "Tất Cả",
      "menu.tabNails": "Dịch Vụ Nail",
      "menu.tabLashes": "Nối Mi",
      "menu.tabHeadspa": "Gội Đầu Dưỡng Sinh",
      "menu.tabMassage": "Massage & Chà Gót",
      "menu.nailsHeading": "Dịch Vụ Nail",
      "menu.nailsTagline": "Vẻ đẹp trong tầm tay bạn",
      "menu.lashesHeading": "Dịch Vụ Nối Mi",
      "menu.lashesTagline": "Bạn xứng đáng thật rạng rỡ",
      "menu.lashesNote":
        "Nhiều khách hàng yêu thích kết hợp Massage trị liệu toàn thân và Nối mi trong cùng một buổi ghé thăm!",
      "menu.headspaHeading": "Gội Đầu Dưỡng Sinh Thảo Dược",
      "menu.headspaTagline": "Lá thảo mộc truyền thống",
      "menu.massageHeading": "Massage Toàn Thân & Chân",
      "menu.massageTagline": "Đúng huyệt · Đúng lực",
      "menu.massageNote":
        "Thời lượng gói Massage & Gội đầu dưỡng sinh (60 / 75 / 90 phút) và combo ưu đãi theo mùa được tư vấn trực tiếp qua điện thoại, Zalo hoặc WhatsApp.",
      "menu.askInSpa": "Tư vấn tại tiệm",

      "svc.gelPolish": "Sơn Gel (Gel Polish)",
      "svc.gelPolishSub": "Sơn gel bóng mịn, bền màu",
      "svc.catEye": "Sơn Gel Mắt Mèo (Cat Eye Gel)",
      "svc.catEyeSub": "Hiệu ứng ánh nhung từ tính sang trọng",
      "svc.nailDesign": "Thiết Kế / Vẽ Nail (Nail Design)",
      "svc.nailDesignSub": "Vẽ nghệ thuật, đính đá, tráng gương (tùy độ cầu kỳ)",
      "svc.nailTips": "Nối Móng Úp (Nail Extension Tips)",
      "svc.nailTipsSub": "Tạo form móng thanh thoát, hài hòa",
      "svc.builderGel": "Đắp Gel / Builder Gel Extension",
      "svc.builderGelSub": "Cứng cáp, tự nhiên và bảo vệ móng thật",
      "svc.cuticle": "Cắt Da & Chăm Sóc Móng (Cuticle Care)",
      "svc.cuticleSub": "Dũa form, làm sạch da thừa tỉ mỉ",
      "svc.ingrown": "Lấy Khóe Móng (Ingrown Corner Cleaning)",
      "svc.ingrownSub": "Làm sạch khóe nhẹ nhàng, vệ sinh",
      "svc.nailRemove": "Tháo Gel / Tháo Móng (Remove)",
      "svc.nailRemoveSub": "Tháo sơn nhẹ nhàng, không làm mỏng móng",
      "svc.lashesFull": "Nối Mi Thiết Kế (We Do Lashes)",
      "svc.lashesFullSub": "Classic tự nhiên, mi thiết kế hoặc volume theo dáng mắt",
      "svc.lashesRemove": "Tháo Mi (Lash Remove)",
      "svc.lashesRemoveSub": "Tháo mi êm dịu, an toàn cho mi thật",
      "svc.headspaSignature": "Gội Đầu Dưỡng Sinh Thảo Dược Chuyên Sâu",
      "svc.headspaSignatureSub":
        "Nước thảo mộc nấu thủ công, bấm huyệt giảm đau đầu, kết hợp massage cổ vai gáy, tay và chân",
      "svc.headspaRelax": "Gội Đầu Thư Giãn & Sấy Tạo Kiểu",
      "svc.headspaRelaxSub": "Làm sạch da đầu, massage nhẹ nhàng và sấy bồng bềnh",
      "svc.headspaCombo": "Combo Gội Đầu Dưỡng Sinh + Massage Toàn Thân",
      "svc.headspaComboSub": "Liệu trình phục hồi trọn vẹn từ đầu đến chân được yêu thích nhất",
      "svc.deepTissue": "Massage Trị Liệu Chuyên Sâu & Bấm Huyệt",
      "svc.deepTissueSub":
        "Tập trung giải tỏa đau lưng, hông, thần kinh tọa và căng cứng cổ vai gáy",
      "svc.bodyMassage": "Massage Thư Giãn Toàn Thân (Body Massage)",
      "svc.bodyMassageSub": "Điều chỉnh lực tay vừa vặn giúp thả lỏng cơ thể và ngủ sâu",
      "svc.footMassage": "Massage Chân Bấm Huyệt (Foot Massage)",
      "svc.footMassageSub": "Thư giãn bắp chân và gan bàn chân trên ghế nệm êm ái",
      "svc.heelScrub": "Chà Gót Chân Mịn Màng",
      "svc.heelScrubSub": "Loại bỏ tế bào chết, dưỡng ẩm cho đôi chân mềm mịn",

      "sanctuary.kicker": "Không Gian Nị Spa · Cơ sở 2",
      "sanctuary.title": "Góc Nhỏ Ấm Áp & Mộc Mạc",
      "sanctuary.desc":
        "Toàn bộ hình ảnh thực tế tại K35/31 Dương Đình Nghệ—hoa lá mây tre đan tay, rèm lụa màu champagne, bồn gội gỗ ấm và đèn lồng Hội An đón chào mỗi buổi tối.",
      "gal.logoWall": "Logo Nị Spa & Hoa Lá Mây Tre",
      "gal.treatmentRoom": "Phòng Trị Liệu Sạch Sẽ, Riêng Tư",
      "gal.teaLounge": "Góc Trà Thảo Mộc Đón Khách",
      "gal.privateBed": "Giường Massage Riêng Tư",
      "gal.eveningGlow": "Ánh Đèn Ấm Áp Buổi Tối",
      "gal.hospitality": "Sự Tận Tâm & Thân Thiện",
      "gal.streetSign": "Biển Đèn Dễ Tìm Trong Hẻm",

      "reviews.summary": "91 trên 91 đánh giá xác thực trên Google đạt trọn 5 sao",
      "reviews.readGoogle": "Xem Tất Cả Trên Google Maps ↗",

      "faq.kicker": "Giải Đáp Nhanh",
      "faq.title": "Câu Hỏi Thường Gặp",
      "faq.desc":
        "Thông tin rõ ràng về các dịch vụ, bảng giá Nail & Nối mi, liệu trình Gội đầu dưỡng sinh thảo dược, giờ mở cửa và đường đi từ biển Mỹ Khê.",
      "faq.q1": "Nị Spa – Seventh Heaven Đà Nẵng có những dịch vụ nào?",
      "faq.a1":
        "Nị Spa – Seventh Heaven Đà Nẵng (Cơ sở 2) cung cấp 4 nhóm dịch vụ chính: Gội đầu dưỡng sinh thảo dược truyền thống, Massage body & massage chân bấm huyệt trị liệu (bao gồm Chà gót chân), Làm móng gel nghệ thuật Seventh Heaven và Nối mi thiết kế.",
      "faq.q2": "Giá làm móng gel và nối mi tại Nị Spa là bao nhiêu?",
      "faq.a2":
        "Theo bảng giá tại tiệm: Sơn gel <strong>150.000 VND</strong>, Sơn mắt mèo <strong>200.000 VND</strong>, Cắt da chăm sóc móng <strong>100.000 VND</strong>, Nối móng úp hoặc Đắp gel <strong>15.000 VND/móng</strong>, Thiết kế vẽ nail <strong>5.000–30.000 VND/móng</strong>, Lấy khóe móng <strong>50.000 VND</strong>, Tháo gel <strong>40.000 VND</strong>. Nối mi thiết kế <strong>300.000–400.000 VND</strong> và Tháo mi <strong>50.000 VND</strong>.",
      "faq.q3": "Liệu trình Gội đầu dưỡng sinh tại Nị Spa bao gồm những gì?",
      "faq.a3":
        "Gội đầu dưỡng sinh đặc trưng của Nị Spa sử dụng nước lá thảo mộc tự nhiên do chủ tiệm phối trộn thủ công, kết hợp bấm huyệt da đầu giảm đau đầu và mệt mỏi, massage cổ vai gáy, tay, chân và sấy tóc nhẹ nhàng.",
      "faq.q4": "Địa chỉ Nị Spa ở đâu và cách biển Mỹ Khê bao xa?",
      "faq.a4":
        "Nị Spa (Cơ sở 2) tọa lạc tại <strong>K35/31 Dương Đình Nghệ, phường An Hải, quận Sơn Trà, Đà Nẵng 550000</strong> (Plus Code <code>368V+HC</code>), chỉ cách bãi biển Mỹ Khê và đường Võ Nguyên Giáp khoảng 4 phút đi bộ.",
      "faq.q5": "Giờ mở cửa của Nị Spa và có cần đặt lịch trước không?",
      "faq.a5":
        "Tiệm mở cửa hàng ngày: <strong>8:30 – 23:00</strong> (Thứ 2, Thứ 3, Chủ Nhật); <strong>9:00 – 23:00</strong> (Thứ 4, Thứ 5); và <strong>8:30 – 22:00</strong> (Thứ 6, Thứ 7). Khách có thể ghé trực tiếp hoặc đặt lịch trước qua hotline, Zalo, WhatsApp <strong>0903 493 727</strong> để giữ khung giờ hoặc kỹ thuật viên yêu thích.",
      "faq.q6": "Nị Spa có massage trị liệu đau mỏi cổ vai gáy, đau lưng hay thần kinh tọa không?",
      "faq.a6":
        "Có. Cả khách địa phương tại Đà Nẵng lẫn du khách đều đánh giá trọn 5.0★ cho kỹ thuật massage sâu và bấm huyệt chuẩn xác tại Nị Spa, giúp giảm rõ rệt tình trạng cứng cổ vai gáy, đau lưng dưới, đau hông và thần kinh tọa.",

      "visit.kicker": "Tìm Đường Đến Tiệm",
      "visit.title": "Ghé Thăm Nị Spa Tại Đà Nẵng",
      "visit.desc":
        "Nằm tại kiệt K35/31 Dương Đình Nghệ, phường An Hải yên tĩnh, chỉ cách bãi biển Mỹ Khê khoảng 4 phút đi bộ. Luôn chào đón khách ghé trực tiếp hoặc đặt lịch trước.",
      "visit.addressLabel": "Địa Chỉ",
      "visit.copyAddress": "Sao Chép Địa Chỉ",
      "visit.phoneLabel": "Hotline / Zalo / WhatsApp",
      "visit.callNow": "Gọi Ngay",
      "visit.copyPhone": "Sao chép",
      "visit.hoursLabel": "Giờ Mở Cửa (Giờ Việt Nam · GMT+7)",
      "visit.findUs": "Nhận diện qua biển hiệu Nị Spa màu cam san hô & đèn lồng Hội An",
      "visit.walkNote": "Ngay kiệt K35/31 Dương Đình Nghệ, cách biển Mỹ Khê 4 phút đi bộ",
      "visit.directions": "Mở Google Maps ↗",

      "day.mon": "Thứ Hai",
      "day.tue": "Thứ Ba",
      "day.wed": "Thứ Tư",
      "day.thu": "Thứ Năm",
      "day.fri": "Thứ Sáu",
      "day.sat": "Thứ Bảy",
      "day.sun": "Chủ Nhật",

      "footer.tagline":
        "Nị Spa – Seventh Heaven Đà Nẵng (Cơ sở 2). Gội đầu dưỡng sinh, Massage trị liệu, Nail & Nối mi tại phường An Hải.",
      "footer.explore": "Khám Phá",
      "footer.contact": "Liên Hệ",
      "footer.madeWith": "Ngôi nhà trực tuyến đầu tiên của Nị Spa.",

      "planner.floating": "Đặt Lịch Ghé Tiệm",
      "planner.title": "Lên Lịch Ghé Nị Spa",
      "planner.selected": "Dịch Vụ Đã Chọn",
      "planner.clear": "Xóa hết",
      "planner.empty":
        "Chưa chọn dịch vụ nào—bạn vẫn có thể gửi tin nhắn tư vấn hoặc nhấn “+ Chọn” ở bảng giá.",
      "planner.estTotal": "Tạm tính (các mục có giá niêm yết)",
      "planner.name": "Tên Của Bạn",
      "planner.guests": "Số Khách",
      "planner.date": "Ngày Dự Kiến",
      "planner.time": "Giờ Dự Kiến",
      "planner.notes": "Ghi chú (lực tay, yêu cầu kỹ thuật viên, mẫu nail…)",
      "planner.sendWhatsApp": "Gửi Đặt Lịch Qua WhatsApp",
      "planner.copyMsg": "Sao Chép Tin Nhắn",
      "planner.orCall": "Hoặc gọi trực tiếp: 0903 493 727",
      "select.add": "+ Chọn",
      "select.added": "✓ Đã chọn"
    }
  };

  let currentLang = "en";

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });
    updateSelectButtonLabels();
    updateLiveHours();
  }

  document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* --------------------------------------------------------------------------
     2. Live Opening Hours in Vietnam Time (Asia/Ho_Chi_Minh, UTC+7)
     Exact schedule from Google Maps:
     Sun(0): 8:30–23:00 | Mon(1): 8:30–23:00 | Tue(2): 8:30–23:00
     Wed(3): 9:00–23:00 | Thu(4): 9:00–23:00
     Fri(5): 8:30–22:00 | Sat(6): 8:30–22:00
     -------------------------------------------------------------------------- */
  const SCHEDULE = {
    0: { open: 8.5, close: 23, labelEn: "11:00 PM", labelVi: "23:00" },
    1: { open: 8.5, close: 23, labelEn: "11:00 PM", labelVi: "23:00" },
    2: { open: 8.5, close: 23, labelEn: "11:00 PM", labelVi: "23:00" },
    3: { open: 9.0, close: 23, labelEn: "11:00 PM", labelVi: "23:00" },
    4: { open: 9.0, close: 23, labelEn: "11:00 PM", labelVi: "23:00" },
    5: { open: 8.5, close: 22, labelEn: "10:00 PM", labelVi: "22:00" },
    6: { open: 8.5, close: 22, labelEn: "10:00 PM", labelVi: "22:00" }
  };

  function getVietnamNow() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utcMs + 7 * 3600000);
  }

  function updateLiveHours() {
    const vn = getVietnamNow();
    const day = vn.getDay();
    const decimalHour = vn.getHours() + vn.getMinutes() / 60;
    const today = SCHEDULE[day];
    const isOpen = decimalHour >= today.open && decimalHour < today.close;

    const dot = document.getElementById("live-status-dot");
    const topText = document.getElementById("live-status-text");
    const pill = document.getElementById("hours-status-pill");

    if (dot) dot.classList.toggle("is-closed", !isOpen);
    if (pill) pill.classList.toggle("is-closed", !isOpen);

    if (currentLang === "vi") {
      if (topText) {
        topText.textContent = isOpen
          ? `Đang mở cửa đến ${today.labelVi} hôm nay · K35/31 Dương Đình Nghệ, Đà Nẵng`
          : `Hiện đang đóng cửa · Mở lại từ 8:30 / 9:00 · K35/31 Dương Đình Nghệ`;
      }
      if (pill) {
        pill.textContent = isOpen ? `Đang mở · Đóng ${today.labelVi}` : "Đang đóng cửa";
      }
    } else {
      if (topText) {
        topText.textContent = isOpen
          ? `Open Now · Closes ${today.labelEn} (Da Nang time) · K35/31 Dương Đình Nghệ`
          : `Currently Closed · Opens 8:30 / 9:00 AM · K35/31 Dương Đình Nghệ`;
      }
      if (pill) {
        pill.textContent = isOpen ? `Open Now · Until ${today.labelEn}` : "Closed Now";
      }
    }

    document.querySelectorAll(".hours-row").forEach((row) => {
      row.classList.toggle("is-today", Number(row.dataset.day) === day);
    });
  }

  /* --------------------------------------------------------------------------
     3. Header Scroll State & Mobile Navigation
     -------------------------------------------------------------------------- */
  const header = document.getElementById("site-header");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  window.addEventListener(
    "scroll",
    () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 18);
    },
    { passive: true }
  );

  mobileToggle?.addEventListener("click", () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    mobileToggle.setAttribute("aria-expanded", String(isHidden));
  });

  document.querySelectorAll(".mobile-nav__link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      mobileToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* --------------------------------------------------------------------------
     4. Menu Category Tabs & Pillar Jump Links
     -------------------------------------------------------------------------- */
  const menuTabs = document.querySelectorAll(".menu-tab");
  const menuCards = document.querySelectorAll(".menu-card");

  function setMenuCategory(category) {
    menuTabs.forEach((tab) => {
      const active = tab.dataset.category === category;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    menuCards.forEach((card) => {
      const match = category === "all" || card.dataset.cat === category;
      card.classList.toggle("is-hidden", !match);
    });
  }

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => setMenuCategory(tab.dataset.category));
  });

  document.querySelectorAll("[data-filter-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      setMenuCategory(link.dataset.filterJump);
    });
  });

  /* --------------------------------------------------------------------------
     5. Visit Planner & Instant WhatsApp / Zalo Booking Composer
     -------------------------------------------------------------------------- */
  const selectedServices = new Map();
  const selectButtons = document.querySelectorAll(".select-btn");
  const floatingPlanner = document.getElementById("floating-planner");
  const floatingCount = document.getElementById("floating-count");
  const headerVisitCount = document.getElementById("header-visit-count");
  const bookingDrawer = document.getElementById("booking-drawer");
  const selectedList = document.getElementById("selected-list");
  const selectedEmpty = document.getElementById("selected-empty");
  const selectedTotalWrap = document.getElementById("selected-total");
  const selectedTotalVal = document.getElementById("selected-total-val");

  function formatVnd(amount) {
    return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " VND";
  }

  function updateSelectButtonLabels() {
    const dict = I18N[currentLang];
    selectButtons.forEach((btn) => {
      const isSelected = selectedServices.has(btn.dataset.id);
      btn.classList.toggle("is-selected", isSelected);
      btn.textContent = isSelected ? dict["select.added"] : dict["select.add"];
    });
  }

  function renderSelectedServices() {
    const count = selectedServices.size;
    if (floatingPlanner) floatingPlanner.hidden = count === 0;
    if (floatingCount) floatingCount.textContent = String(count);
    if (headerVisitCount) {
      headerVisitCount.hidden = count === 0;
      headerVisitCount.textContent = String(count);
    }

    if (!selectedList) return;
    selectedList.innerHTML = "";

    if (count === 0) {
      selectedEmpty.hidden = false;
      selectedTotalWrap.hidden = true;
      return;
    }

    selectedEmpty.hidden = true;
    let fixedSubtotal = 0;

    selectedServices.forEach((item, id) => {
      fixedSubtotal += item.price;
      const li = document.createElement("li");
      li.innerHTML = `
        <span><strong>${item.name}</strong> <small style="color:#7a6b61">(${item.priceLabel})</small></span>
        <button type="button" aria-label="Remove ${item.name}">✕</button>
      `;
      li.querySelector("button").addEventListener("click", () => {
        selectedServices.delete(id);
        updateSelectButtonLabels();
        renderSelectedServices();
      });
      selectedList.appendChild(li);
    });

    if (fixedSubtotal > 0) {
      selectedTotalWrap.hidden = false;
      selectedTotalVal.textContent = formatVnd(fixedSubtotal);
    } else {
      selectedTotalWrap.hidden = true;
    }
  }

  selectButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (selectedServices.has(id)) {
        selectedServices.delete(id);
      } else {
        selectedServices.set(id, {
          name: btn.dataset.name,
          price: Number(btn.dataset.price || 0),
          priceLabel: btn.dataset.priceLabel || ""
        });
      }
      updateSelectButtonLabels();
      renderSelectedServices();
    });
  });

  function openBookingDrawer() {
    bookingDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    const dateInput = document.getElementById("book-date");
    if (dateInput && !dateInput.value) {
      const vn = getVietnamNow();
      const yyyy = vn.getFullYear();
      const mm = String(vn.getMonth() + 1).padStart(2, "0");
      const dd = String(vn.getDate()).padStart(2, "0");
      dateInput.value = `${yyyy}-${mm}-${dd}`;
    }
  }

  function closeBookingDrawer() {
    bookingDrawer.hidden = true;
    document.body.style.overflow = "";
  }

  document.getElementById("open-booking-btn")?.addEventListener("click", openBookingDrawer);
  floatingPlanner?.addEventListener("click", openBookingDrawer);
  document.getElementById("close-booking-btn")?.addEventListener("click", closeBookingDrawer);
  bookingDrawer?.addEventListener("click", (e) => {
    if (e.target === bookingDrawer) closeBookingDrawer();
  });

  document.getElementById("clear-selection-btn")?.addEventListener("click", () => {
    selectedServices.clear();
    updateSelectButtonLabels();
    renderSelectedServices();
  });

  function buildBookingMessage() {
    const name = document.getElementById("book-name")?.value.trim();
    const guests = document.getElementById("book-guests")?.value || "1";
    const date = document.getElementById("book-date")?.value || "";
    const time = document.getElementById("book-time")?.value || "";
    const notes = document.getElementById("book-notes")?.value.trim();

    const lines =
      currentLang === "vi"
        ? ["Xin chào Nị Spa – Seventh Heaven Đà Nẵng! Mình muốn đặt lịch:"]
        : ["Hello Nị Spa – Seventh Heaven Đà Nẵng! I would like to book an appointment:"];

    if (name) lines.push(currentLang === "vi" ? `• Tên: ${name}` : `• Name: ${name}`);
    lines.push(currentLang === "vi" ? `• Số khách: ${guests}` : `• Guests: ${guests}`);
    if (date || time) {
      lines.push(
        currentLang === "vi"
          ? `• Thời gian: ${date} lúc ${time}`
          : `• Preferred time: ${date} at ${time}`
      );
    }
    if (selectedServices.size > 0) {
      lines.push(currentLang === "vi" ? "• Dịch vụ quan tâm:" : "• Treatments:");
      selectedServices.forEach((s) => lines.push(`  - ${s.name} (${s.priceLabel})`));
    }
    if (notes) lines.push(currentLang === "vi" ? `• Ghi chú: ${notes}` : `• Notes: ${notes}`);
    return lines.join("\n");
  }

  document.getElementById("send-whatsapp-btn")?.addEventListener("click", () => {
    const msg = buildBookingMessage();
    const url = `https://wa.me/84903493727?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener");
  });

  document.getElementById("copy-booking-btn")?.addEventListener("click", () => {
    copyText(
      buildBookingMessage(),
      currentLang === "vi"
        ? "Đã sao chép tin nhắn đặt lịch! Bạn có thể dán vào Zalo hoặc SMS."
        : "Booking message copied! Paste into Zalo, WhatsApp, or SMS."
    );
  });

  /* --------------------------------------------------------------------------
     6. Photo & Original Menu Lightbox
     -------------------------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  const galleryNodes = Array.from(document.querySelectorAll("[data-lightbox-src]"));
  const galleryItems = galleryNodes.map((node) => ({
    src: node.dataset.lightboxSrc,
    cap: node.dataset.lightboxCap || ""
  }));

  let activeLightboxList = galleryItems;
  let activeLightboxIndex = 0;

  function showLightboxItem(index) {
    activeLightboxIndex = (index + activeLightboxList.length) % activeLightboxList.length;
    const item = activeLightboxList[activeLightboxIndex];
    lbImg.src = item.src;
    lbImg.alt = item.cap;
    lbCap.textContent = item.cap;
    const multi = activeLightboxList.length > 1;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;
  }

  function openLightbox(list, index = 0) {
    activeLightboxList = list;
    showLightboxItem(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  galleryNodes.forEach((node, idx) => {
    node.addEventListener("click", () => openLightbox(galleryItems, idx));
  });

  document.getElementById("view-original-menu-btn")?.addEventListener("click", () => {
    openLightbox(
      [
        {
          src: "images/menu-nails-lashes.jpg",
          cap:
            currentLang === "vi"
              ? "Ảnh bảng giá Nail & Nối Mi thực tế tại Nị Spa – Seventh Heaven Đà Nẵng."
              : "Original in-studio Nail & Eyelash Services menu photo at Nị Spa – Seventh Heaven Đà Nẵng."
        }
      ],
      0
    );
  });

  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  lbPrev?.addEventListener("click", () => showLightboxItem(activeLightboxIndex - 1));
  lbNext?.addEventListener("click", () => showLightboxItem(activeLightboxIndex + 1));

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && activeLightboxList.length > 1) {
        showLightboxItem(activeLightboxIndex - 1);
      }
      if (e.key === "ArrowRight" && activeLightboxList.length > 1) {
        showLightboxItem(activeLightboxIndex + 1);
      }
    } else if (!bookingDrawer.hidden && e.key === "Escape") {
      closeBookingDrawer();
    }
  });

  /* --------------------------------------------------------------------------
     7. Copy-to-Clipboard & Toast Notification
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  async function copyText(text, feedback) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(feedback);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(feedback);
    }
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-copy");
      copyText(
        val,
        currentLang === "vi" ? `Đã sao chép: ${val}` : `Copied: ${val}`
      );
    });
  });

  /* --------------------------------------------------------------------------
     8. Scroll Reveal & Initial Boot
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const yearEl = document.getElementById("year-now");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  updateLiveHours();
  setInterval(updateLiveHours, 60000);
})();
