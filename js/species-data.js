/**
 * Sharjah Marine Science Research Centre — Exhibition Data & Translations
 * -----------------------------------------------------------------------
 * Easily editable data file containing:
 *  - Configurable external website URLs (placeholders)
 *  - Bilingual UI copy (English LTR & Arabic RTL)
 *  - Nine marine species profiles with depth-zone positioning
 *  - Provisional lab stories and coral story chapters
 */

(function (globalScope) {
  'use strict';

  const SMSRC_CONFIG = {
    // Replace these placeholder URLs with official SMSRC microsite URLs when deploying,
    // or set openExternalUrls: false to show the built-in interactive exhibition modals.
    openExternalUrls: false,
    externalLinks: {
      labStories: {
        en: 'https://example.org/smsrc/stories-from-our-lab',
        ar: 'https://example.org/smsrc/ar/stories-from-our-lab',
      },
      coralStory: {
        en: 'https://example.org/smsrc/coral-story',
        ar: 'https://example.org/smsrc/ar/coral-story',
      },
      aboutCentre: {
        en: 'https://example.org/smsrc/about',
        ar: 'https://example.org/smsrc/ar/about',
      },
      survey: {
        en: 'https://example.org/smsrc/survey',
        ar: 'https://example.org/smsrc/ar/survey',
      },
    },
  };

  const UI_TRANSLATIONS = {
    en: {
      pageTitleHome:
        'Sharjah Marine Science Research Centre — Discover the Wonders Beneath the Waves',
      pageTitleBio:
        'Marine Biodiversity — Sharjah Marine Science Research Centre',
      centreTitle: 'Sharjah Marine Science Research Centre',
      centreSubtitle: 'مركز الشارقة لعلوم البحار والأبحاث',
      mobileBrand: 'SMSRC Exhibition',
      logoLabel: 'LOGO',
      partnerLabel: 'UAE',
      touchBadge: 'Touch to Explore',
      heroTitle: 'Discover the Wonders Beneath the Waves',
      heroDesc:
        'Explore marine biodiversity, discover scientific research, and experience the fascinating world beneath our oceans.',
      portal01Badge: 'Interactive Aquarium',
      portal01Title: 'Marine Biodiversity',
      portal01Desc: 'Discover the incredible species beneath our waters.',
      portal01Cta: 'Enter Underwater Window',
      portal02Title: 'Stories from Our Lab',
      portal02Desc: 'Explore the science behind marine discovery.',
      portal03Title: 'Coral Story',
      portal03Desc: 'Discover the remarkable world of coral ecosystems.',
      aboutBtn: 'About the Centre',
      surveyBtn: 'Survey',
      kioskNotice:
        'Interactive Marine Exhibition Kiosk • Provisional Demo Content',
      homeBtn: 'Home',
      bioTitle: 'Marine Biodiversity',
      bioPrompt: 'Touch a Marine Species to Discover Its Story',
      exploredSuffix: 'Species Explored',
      resetBtn: 'Reset',
      depthUpper: '0–10m Sunlit Reef',
      depthMid: '10–25m Coral Slope',
      depthSeabed: '25m+ Sandy Seabed',
      provisionalBadge: 'Provisional Demonstration Content',
      conservationPrefix: 'Conservation:',
      speciesWord: 'Species',
      ofWord: 'of',
      habitatLabel: 'Habitat',
      dietLabel: 'Diet',
      conservationLabel: 'Conservation',
      factLabel: 'Interesting Fact',
      prevSpecies: 'Previous Species',
      nextSpecies: 'Next Species',
      closeLabel: 'Close',
      returnBtn: 'Return to Exhibition',
      aboutBody:
        'An interactive digital exhibition showcase designed for visitors to explore UAE marine biodiversity, ongoing coral propagation research, and regional conservation of threatened marine species. Institutional logos, official URLs, and scientific texts are replaceable demonstration placeholders.',
      surveyTitle: 'Exhibition Visitor Survey',
      surveyRatingLabel: 'How would you rate your experience today?',
      surveySpeciesLabel: 'Which marine species inspired you most?',
      surveyCommentLabel: 'Comments or Suggestions (Optional)',
      surveySubmit: 'Submit Feedback',
      surveySuccessTitle: 'Thank You for Visiting!',
      surveySuccessBody:
        'Your exhibition feedback has been recorded for this kiosk session.',
    },
    ar: {
      pageTitleHome:
        'مركز الشارقة لعلوم البحار والأبحاث — اكتشف العجائب تحت سطح الأمواج',
      pageTitleBio:
        'التنوع البيولوجي البحري — مركز الشارقة لعلوم البحار والأبحاث',
      centreTitle: 'مركز الشارقة لعلوم البحار والأبحاث',
      centreSubtitle: 'Sharjah Marine Science Research Centre',
      mobileBrand: 'معرض الشارقة البحري',
      logoLabel: 'الشعار',
      partnerLabel: 'الإمارات',
      touchBadge: 'المس للاستكشاف',
      heroTitle: 'اكتشف العجائب تحت سطح الأمواج',
      heroDesc:
        'استكشف التنوع البيولوجي البحري، وتعرّف على الأبحاث العلمية، وعِش تجربة العالم المدهش في أعماق بحارنا.',
      portal01Badge: 'حوض تفاعلي',
      portal01Title: 'التنوع البيولوجي البحري',
      portal01Desc: 'اكتشف الكائنات المدهشة في مياهنا.',
      portal01Cta: 'ادخل نافذة الأعماق',
      portal02Title: 'قصص من مختبرنا',
      portal02Desc: 'استكشف العلم وراء الاكتشافات البحرية.',
      portal03Title: 'حكاية المرجان',
      portal03Desc: 'اكتشف العالم المذهل للنظم البيئية للشعاب المرجانية.',
      aboutBtn: 'عن المركز',
      surveyBtn: 'استبيان الزوار',
      kioskNotice:
        'منصة تفاعلية للمعرض البحري • محتوى تجريبي قيد الاعتماد الرسمي',
      homeBtn: 'الرئيسية',
      bioTitle: 'التنوع البيولوجي البحري',
      bioPrompt: 'المس أحد الكائنات البحرية لاكتشاف قصته',
      exploredSuffix: 'كائنات مستكشفة',
      resetBtn: 'إعادة ضبط',
      depthUpper: '0–10م شعاب مضيئة',
      depthMid: '10–25م منحدر مرجاني',
      depthSeabed: '25م+ قاع رملي',
      provisionalBadge: 'محتوى علمي تجريبي قيد الاعتماد',
      conservationPrefix: 'حالة الحفظ:',
      speciesWord: 'الكائن',
      ofWord: 'من',
      habitatLabel: 'الموطن',
      dietLabel: 'الغذاء',
      conservationLabel: 'معلومات الحفظ',
      factLabel: 'معلومة شيقة',
      prevSpecies: 'الكائن السابق',
      nextSpecies: 'الكائن التالي',
      closeLabel: 'إغلاق',
      returnBtn: 'العودة للمعرض',
      aboutBody:
        'منصة عرض رقمية تفاعلية مصممة لزوار مركز الشارقة لعلوم البحار والأبحاث لتعريف الجمهور بالتنوع البيولوجي البحري وجهود البحث العلمي. الشعارات والروابط والمحتوى العلمي تمثل نماذج تجريبية قابلة للاستبدال.',
      surveyTitle: 'استبيان الزوار',
      surveyRatingLabel: 'كيف تقيّم تجربتك التفاعلية اليوم؟',
      surveySpeciesLabel: 'ما هو الكائن البحري المفضل لديك؟',
      surveyCommentLabel: 'ملاحظات أو مقترحات (اختياري)',
      surveySubmit: 'إرسال التقييم',
      surveySuccessTitle: 'شكراً لمشاركتك رأيك!',
      surveySuccessBody: 'تم تسجيل تقييمك في هذا العرض التجريبي بنجاح.',
    },
  };

  const SPECIES_DATA = [
    {
      id: 'green-sea-turtle',
      scientific: 'Chelonia mydas',
      image: 'assets/images/portal_biodiversity_turtle.jpg',
      depthZone: 'upper',
      top: '22%',
      leftEn: '16%',
      leftAr: '84%',
      delay: '0s',
      severity: 'endangered',
      name: { en: 'Green Sea Turtle', ar: 'السلحفاة البحرية الخضراء' },
      mobileName: { en: 'Green Sea Turtle', ar: 'السلحفاة الخضراء' },
      status: { en: 'Endangered', ar: 'مهددة بالانقراض' },
      description: {
        en: 'One of the largest marine turtles in the Arabian Gulf, the Green Sea Turtle is named for the greenish hue of its body fat rather than its smooth olive-brown shell.',
        ar: 'تُعد السلحفاة البحرية الخضراء من أكبر السلاحف البحرية في الخليج العربي، وقد سُمّيت بهذا الاسم نسبةً إلى لون أنسجتها الدهنية الخضراء وليس لون صدفتها الزيتونية الملساء.',
      },
      habitat: {
        en: 'Shallow coastal waters, coral reefs, and lush seagrass meadows across the UAE.',
        ar: 'المياه الساحلية الضحلة والشعاب المرجانية ومروج الأعشاب البحرية في دولة الإمارات.',
      },
      diet: {
        en: 'Primarily herbivorous as adults, grazing on seagrass and marine algae.',
        ar: 'تعتمد البالغات على الأعشاب البحرية والطحالب بشكل رئيسي.',
      },
      conservation: {
        en: 'Protected across UAE waters; nesting beaches and foraging grounds are actively monitored.',
        ar: 'محمية في مياه دولة الإمارات العربية المتحدة مع مراقبة مستمرة لشواطئ التعشيش.',
      },
      fact: {
        en: 'Green sea turtles can hold their breath for up to five hours while resting underwater.',
        ar: 'يمكن للسلحفاة الخضراء حبس أنفاسها تحت الماء لمدة تصل إلى خمس ساعات أثناء الراحة.',
      },
    },
    {
      id: 'arabian-angelfish',
      scientific: 'Pomacanthus asfur',
      image: 'assets/images/species_arabian_angelfish.jpg',
      depthZone: 'upper',
      mobileFeatured: true,
      top: '20%',
      leftEn: '48%',
      leftAr: '52%',
      delay: '1.1s',
      severity: 'least_concern',
      name: { en: 'Arabian Angelfish', ar: 'سمكة الملاك العربية' },
      status: { en: 'Least Concern', ar: 'غير مهددة' },
      description: {
        en: 'A striking reef resident native to the Arabian Peninsula, recognized by its deep navy body and bright yellow crescent band.',
        ar: 'سمكة شعاب مرجانية مميزة متوطنة في شبه الجزيرة العربية، تتألق بلونها الأزرق الداكن وشريطها الأصفر الهلالي.',
      },
      habitat: {
        en: 'Coral-rich reefs and rocky slopes in warm coastal seas.',
        ar: 'الشعاب المرجانية الغنية والمنحدرات الصخرية في البحار الدافئة.',
      },
      diet: {
        en: 'Sponges, tunicates, and small reef-dwelling invertebrates.',
        ar: 'الإسفنجيات والغلاليات واللافقاريات الصغيرة في الشعاب.',
      },
      conservation: {
        en: 'Stable in healthy coral habitats; sensitive to coral reef degradation.',
        ar: 'مستقرة في البيئات المرجانية الصحية وتتأثر بتدهور الشعاب.',
      },
      fact: {
        en: 'Juveniles display electric-blue vertical stripes that completely transform as they mature.',
        ar: 'تظهر الصغار بخطوط زرقاء لامعة تتبدل تماماً عند بلوغها.',
      },
    },
    {
      id: 'hawksbill-sea-turtle',
      scientific: 'Eretmochelys imbricata',
      image: 'assets/images/species_hawksbill_turtle.svg',
      depthZone: 'upper',
      top: '24%',
      leftEn: '80%',
      leftAr: '20%',
      delay: '2.2s',
      severity: 'critically_endangered',
      name: { en: 'Hawksbill Sea Turtle', ar: 'سلحفاة منقار الصقر' },
      mobileName: { en: 'Hawksbill Turtle', ar: 'منقار الصقر' },
      status: { en: 'Critically Endangered', ar: 'مهددة بشدة بالانقراض' },
      description: {
        en: 'A smaller, agile sea turtle with a distinctive narrow, bird-like beak designed to reach inside coral crevices.',
        ar: 'سلحفاة بحرية رشيقة تتميز بمنقارها المدبب المشابه لمنقار الصقر، مما يساعدها على الوصول إلى شقوق المرجان.',
      },
      habitat: {
        en: 'Healthy coral reefs, rocky lagoons, and nearshore islands.',
        ar: 'الشعاب المرجانية الصحية والبحيرات الساحلية والجزر.',
      },
      diet: {
        en: 'Specialized feeder on reef sponges, sea anemones, and soft corals.',
        ar: 'تتغذى بشكل متخصص على الإسفنج المرجاني وشقائق النعمان.',
      },
      conservation: {
        en: 'Critically endangered globally; UAE islands host vital regional nesting sites.',
        ar: 'مهددة بشدة عالمياً؛ وتحتضن جزر الإمارات مواقع تعشيش حيوية لها.',
      },
      fact: {
        en: 'By eating toxic sponges, hawksbills help keep fast-growing sponges from crowding out corals.',
        ar: 'يساعد تغذيها على الإسفنج في الحفاظ على توازن نمو الشعاب المرجانية.',
      },
    },
    {
      id: 'clownfish',
      scientific: 'Amphiprion clarkii',
      image: 'assets/images/species_clownfish.svg',
      depthZone: 'mid',
      top: '49%',
      leftEn: '26%',
      leftAr: '74%',
      delay: '0.7s',
      severity: 'least_concern',
      name: { en: 'Clownfish', ar: 'سمكة المهرج' },
      status: { en: 'Least Concern', ar: 'غير مهددة' },
      description: {
        en: 'A vibrant reef fish famous for living in a mutually protective partnership among the stinging tentacles of sea anemones.',
        ar: 'سمكة مرجانية زاهية الألوان تشتهر بعلاقتها التكافلية الآمنة بين لوامس شقائق النعمان اللاسعة.',
      },
      habitat: {
        en: 'Warm coral reefs and sheltered lagoons alongside host anemones.',
        ar: 'الشعاب المرجانية الدافئة والبحيرات المحمية بجانب شقائق النعمان.',
      },
      diet: {
        en: 'Zooplankton, tiny crustaceans, and algae near its home anemone.',
        ar: 'العوالق الحيوانية والقشريات الدقيقة والطحالب.',
      },
      conservation: {
        en: 'Thrives where both coral reefs and host sea anemones remain healthy.',
        ar: 'تزدهر في المواطن التي تحافظ على سلامة المرجان وشقائق النعمان.',
      },
      fact: {
        en: "A specialized mucus coating protects clownfish from their host anemone's sting.",
        ar: 'تحميها طبقة مخاطية خاصة من لسعات شقائق النعمان التي تسكنها.',
      },
    },
    {
      id: 'seahorse',
      scientific: 'Hippocampus kuda',
      image: 'assets/images/species_seahorse.svg',
      depthZone: 'mid',
      top: '46%',
      leftEn: '56%',
      leftAr: '44%',
      delay: '1.8s',
      severity: 'vulnerable',
      name: { en: 'Seahorse', ar: 'فرس البحر' },
      status: { en: 'Vulnerable', ar: 'معرضة للخطر' },
      description: {
        en: 'A delicate, upright-swimming fish with armored bony rings and a prehensile tail that anchors to seagrass blades.',
        ar: 'سمكة فريدة تسبح بشكل عمودي وتتشبث بأوراق الأعشاب البحرية بواسطة ذيلها المرن.',
      },
      habitat: {
        en: 'Seagrass beds, mangrove roots, and calm coastal estuaries.',
        ar: 'مروج الأعشاب البحرية وأشجار القرم والمياه الساحلية الهادئة.',
      },
      diet: {
        en: 'Tiny shrimp and plankton vacuumed through its tubular snout.',
        ar: 'الروبيان الدقيق والعوالق التي يمتصها عبر خطمه الأنبوبي.',
      },
      conservation: {
        en: 'Vulnerable to coastal habitat loss; seagrass restoration supports recovery.',
        ar: 'معرضة للخطر بسبب فقدان الموائل الساحلية؛ وتدعم استعادة الأعشاب بقاءها.',
      },
      fact: {
        en: 'Male seahorses carry fertilized eggs in a specialized brood pouch until they hatch.',
        ar: 'يحمل ذكر فرس البحر البيض المخصب في جراب خاص حتى يفقس.',
      },
    },
    {
      id: 'lionfish',
      scientific: 'Pterois miles',
      image: 'assets/images/species_lionfish.svg',
      depthZone: 'mid',
      mobileFeatured: true,
      top: '50%',
      leftEn: '84%',
      leftAr: '16%',
      delay: '2.9s',
      severity: 'least_concern',
      name: { en: 'Lionfish', ar: 'سمكة الأسد' },
      status: { en: 'Least Concern', ar: 'غير مهددة' },
      description: {
        en: 'An unmistakable reef predator with dramatic maroon-and-white stripes and long, venomous fan-like fin spines.',
        ar: 'سمكة مفترسة مهيبة تتميز بخطوطها الكستنائية والبيضاء وزعانفها الشوكية السامة المروحية.',
      },
      habitat: {
        en: 'Coral reef overhangs, crevices, and rocky ledges.',
        ar: 'نتوءات الشعاب المرجانية والكهوف والمنحدرات الصخرية.',
      },
      diet: {
        en: 'Small reef fish and crustaceans ambushed at dusk and dawn.',
        ar: 'الأسماك الصغيرة والقشريات عند الغسق والفجر.',
      },
      conservation: {
        en: 'Native to the Indian Ocean and Red Sea; plays a natural predator role on reefs.',
        ar: 'متوطنة في المحيط الهندي والبحر الأحمر وتؤدي دوراً طبيعياً في الشعاب.',
      },
      fact: {
        en: 'Lionfish use their wide pectoral fins to corner prey before striking in a fraction of a second.',
        ar: 'تستخدم زعانفها الصدرية العريضة لمحاصرة الفريسة قبل الانقضاض عليها.',
      },
    },
    {
      id: 'common-octopus',
      scientific: 'Octopus vulgaris',
      image: 'assets/images/species_octopus.svg',
      depthZone: 'seabed',
      top: '74%',
      leftEn: '18%',
      leftAr: '82%',
      delay: '1.4s',
      severity: 'least_concern',
      name: { en: 'Common Octopus', ar: 'الأخطبوط الشائع' },
      status: { en: 'Least Concern', ar: 'غير مهددة' },
      description: {
        en: 'An extraordinarily intelligent, soft-bodied cephalopod capable of instant color and texture camouflage.',
        ar: 'كائن بحري فائق الذكاء يمتلك قدرة مذهلة على التمويه الفوري بتغيير لونه وملمس جلده.',
      },
      habitat: {
        en: 'Rocky reef dens, coral rubble, and seafloor crevices.',
        ar: 'الشقوق الصخرية والكهوف الصغيرة في الشعاب المرجانية.',
      },
      diet: {
        en: 'Crabs, mollusks, and small bottom-dwelling fish.',
        ar: 'السرطانات والرخويات والأسماك القاعية الصغيرة.',
      },
      conservation: {
        en: 'Adaptable species; thrives in clean, prey-rich coastal ecosystems.',
        ar: 'نوع متكيف يزدهر في النظم الساحلية النظيفة والغنية بالغذاء.',
      },
      fact: {
        en: 'Octopuses have three hearts and blue, copper-based blood.',
        ar: 'يمتلك الأخطبوط ثلاثة قلوب ودماً أزرق غنياً بالنحاس.',
      },
    },
    {
      id: 'blue-spotted-ray',
      scientific: 'Taeniura lymma',
      image: 'assets/images/species_ribbontail_ray.svg',
      depthZone: 'seabed',
      top: '76%',
      leftEn: '49%',
      leftAr: '51%',
      delay: '0.4s',
      severity: 'near_threatened',
      name: {
        en: 'Blue-Spotted Ribbontail Ray',
        ar: 'سمكة الراي ذات البقع الزرقاء',
      },
      mobileName: { en: 'Ribbontail Ray', ar: 'الراي ذات البقع الزرقاء' },
      status: { en: 'Near Threatened', ar: 'قريبة من التهديد' },
      description: {
        en: 'A graceful bottom-dwelling ray marked with vivid electric-blue spots across a golden-olive disc.',
        ar: 'سمكة قاعية رشيقة تنساب فوق الرمال، وتزدان ببقع زرقاء كهربائية لامعة على جسمها الذهبي.',
      },
      habitat: {
        en: 'Sandy seabeds adjacent to coral reefs and shallow lagoons.',
        ar: 'القيعان الرملية المجاورة للشعاب المرجانية والبحيرات الضحلة.',
      },
      diet: {
        en: 'Mollusks, worms, shrimp, and small crabs uncovered in the sand.',
        ar: 'الرخويات والديدان والروبيان المدفونة في الرمال.',
      },
      conservation: {
        en: 'Near threatened due to coastal pressure; relies on intact reef-sand corridors.',
        ar: 'قريبة من التهديد وتعتمد على سلامة الممرات الرملية والمرجانية.',
      },
      fact: {
        en: 'It uses electroreceptors around its mouth to detect prey buried beneath the sand.',
        ar: 'تستخدم مستقبلات كهربائية حول فمها لاكتشاف الفرائس المختبئة تحت الرمل.',
      },
    },
    {
      id: 'arabian-carpet-shark',
      scientific: 'Chiloscyllium arabicum',
      image: 'assets/images/species_carpet_shark.svg',
      depthZone: 'seabed',
      mobileFeatured: true,
      top: '75%',
      leftEn: '79%',
      leftAr: '21%',
      delay: '2.5s',
      severity: 'near_threatened',
      name: { en: 'Arabian Carpet Shark', ar: 'قرش السجاد العربي' },
      status: { en: 'Near Threatened', ar: 'قريب من التهديد' },
      description: {
        en: 'A gentle, nocturnal bamboo shark native to the Arabian Gulf, often resting quietly beneath coral ledges by day.',
        ar: 'قرش ليلي مسالم متوطن في الخليج العربي، يستريح بهدوء تحت الحواف المرجانية خلال النهار.',
      },
      habitat: {
        en: 'Shallow coral reefs, rocky bottoms, and seagrass flats.',
        ar: 'الشعاب المرجانية الضحلة والقيعان الصخرية ومسطحات الأعشاب.',
      },
      diet: {
        en: 'Small benthic crustaceans, mollusks, and reef fish.',
        ar: 'القشريات القاعية والرخويات والأسماك الصغيرة.',
      },
      conservation: {
        en: 'Near threatened regionally; studied closely to protect Gulf shark diversity.',
        ar: 'قريب من التهديد إقليمياً ويخضع لدراسات حماية التنوع السمكي في الخليج.',
      },
      fact: {
        en: 'Unlike fast-swimming sharks, it can pump water over its gills while resting completely still.',
        ar: 'يمكنه ضخ الماء عبر خياشيمه أثناء سكونه التام على القاع دون الحاجة للسباحة.',
      },
    },
  ];

  const LAB_STORIES = [
    {
      code: '01',
      title: {
        en: 'Heat-Resilient Coral Propagation',
        ar: 'إكثار الشعاب المرجانية المقاومة للحرارة',
      },
      summary: {
        en: 'Researchers cultivate thermally tolerant coral fragments in coastal nurseries before transplanting them to degraded reef slopes.',
        ar: 'يعمل الباحثون على تنمية شظايا مرجان تتحمل الحرارة المرتفعة في مشاتل ساحلية قبل إعادة زراعتها.',
      },
      metric: {
        en: '84% Nursery Survival',
        ar: '84% نسبة بقاء في المشاتل',
      },
    },
    {
      code: '02',
      title: {
        en: 'Sea Turtle Satellite Telemetry',
        ar: 'التتبع الفضائي للسلاحف البحرية',
      },
      summary: {
        en: 'Satellite tags map foraging corridors between offshore coral islands and coastal seagrass meadows across the UAE.',
        ar: 'ترسم أجهزة التتبع الفضائي مسارات التغذية والهجرة بين الجزر المرجانية ومروج الأعشاب البحرية.',
      },
      metric: {
        en: '400+ km Migratory Tracking',
        ar: 'تتبع لمسافات تتجاوز 400 كم',
      },
    },
    {
      code: '03',
      title: {
        en: 'Coastal Carbon & Seagrass Monitoring',
        ar: 'رصد الكربون الساحلي والأعشاب البحرية',
      },
      summary: {
        en: 'Multi-depth ocean sensors track dissolved oxygen, salinity, and plankton biodiversity across mangrove lagoons.',
        ar: 'تراقب أجهزة الاستشعار الأكسجين المذاب والملوحة وتنوع العوالق في بحيرات القرم.',
      },
      metric: {
        en: 'Continuous Multi-Depth Telemetry',
        ar: 'رصد مستمر متعدد الأعماق',
      },
    },
  ];

  const CORAL_CHAPTERS = [
    {
      stage: '01',
      title: { en: 'The Living Partnership', ar: 'الشراكة الحية' },
      description: {
        en: 'Coral polyps shelter microscopic algae inside their tissues, receiving up to 90% of their daily energy from sunlight.',
        ar: 'تأوي السليلات المرجانية طحالب مجهرية داخل أنسجتها وتستمد منها نحو 90% من طاقتها اليومية.',
      },
    },
    {
      stage: '02',
      title: { en: 'Survivors of Extreme Seas', ar: 'صمود في البحار الدافئة' },
      description: {
        en: 'UAE reefs thrive at summer temperatures exceeding 34°C, offering vital genetic clues for global reef resilience.',
        ar: 'تزدهر شعاب الإمارات رغم تجاوز حرارة الصيف 34 درجة مئوية، مما يجعلها نموذجاً علمياً عالمياً.',
      },
    },
    {
      stage: '03',
      title: { en: 'Sanctuary for 25% of Marine Life', ar: 'ملاذ لربع الحياة البحرية' },
      description: {
        en: 'Coral reefs cover less than 1% of the ocean floor yet sustain roughly one-quarter of all marine species.',
        ar: 'تغطي الشعاب أقل من 1% من قاع المحيطات لكنها تدعم نحو ربع الكائنات البحرية.',
      },
    },
  ];

  globalScope.SMSRC_DATA = {
    config: SMSRC_CONFIG,
    translations: UI_TRANSLATIONS,
    species: SPECIES_DATA,
    labStories: LAB_STORIES,
    coralChapters: CORAL_CHAPTERS,
  };
})(window);
