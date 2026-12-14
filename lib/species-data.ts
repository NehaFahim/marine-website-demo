export type Locale = 'en' | 'ar';

export type ConservationSeverity =
  | 'critically_endangered'
  | 'endangered'
  | 'vulnerable'
  | 'near_threatened'
  | 'least_concern';

export type DepthZoneId = 'upper' | 'mid' | 'seabed';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface SpeciesRecord {
  id: string;
  scientific: string;
  image: string;
  depthZone: DepthZoneId;
  mobileFeatured?: boolean;
  top: string;
  leftEn: string;
  leftAr: string;
  delay: string;
  severity: ConservationSeverity;
  name: LocalizedText;
  mobileName?: LocalizedText;
  status: LocalizedText;
  description: LocalizedText;
  habitat: LocalizedText;
  diet: LocalizedText;
  conservation: LocalizedText;
  fact: LocalizedText;
}

export const EXHIBITION_IMAGES = {
  homepageBg: '/assets/images/homepage_underwater_bg.jpg',
  portalBiodiversity: '/assets/images/portal_biodiversity_turtle.jpg',
  portalLab: '/assets/images/portal_lab.jpg',
  portalCoral: '/assets/images/portal_coral.jpg',
  aquariumPanorama: '/assets/images/aquarium_reef_panorama.jpg',
};

export const DEPTH_ZONES: {
  id: DepthZoneId;
  label: LocalizedText;
  accentClass: string;
}[] = [
  {
    id: 'upper',
    label: { en: '0–10m Sunlit Reef', ar: '0–10م شعاب مضيئة' },
    accentClass: 'text-primary',
  },
  {
    id: 'mid',
    label: { en: '10–25m Coral Slope', ar: '10–25م منحدر مرجاني' },
    accentClass: 'text-secondary',
  },
  {
    id: 'seabed',
    label: { en: '25m+ Sandy Seabed', ar: '25م+ قاع رملي' },
    accentClass: 'text-tertiary',
  },
];

