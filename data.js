// كل المحتوى والأسعار في ملف واحد — عدّل هنا بس.
// فول وطعمية وسندوتشات ووجبات ومشروبات فقط. لا لحم خنزير، لا كحوليات، لا موسيقى، لا صور أشخاص.
window.CAFE_DATA = {
  cafe: {
    name: "بيت الفول",
    tagline: "فول وطعمية على أصولها، من الصبح لحد آخر الليل",
    heroTitle: "فطارك المضبوط يبدأ من هنا",
    heroSub: "فول مدمس على نار هادية، وطعمية مقرمشة من الفول الأخضر، وعيش بلدي سخن. تعالى كل عندنا، أو اطلب ويوصلك لحد البيت.",
    heroCtaMenu: "شوف المنيو",
    heroCtaOrder: "اطلب على واتساب"
  },
  sections: [
    { id: "all", label: "الكل" },
    { id: "ful", label: "الفول" },
    { id: "taamia", label: "الطعمية" },
    { id: "sandwiches", label: "السندوتشات" },
    { id: "meals", label: "الوجبات" },
    { id: "drinks", label: "المشروبات" }
  ],
  items: [
    { id: 1, section: "ful", name: "فول بالزيت الحار", desc: "فول مدمس بزيت الزيتون والكمون والليمون، مع عيش بلدي.", price: 25, badge: "الأكثر طلبًا", art: "ful" },
    { id: 2, section: "ful", name: "فول بالطحينة", desc: "فول مدمس مع طحينة وليمون وشطة خفيفة.", price: 30, badge: "", art: "ful" },
    { id: 3, section: "ful", name: "فول بالبيض", desc: "فول مدمس مع بيض مسلوق وزيت وكمون.", price: 35, badge: "", art: "ful" },
    { id: 4, section: "ful", name: "فول إسكندراني", desc: "فول بالطماطم والفلفل الأخضر والثوم والتقلية.", price: 35, badge: "جديد", art: "ful" },
    { id: 5, section: "ful", name: "فول بالسمنة البلدي", desc: "فول مدمس بالسمنة البلدي، طعم أصيل.", price: 40, badge: "", art: "ful" },
    { id: 6, section: "taamia", name: "طعمية سادة", desc: "٥ أقراص طعمية مقرمشة من الفول الأخضر، تقدم مع سلطة وطحينة.", price: 20, badge: "الأكثر طلبًا", art: "taamia" },
    { id: 7, section: "taamia", name: "طعمية محشية", desc: "٥ أقراص طعمية محشية بالشطة والكزبرة الخضراء.", price: 30, badge: "", art: "taamia" },
    { id: 8, section: "taamia", name: "طعمية بالسمسم", desc: "٥ أقراص طعمية بالسمسم، مقرمشة من برا وطرية من جوا.", price: 25, badge: "", art: "taamia" },
    { id: 9, section: "taamia", name: "باذنجان مقلي", desc: "باذنجان مقلي مقرمش مع صلصة الطماطم والثوم.", price: 25, badge: "", art: "taamia" },
    { id: 10, section: "taamia", name: "بطاطس مقلية", desc: "بطاطس مقلية ذهبية مع ملح وشطة اختياري.", price: 20, badge: "", art: "taamia" },
    { id: 11, section: "sandwiches", name: "ساندوتش فول", desc: "رغيف بلدي محشي فول بالزيت الحار وسلطة.", price: 15, badge: "الأكثر طلبًا", art: "sandwich" },
    { id: 12, section: "sandwiches", name: "ساندوتش طعمية", desc: "رغيف بلدي محشي طعمية ساخنة وسلطة وطحينة.", price: 15, badge: "", art: "sandwich" },
    { id: 13, section: "sandwiches", name: "ساندوتش فول وطعمية", desc: "فول وطعمية في رغيف واحد مع طحينة وسلطة.", price: 20, badge: "جديد", art: "sandwich" },
    { id: 14, section: "sandwiches", name: "ساندوتش بطاطس", desc: "بطاطس مقلية مع صلصة الطماطم والثوم في رغيف بلدي.", price: 15, badge: "", art: "sandwich" },
    { id: 15, section: "sandwiches", name: "ساندوتش جبنة بيضاء", desc: "جبنة بيضاء وطماطم وخيار ونعناع في رغيف بلدي.", price: 15, badge: "", art: "sandwich" },
    { id: 16, section: "meals", name: "وجبة الفطار", desc: "فول وطعمية وسلطة وطحينة وعيش بلدي وشاي.", price: 60, badge: "الأكثر طلبًا", art: "meal" },
    { id: 17, section: "meals", name: "وجبة العيلة", desc: "فول وطعمية وباذنجان وبطاطس وسلطة وطحينة وعيش بلدي لـ ٤ أفراد.", price: 190, badge: "", art: "meal" },
    { id: 18, section: "meals", name: "وجبة الفول والبيض", desc: "فول بالزيت وبيض مسلوق وسلطة وعيش بلدي.", price: 45, badge: "", art: "meal" },
    { id: 19, section: "meals", name: "وجبة الطعمية الكبيرة", desc: "١٠ أقراص طعمية مع سلطة وطحينة وعيش بلدي.", price: 50, badge: "", art: "meal" },
    { id: 20, section: "drinks", name: "شاي بالنعناع", desc: "شاي أحمر بنعناع طازج.", price: 12, badge: "", art: "juice" },
    { id: 21, section: "drinks", name: "عصير ليمون", desc: "ليمون طازج مع نعناع، مثلج.", price: 25, badge: "", art: "juice" },
    { id: 22, section: "drinks", name: "عصير قصب", desc: "عصير قصب طازج مع ثلج.", price: 25, badge: "", art: "juice" }
  ],
  featured: [1, 6, 11],
  about: {
    title: "حكايتنا",
    story: "بيت الفول بدأ كعربية فول صغيرة على ناصية الشارع، وكان سره بسيط: فول مدمس على نار هادية طول الليل، وطعمية بتتقلي على الطلب. النهاردة بقينا مطعم صغير، بس الأصول زي ما هي: مكونات طازجة، وأسعار على قد الإيد، وعيش بلدي سخن في كل وجبة.",
    values: [
      { title: "فول مدمس أصلي", text: "الفول بيستوي على نار هادية من الليل، وبيتقدم سخن." },
      { title: "طعمية من الفول الأخضر", text: "بتتقلي على الطلب، مقرمشة من برا وخضرا من جوا." },
      { title: "عيش بلدي سخن", text: "العيش بيوصلنا طازج كل صبح وبيتقدم مع كل وجبة." },
      { title: "أسعار على قد الإيد", text: "وجبات للفرد وللعيلة بأسعار واضحة ومن غير مفاجآت." }
    ]
  },
  hours: [
    { days: "السبت – الخميس", time: "6 صباحًا – 12 منتصف الليل" },
    { days: "الجمعة", time: "7 صباحًا – 12 منتصف الليل" }
  ],
  contact: {
    phone: "0100 000 0000",
    phoneHref: "tel:01000000000",
    whatsapp: "https://wa.me/000000000000",
    email: "hello@example.com",
    address: "شارع النصر ١٠، القاهرة (عنوان تجريبي)",
    mapNote: "المطعم في أول الشارع، قدام الجامع — خريطة توضيحية (تجريبية).",
    mapsLink: "https://maps.google.com/?q=Cairo",
    facebook: "https://facebook.com/beit.elful.demo",
    instagram: "https://instagram.com/beit.elful.demo"
  },
  footerDemoAr: "هذا نموذج تجريبي مبني على مشروع منشور على منصة نفذلي، وليس عملًا لعميل.",
  footerDemoEn: "Demo built from a public Nafezly brief, not client work."
};
