// باقي دول قارة آسيا بالكامل (شرق آسيا، جنوب شرق آسيا، جنوب آسيا، آسيا الوسطى، القوقاز)
window.DALILI_ASIA = [
  {
    id: 'azerbaijan', name: 'أذربيجان', englishName: 'Azerbaijan', flag: '🇦🇿', continents: ['asia', 'europe'], capital: 'باكو',
    currency: 'المانات الأذربيجاني (AZN)', language: 'الأذربيجانية', callingCode: '+994', lat: 40.4093, lng: 49.8671, bestTime: 'أبريل – يونيو، سبتمبر – أكتوبر',
    desc: 'أرض النار والجمع الساحر بين بحر قزوين وجبال القوقاز الخضراء في قبالا وشاهداغ وحداثة باكو.',
    people: 'الأذربيجانيون لطيفون ومضيافون ومحبون للزوار العرب والعراقيين، ومطبخهم غني بالمشاوي والشاي.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }, { label: 'الشرطة', number: '102', icon: '🚓' }, { label: 'الإسعاف', number: '103', icon: '🚑' }],
    provinces: [
      {
        id: 'az-baku', name: 'باكو', isCapital: true, orderLabel: 'العاصمة', lat: 40.4093, lng: 49.8671, bestTime: 'أبريل – أكتوبر',
        desc: 'عاصمة متألقة على بحر قزوين تشتهر بأبراج اللهب والمدينة القديمة (إتشيري شهر) وشارع نظامي وكورنيش البوليفارد.',
        people: 'ودودون ومضيافون ومرتاحون مع السياح.',
        emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }],
        places: [
          { id: 'az-bku-flame', name: 'أبراج اللهب ومتنزه هايلاند', cat: 'landmarks', lat: 40.3596, lng: 49.8270, rating: 4.9, address: 'وسط باكو', openHours: '24 ساعة', desc: 'أشهر معالم باكو الحديثة بإطلالة بانورامية على الخليج والمدينة.', tips: 'رائعة ليلاً مع عروض الإضاءة.' },
          { id: 'az-bku-nizami', name: 'شارع نظامي والمدينة القديمة', cat: 'markets', lat: 40.3712, lng: 49.8407, rating: 4.8, address: 'قلب باكو', openHours: '10:00 ص – 11:00 م', desc: 'أجمل شوارع المشاة والتسوق والمطاعم والمقاهي في باكو.', tips: 'جرب البقلاوة والشاي الأذري.' }
        ]
      },
      {
        id: 'az-gabala', name: 'قبالا وشاهداغ', orderLabel: 'شمال أذربيجان', lat: 40.9814, lng: 47.8458, bestTime: 'صيفاً للخضرة، شتاءً للثلوج',
        desc: 'جنة جبلية بها تلفريك توفانداغ وبحيرة نوهور وشلالات السبع جميلات.',
        people: 'أهل القرى الجبلية بسطاء وكرام للغاية.',
        emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }],
        places: [
          { id: 'az-gab-lake', name: 'بحيرة نوهور وتلفريك توفانداغ', cat: 'resorts', lat: 40.9465, lng: 47.8780, rating: 4.9, address: 'قبالا', openHours: '09:00 ص – 06:00 م', desc: 'بحيرة هادئة محاطة بالغابات والجبال مع قوارب ومطاعم.', tips: 'من أجمل أماكن التصوير في القوقاز.' }
        ]
      }
    ]
  },
  {
    id: 'georgia', name: 'جورجيا', englishName: 'Georgia', flag: '🇬🇪', continents: ['asia', 'europe'], capital: 'تبليسي',
    currency: 'اللاري الجورجي (GEL)', language: 'الجورجية', callingCode: '+995', lat: 41.7151, lng: 44.8271, bestTime: 'مايو – أكتوبر',
    desc: 'عروس القوقاز الخضراء بجبال كازبيجي وشاطئ باتومي وبلدة تبليسي القديمة الساحرة وحماماتها الكبريتية.',
    people: 'الجورجيون يقدّرون الضيف ويعتبرونه نعمة، ومطبخهم شهير بالخاشابوري والخنكالي.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }],
    provinces: [
      {
        id: 'ge-tbilisi', name: 'تبليسي', isCapital: true, orderLabel: 'العاصمة', lat: 41.7151, lng: 44.8271, bestTime: 'مايو – أكتوبر',
        desc: 'مدينة تاريخية على نهر كورا تشتهر بجسر السلام وقلعة ناريكالا والتلفريك.',
        people: 'مضيافون ومحبون للموسيقى والفن.',
        emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }],
        places: [
          { id: 'ge-tbs-narikala', name: 'قلعة ناريكالا وجسر السلام', cat: 'landmarks', lat: 41.6879, lng: 44.8087, rating: 4.9, address: 'تبليسي القديمة', openHours: '24 ساعة', desc: 'إطلالة بانورامية رائعة على المدينة القديمة ونهر كورا عبر التلفريك.', tips: 'مذهلة وقت الغروب.' }
        ]
      },
      {
        id: 'ge-batumi', name: 'باتومي (البحر الأسود)', orderLabel: 'غرب / شمال غرب جورجيا', lat: 41.6168, lng: 41.6367, bestTime: 'يونيو – سبتمبر',
        desc: 'مدينة ساحلية عصرية على البحر الأسود بحديقتها النباتية الضخمة وبوليفاردها الساحر.',
        people: 'ودودون ومعتادون على السياحة الصيفية.',
        emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }],
        places: [
          { id: 'ge-btm-blvd', name: 'بوليفارد باتومي والحديقة النباتية', cat: 'parks', lat: 41.6512, lng: 41.6352, rating: 4.8, address: 'ساحل باتومي', openHours: '24 ساعة', desc: 'ممشى أخضر ساحر على ساحل البحر الأسود.', tips: 'مثالي لركوب الدراجات وقت الغروب.' }
        ]
      }
    ]
  },
  {
    id: 'armenia', name: 'أرمينيا', englishName: 'Armenia', flag: '🇦🇲', continents: ['asia', 'europe'], capital: 'يريفان',
    currency: 'الدرام الأرميني (AMD)', language: 'الأرمنية', callingCode: '+374', lat: 40.1792, lng: 44.4991, bestTime: 'أبريل – أكتوبر',
    desc: 'المدينة الوردية يريفان وبحيرة سيفان وجبال تسغكادزور الخضراء.',
    people: 'الشعب الأرمني لطيف ومضياف وقريب ثقافياً من شعوب الشرق الأوسط.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '911', icon: '🆘' }],
    provinces: [{
      id: 'am-yerevan', name: 'يريفان', isCapital: true, orderLabel: 'العاصمة', lat: 40.1792, lng: 44.4991, bestTime: 'مايو – أكتوبر',
      desc: 'عاصمة أنيقة بميدان الجمهورية وسلالم كاسكيد الضخمة المطلة على جبل أرارات.',
      people: 'ودودون ومثقفون ويحبون المقاهي.',
      emergencies: [{ label: 'الطوارئ', number: '911', icon: '🆘' }],
      places: [{ id: 'am-cascade', name: 'مجمع كاسكيد وساحة الجمهورية', cat: 'landmarks', lat: 40.1912, lng: 44.5156, rating: 4.8, address: 'وسط يريفان', openHours: '24 ساعة', desc: 'معلم معماري وحدائق ومنحوتات فنية مع نوافير راقصة ليلاً.', tips: 'رائع عند الغروب.' }]
    }]
  },
  {
    id: 'malaysia', name: 'ماليزيا', englishName: 'Malaysia', flag: '🇲🇾', continents: ['asia'], capital: 'كوالالمبور',
    currency: 'الرينغت الماليزي (MYR)', language: 'الملايوية (والإنجليزية)', callingCode: '+60', lat: 3.1390, lng: 101.6869, bestTime: 'طوال العام',
    desc: 'جنة آسيا الحقيقية للعوائل العربية، تشتهر بأبراج بتروناس وجزيرة لنكاوي وبينانغ ومرتفعات جنتنج وكاميرون والأسواق والغابات الاستوائية.',
    people: 'الماليزيون شعب ودود ومبتسم ومحترم للغاية، والتنوع بين الملايو والصينيين والهنود يجعل المطبخ والضيافة استثنائية والحلال متوفر بكل مكان.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '999', icon: '🆘' }],
    provinces: [
      {
        id: 'my-kl', name: 'كوالالمبور', isCapital: true, orderLabel: 'العاصمة', lat: 3.1390, lng: 101.6869, bestTime: 'طوال العام',
        desc: 'عاصمة ناطحات السحاب والغابات الاستوائية وأفخم المولات والأكل الحلال.',
        people: 'لطفاء ومنفتحون ومتعددون ثقافياً.',
        emergencies: [{ label: 'الطوارئ', number: '999', icon: '🆘' }],
        places: [
          { id: 'my-kl-twins', name: 'برجا بتروناس التوأم وحديقة KLCC', cat: 'landmarks', lat: 3.1579, lng: 101.7116, rating: 5.0, address: 'وسط كوالالمبور', openHours: '09:00 ص – 09:00 م', desc: 'أشهر برجان توأمان في العالم مع نافورة راقصة وحديقة استوائية ومول سوريا.', tips: 'احجز تذكرة الجسر المعلق مسبقاً.' },
          { id: 'my-kl-batu', name: 'كهوف باتو', cat: 'landmarks', lat: 3.2379, lng: 101.6840, rating: 4.7, address: 'شمال كوالالمبور', openHours: '07:00 ص – 09:00 م', desc: 'كهوف جيرية ضخمة بدرج ملون مدهش وسط الغابة.', tips: 'انتبه من القرود الفضولية.' }
        ]
      },
      {
        id: 'my-langkawi', name: 'لنكاوي', orderLabel: 'شمال ماليزيا', lat: 6.3500, lng: 99.8000, bestTime: 'ديسمبر – أبريل',
        desc: 'جزيرة استوائية ساحرة بالجسر المعلق فوق الغيوم والشواطئ الفيروزية والشلالات.',
        people: 'هادئون وبسطاء ومضيافون.',
        emergencies: [{ label: 'الطوارئ', number: '999', icon: '🆘' }],
        places: [{ id: 'my-lgk-skybridge', name: 'جسر لنكاوي السماوي والتلفريك', cat: 'resorts', lat: 6.3863, lng: 99.6626, rating: 4.9, address: 'جبل مات سينكانغ', openHours: '09:30 ص – 06:00 م', desc: 'إطلالة استوائية خيالية على البحر والجزر المحيطة.', tips: 'تأكد من صفاء الطقس قبل الصعود.' }]
      }
    ]
  },
  {
    id: 'indonesia', name: 'إندونيسيا', englishName: 'Indonesia', flag: '🇮🇩', continents: ['asia'], capital: 'جاكرتا',
    currency: 'الروبية الإندونيسية (IDR)', language: 'الإندونيسية', callingCode: '+62', lat: -6.2088, lng: 106.8456, bestTime: 'مايو – أكتوبر',
    desc: 'أكبر أرخبيل في العالم، يشتهر بجزيرة بالي الساحرة وبونشاك (الجبل الأخضر) والشلالات ومدرجات الأرز والشواطئ.',
    people: 'الإندونيسيون من ألطف وأبشع الشعوب ابتسامةً وتواضعاً وحسن ضيافة.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }, { label: 'الشرطة', number: '110', icon: '🚓' }, { label: 'الإسعاف', number: '118', icon: '🚑' }],
    provinces: [
      {
        id: 'id-jakarta', name: 'جاكرتا', isCapital: true, orderLabel: 'العاصمة', lat: -6.2088, lng: 106.8456, bestTime: 'مايو – سبتمبر',
        desc: 'عاصمة نابضة ومولات ضخمة وحدائق ترفيهية كأنشول وقريبة من مرتفعات بونشاك الخضراء.',
        people: 'ودودون ومضيافون للغاية.',
        emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }],
        places: [{ id: 'id-jkt-puncak', name: 'مرتفعات بونشاك (الجبل الأخضر)', cat: 'resorts', lat: -6.7024, lng: 106.9956, rating: 4.8, address: 'بوجور، قرب جاكرتا', openHours: 'مفتوح 24 ساعة', desc: 'مزارع شاي وشلالات وفلل فاخرة وسط الضباب والخضرة.', tips: 'وجهة العرب الأولى في إندونيسيا.' }]
      },
      {
        id: 'id-bali', name: 'بالي', orderLabel: 'جنوب شرق إندونيسيا', lat: -8.3405, lng: 115.0920, bestTime: 'أبريل – أكتوبر',
        desc: 'جزيرة الأحلام بشلالاتها ومدرجات الأرز في أوبود ومنتجعاتها الفاخرة.',
        people: 'هادئون ولطفاء ومبدعون في الفنون والخدمة السياحية.',
        emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }],
        places: [{ id: 'id-bali-ubud', name: 'مدرجات أرز تيجالالانج (أوبود)', cat: 'waterfalls', lat: -8.4312, lng: 115.2793, rating: 4.9, address: 'أوبود، بالي', openHours: '07:00 ص – 06:00 م', desc: 'أروع مشهد طبيعي لمدرجات الأرز الاستوائية والأراجيح المعلقة.', tips: 'اذهب صباحاً لتجنب الزحام.' }]
      }
    ]
  },
  {
    id: 'thailand', name: 'تايلاند', englishName: 'Thailand', flag: '🇹🇭', continents: ['asia'], capital: 'بانكوك',
    currency: 'البات التايلاندي (THB)', language: 'التايلاندية', callingCode: '+66', lat: 13.7563, lng: 100.5018, bestTime: 'نوفمبر – فبراير',
    desc: 'أرض الابتسامات، تشتهر بشواطئ بوكيت وكرابي وباتايّا وأسواق بانكوك العائمة ومولاتها الفخمة وطبيعة شيانغ ماي.',
    people: 'التايلانديون شعب مبتسم وهادئ ومضياف للغاية.',
    emergencies: [{ label: 'الشرطة', number: '191', icon: '🚓' }, { label: 'الإسعاف', number: '1669', icon: '🚑' }, { label: 'شرطة السياحة', number: '1155', icon: '🛡️' }],
    provinces: [
      {
        id: 'th-bangkok', name: 'بانكوك', isCapital: true, orderLabel: 'العاصمة', lat: 13.7563, lng: 100.5018, bestTime: 'نوفمبر – فبراير',
        desc: 'مدينة الأسواق الليلية والقصور الفاخرة والمولات العملاقة مثل أيكون سيام وسيام باراغون.',
        people: 'ودودون ومعتادون على السياح.',
        emergencies: [{ label: 'شرطة السياحة', number: '1155', icon: '🛡️' }],
        places: [{ id: 'th-bkk-iconsiam', name: 'مول أيكون سيام ونهر تشاو فرايا', cat: 'malls', lat: 13.7267, lng: 100.5105, rating: 4.9, address: 'بانكوك', openHours: '10:00 ص – 10:00 م', desc: 'أفخم مولات بانكوك مع سوق عائم داخلي وعروض نوافير.', tips: 'استقل القارب المجاني للوصول إليه.' }]
      },
      {
        id: 'th-phuket', name: 'بوكيت', orderLabel: 'جنوب تايلاند', lat: 7.8804, lng: 98.3923, bestTime: 'نوفمبر – أبريل',
        desc: 'لؤلؤة بحر أندامان بجزرها الفيروزية (في في وجيمس بوند) ومنتجعاتها.',
        people: 'مرحبون ومضيافون.',
        emergencies: [{ label: 'شرطة السياحة', number: '1155', icon: '🛡️' }],
        places: [{ id: 'th-hkt-phiphi', name: 'جزر في في وشاطئ باتونج', cat: 'resorts', lat: 7.7407, lng: 98.7784, rating: 4.9, address: 'جنوب شرق بوكيت', openHours: 'رحلات نهارية', desc: 'مياه كريستالية وجبال كلسية خارجة من البحر.', tips: 'احجز رحلة القارب السريع مبكراً.' }]
      }
    ]
  },
  {
    id: 'maldives', name: 'جزر المالديف', englishName: 'Maldives', flag: '🇲🇻', continents: ['asia'], capital: 'ماليه',
    currency: 'الروفية المالديفية (MVR)', language: 'الديفهي', callingCode: '+960', lat: 4.1755, lng: 73.5093, bestTime: 'نوفمبر – أبريل',
    desc: 'جنة المحيط الهندي، مئات الجزر المرجانية بمياهها الفيروزية النقية وأكواخها العائمة فوق البحر.',
    people: 'المالديفيون مسلمون مسالمون ولطفاء ومضيافون جداً.',
    emergencies: [{ label: 'الشرطة', number: '119', icon: '🚓' }, { label: 'الإسعاف', number: '102', icon: '🚑' }],
    provinces: [{
      id: 'mv-male', name: 'ماليه والجزر المرجانية', isCapital: true, orderLabel: 'العاصمة', lat: 4.1755, lng: 73.5093, bestTime: 'ديسمبر – مارس',
      desc: 'من أروع وجهات الاستجمام وشهر العسل والغوص في العالم.',
      people: 'ودودون وهادئون ومحترمون.',
      emergencies: [{ label: 'الشرطة', number: '119', icon: '🚓' }],
      places: [{ id: 'mv-reef', name: 'منتجعات جزر ماليه المرجانية', cat: 'resorts', lat: 4.1980, lng: 73.5410, rating: 5.0, address: 'أتول ماليه', openHours: '24 ساعة', desc: 'أكواخ فاخرة فوق الماء وشعاب مرجانية ساحرة.', tips: 'استمتع بالسنوركلينج والغروب.' }]
    }]
  },
  {
    id: 'japan', name: 'اليابان', englishName: 'Japan', flag: '🇯🇵', continents: ['asia'], capital: 'طوكيو',
    currency: 'الين الياباني (JPY)', language: 'اليابانية', callingCode: '+81', lat: 35.6762, lng: 139.6503, bestTime: 'مارس – مايو (الساكورا) وأكتوبر – نوفمبر',
    desc: 'كوكب اليابان الساحر حيث تلتقي التكنولوجيا المستقبلية مع الطبيعة والحدائق الهادئة وجبل فوجي وكيوتو التقليدية.',
    people: 'اليابانيون من أكثر شعوب العالم أدباً ونظاماً ونظافة واحتراماً للضيف.',
    emergencies: [{ label: 'الشرطة', number: '110', icon: '🚓' }, { label: 'الإسعاف والإطفاء', number: '119', icon: '🚑' }],
    provinces: [
      {
        id: 'jp-tokyo', name: 'طوكيو', isCapital: true, orderLabel: 'العاصمة', lat: 35.6762, lng: 139.6503, bestTime: 'مارس – مايو',
        desc: 'عاصمة المستقبل والأناقة، تضم شيبويا وشينجوكو وبرج طوكيو وحدائق أزهار الكرز.',
        people: 'هادئون ومؤدبون ومساعدون للزائرين.',
        emergencies: [{ label: 'الشرطة', number: '110', icon: '🚓' }, { label: 'الإسعاف', number: '119', icon: '🚑' }],
        places: [
          { id: 'jp-tko-shibuya', name: 'تقاطع شيبويا وبرج طوكيو سكاي تري', cat: 'landmarks', lat: 35.6595, lng: 139.7004, rating: 4.9, address: 'طوكيو', openHours: '24 ساعة', desc: 'أشهر تقاطع في العالم وسط الأضواء والمتاجر والمطاعم.', tips: 'شاهده من منصة شيبويا سكاي عند الغروب.' },
          { id: 'jp-tko-fuji', name: 'جبل فوجي وبحيرة كاواغوتشيكو', cat: 'waterfalls', lat: 35.3606, lng: 138.7274, rating: 5.0, address: 'قرب طوكيو', openHours: 'مفتوح يومياً', desc: 'رمز اليابان الأيقوني بقمته المغطاة بالثلوج فوق البحيرة.', tips: 'أجمل صورة في الصباح الصافي.' }
        ]
      }
    ]
  },
  {
    id: 'south_korea', name: 'كوريا الجنوبية', englishName: 'South Korea', flag: '🇰🇷', continents: ['asia'], capital: 'سيول',
    currency: 'الوون الكوري (KRW)', language: 'الكورية', callingCode: '+82', lat: 37.5665, lng: 126.9780, bestTime: 'أبريل – يونيو، سبتمبر – نوفمبر',
    desc: 'أرض الثقافة والجمال والتكنولوجيا، تجمع بين قصور سيول الملكية وأسواق ميونغدونغ وجزيرة جيجو الخضراء.',
    people: 'الكوريون منظمون ولطفاء ومحبون للثقافة والمقاهي الأنيقة.',
    emergencies: [{ label: 'الشرطة', number: '112', icon: '🚓' }, { label: 'الإسعاف والإطفاء', number: '119', icon: '🚑' }],
    provinces: [{
      id: 'kr-seoul', name: 'سيول', isCapital: true, orderLabel: 'العاصمة', lat: 37.5665, lng: 126.9780, bestTime: 'أبريل – يونيو',
      desc: 'عاصمة حيوية تضم برج نامسان وقصر غيونغبوكغونغ وأسواق التسوق العالمية.',
      people: 'ودودون وسريعون في المساعدة.',
      emergencies: [{ label: 'الشرطة', number: '112', icon: '🚓' }],
      places: [{ id: 'kr-sl-tower', name: 'برج N سيول وقصر غيونغبوكغونغ', cat: 'landmarks', lat: 37.5512, lng: 126.9882, rating: 4.9, address: 'وسط سيول', openHours: '10:00 ص – 11:00 م', desc: 'إطلالة بانورامية مذهلة على العاصمة سيول.', tips: 'أجمل وقت عند إضاءة المدينة ليلاً.' }]
    }]
  },
  {
    id: 'china', name: 'الصين', englishName: 'China', flag: '🇨🇳', continents: ['asia'], capital: 'بكين',
    currency: 'اليوان الصيني (CNY)', language: 'الصينية', callingCode: '+86', lat: 39.9042, lng: 116.4074, bestTime: 'أبريل – مايو، سبتمبر – أكتوبر',
    desc: 'حضارة عريقة وتطور مذهل، من سور الصين العظيم والمدينة المحرمة في بكين إلى ناطحات سحاب شنغهاي وتجارة إيوو وقوانغتشو.',
    people: 'الصينيون عمليون وودودون مع السياح والتجار، ويشتهرون بثقافة الشاي.',
    emergencies: [{ label: 'الشرطة', number: '110', icon: '🚓' }, { label: 'الإسعاف', number: '120', icon: '🚑' }, { label: 'الإطفاء', number: '119', icon: '🚒' }],
    provinces: [
      {
        id: 'cn-beijing', name: 'بكين', isCapital: true, orderLabel: 'العاصمة', lat: 39.9042, lng: 116.4074, bestTime: 'أبريل – مايو',
        desc: 'قلب التاريخ الصيني ومقر سور الصين العظيم والمدينة المحرمة.',
        people: 'لطفاء ومعتزون بتاريخهم.',
        emergencies: [{ label: 'الشرطة', number: '110', icon: '🚓' }],
        places: [{ id: 'cn-bj-wall', name: 'سور الصين العظيم', cat: 'landmarks', lat: 40.4319, lng: 116.5704, rating: 5.0, address: 'شمال بكين', openHours: '07:30 ص – 05:30 م', desc: 'إحدى عجائب الدنيا السبع الجديدة وأضخم بناء دفاعي في التاريخ.', tips: 'قسم موتيانيو أقل ازدحاماً وأكثر جمالاً.' }]
      },
      {
        id: 'cn-shanghai', name: 'شنغهاي', orderLabel: 'شرق الصين', lat: 31.2304, lng: 121.4737, bestTime: 'أكتوبر – نوفمبر',
        desc: 'أكبر مدينة اقتصادية بأبراجها المستقبلية وكورنيش البوند.',
        people: 'عصريون ومنفتحون عالمياً.',
        emergencies: [{ label: 'الشرطة', number: '110', icon: '🚓' }],
        places: [{ id: 'cn-sh-bund', name: 'كورنيش البوند وبرج شنغهاي', cat: 'landmarks', lat: 31.2400, lng: 121.4900, rating: 4.9, address: 'وسط شنغهاي', openHours: '24 ساعة', desc: 'أفق مستقبلي خيالي مضاء ليلاً على نهر هوانغبو.', tips: 'اذهب بعد الغروب للاستمتاع بعروض الأبراج.' }]
      }
    ]
  },
  {
    id: 'india', name: 'الهند', englishName: 'India', flag: '🇮🇳', continents: ['asia'], capital: 'نيودلهي',
    currency: 'الروبية الهندية (INR)', language: 'الهندية والإنجليزية', callingCode: '+91', lat: 28.6139, lng: 77.2090, bestTime: 'أكتوبر – مارس',
    desc: 'أرض الألوان والتاريخ والتوابل، تضم تاج محل في أغرا وجنة كيرلا الخضراء وكشمير ومومباي.',
    people: 'الهنود ودودون للغاية ومضيافون (الضيف عندهم كإله ضيافة) ومطبخهم شهير بالبهارات والبرياني.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }],
    provinces: [{
      id: 'in-delhi', name: 'نيودلهي وأغرا', isCapital: true, orderLabel: 'العاصمة', lat: 28.6139, lng: 77.2090, bestTime: 'نوفمبر – فبراير',
      desc: 'عاصمة التاريخ المغولي والبريطاني، قريبة من أيقونة الحب تاج محل.',
      people: 'ودودون ومضيافون للغاية.',
      emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }],
      places: [{ id: 'in-taj', name: 'تاج محل (أغرا)', cat: 'landmarks', lat: 27.1751, lng: 78.0421, rating: 5.0, address: 'أغرا، أتر برديش', openHours: '06:00 ص – 06:30 م (مغلق الجمعة)', desc: 'إحدى عجائب الدنيا السبع الجديدة وتحفة رخامية بيضاء مذهلة.', tips: 'أروع مشهد له عند شروق الشمس.' }]
    }]
  },
  {
    id: 'pakistan', name: 'باكستان', englishName: 'Pakistan', flag: '🇵🇰', continents: ['asia'], capital: 'إسلام آباد',
    currency: 'الروبية الباكستانية (PKR)', language: 'الأردية والإنجليزية', callingCode: '+92', lat: 33.6844, lng: 73.0479, bestTime: 'أكتوبر – أبريل (وهونزا صيفاً)',
    desc: 'أرض الجبال الشاهقة (وادي هونزا وسكاردو وكشمير الباكستانية) وجامع الملك فيصل الأخضر في إسلام آباد وتاريخ لاهور.',
    people: 'الباكستانيون شديدو الكرم والمحبة للعرب والعراقيين، وضيافتهم صادقة جداً.',
    emergencies: [{ label: 'الطوارئ / الشرطة', number: '15', icon: '🚓' }, { label: 'الإسعاف', number: '1122', icon: '🚑' }],
    provinces: [{
      id: 'pk-islamabad', name: 'إسلام آباد', isCapital: true, orderLabel: 'العاصمة', lat: 33.6844, lng: 73.0479, bestTime: 'أكتوبر – أبريل',
      desc: 'عاصمة خضراء منظمة عند سفوح جبال مارغالا وتضم مسجد الملك فيصل المهيب.',
      people: 'مسالمون ومهذبون ومضيافون.',
      emergencies: [{ label: 'الشرطة', number: '15', icon: '🚓' }],
      places: [{ id: 'pk-faisal', name: 'مسجد الملك فيصل', cat: 'shrines', lat: 33.7295, lng: 73.0372, rating: 4.9, address: 'إسلام آباد', openHours: 'مفتوح للصلوات', desc: 'أحد أكبر المساجد في العالم بتصميم معماري عصري على شكل خيمة بدوية.', tips: 'إطلالته على الجبال رائعة.' }]
    }]
  },
  {
    id: 'sri_lanka', name: 'سريلانكا', englishName: 'Sri Lanka', flag: '🇱🇰', continents: ['asia'], capital: 'كولومبو',
    currency: 'الروبية السريلانكية (LKR)', language: 'السنهالية والتاميلية', callingCode: '+94', lat: 6.9271, lng: 79.8612, bestTime: 'ديسمبر – أبريل',
    desc: 'لؤلؤة المحيط الهندي الخضراء بمزارع الشاي في نوراليا وشلالاتها وسفاري الفيلة وشواطئ بنتوتة.',
    people: 'لطفاء وبسطاء ومبتسمون دائماً.',
    emergencies: [{ label: 'الشرطة', number: '119', icon: '🚓' }, { label: 'الإسعاف', number: '1990', icon: '🚑' }],
    provinces: [{
      id: 'lk-colombo', name: 'كولومبو', isCapital: true, orderLabel: 'العاصمة', lat: 6.9271, lng: 79.8612, bestTime: 'يناير – مارس',
      desc: 'عاصمة ساحلية جميلة وبوابة الرحلات إلى كاندي ونوراليا.',
      people: 'ودودون وهادئون.',
      emergencies: [{ label: 'الطوارئ', number: '119', icon: '🚓' }],
      places: [{ id: 'lk-nuwara', name: 'مزارع الشاي في نوراليا', cat: 'waterfalls', lat: 6.9497, lng: 80.7891, rating: 4.9, address: 'وسط سريلانكا', openHours: 'نهاراً', desc: 'تلال خضراء لا تنتهي من مزارع الشاي والضباب والشلالات.', tips: 'جرب ركوب القطار البانورامي من كاندي إلى إيلا.' }]
    }]
  },
  {
    id: 'singapore', name: 'سنغافورة', englishName: 'Singapore', flag: '🇸🇬', continents: ['asia'], capital: 'سنغافورة',
    currency: 'الدولار السنغافوري (SGD)', language: 'الإنجليزية والملايوية والصينية', callingCode: '+65', lat: 1.3521, lng: 103.8198, bestTime: 'طوال العام',
    desc: 'المدينة الحديقة، أنظف وأحدث مدن آسيا، تضم حدائق الخليج ومارينا باي ساندز وجزيرة سنتوسا ويونيفرسال ستوديوز.',
    people: 'شعب منظم ومحترم ومتعدد الثقافات.',
    emergencies: [{ label: 'الشرطة', number: '999', icon: '🚓' }, { label: 'الإسعاف والإطفاء', number: '995', icon: '🚑' }],
    provinces: [{
      id: 'sg-city', name: 'سنغافورة', isCapital: true, orderLabel: 'العاصمة', lat: 1.3521, lng: 103.8198, bestTime: 'طوال العام',
      desc: 'أيقونة التطور والاستدامة البيئية.',
      people: 'لطفاء ومنظمون للغاية.',
      emergencies: [{ label: 'الشرطة', number: '999', icon: '🚓' }],
      places: [{ id: 'sg-gardens', name: 'حدائق الخليج (Gardens by the Bay)', cat: 'parks', lat: 1.2816, lng: 103.8636, rating: 5.0, address: 'خليج مارينا', openHours: '09:00 ص – 09:00 م', desc: 'الأشجار العملاقة المضيئة وأكبر شلال داخلي في العالم.', tips: 'احضر عرض الأضواء الليلي المجاني.' }]
    }]
  },
  {
    id: 'vietnam', name: 'فيتنام', englishName: 'Vietnam', flag: '🇻🇳', continents: ['asia'], capital: 'هانوي',
    currency: 'الدونغ الفيتنامي (VND)', language: 'الفيتنامية', callingCode: '+84', lat: 21.0285, lng: 105.8542, bestTime: 'أكتوبر – أبريل',
    desc: 'تشتهر بخليج ها لونغ الساحر وجسر الأيدي الذهبية في دا نانغ وثقافة القهوة والمأكولات اللذيذة.',
    people: 'لطفاء ومجتهدون ومبتسمون.',
    emergencies: [{ label: 'الشرطة', number: '113', icon: '🚓' }, { label: 'الإسعاف', number: '115', icon: '🚑' }],
    provinces: [{
      id: 'vn-hanoi', name: 'هانوي وخليج ها لونغ', isCapital: true, orderLabel: 'العاصمة', lat: 21.0285, lng: 105.8542, bestTime: 'نوفمبر – مارس',
      desc: 'عاصمة تاريخية جميلة وبوابة خليج ها لونغ.',
      people: 'بسطاء وودودون.',
      emergencies: [{ label: 'الشرطة', number: '113', icon: '🚓' }],
      places: [{ id: 'vn-halong', name: 'خليج ها لونغ (اليونسكو)', cat: 'waterfalls', lat: 20.9101, lng: 107.1839, rating: 4.9, address: 'شمال شرق فيتنام', openHours: 'رحلات بحرية يومية', desc: 'أكثر من 1600 جزيرة حجرية خضراء وسط مياه الزمرد.', tips: 'جرب رحلة الكروز لليلة واحدة.' }]
    }]
  },
  {
    id: 'philippines', name: 'الفلبين', englishName: 'Philippines', flag: '🇵🇭', continents: ['asia'], capital: 'مانيلا',
    currency: 'البيزو الفلبيني (PHP)', language: 'الفلبينية والإنجليزية', callingCode: '+63', lat: 14.5995, lng: 120.9842, bestTime: 'ديسمبر – مايو',
    desc: 'أكثر من 7000 جزيرة استوائية ساحرة أبرزها بوراكاي وبالاوان (إل نيدو) وسيبو.',
    people: 'الفلبينيون من أطيب وأكثر شعوب العالم بشاشة وإتقاناً للإنجليزية.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '911', icon: '🆘' }],
    provinces: [{
      id: 'ph-manila', name: 'مانيلا', isCapital: true, orderLabel: 'العاصمة', lat: 14.5995, lng: 120.9842, bestTime: 'يناير – أبريل',
      desc: 'عاصمة حيوية ومولات كبرى مثل مول أوف آسيا.',
      people: 'لطفاء ومبتسمون.',
      emergencies: [{ label: 'الطوارئ', number: '911', icon: '🆘' }],
      places: [{ id: 'ph-boracay', name: 'جزيرة بوراكاي (الشاطئ الأبيض)', cat: 'resorts', lat: 11.9674, lng: 121.9248, rating: 4.9, address: 'أكلان، الفلبين', openHours: '24 ساعة', desc: 'رمال بيضاء كالبودرة ومياه فيروزية صافية.', tips: 'أروع غروب شمس في جنوب شرق آسيا.' }]
    }]
  },
  // دول آسيا الأخرى (بيانات مركّزة وشاملة لتغطية كامل القارة)
  { id: 'kazakhstan', name: 'كازاخستان', englishName: 'Kazakhstan', flag: '🇰🇿', continents: ['asia'], capital: 'أستانا', currency: 'التينغ الكازاخي (KZT)', language: 'الكازاخية والروسية', callingCode: '+7', lat: 51.1694, lng: 71.4491, bestTime: 'مايو – سبتمبر', desc: 'قلب آسيا الوسطى بجمال بحيرات ألماتي الجبلية وبرج بايتيريك في أستانا.', people: 'شعب كريم ومضياف ومحافظ على تقاليد الضيافة المسلمة والسهوب.', emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }], provinces: [{ id: 'kz-astana', name: 'أستانا', isCapital: true, orderLabel: 'العاصمة', lat: 51.1694, lng: 71.4491, bestTime: 'يونيو – أغسطس', desc: 'عاصمة مستقبلية أنيقة.', people: 'ودودون وهادئون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'kz-baiterek', name: 'برج بايتيريك', cat: 'landmarks', lat: 51.1283, lng: 71.4305, rating: 4.7, address: 'أستانا', openHours: '10:00 ص – 09:00 م', desc: 'رمز العاصمة بإطلالة بانورامية.', tips: 'رائع عند الغروب.' }] }] },
  { id: 'uzbekistan', name: 'أوزبكستان', englishName: 'Uzbekistan', flag: '🇺🇿', continents: ['asia'], capital: 'طشقند', currency: 'السوم الأوزبكي (UZS)', language: 'الأوزبكية', callingCode: '+998', lat: 41.2995, lng: 69.2401, bestTime: 'أبريل – يونيو، سبتمبر – أكتوبر', desc: 'درة طريق الحرير ومدن سمرقند وبخارى وخيوة بقُبّاتها الفيروزية الساحرة.', people: 'كرام وودودون للغاية ومطبخهم غني بالبيلو الأوزبكي.', emergencies: [{ label: 'الشرطة', number: '102', icon: '🚓' }, { label: 'الإسعاف', number: '103', icon: '🚑' }], provinces: [{ id: 'uz-tashkent', name: 'طشقند وسمرقند', isCapital: true, orderLabel: 'العاصمة', lat: 41.2995, lng: 69.2401, bestTime: 'أبريل – يونيو', desc: 'مزيج من التراث الإسلامي العريق والعمارة السوفييتية.', people: 'مضيافون جداً.', emergencies: [{ label: 'الطوارئ', number: '102', icon: '🚓' }], places: [{ id: 'uz-registan', name: 'ساحة ريجستان (سمرقند)', cat: 'shrines', lat: 39.6548, lng: 66.9758, rating: 5.0, address: 'سمرقند', openHours: '08:00 ص – 08:00 م', desc: 'تحفة معمارية إسلامية مكسوة بالخزف الأزرق.', tips: 'لا تفوت عرض الإضاءة المسائي.' }] }] },
  { id: 'kyrgyzstan', name: 'قيرغيزستان', englishName: 'Kyrgyzstan', flag: '🇰🇬', continents: ['asia'], capital: 'بشكيك', currency: 'السوم القيرغيزي (KGS)', language: 'القيرغيزية والروسية', callingCode: '+996', lat: 42.8746, lng: 74.5698, bestTime: 'يونيو – سبتمبر', desc: 'سويسرا آسيا الوسطى بجبالها الخلابة وبحيرة إيسيك كول.', people: 'لطفاء وبسطاء وكرام.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], provinces: [{ id: 'kg-bishkek', name: 'بشكيك', isCapital: true, orderLabel: 'العاصمة', lat: 42.8746, lng: 74.5698, bestTime: 'يونيو – سبتمبر', desc: 'عاصمة خضراء قريبة من الجبال الثلجية.', people: 'مضيافون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'kg-alaarcha', name: 'متنزه علا أرتشا الوطني', cat: 'waterfalls', lat: 42.5622, lng: 74.4809, rating: 4.9, address: 'جنوب بشكيك', openHours: 'مفتوح يومياً', desc: 'أنهار جبلية وشلالات وغابات صنوبر ساحرة.', tips: 'خذ معك ملابس دافئة.' }] }] },
  { id: 'tajikistan', name: 'طاجيكستان', englishName: 'Tajikistan', flag: '🇹🇯', continents: ['asia'], capital: 'دوشنبه', currency: 'السوموني (TJS)', language: 'الطاجيكية (قريبة من الفارسية)', callingCode: '+992', lat: 38.5598, lng: 68.7870, bestTime: 'مايو – أكتوبر', desc: 'أرض جبال بامير الشاهقة والبحيرات الزرقاء الساحرة.', people: 'ودودون ومضيافون للغاية ويتحدثون لغة قريبة للفارسية.', emergencies: [{ label: 'الشرطة', number: '102', icon: '🚓' }, { label: 'الإسعاف', number: '103', icon: '🚑' }], provinces: [{ id: 'tj-dushanbe', name: 'دوشنبه', isCapital: true, orderLabel: 'العاصمة', lat: 38.5598, lng: 68.7870, bestTime: 'مايو – أكتوبر', desc: 'عاصمة هادئة محاطة بالجبال.', people: 'لطفاء جداً.', emergencies: [{ label: 'الطوارئ', number: '102', icon: '🚓' }], places: [{ id: 'tj-rudaki', name: 'حديقة رودكي ومتنزه نوروز', cat: 'parks', lat: 38.5731, lng: 68.7864, rating: 4.7, address: 'وسط دوشنبه', openHours: '24 ساعة', desc: 'حدائق ونوافير واسعة جميلة.', tips: 'ممتازة مساءً.' }] }] },
  { id: 'turkmenistan', name: 'تركمانستان', englishName: 'Turkmenistan', flag: '🇹🇲', continents: ['asia'], capital: 'عشق آباد', currency: 'المانات التركماني (TMT)', language: 'التركمانية', callingCode: '+993', lat: 37.9601, lng: 58.3261, bestTime: 'أبريل – مايو، سبتمبر – أكتوبر', desc: 'مدينة الرخام الأبيض وحفرة دارفازا الغازية المشتعلة.', people: 'مضيافون ومحافظون على تقاليدهم.', emergencies: [{ label: 'الشرطة', number: '02', icon: '🚓' }, { label: 'الإسعاف', number: '03', icon: '🚑' }], provinces: [{ id: 'tm-ashgabat', name: 'عشق آباد', isCapital: true, orderLabel: 'العاصمة', lat: 37.9601, lng: 58.3261, bestTime: 'الربيع والخريف', desc: 'عاصمة فاخرة مبنية بالرخام الأبيض.', people: 'محترمون وهادئون.', emergencies: [{ label: 'الشرطة', number: '02', icon: '🚓' }], places: [{ id: 'tm-darvaza', name: 'حفرة دارفازا (بوابة الصحراء)', cat: 'landmarks', lat: 40.2526, lng: 58.4397, rating: 4.8, address: 'صحراء قره قوم', openHours: '24 ساعة', desc: 'ظاهرة طبيعية مدهشة وسط الصحراء.', tips: 'منظرها ليلاً استثنائي.' }] }] },
  { id: 'afghanistan', name: 'أفغانستان', englishName: 'Afghanistan', flag: '🇦🇫', continents: ['asia'], capital: 'كابل', currency: 'الأفغاني (AFN)', language: 'البشتو والدارية', callingCode: '+93', lat: 34.5553, lng: 69.2075, bestTime: 'أبريل – يونيو، سبتمبر – أكتوبر', desc: 'بلاد الجبال الشامخة وبحيرات بند أمير الفيروزية ومئذنة جام الأثرية.', people: 'يُعرف الأفغان بالشهامة وكرم الضيافة البدوي الأصيل.', emergencies: [{ label: 'الشرطة', number: '119', icon: '🚓' }, { label: 'الإسعاف', number: '112', icon: '🚑' }], provinces: [{ id: 'af-kabul', name: 'كابل وباميان', isCapital: true, orderLabel: 'العاصمة', lat: 34.5553, lng: 69.2075, bestTime: 'الربيع والخريف', desc: 'تاريخ عريق ومطبخ مشهور بالرز البخاري (قابلي بولاو).', people: 'كرام جداً.', emergencies: [{ label: 'الشرطة', number: '119', icon: '🚓' }], places: [{ id: 'af-bandamir', name: 'بحيرات بند أمير', cat: 'waterfalls', lat: 34.8400, lng: 67.2300, rating: 4.9, address: 'باميان', openHours: 'نهاراً', desc: 'سلسلة بحيرات فيروزية زرقاء ساحرة وسط الجبال.', tips: 'أجمل منتزه طبيعي بأفغانستان.' }] }] },
  { id: 'nepal', name: 'نيبال', englishName: 'Nepal', flag: '🇳🇵', continents: ['asia'], capital: 'كاتماندو', currency: 'الروبية النيبالية (NPR)', language: 'النيبالية', callingCode: '+977', lat: 27.7172, lng: 85.3240, bestTime: 'أكتوبر – نوفمبر، مارس – مايو', desc: 'سقف العالم وموطن قمة إفرست وبحيرة بوخارا الساحرة.', people: 'مسالمون ومبتسمون ومضيافون للغاية.', emergencies: [{ label: 'الشرطة', number: '100', icon: '🚓' }, { label: 'الإسعاف', number: '102', icon: '🚑' }], provinces: [{ id: 'np-kathmandu', name: 'كاتماندو وبوخارا', isCapital: true, orderLabel: 'العاصمة', lat: 27.7172, lng: 85.3240, bestTime: 'أكتوبر – نوفمبر', desc: 'جبال الهيمالايا والمعالم الثقافية والهدوء.', people: 'لطفاء جداً.', emergencies: [{ label: 'الشرطة', number: '100', icon: '🚓' }], places: [{ id: 'np-pokhara', name: 'بحيرة فيوا (بوخارا)', cat: 'waterfalls', lat: 28.2096, lng: 83.9596, rating: 4.9, address: 'بوخارا', openHours: '24 ساعة', desc: 'بحيرة عاكسة لقمم الهيمالايا الثلجية.', tips: 'مثالية للاسترخاء.' }] }] },
  { id: 'bangladesh', name: 'بنغلاديش', englishName: 'Bangladesh', flag: '🇧🇩', continents: ['asia'], capital: 'دكا', currency: 'التاكا (BDT)', language: 'البنغالية', callingCode: '+880', lat: 23.8103, lng: 90.4125, bestTime: 'نوفمبر – فبراير', desc: 'أرض الأنهار وأطول شاطئ رملي متصل في العالم (كوكس بازار) وغابات سونداربانس.', people: 'لطفاء ومسالمون وكرام.', emergencies: [{ label: 'الطوارئ الموحدة', number: '999', icon: '🆘' }], provinces: [{ id: 'bd-dhaka', name: 'دكا', isCapital: true, orderLabel: 'العاصمة', lat: 23.8103, lng: 90.4125, bestTime: 'نوفمبر – فبراير', desc: 'عاصمة حيوية بالأنهار والأسواق.', people: 'ودودون.', emergencies: [{ label: 'الطوارئ', number: '999', icon: '🆘' }], places: [{ id: 'bd-coxs', name: 'شاطئ كوكس بازار', cat: 'resorts', lat: 21.4272, lng: 92.0058, rating: 4.7, address: 'جنوب شرق بنغلاديش', openHours: '24 ساعة', desc: 'أطول شاطئ طبيعي في العالم.', tips: 'جميل عند الغروب.' }] }] },
  { id: 'bhutan', name: 'بوتان', englishName: 'Bhutan', flag: '🇧🇹', continents: ['asia'], capital: 'تيمفو', currency: 'النولتروم (BTN)', language: 'الدزونخا', callingCode: '+975', lat: 27.4728, lng: 89.6390, bestTime: 'مارس – مايو', desc: 'مملكة السعادة الوطنية وسط قمم الهيمالايا.', people: 'مسالمون ولطفاء جداً.', emergencies: [{ label: 'الشرطة', number: '113', icon: '🚓' }], provinces: [{ id: 'bt-thimphu', name: 'تيمفو', isCapital: true, orderLabel: 'العاصمة', lat: 27.4728, lng: 89.6390, bestTime: 'الربيع والخريف', desc: 'عاصمة جبلية هادئة.', people: 'ودودون.', emergencies: [{ label: 'الشرطة', number: '113', icon: '🚓' }], places: [{ id: 'bt-tiger', name: 'عش النمر (بارو)', cat: 'landmarks', lat: 27.4919, lng: 89.3635, rating: 4.9, address: 'وادي بارو', openHours: '08:00 ص – 06:00 م', desc: 'معلم معلق على جرف صخري مذهل.', tips: 'إطلالة فريدة.' }] }] },
  { id: 'cambodia', name: 'كمبوديا', englishName: 'Cambodia', flag: '🇰🇭', continents: ['asia'], capital: 'بنوم بنه', currency: 'الريال الكمبودي (KHR)', language: 'الخميرية', callingCode: '+855', lat: 11.5564, lng: 104.9282, bestTime: 'نوفمبر – مارس', desc: 'موطن مجمع أنغكور وات الأثري العظيم.', people: 'بسطاء ولطفاء للغاية.', emergencies: [{ label: 'الشرطة', number: '117', icon: '🚓' }], provinces: [{ id: 'kh-pp', name: 'بنوم بنه وسييم ريب', isCapital: true, orderLabel: 'العاصمة', lat: 11.5564, lng: 104.9282, bestTime: 'ديسمبر – فبراير', desc: 'تاريخ عريق وطبيعة خضراء.', people: 'مبتسمون وودودون.', emergencies: [{ label: 'الشرطة', number: '117', icon: '🚓' }], places: [{ id: 'kh-angkor', name: 'أنغكور وات (اليونسكو)', cat: 'landmarks', lat: 13.4125, lng: 103.8670, rating: 4.9, address: 'سييم ريب', openHours: '05:00 ص – 05:30 م', desc: 'أكبر مجمع أثري ديني في العالم.', tips: 'شاهده عند شروق الشمس.' }] }] },
  { id: 'laos', name: 'لاوس', englishName: 'Laos', flag: '🇱🇦', continents: ['asia'], capital: 'فيينتيان', currency: 'الكيب اللاوسي (LAK)', language: 'اللاوية', callingCode: '+856', lat: 17.9757, lng: 102.6331, bestTime: 'نوفمبر – فبراير', desc: 'بلاد الشلالات الفيروزية والطبيعة الهادئة في لوانغ برابانغ.', people: 'هادئون ولطفاء.', emergencies: [{ label: 'الشرطة', number: '1191', icon: '🚓' }], provinces: [{ id: 'la-vte', name: 'فيينتيان ولوانغ برابانغ', isCapital: true, orderLabel: 'العاصمة', lat: 17.9757, lng: 102.6331, bestTime: 'الشتاء', desc: 'طبيعة استوائية وأنهار.', people: 'مسالمون.', emergencies: [{ label: 'الشرطة', number: '1191', icon: '🚓' }], places: [{ id: 'la-kuangsi', name: 'شلالات كوانغ سي', cat: 'waterfalls', lat: 19.7492, lng: 101.9922, rating: 4.9, address: 'لوانغ برابانغ', openHours: '08:00 ص – 05:30 م', desc: 'مسابح شلالات فيروزية صافية وسط الغابة.', tips: 'تحفة طبيعية رائعة.' }] }] },
  { id: 'myanmar', name: 'ميانمار', englishName: 'Myanmar', flag: '🇲🇲', continents: ['asia'], capital: 'نايبيداو', currency: 'الكيات (MMK)', language: 'البورمية', callingCode: '+95', lat: 19.7633, lng: 96.0785, bestTime: 'نوفمبر – فبراير', desc: 'سهول باغان وبحيرة إنلي الجميلة.', people: 'لطفاء ومتواضعون.', emergencies: [{ label: 'الشرطة', number: '199', icon: '🚓' }], provinces: [{ id: 'mm-npt', name: 'نايبيداو وباغان', isCapital: true, orderLabel: 'العاصمة', lat: 19.7633, lng: 96.0785, bestTime: 'الشتاء', desc: 'طبيعة وآثار عريقة.', people: 'مسالمون.', emergencies: [{ label: 'الشرطة', number: '199', icon: '🚓' }], places: [{ id: 'mm-bagan', name: 'سهول باغان التاريخية', cat: 'landmarks', lat: 21.1717, lng: 94.8585, rating: 4.8, address: 'باغان', openHours: 'نهاراً', desc: 'آلاف القباب الأثرية وسط السهول.', tips: 'رائعة بالمناطيد صباحاً.' }] }] },
  { id: 'brunei', name: 'بروناي', englishName: 'Brunei', flag: '🇧🇳', continents: ['asia'], capital: 'بندر سري بيغاوان', currency: 'دولار بروناي (BND)', language: 'الملايوية', callingCode: '+673', lat: 4.9031, lng: 114.9398, bestTime: 'طوال العام', desc: 'سلطنة هادئة وغنية بالمساجد الفاخرة والغابات الاستوائية.', people: 'هادئون ومهذبون ومضيافون.', emergencies: [{ label: 'الشرطة', number: '993', icon: '🚓' }, { label: 'الإسعاف', number: '991', icon: '🚑' }], provinces: [{ id: 'bn-bsb', name: 'بندر سري بيغاوان', isCapital: true, orderLabel: 'العاصمة', lat: 4.9031, lng: 114.9398, bestTime: 'طوال العام', desc: 'تضم مسجد السلطان عمر علي سيف الدين الأيقوني.', people: 'ودودون.', emergencies: [{ label: 'الشرطة', number: '993', icon: '🚓' }], places: [{ id: 'bn-mosque', name: 'مسجد السلطان عمر علي سيف الدين', cat: 'shrines', lat: 4.8895, lng: 114.9392, rating: 4.9, address: 'وسط العاصمة', openHours: 'مفتوح للصلوات', desc: 'قبة ذهبية عاكسة فوق البحيرة.', tips: 'مذهل عند الغروب.' }] }] },
  { id: 'taiwan', name: 'تايوان', englishName: 'Taiwan', flag: '🇹🇼', continents: ['asia'], capital: 'تايبيه', currency: 'الدولار التايواني (TWD)', language: 'الصينية التقليدية', callingCode: '+886', lat: 25.0330, lng: 121.5654, bestTime: 'أكتوبر – أبريل', desc: 'أسواق تايبيه الليلية وبرج تايبيه 101 وطبيعة تاروكو الجبلية.', people: 'لطفاء ومساعدون ومنظمون للغاية.', emergencies: [{ label: 'الشرطة', number: '110', icon: '🚓' }, { label: 'الإسعاف', number: '119', icon: '🚑' }], provinces: [{ id: 'tw-taipei', name: 'تايبيه', isCapital: true, orderLabel: 'العاصمة', lat: 25.0330, lng: 121.5654, bestTime: 'الخريف والربيع', desc: 'مدينة عصرية مشهورة بالأمان والأسواق الليلية.', people: 'ودودون جداً.', emergencies: [{ label: 'الشرطة', number: '110', icon: '🚓' }], places: [{ id: 'tw-101', name: 'برج تايبيه 101', cat: 'landmarks', lat: 25.0339, lng: 121.5645, rating: 4.8, address: 'تايبيه', openHours: '11:00 ص – 09:00 م', desc: 'أيقونة معمارية وإطلالة بانورامية رائعة.', tips: 'مثالي وقت الغروب.' }] }] },
  { id: 'mongolia', name: 'منغوليا', englishName: 'Mongolia', flag: '🇲🇳', continents: ['asia'], capital: 'أولان باتور', currency: 'التوغروغ (MNT)', language: 'المنغولية', callingCode: '+976', lat: 47.8864, lng: 106.9057, bestTime: 'يونيو – أغسطس', desc: 'سهوب واسعة وخيم اليورت وصحراء جوبي.', people: 'بدو مضيافون وكرماء.', emergencies: [{ label: 'الشرطة', number: '102', icon: '🚓' }], provinces: [{ id: 'mn-ub', name: 'أولان باتور', isCapital: true, orderLabel: 'العاصمة', lat: 47.8864, lng: 106.9057, bestTime: 'الصيف', desc: 'بوابة السهوب والطبيعة البكر.', people: 'أصلاء وكرام.', emergencies: [{ label: 'الشرطة', number: '102', icon: '🚓' }], places: [{ id: 'mn-terelj', name: 'متنزه غورخي تيريلج', cat: 'parks', lat: 47.9869, lng: 107.4660, rating: 4.8, address: 'شمال شرق العاصمة', openHours: 'مفتوح يومياً', desc: 'سهوب خضراء وتكوينات صخرية وتجربة الخيام.', tips: 'مثالي لركوب الخيل.' }] }] },
  { id: 'cyprus', name: 'قبرص', englishName: 'Cyprus', flag: '🇨🇾', continents: ['asia', 'europe'], capital: 'نيقوسيا', currency: 'اليورو (EUR)', language: 'اليونانية والتركية', callingCode: '+357', lat: 35.1856, lng: 33.3823, bestTime: 'أبريل – أكتوبر', desc: 'جزيرة المتوسط الدافئة بشواطئ أيا نابا وليماسول وباافوس.', people: 'مرحبون وهادئون ومعتادون على السياحة.', emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }], provinces: [{ id: 'cy-nicosia', name: 'نيقوسيا', isCapital: true, orderLabel: 'العاصمة', lat: 35.1856, lng: 33.3823, bestTime: 'أبريل – أكتوبر', desc: 'عاصمة تاريخية مشمسة.', people: 'ودودون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'cy-nissi', name: 'شاطئ نيسي (أيا نابا)', cat: 'resorts', lat: 34.9863, lng: 33.9679, rating: 4.8, address: 'أيا نابا', openHours: '24 ساعة', desc: 'أحد أجمل شواطئ البحر المتوسط.', tips: 'مياه صافية ومثالية للسباحة.' }] }] },
  { id: 'timor_leste', name: 'تيمور الشرقية', englishName: 'Timor-Leste', flag: '🇹🇱', continents: ['asia'], capital: 'ديلي', currency: 'الدولار الأمريكي (USD)', language: 'البرتغالية والتيتوم', callingCode: '+670', lat: -8.5569, lng: 125.5603, bestTime: 'مايو – أكتوبر', desc: 'جزيرة بكر بشواطئ وشعاب مرجانية غير مزدحمة.', people: 'مسالمون وودودون.', emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }], provinces: [{ id: 'tl-dili', name: 'ديلي', isCapital: true, orderLabel: 'العاصمة', lat: -8.5569, lng: 125.5603, bestTime: 'مايو – أكتوبر', desc: 'عاصمة ساحلية هادئة.', people: 'بسطاء ولطفاء.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'tl-beach', name: 'شاطئ أريا برانكا', cat: 'resorts', lat: -8.5450, lng: 125.6090, rating: 4.5, address: 'شرق ديلي', openHours: '24 ساعة', desc: 'شاطئ جميل ومناسب للاسترخاء.', tips: 'زيارة رائعة عند الغروب.' }] }] },
  { id: 'north_korea', name: 'كوريا الشمالية', englishName: 'North Korea', flag: '🇰🇵', continents: ['asia'], capital: 'بيونغ يانغ', currency: 'الوون (KPW)', language: 'الكورية', callingCode: '+850', lat: 39.0392, lng: 125.7625, bestTime: 'أبريل – مايو، سبتمبر – أكتوبر', desc: 'معلومات جغرافية عامة عن عاصمتها بيونغ يانغ وجبال مايوهيانغ.', people: 'متحفظون ومنظمون ولهم تقاليد كورية عريقة.', emergencies: [{ label: 'الشرطة', number: '110', icon: '🚓' }, { label: 'الإسعاف', number: '119', icon: '🚑' }], provinces: [{ id: 'kp-pyongyang', name: 'بيونغ يانغ', isCapital: true, orderLabel: 'العاصمة', lat: 39.0392, lng: 125.7625, bestTime: 'الربيع والخريف', desc: 'العاصمة الواقعة على نهر تايدونغ.', people: 'محافظون ومنظمون.', emergencies: [{ label: 'الطوارئ', number: '110', icon: '🚓' }], places: [{ id: 'kp-juche', name: 'برج جوتشيه', cat: 'landmarks', lat: 39.0175, lng: 125.7636, rating: 4.2, address: 'وسط بيونغ يانغ', openHours: 'نهاراً', desc: 'برج حجري مطل على النهر.', tips: 'يتطلب السفر ترتيباً خاصاً.' }] }] }
];