export const SPECIES_DATA: SpeciesRecord[] = [
  {
    id: 'green-sea-turtle',
    scientific: 'Chelonia mydas',
    image: '/assets/images/portal_biodiversity_turtle.jpg',
    depthZone: 'upper',
    top: '22%',
    leftEn: '16%',
    leftAr: '84%',
    delay: '0s',
    severity: 'endangered',
    name: {
      en: 'Green Sea Turtle',
      ar: 'السلحفاة البحرية الخضراء',
    },
    status: {
      en: 'Endangered',
      ar: 'مهددة بالانقراض',
    },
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
    image: '/assets/images/species_arabian_angelfish.jpg',
    depthZone: 'upper',
    mobileFeatured: true,
    top: '20%',
    leftEn: '48%',
    leftAr: '52%',
    delay: '1.1s',
    severity: 'least_concern',
    name: {
      en: 'Arabian Angelfish',
      ar: 'سمكة الملاك العربية',
    },
    status: {
      en: 'Least Concern',
      ar: 'غير مهددة',
    },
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
    image: '/assets/images/species_hawksbill_turtle.svg',
    depthZone: 'upper',
    top: '24%',
    leftEn: '80%',
    leftAr: '20%',
    delay: '2.2s',
    severity: 'critically_endangered',
    name: {
      en: 'Hawksbill Sea Turtle',
      ar: 'سلحفاة منقار الصقر',
    },
    mobileName: {
      en: 'Hawksbill Turtle',
      ar: 'منقار الصقر',
    },
    status: {
      en: 'Critically Endangered',
      ar: 'مهددة بشدة بالانقراض',
    },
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
    image: '/assets/images/species_clownfish.svg',
    depthZone: 'mid',
    top: '49%',
    leftEn: '26%',
    leftAr: '74%',
    delay: '0.7s',
    severity: 'least_concern',
    name: {
      en: 'Clownfish',
      ar: 'سمكة المهرج',
    },
    status: {
      en: 'Least Concern',
      ar: 'غير مهددة',
    },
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
    image: '/assets/images/species_seahorse.svg',
    depthZone: 'mid',
    top: '46%',
    leftEn: '56%',
    leftAr: '44%',
    delay: '1.8s',
    severity: 'vulnerable',
    name: {
      en: 'Seahorse',
      ar: 'فرس البحر',
    },
    status: {
      en: 'Vulnerable',
      ar: 'معرضة للخطر',
    },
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
    image: '/assets/images/species_lionfish.svg',
    depthZone: 'mid',
    mobileFeatured: true,
    top: '50%',
    leftEn: '84%',
    leftAr: '16%',
    delay: '2.9s',
    severity: 'least_concern',
    name: {
      en: 'Lionfish',
      ar: 'سمكة الأسد',
    },
    status: {
      en: 'Least Concern',
      ar: 'غير مهددة',
    },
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
    image: '/assets/images/species_octopus.svg',
    depthZone: 'seabed',
    top: '74%',
    leftEn: '18%',
    leftAr: '82%',
    delay: '1.4s',
    severity: 'least_concern',
    name: {
      en: 'Common Octopus',
      ar: 'الأخطبوط الشائع',
    },
    status: {
      en: 'Least Concern',
      ar: 'غير مهددة',
    },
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
    image: '/assets/images/species_ribbontail_ray.svg',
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
    mobileName: {
      en: 'Ribbontail Ray',
      ar: 'الراي ذات البقع الزرقاء',
    },
    status: {
      en: 'Near Threatened',
      ar: 'قريبة من التهديد',
    },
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
    image: '/assets/images/species_carpet_shark.svg',
    depthZone: 'seabed',
    mobileFeatured: true,
    top: '75%',
    leftEn: '79%',
    leftAr: '21%',
    delay: '2.5s',
    severity: 'near_threatened',
    name: {
      en: 'Arabian Carpet Shark',
      ar: 'قرش السجاد العربي',
    },
    status: {
      en: 'Near Threatened',
      ar: 'قريب من التهديد',
    },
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

export interface LabStory {
  id: string;
  code: string;
  title: LocalizedText;
  department: LocalizedText;
  summary: LocalizedText;
  finding: LocalizedText;
}

export const LAB_STORIES: LabStory[] = [
  {
    id: 'coral-nursery',
    code: '01',
    title: {
      en: 'Heat-Resilient Coral Propagation',
      ar: 'إكثار الشعاب المرجانية المقاومة للحرارة',
    },
    department: {
      en: 'Coral Ecology Lab · Khorfakkan',
      ar: 'مختبر بيئة المرجان · خورفكان',
    },
    summary: {
      en: 'Researchers cultivate thermally tolerant Acropora and Porites coral fragments in coastal nurseries before transplanting them to degraded reef slopes.',
      ar: 'يعمل الباحثون على تنمية شظايا مرجان تتحمل درجات الحرارة المرتفعة في مشاتل ساحلية قبل إعادة زراعتها في المنحدرات المرجانية.',
    },
    finding: {
      en: 'Over 84% nursery survival observed across summer thermal peaks.',
      ar: 'تم رصد نسبة بقاء تتجاوز 84% خلال ذروة حرارة الصيف.',
    },
  },
  {
    id: 'turtle-telemetry',
    code: '02',
    title: {
      en: 'Sea Turtle Satellite Telemetry',
      ar: 'التتبع الفضائي للسلاحف البحرية',
    },
    department: {
      en: 'Marine Megafauna Unit · Sir Bu Nair',
      ar: 'وحدة الكائنات البحرية الكبرى · صير بونعير',
    },
    summary: {
      en: 'Hydrodynamic satellite tags map foraging corridors between offshore coral islands and coastal seagrass meadows along the Arabian Gulf and Sea of Oman.',
      ar: 'ترسم أجهزة التتبع الفضائي مسارات التغذية والهجرة بين الجزر المرجانية ومروج الأعشاب البحرية على امتداد الخليج وبحر عُمان.',
    },
    finding: {
      en: 'Tracks reveal seasonal nesting fidelity spanning 400+ km.',
      ar: 'تُظهر المسارات التزاماً موسمياً بمواقع التعشيش عبر مسافات تتجاوز 400 كم.',
    },
  },
  {
    id: 'water-chemistry',
    code: '03',
    title: {
      en: 'Coastal Carbon & Seagrass Monitoring',
      ar: 'رصد الكربون الساحلي والأعشاب البحرية',
    },
    department: {
      en: 'Oceanography & Plankton Lab · Sharjah',
      ar: 'مختبر علوم المحيطات والعوالق · الشارقة',
    },
    summary: {
      en: 'Continuous multi-depth sensors track dissolved oxygen, salinity, and plankton biodiversity across mangrove lagoons and reef slopes.',
      ar: 'تراقب أجهزة الاستشعار متعددة الأعماق الأكسجين المذاب والملوحة وتنوع العوالق في بحيرات القرم والشعاب.',
    },
    finding: {
      en: 'Healthy seagrass beds sequester carbon up to 35× faster than land forests.',
      ar: 'تحتجز مروج الأعشاب البحرية السليمة الكربون بسرعة تفوق الغابات البرية.',
    },
  },
];

export interface CoralChapter {
  id: string;
  stage: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  metric: LocalizedText;
}

export const CORAL_CHAPTERS: CoralChapter[] = [
  {
    id: 'symbiosis',
    stage: '01',
    title: {
      en: 'The Living Partnership',
      ar: 'الشراكة الحية',
    },
    subtitle: {
      en: 'Coral Polyps & Zooxanthellae',
      ar: 'السليلات المرجانية والطحالب التكافلية',
    },
    description: {
      en: 'Tiny coral polyps shelter microscopic photosynthetic algae inside their tissues. In return, the algae supply up to 90% of the energy corals need to build limestone skeletons.',
      ar: 'تأوي السليلات المرجانية الدقيقة طحالب مجهرية داخل أنسجتها، وفي المقابل تزودها الطحالب بنحو 90% من الطاقة اللازمة لبناء الهياكل الجيرية.',
    },
    metric: {
      en: '90% Solar-Driven Reef Energy',
      ar: '90% طاقة ضوئية تغذي الشعاب',
    },
  },
  {
    id: 'gulf-adaptation',
    stage: '02',
    title: {
      en: 'Survivors of Extreme Seas',
      ar: 'صمود في البحار الدافئة',
    },
    subtitle: {
      en: 'Arabian Gulf Thermal Tolerance',
      ar: 'التكيف الحراري في الخليج العربي',
    },
    description: {
      en: 'Coral reefs in UAE waters thrive at summer temperatures exceeding 34°C—conditions that bleach reefs elsewhere—making them invaluable models for global ocean science.',
      ar: 'تزدهر الشعاب المرجانية في مياه الإمارات رغم تجاوز الحرارة 34 درجة مئوية صيفاً، مما يجعلها نموذجاً علمياً عالمياً لدراسة التكيف.',
    },
    metric: {
      en: '34°C+ Natural Summer Resilience',
      ar: 'تحمّل طبيعي يتجاوز 34° مئوية',
    },
  },
  {
    id: 'reef-biodiversity',
    stage: '03',
    title: {
      en: 'Sanctuary for 25% of Marine Life',
      ar: 'ملاذ لربع الحياة البحرية',
    },
    subtitle: {
      en: 'Three-Dimensional Reef Architecture',
      ar: 'بنية مرجانية ثلاثية الأبعاد',
    },
    description: {
      en: 'Though reefs cover less than 1% of the ocean floor, their intricate crevices shelter juvenile fish, sea turtles, rays, and invertebrates across Sharjah coastal waters.',
      ar: 'رغم أن الشعاب تغطي أقل من 1% من قاع المحيطات، إلا أن تجاويفها تحتضن الأسماك والسلاحف واللافقاريات في سواحل الشارقة.',
    },
    metric: {
      en: '25% of All Marine Species Supported',
      ar: 'تدعم 25% من الكائنات البحرية',
    },
  },
];
