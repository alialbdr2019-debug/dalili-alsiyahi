// قارات أفريقيا، أوروبا، أمريكا الشمالية والوسطى، أمريكا الجنوبية، وأوقيانوسيا
window.DALILI_WORLD = [
  // ===== أفريقيا =====
  {
    id: 'morocco', name: 'المغرب', englishName: 'Morocco', flag: '🇲🇦', continents: ['africa'], capital: 'الرباط',
    currency: 'الدرهم المغربي (MAD)', language: 'العربية والأمازيغية', callingCode: '+212', lat: 34.0209, lng: -6.8416, bestTime: 'مارس – مايو، سبتمبر – نوفمبر',
    desc: 'أرض الألوان والسحر الأندلسي والصحراء، تضم مراكش الحمراء والمدينة الزرقاء (شفشاون) والدار البيضاء وفاس وطنجة.',
    people: 'المغاربة أهل كرم وضيافة بالشاي بالنعناع والطاجين المغربي والترحاب الحار بكل عربي وزائر.',
    emergencies: [{ label: 'الشرطة', number: '19', icon: '🚓' }, { label: 'الإسعاف والوقاية المدنية', number: '15', icon: '🚑' }],
    provinces: [
      { id: 'ma-rabat', name: 'الرباط', isCapital: true, orderLabel: 'العاصمة', lat: 34.0209, lng: -6.8416, bestTime: 'الربيع والخريف', desc: 'عاصمة أنيقة مطلة على الأطلسي بصومعة حسان وقصبة الأوداية.', people: 'راقون ومضيافون.', emergencies: [{ label: 'الشرطة', number: '19', icon: '🚓' }], places: [{ id: 'ma-hassan', name: 'صومعة حسان وقصبة الأوداية', cat: 'landmarks', lat: 34.0241, lng: -6.8226, rating: 4.9, address: 'الرباط', openHours: '09:00 ص – 06:00 م', desc: 'تحفة معمارية مرابطية وموحدية مطلة على المحيط.', tips: 'اشرب الشاي في مقهى الأوداية.' }] },
      { id: 'ma-marrakech', name: 'مراكش', orderLabel: 'جنوب المغرب', lat: 31.6295, lng: -7.9811, bestTime: 'أكتوبر – أبريل', desc: 'المدينة الحمراء وساحة جامع الفنا وقصر الباهية.', people: 'ودودون ومبدعون في الحرف.', emergencies: [{ label: 'الشرطة', number: '19', icon: '🚓' }], places: [{ id: 'ma-jemaa', name: 'ساحة جامع الفنا وأسواق مراكش', cat: 'markets', lat: 31.6258, lng: -7.9891, rating: 4.9, address: 'المدينة القديمة', openHours: '24 ساعة', desc: 'أشهر ساحة تراثية وعروض شعبية ومطاعم في أفريقيا.', tips: 'أروع وقت بعد الغروب.' }] },
      { id: 'ma-chefchaouen', name: 'شفشاون (المدينة الزرقاء)', orderLabel: 'شمال المغرب', lat: 35.1688, lng: -5.2636, bestTime: 'أبريل – أكتوبر', desc: 'بلدة جبلية ساحرة بأزقتها المطلية بالأزرق السماوي.', people: 'هادئون ولطفاء جداً.', emergencies: [{ label: 'الشرطة', number: '19', icon: '🚓' }], places: [{ id: 'ma-blue', name: 'المدينة القديمة الزرقاء', cat: 'landmarks', lat: 35.1688, lng: -5.2636, rating: 4.9, address: 'شفشاون', openHours: '24 ساعة', desc: 'جنة حقيقية لهواة التصوير.', tips: 'تمشى في الأزقة الصباحية الهادئة.' }] }
    ]
  },
  {
    id: 'tunisia', name: 'تونس', englishName: 'Tunisia', flag: '🇹🇳', continents: ['africa'], capital: 'تونس',
    currency: 'الدينار التونسي (TND)', language: 'العربية', callingCode: '+216', lat: 36.8065, lng: 10.1815, bestTime: 'أبريل – يونيو، سبتمبر – أكتوبر',
    desc: 'تونس الخضراء بقرطاج التاريخية وسيدي بوسعيد الأزرق والأبيض وشواطئ الحمامات وجزيرة جربة.',
    people: 'التونسيون شعب لطيف ومثقف ومبتسم ومضياف.',
    emergencies: [{ label: 'الشرطة', number: '197', icon: '🚓' }, { label: 'الإسعاف', number: '190', icon: '🚑' }, { label: 'الحماية المدنية', number: '198', icon: '🚒' }],
    provinces: [{ id: 'tn-tunis', name: 'تونس العاصمة وسيدي بوسعيد', isCapital: true, orderLabel: 'العاصمة', lat: 36.8065, lng: 10.1815, bestTime: 'الربيع والخريف', desc: 'مزيج تاريخي أندلسي ومتوسطي ساحر.', people: 'ودودون ومثقفون.', emergencies: [{ label: 'الشرطة', number: '197', icon: '🚓' }], places: [{ id: 'tn-sidi', name: 'سيدي بوسعيد', cat: 'landmarks', lat: 36.8687, lng: 10.3414, rating: 4.9, address: 'شرق تونس العاصمة', openHours: '24 ساعة', desc: 'قرية مطلة على المتوسط بمبانيها البيضاء وأبوابها الزرقاء.', tips: 'جرب الشاي بالصنوبر هناك.' }] }]
  },
  {
    id: 'algeria', name: 'الجزائر', englishName: 'Algeria', flag: '🇩🇿', continents: ['africa'], capital: 'الجزائر',
    currency: 'الدينار الجزائري (DZD)', language: 'العربية والأمازيغية', callingCode: '+213', lat: 36.7538, lng: 3.0588, bestTime: 'أبريل – يونيو، سبتمبر – نوفمبر',
    desc: 'أكبر بلد أفريقي مساحةً، تضم القصبة العريقة وجسور قسنطينة المعلقة وصحراء تمنراست الساحرة.',
    people: 'الجزائريون أهل شهامة ونخوة وكرم وضيافة أصيلة.',
    emergencies: [{ label: 'الشرطة', number: '1548', icon: '🚓' }, { label: 'الحماية المدنية والإسعاف', number: '14', icon: '🚑' }],
    provinces: [{ id: 'dz-algiers', name: 'الجزائر العاصمة', isCapital: true, orderLabel: 'العاصمة', lat: 36.7538, lng: 3.0588, bestTime: 'الربيع والخريف', desc: 'البهجة البيضاء على البحر المتوسط ومقام الشهيد والقصبة.', people: 'كرام ومضيافون.', emergencies: [{ label: 'الحماية المدنية', number: '14', icon: '🚑' }], places: [{ id: 'dz-maqam', name: 'مقام الشهيد وحديقة التجارب', cat: 'parks', lat: 36.7458, lng: 3.0700, rating: 4.8, address: 'وسط الجزائر', openHours: '09:00 ص – 06:00 م', desc: 'إطلالة رائعة على خليج الجزائر وحدائق استوائية تاريخية.', tips: 'اركب التلفريك نحو الحديقة.' }] }]
  },
  {
    id: 'libya', name: 'ليبيا', englishName: 'Libya', flag: '🇱🇾', continents: ['africa'], capital: 'طرابلس',
    currency: 'الدينار الليبي (LYD)', language: 'العربية', callingCode: '+218', lat: 32.8872, lng: 13.1913, bestTime: 'أكتوبر – أبريل',
    desc: 'عروس المتوسط طرابلس، ومدن لبدة الكبرى وشحات الأثرية وواحات غدامس.',
    people: 'الليبيون كرماء وأصلاء ومتمسكون بعادات الضيافة العربية.',
    emergencies: [{ label: 'الشرطة', number: '1515', icon: '🚓' }, { label: 'الإسعاف', number: '193', icon: '🚑' }],
    provinces: [{ id: 'ly-tripoli', name: 'طرابلس', isCapital: true, orderLabel: 'العاصمة', lat: 32.8872, lng: 13.1913, bestTime: 'الربيع والخريف', desc: 'السرايا الحمراء والمدينة القديمة وكورنيش المتوسط.', people: 'أهل كرم ونخوة.', emergencies: [{ label: 'الشرطة', number: '1515', icon: '🚓' }], places: [{ id: 'ly-castle', name: 'السرايا الحمراء ولبدة الكبرى', cat: 'landmarks', lat: 32.8962, lng: 13.1803, rating: 4.7, address: 'طرابلس', openHours: '09:00 ص – 05:00 م', desc: 'معالم تاريخية رومانية وإسلامية بارزة.', tips: 'لبدة الكبرى من أروع المدن الرومانية المحفوظة.' }] }]
  },
  {
    id: 'sudan', name: 'السودان', englishName: 'Sudan', flag: '🇸🇩', continents: ['africa'], capital: 'الخرطوم',
    currency: 'الجنيه السوداني (SDG)', language: 'العربية', callingCode: '+249', lat: 15.5007, lng: 32.5599, bestTime: 'نوفمبر – فبراير',
    desc: 'أرض النيلين الأزرق والأبيض وأهرامات مروي العريقة.',
    people: 'السودانيون من أطيب وأصدق شعوب الأرض خلقاً وكرماً وبشاشة.',
    emergencies: [{ label: 'الشرطة', number: '999', icon: '🚓' }, { label: 'الإسعاف', number: '333', icon: '🚑' }],
    provinces: [{ id: 'sd-khartoum', name: 'الخرطوم', isCapital: true, orderLabel: 'العاصمة', lat: 15.5007, lng: 32.5599, bestTime: 'الشتاء', desc: 'المقرن حيث يلتقي النيل الأزرق بالنيل الأبيض.', people: 'غاية في الطيبة والأمانة.', emergencies: [{ label: 'الشرطة', number: '999', icon: '🚓' }], places: [{ id: 'sd-meroe', name: 'أهرامات البجراوية (مروي)', cat: 'landmarks', lat: 16.9383, lng: 33.7486, rating: 4.8, address: 'شمال الخرطوم', openHours: 'نهاراً', desc: 'حضارة كوش العظيمة وأهرامات الصحراء المذهلة.', tips: 'موقع تراث عالمي.' }] }]
  },
  {
    id: 'south_africa', name: 'جنوب أفريقيا', englishName: 'South Africa', flag: '🇿🇦', continents: ['africa'], capital: 'بريتوريا / كيب تاون',
    currency: 'الراند (ZAR)', language: 'الإنجليزية ولغات محلية', callingCode: '+27', lat: -33.9249, lng: 18.4241, bestTime: 'نوفمبر – مارس',
    desc: 'جنة السفاري والطبيعة في كيب تاون وجبل الطاولة ومنتزه كروغر.',
    people: 'شعب منفتح ومضياف يُعرف بأمة قوس قزح.',
    emergencies: [{ label: 'الشرطة', number: '10111', icon: '🚓' }, { label: 'الإسعاف', number: '10177', icon: '🚑' }, { label: 'الطوارئ الموحدة (جوال)', number: '112', icon: '🆘' }],
    provinces: [{ id: 'za-capetown', name: 'كيب تاون', isCapital: true, orderLabel: 'العاصمة التشريعية', lat: -33.9249, lng: 18.4241, bestTime: 'ديسمبر – مارس', desc: 'واحدة من أجمل مدن العالم بجبل الطاولة وشواطئ البطاريق.', people: 'ودودون ومعتادون على السياحة.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'za-table', name: 'جبل الطاولة (Table Mountain)', cat: 'waterfalls', lat: -33.9628, lng: 18.4098, rating: 5.0, address: 'كيب تاون', openHours: '08:00 ص – 06:00 م', desc: 'قمة مسطحة مطلة على المحيطين بإطلالة أسطورية.', tips: 'استخدم التلفريك للصعود.' }] }]
  },
  {
    id: 'kenya', name: 'كينيا', englishName: 'Kenya', flag: '🇰🇪', continents: ['africa'], capital: 'نيروبي',
    currency: 'الشلن الكيني (KES)', language: 'السواحيلية والإنجليزية', callingCode: '+254', lat: -1.2921, lng: 36.8219, bestTime: 'يونيو – أكتوبر',
    desc: 'عاصمة السفاري العالمية ومحمية ماساي مارا وشواطئ مومباسا.',
    people: 'ودودون ومبتسمون ويقولون (كاريبو) للترحيب بكل ضيف.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '999', icon: '🆘' }],
    provinces: [{ id: 'ke-nairobi', name: 'نيروبي وماساي مارا', isCapital: true, orderLabel: 'العاصمة', lat: -1.2921, lng: 36.8219, bestTime: 'يوليو – أكتوبر', desc: 'تلتقي فيها المدينة الحديثة بالمحمية البرية.', people: 'لطفاء ومضيافون.', emergencies: [{ label: 'الطوارئ', number: '999', icon: '🆘' }], places: [{ id: 'ke-mara', name: 'محمية ماساي مارا', cat: 'parks', lat: -1.4061, lng: 35.0086, rating: 5.0, address: 'جنوب غرب كينيا', openHours: 'نهاراً', desc: 'أعظم هجرة برية للحيوانات على كوكب الأرض.', tips: 'تجربة سفاري العمر.' }] }]
  },
  {
    id: 'tanzania', name: 'تنزانيا (زنجبار)', englishName: 'Tanzania', flag: '🇹🇿', continents: ['africa'], capital: 'دودوما / دار السلام',
    currency: 'الشلن التنزاني (TZS)', language: 'السواحيلية والإنجليزية', callingCode: '+255', lat: -6.1659, lng: 39.2026, bestTime: 'يونيو – أكتوبر',
    desc: 'جزيرة التوابل والشواطئ الفيروزية (زنجبار) وجبل كليمنجارو ومحمية سيرينغيتي.',
    people: 'لطفاء وبسطاء ومضيافون جداً.',
    emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }],
    provinces: [{ id: 'tz-zanzibar', name: 'زنجبار', isCapital: true, orderLabel: 'الوجهة الأشهر', lat: -6.1659, lng: 39.2026, bestTime: 'يونيو – أكتوبر', desc: 'شواطئ نونغوي وكندوا ومدينة الحجر التراثية.', people: 'مسالمون ومبتسمون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'tz-nungwi', name: 'شاطئ نونغوي (زنجبار)', cat: 'resorts', lat: -5.7265, lng: 39.2988, rating: 4.9, address: 'شمال زنجبار', openHours: '24 ساعة', desc: 'مياه فيروزية ورمال ناصعة البياض.', tips: 'رحلة القارب الشراعي وقت الغروب ساحرة.' }] }]
  },
  {
    id: 'mauritania', name: 'موريتانيا', englishName: 'Mauritania', flag: '🇲🇷', continents: ['africa'], capital: 'نواكشوط',
    currency: 'الأوقية (MRU)', language: 'العربية', callingCode: '+222', lat: 18.0735, lng: -15.9582, bestTime: 'نوفمبر – مارس',
    desc: 'أرض المنارة والرباط ومدن شنقيط التاريخية وشواطئ الأطلسي.',
    people: 'أهل كرم وأدب وشعر وترحاب فطري بالضيف.',
    emergencies: [{ label: 'الشرطة', number: '117', icon: '🚓' }, { label: 'الإسعاف', number: '101', icon: '🚑' }],
    provinces: [{ id: 'mr-nkc', name: 'نواكشوط', isCapital: true, orderLabel: 'العاصمة', lat: 18.0735, lng: -15.9582, bestTime: 'الشتاء', desc: 'عاصمة هادئة على المحيط الأطلسي.', people: 'مضيافون للغاية.', emergencies: [{ label: 'الشرطة', number: '117', icon: '🚓' }], places: [{ id: 'mr-port', name: 'شاطئ وسوق الصيد في نواكشوط', cat: 'markets', lat: 18.0810, lng: -15.9990, rating: 4.4, address: 'ساحل نواكشوط', openHours: 'نهاراً', desc: 'مئات القوارب الملونة وأسماك الأطلسي الطازجة.', tips: 'جميل للتصوير مساءً.' }] }]
  },
  {
    id: 'nigeria', name: 'نيجيريا', englishName: 'Nigeria', flag: '🇳🇬', continents: ['africa'], capital: 'أبوجا',
    currency: 'النيرة (NGN)', language: 'الإنجليزية', callingCode: '+234', lat: 9.0765, lng: 7.3986, bestTime: 'نوفمبر – مارس',
    desc: 'قلب غرب أفريقيا الثقافي والاقتصادي، أبرز مدنها أبوجا ولاغوس.',
    people: 'نشيطون ومرحبون ومبدعون.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }],
    provinces: [{ id: 'ng-abuja', name: 'أبوجا', isCapital: true, orderLabel: 'العاصمة', lat: 9.0765, lng: 7.3986, bestTime: 'نوفمبر – فبراير', desc: 'عاصمة حديثة تحيط بها صخرة زوما والحدائق.', people: 'ودودون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'ng-millennium', name: 'متنزه الألفية والمسجد الوطني', cat: 'parks', lat: 9.0660, lng: 7.4980, rating: 4.6, address: 'أبوجا', openHours: '08:00 ص – 06:00 م', desc: 'أكبر متنزه في أبوجا.', tips: 'مناسب للعوائل.' }] }]
  },
  {
    id: 'ethiopia', name: 'إثيوبيا', englishName: 'Ethiopia', flag: '🇪🇹', continents: ['africa'], capital: 'أديس أبابا',
    currency: 'البير الإثيوبي (ETB)', language: 'الأمهرية', callingCode: '+251', lat: 9.0300, lng: 38.7400, bestTime: 'أكتوبر – مايو',
    desc: 'موطن القهوة الأول وجبال سيمين وشلالات النيل الأزرق.',
    people: 'كرام وودودون ويشتهرون بطقس تحضير القهوة الإثيوبية.',
    emergencies: [{ label: 'الشرطة', number: '991', icon: '🚓' }, { label: 'الإسعاف', number: '907', icon: '🚑' }],
    provinces: [{ id: 'et-addis', name: 'أديس أبابا', isCapital: true, orderLabel: 'العاصمة', lat: 9.0300, lng: 38.7400, bestTime: 'أكتوبر – مايو', desc: 'مدينة مرتفعة معتدلة الطقس طوال السنة.', people: 'مضيافون.', emergencies: [{ label: 'الشرطة', number: '991', icon: '🚓' }], places: [{ id: 'et-unity', name: 'منتزه الوحدة (Unity Park)', cat: 'parks', lat: 9.0245, lng: 38.7634, rating: 4.7, address: 'أديس أبابا', openHours: '09:00 ص – 05:00 م', desc: 'متحف وحديقة حيوان وقصور تاريخية.', tips: 'لا تفوت تذوق القهوة المحلية.' }] }]
  },
  {
    id: 'mauritius', name: 'موريشيوس', englishName: 'Mauritius', flag: '🇲🇺', continents: ['africa'], capital: 'بورت لويس',
    currency: 'الروبية الموريشية (MUR)', language: 'الإنجليزية والفرنسية', callingCode: '+230', lat: -20.1609, lng: 57.5012, bestTime: 'مايو – ديسمبر',
    desc: 'جزيرة ساحرة في المحيط الهندي بشلال تحت الماء وأرض السبعة ألوان.',
    people: 'ودودون ومتعددو الثقافات.',
    emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }],
    provinces: [{ id: 'mu-pl', name: 'بورت لويس', isCapital: true, orderLabel: 'العاصمة', lat: -20.1609, lng: 57.5012, bestTime: 'مايو – ديسمبر', desc: 'شواطئ خلابة ومنتجعات فاخرة.', people: 'مبتسمون ولطفاء.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'mu-chamarel', name: 'أرض السبعة ألوان وشلال شاماريل', cat: 'waterfalls', lat: -20.4404, lng: 57.3728, rating: 4.9, address: 'جنوب غرب موريشيوس', openHours: '08:30 ص – 05:30 م', desc: 'كثبان رملية ملونة وشلال شاهق وسط الغابات.', tips: 'الأجمل صباحاً.' }] }]
  },

  // ===== أوروبا =====
  {
    id: 'france', name: 'فرنسا', englishName: 'France', flag: '🇫🇷', continents: ['europe'], capital: 'باريس',
    currency: 'اليورو (EUR)', language: 'الفرنسية', callingCode: '+33', lat: 48.8566, lng: 2.3522, bestTime: 'أبريل – يونيو، سبتمبر – أكتوبر',
    desc: 'مدينة النور والفن والأناقة (باريس)، برج إيفل، متحف اللوفر، ديزني لاند والريفييرا الفرنسية.',
    people: 'الفرنسيون يعتزون بالفن والثقافة والطعام الراقي والمقاهي.',
    emergencies: [{ label: 'الطوارئ الأوروبية الموحدة', number: '112', icon: '🆘' }, { label: 'الشرطة', number: '17', icon: '🚓' }, { label: 'الإسعاف', number: '15', icon: '🚑' }],
    provinces: [{
      id: 'fr-paris', name: 'باريس', isCapital: true, orderLabel: 'العاصمة', lat: 48.8566, lng: 2.3522, bestTime: 'مايو – يونيو',
      desc: 'أشهر وجهة سياحية في العالم بمعالمها الأيقونية.',
      people: 'أنيقون ومحبون للموضة والثقافة.',
      emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }],
      places: [
        { id: 'fr-eiffel', name: 'برج إيفل وحدائق شامب دي مارس', cat: 'landmarks', lat: 48.8584, lng: 2.2945, rating: 4.9, address: 'باريس', openHours: '09:30 ص – 11:45 م', desc: 'أشهر برج ومعلم سياحي في العالم يتلألأ كل ساعة ليلاً.', tips: 'احجز تذكرة الصعود أونلاين مبكراً.' },
        { id: 'fr-disney', name: 'ديزني لاند باريس', cat: 'entertainment', lat: 48.8674, lng: 2.7836, rating: 4.9, address: 'شرق باريس', openHours: '09:30 ص – 11:00 م', desc: 'عالم السحر والألعاب والعروض النارية للعوائل والأطفال.', tips: 'لا تفوت عرض الألعاب النارية الليلي.' }
      ]
    }]
  },
  {
    id: 'italy', name: 'إيطاليا', englishName: 'Italy', flag: '🇮🇹', continents: ['europe'], capital: 'روما',
    currency: 'اليورو (EUR)', language: 'الإيطالية', callingCode: '+39', lat: 41.9028, lng: 12.4964, bestTime: 'أبريل – يونيو، سبتمبر – أكتوبر',
    desc: 'أرض التاريخ والفن والبيتزا والجيلاتو: روما، البندقية العائمة، ميلانو، فلورنسا وبحيرة كومو.',
    people: 'الإيطاليون دافئون وعاطفيون ومضيافون وعاشقون للطعام والعائلة.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }],
    provinces: [
      { id: 'it-rome', name: 'روما', isCapital: true, orderLabel: 'العاصمة', lat: 41.9028, lng: 12.4964, bestTime: 'الربيع والخريف', desc: 'المدينة الخالدة والكولوسيوم ونافورة تريفي.', people: 'ودودون ومبهجون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'it-colosseum', name: 'مدرج الكولوسيوم ونافورة تريفي', cat: 'landmarks', lat: 41.8902, lng: 12.4922, rating: 4.9, address: 'وسط روما', openHours: '08:30 ص – 07:00 م', desc: 'أعظم مدرج روماني في التاريخ.', tips: 'ارمِ عملة نقدية في نافورة تريفي للتمني.' }] },
      { id: 'it-venice', name: 'البندقية (فينيسيا)', orderLabel: 'شمال إيطاليا', lat: 45.4408, lng: 12.3155, bestTime: 'أبريل – يونيو', desc: 'مدينة القنوات المائية والغوندولا الرومانسية.', people: 'رومانسيون وهادئون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'it-stmark', name: 'ساحة سان ماركو والقناة الكبرى', cat: 'landmarks', lat: 45.4342, lng: 12.3385, rating: 4.9, address: 'البندقية', openHours: '24 ساعة', desc: 'أجمل ساحة مائية وتاريخية في أوروبا.', tips: 'استمتع بجولة غوندولا وقت الغروب.' }] }
    ]
  },
  {
    id: 'switzerland', name: 'سويسرا', englishName: 'Switzerland', flag: '🇨🇭', continents: ['europe'], capital: 'برن',
    currency: 'الفرنك السويسري (CHF)', language: 'الألمانية والفرنسية والإيطالية', callingCode: '+41', lat: 46.9480, lng: 7.4474, bestTime: 'يونيو – سبتمبر (والثلوج شتاءً)',
    desc: 'جنة الأرض في جبال الألب: إنترلاكن، زيرمات، لوزيرن، زيورخ، الشلالات والبحيرات الكريستالية.',
    people: 'السويسريون منظمون ومؤدبون ومحبون للطبيعة والهدوء.',
    emergencies: [{ label: 'الشرطة', number: '117', icon: '🚓' }, { label: 'الإسعاف', number: '144', icon: '🚑' }, { label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }],
    provinces: [
      { id: 'ch-bern', name: 'برن', isCapital: true, orderLabel: 'العاصمة', lat: 46.9480, lng: 7.4474, bestTime: 'يونيو – سبتمبر', desc: 'مدينة تاريخية ساحرة بنهر آري الفيروزي.', people: 'هادئون ولطفاء.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'ch-interlaken', name: 'إنترلاكن وشلالات لوتربرونن', cat: 'waterfalls', lat: 46.6863, lng: 7.8632, rating: 5.0, address: 'وسط سويسرا', openHours: '24 ساعة', desc: '72 شلالاً تتدفق بين جبال الألب الخضراء.', tips: 'أروع مشهد طبيعي في أوروبا.' }] }
    ]
  },
  {
    id: 'uk', name: 'المملكة المتحدة', englishName: 'United Kingdom', flag: '🇬🇧', continents: ['europe'], capital: 'لندن',
    currency: 'الجنيه الإسترليني (GBP)', language: 'الإنجليزية', callingCode: '+44', lat: 51.5074, lng: -0.1278, bestTime: 'مايو – سبتمبر',
    desc: 'عاصمة التاريخ والأناقة (لندن): ساعة بيغ بن، عين لندن، هايد بارك، شارع أوكسفورد، وإسكتلندا الخضراء.',
    people: 'البريطانيون مهذبون ومنظمون ولندن مدينة عالمية متعددة الثقافات.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '999', icon: '🆘' }, { label: 'الطوارئ الأوروبية', number: '112', icon: '🆘' }],
    provinces: [{
      id: 'gb-london', name: 'لندن', isCapital: true, orderLabel: 'العاصمة', lat: 51.5074, lng: -0.1278, bestTime: 'مايو – سبتمبر',
      desc: 'نهر التايمز، المتاحف المجانية، القصور الملكية وأرقى المتاجر.',
      people: 'متعددو الثقافات ومحترمون.',
      emergencies: [{ label: 'الطوارئ', number: '999', icon: '🆘' }],
      places: [
        { id: 'gb-bigben', name: 'ساعة بيغ بن وعين لندن', cat: 'landmarks', lat: 51.5007, lng: -0.1246, rating: 4.9, address: 'وستمنستر، لندن', openHours: '10:00 ص – 08:30 م', desc: 'أشهر معالم بريطانيا على نهر التايمز.', tips: 'رائع للمشي ليلاً على الجسر.' },
        { id: 'gb-hyde', name: 'حديقة هايد بارك', cat: 'parks', lat: 51.5073, lng: -0.1657, rating: 4.9, address: 'وسط لندن', openHours: '05:00 ص – 12:00 ص', desc: 'رئة لندن الخضراء ببحيراتها ومقاهيها.', tips: 'استمتع بالقوارب في بحيرة السربنتين.' }
      ]
    }]
  },
  {
    id: 'germany', name: 'ألمانيا', englishName: 'Germany', flag: '🇩🇪', continents: ['europe'], capital: 'برلين',
    currency: 'اليورو (EUR)', language: 'الألمانية', callingCode: '+49', lat: 52.5200, lng: 13.4050, bestTime: 'مايو – سبتمبر',
    desc: 'أرض القلاع والغابة السوداء وميونيخ وبرلين وجبال بافاريا.',
    people: 'الألمان دقيقون ومنظمون ولطفاء ومضيافون.',
    emergencies: [{ label: 'الشرطة', number: '110', icon: '🚓' }, { label: 'الإسعاف والإطفاء', number: '112', icon: '🚑' }],
    provinces: [{ id: 'de-berlin', name: 'برلين', isCapital: true, orderLabel: 'العاصمة', lat: 52.5200, lng: 13.4050, bestTime: 'مايو – سبتمبر', desc: 'بوابة براندنبورغ والمتاحف والحدائق الواسعة.', people: 'منفتحون وعمليون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'de-brandenburg', name: 'بوابة براندنبورغ', cat: 'landmarks', lat: 52.5163, lng: 13.3777, rating: 4.8, address: 'وسط برلين', openHours: '24 ساعة', desc: 'أهم رمز تاريخي في ألمانيا.', tips: 'مذهلة عند الإضاءة الليلية.' }] }]
  },
  {
    id: 'spain', name: 'إسبانيا', englishName: 'Spain', flag: '🇪🇸', continents: ['europe'], capital: 'مدريد',
    currency: 'اليورو (EUR)', language: 'الإسبانية', callingCode: '+34', lat: 40.4168, lng: -3.7038, bestTime: 'أبريل – يونيو، سبتمبر – أكتوبر',
    desc: 'أرض الأندلس الساحرة (قصر الحمراء في غرناطة وقرطبة وإشبيلية) وبرشلونة ومدريد.',
    people: 'الإسبان بشوشون ودافئون ومحبون للحياة والسهر والضيافة.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }],
    provinces: [
      { id: 'es-madrid', name: 'مدريد', isCapital: true, orderLabel: 'العاصمة', lat: 40.4168, lng: -3.7038, bestTime: 'الربيع والخريف', desc: 'حديقة ريتيرو والقصر الملكي وسانتياغو برنابيو.', people: 'ودودون ومبهجون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'es-alhambra', name: 'قصر الحمراء (غرناطة – الأندلس)', cat: 'landmarks', lat: 37.1760, lng: -3.5881, rating: 5.0, address: 'غرناطة، جنوب إسبانيا', openHours: '08:30 ص – 08:00 م', desc: 'أعظم تحفة معمارية إسلامية أندلسية في أوروبا.', tips: 'احجز التذكرة قبل أسابيع من السفر.' }] }
    ]
  },
  {
    id: 'austria', name: 'النمسا', englishName: 'Austria', flag: '🇦🇹', continents: ['europe'], capital: 'فيينا',
    currency: 'اليورو (EUR)', language: 'الألمانية', callingCode: '+43', lat: 48.2082, lng: 16.3738, bestTime: 'مايو – سبتمبر',
    desc: 'موطن الموسيقى الكلاسيكية في فيينا وزيلامسي وكابرون وهالشتات الخيالية.',
    people: 'هادئون ولطفاء وذوقهم رفيع جداً.',
    emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }],
    provinces: [{ id: 'at-vienna', name: 'فيينا وزيلامسي', isCapital: true, orderLabel: 'العاصمة', lat: 48.2082, lng: 16.3738, bestTime: 'يونيو – سبتمبر', desc: 'القصور الإمبراطورية وبحيرات جبال الألب.', people: 'راقون ومضيافون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'at-zell', name: 'بحيرة زيلامسي وقرية هالشتات', cat: 'resorts', lat: 47.3235, lng: 12.7968, rating: 5.0, address: 'سالزبورغ، النمسا', openHours: '24 ساعة', desc: 'أجمل وجهة صيفية للعوائل العربية في أوروبا.', tips: 'مياه صافية وإطلالة جبلية حالمة.' }] }]
  },
  {
    id: 'bosnia', name: 'البوسنة والهرسك', englishName: 'Bosnia & Herzegovina', flag: '🇧🇦', continents: ['europe'], capital: 'سراييفو',
    currency: 'المارك البوسني (BAM)', language: 'البوسنية', callingCode: '+387', lat: 43.8563, lng: 18.4131, bestTime: 'مايو – سبتمبر',
    desc: 'قلب البلقان الأخضر ومقصد محبوب للعرب بشلالات يايتسا ونبع البوسنة وموستار وسراييفو.',
    people: 'شعب كريم ومضياف وقريب جداً من العرب والمسلمين بمساجدهم ومطبخهم الحلال.',
    emergencies: [{ label: 'الشرطة', number: '122', icon: '🚓' }, { label: 'الإسعاف', number: '124', icon: '🚑' }],
    provinces: [{ id: 'ba-sarajevo', name: 'سراييفو', isCapital: true, orderLabel: 'العاصمة', lat: 43.8563, lng: 18.4131, bestTime: 'مايو – سبتمبر', desc: 'باشجارشيا العثمانية ونبع البوسنة الساحر.', people: 'أهل كرم ودفء.', emergencies: [{ label: 'الشرطة', number: '122', icon: '🚓' }], places: [{ id: 'ba-vrelo', name: 'منتزه نبع البوسنة', cat: 'waterfalls', lat: 43.8186, lng: 18.2704, rating: 4.9, address: 'غرب سراييفو', openHours: '07:00 ص – 09:00 م', desc: 'ينابيع صافية وبحيرات وجسور خشبية وسط الخضرة.', tips: 'مثالي للعوائل والمشي الهادئ.' }] }]
  },
  {
    id: 'greece', name: 'اليونان', englishName: 'Greece', flag: '🇬🇷', continents: ['europe'], capital: 'أثينا',
    currency: 'اليورو (EUR)', language: 'اليونانية', callingCode: '+30', lat: 37.9838, lng: 23.7275, bestTime: 'مايو – أكتوبر',
    desc: 'مهد الحضارة الأوروبية وجزيرة سانتوريني البيضاء والزرقاء وميكونوس.',
    people: 'اليونانيون كرماء ومبهجون وقريبون من روح الشرق الأوسط.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }],
    provinces: [{ id: 'gr-athens', name: 'أثينا وسانتوريني', isCapital: true, orderLabel: 'العاصمة', lat: 37.9838, lng: 23.7275, bestTime: 'يونيو – سبتمبر', desc: 'الأكروبوليس وشواطئ بحر إيجه.', people: 'مضيافون للغاية.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'gr-santorini', name: 'جزيرة سانتوريني (أويا)', cat: 'resorts', lat: 36.4618, lng: 25.3753, rating: 5.0, address: 'بحر إيجه', openHours: '24 ساعة', desc: 'قباب زرقاء وبيوت بيضاء تطل على أجمل غروب بالعالم.', tips: 'احجز مكانك قبل الغروب بساعة.' }] }]
  },
  {
    id: 'netherlands', name: 'هولندا', englishName: 'Netherlands', flag: '🇳🇱', continents: ['europe'], capital: 'أمستردام',
    currency: 'اليورو (EUR)', language: 'الهولندية', callingCode: '+31', lat: 52.3676, lng: 4.9041, bestTime: 'أبريل – مايو (التوليب)',
    desc: 'قنوات أمستردام المائية وطواحين الهواء وحقول التوليب وقرية جيثورن بدون سيارات.',
    people: 'منفتحون وهادئون ويعشقون الدراجات.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }],
    provinces: [{ id: 'nl-amsterdam', name: 'أمستردام', isCapital: true, orderLabel: 'العاصمة', lat: 52.3676, lng: 4.9041, bestTime: 'أبريل – مايو', desc: 'مدينة القنوات والمتاحف والورود.', people: 'ودودون وعمليون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'nl-giethoorn', name: 'قرية جيثورن (بندقية الشمال)', cat: 'parks', lat: 52.7397, lng: 6.0772, rating: 4.9, address: 'أوفرايسل', openHours: '24 ساعة', desc: 'قرية خيالية تُتنقل فيها بالقوارب فقط.', tips: 'استأجر قارباً صغيراً وجرب السكون.' }] }]
  },
  {
    id: 'russia', name: 'روسيا', englishName: 'Russia', flag: '🇷🇺', continents: ['europe', 'asia'], capital: 'موسكو',
    currency: 'الروبل الروسي (RUB)', language: 'الروسية', callingCode: '+7', lat: 55.7558, lng: 37.6173, bestTime: 'مايو – سبتمبر (والشتاء للثلوج)',
    desc: 'أكبر دولة في العالم مساحةً، تشتهر بالساحة الحمراء والكرملين وسانت بطرسبورغ التاريخية.',
    people: 'الروس فخورون بثقافتهم وأدبهم وكرماء عند التعرف عليهم.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '112', icon: '🆘' }],
    provinces: [{ id: 'ru-moscow', name: 'موسكو', isCapital: true, orderLabel: 'العاصمة', lat: 55.7558, lng: 37.6173, bestTime: 'يونيو – أغسطس', desc: 'الساحة الحمراء والكرملين ومترو موسكو الفخم.', people: 'منظمون ومحبون للفنون.', emergencies: [{ label: 'الطوارئ', number: '112', icon: '🆘' }], places: [{ id: 'ru-redsquare', name: 'الساحة الحمراء والكرملين', cat: 'landmarks', lat: 55.7539, lng: 37.6208, rating: 4.9, address: 'وسط موسكو', openHours: '24 ساعة', desc: 'رمز روسيا التاريخي والمعماري المهيب.', tips: 'رائعة ليلاً مع الأضواء.' }] }]
  },

  // ===== أمريكا الشمالية والوسطى =====
  {
    id: 'usa', name: 'الولايات المتحدة الأمريكية', englishName: 'United States', flag: '🇺🇸', continents: ['north_america'], capital: 'واشنطن العاصمة',
    currency: 'الدولار الأمريكي (USD)', language: 'الإنجليزية', callingCode: '+1', lat: 38.9072, lng: -77.0369, bestTime: 'أبريل – يونيو، سبتمبر – نوفمبر',
    desc: 'تنوع قاري هائل من ناطحات سحاب نيويورك وسحر أورلاندو وشلالات نياغارا وغراند كانيون وكاليفورنيا.',
    people: 'شعب منفتح وودود ومتنوع الثقافات والأصول من كل قارات العالم.',
    emergencies: [{ label: 'الطوارئ الموحدة (الشرطة/الإسعاف/الإطفاء)', number: '911', icon: '🆘' }],
    provinces: [
      { id: 'us-dc', name: 'واشنطن العاصمة', isCapital: true, orderLabel: 'العاصمة', lat: 38.9072, lng: -77.0369, bestTime: 'الربيع والخريف', desc: 'عاصمة المتاحف العالمية المجانية والنصب التذكارية.', people: 'متنوعون ومهذبون.', emergencies: [{ label: 'الطوارئ', number: '911', icon: '🆘' }], places: [{ id: 'us-dc-mall', name: 'المول الوطني ومتاحف سميثسونيان', cat: 'landmarks', lat: 38.8895, lng: -77.0353, rating: 4.9, address: 'وسط واشنطن', openHours: '10:00 ص – 05:30 م', desc: 'نصب لنكولن ومبنى الكابيتول وأعظم المتاحف المجانية.', tips: 'مثالي جداً في موسم أزهار الكرز.' }] },
      { id: 'us-ny', name: 'نيويورك', orderLabel: 'شمال شرق أمريكا', lat: 40.7128, lng: -74.0060, bestTime: 'مايو – أكتوبر', desc: 'المدينة التي لا تنام: تايمز سكوير، سنترال بارك وتمثال الحرية.', people: 'سريعون ونشيطون ومتعددو الجنسيات.', emergencies: [{ label: 'الطوارئ', number: '911', icon: '🆘' }], places: [{ id: 'us-ny-central', name: 'سنترال بارك وتايمز سكوير', cat: 'parks', lat: 40.7829, lng: -73.9654, rating: 4.9, address: 'مانهاتن، نيويورك', openHours: '06:00 ص – 01:00 ص', desc: 'أشهر حديقة حضرية في العالم وسط ناطحات السحاب.', tips: 'لا تفوت إضاءة تايمز سكوير ليلاً.' }] },
      { id: 'us-orlando', name: 'أورلاندو (فلوريدا)', orderLabel: 'جنوب شرق أمريكا', lat: 28.5383, lng: -81.3792, bestTime: 'أكتوبر – أبريل', desc: 'عاصمة الترفيه الأولى عالمياً (والت ديزني وورلد ويونيفرسال ستوديوز).', people: 'مرحبون ومبهجون ومعتادون على العوائل.', emergencies: [{ label: 'الطوارئ', number: '911', icon: '🆘' }], places: [{ id: 'us-orl-disney', name: 'والت ديزني وورلد', cat: 'entertainment', lat: 28.3852, lng: -81.5639, rating: 5.0, address: 'أورلاندو، فلوريدا', openHours: '09:00 ص – 10:00 م', desc: 'أكبر منتجع ترفيهي عائلي على وجه الأرض.', tips: 'خصص له يومين على الأقل.' }] }
    ]
  },
  {
    id: 'canada', name: 'كندا', englishName: 'Canada', flag: '🇨🇦', continents: ['north_america'], capital: 'أوتاوا',
    currency: 'الدولار الكندي (CAD)', language: 'الإنجليزية والفرنسية', callingCode: '+1', lat: 45.4215, lng: -75.6972, bestTime: 'يونيو – سبتمبر',
    desc: 'ثاني أكبر دولة مساحةً في العالم، تشتهر بشلالات نياغارا وبانف وتورونتو وفانكوفر والغابات والبحيرات.',
    people: 'الكنديون من أكثر شعوب العالم لطفاً وأدباً وترحيباً بالمهاجرين والزوار.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '911', icon: '🆘' }],
    provinces: [
      { id: 'ca-ottawa', name: 'أوتاوا وتورونتو (نياغارا)', isCapital: true, orderLabel: 'العاصمة', lat: 45.4215, lng: -75.6972, bestTime: 'يونيو – سبتمبر', desc: 'تنظيم عالٍ وطبيعة مذهلة وشلالات نياغارا الخالدة.', people: 'لطفاء ومتعاونون للغاية.', emergencies: [{ label: 'الطوارئ', number: '911', icon: '🆘' }], places: [{ id: 'ca-niagara', name: 'شلالات نياغارا', cat: 'waterfalls', lat: 43.0896, lng: -79.0849, rating: 5.0, address: 'أونتاريو', openHours: '24 ساعة', desc: 'من أعظم وأقوى الشلالات الطبيعية على كوكب الأرض.', tips: 'اركب سفينة المشاهدة القريبة من الشلال.' }] }
    ]
  },
  {
    id: 'mexico', name: 'المكسيك', englishName: 'Mexico', flag: '🇲🇽', continents: ['north_america'], capital: 'مكسيكو سيتي',
    currency: 'البيزو المكسيكي (MXN)', language: 'الإسبانية', callingCode: '+52', lat: 19.4326, lng: -99.1332, bestTime: 'نوفمبر – أبريل',
    desc: 'أرض الحضارة المايا (تشيتشن إيتزا) وشواطئ كانكون والمأكولات المكسيكية الشهيرة.',
    people: 'شعب مبهج وكريم ومحب للموسيقى والعائلة.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '911', icon: '🆘' }],
    provinces: [{ id: 'mx-cdmx', name: 'مكسيكو سيتي وكانكون', isCapital: true, orderLabel: 'العاصمة', lat: 19.4326, lng: -99.1332, bestTime: 'ديسمبر – أبريل', desc: 'تاريخ عريق وشواطئ كاريبية فيروزية.', people: 'ودودون ومضيافون.', emergencies: [{ label: 'الطوارئ', number: '911', icon: '🆘' }], places: [{ id: 'mx-chichen', name: 'هرم تشيتشن إيتزا', cat: 'landmarks', lat: 20.6843, lng: -88.5678, rating: 4.9, address: 'يوكاتان، المكسيك', openHours: '08:00 ص – 05:00 م', desc: 'إحدى عجائب الدنيا السبع الجديدة من حضارة المايا.', tips: 'اذهب مبكراً لتفادي الشمس.' }] }]
  },

  // ===== أمريكا الجنوبية =====
  {
    id: 'brazil', name: 'البرازيل', englishName: 'Brazil', flag: '🇧🇷', continents: ['south_america'], capital: 'برازيليا',
    currency: 'الريال البرازيلي (BRL)', language: 'البرتغالية', callingCode: '+55', lat: -15.8267, lng: -47.9218, bestTime: 'أبريل – أكتوبر',
    desc: 'أرض السامبا وكرة القدم وغابات الأمازون وشلالات إغوازو وريو دي جانيرو.',
    people: 'البرازيليون مفعمون بالحيوية والفرح والمودة وحسن الضيافة.',
    emergencies: [{ label: 'الشرطة', number: '190', icon: '🚓' }, { label: 'الإسعاف', number: '192', icon: '🚑' }, { label: 'الإطفاء', number: '193', icon: '🚒' }],
    provinces: [
      { id: 'br-brasilia', name: 'برازيليا', isCapital: true, orderLabel: 'العاصمة', lat: -15.8267, lng: -47.9218, bestTime: 'مايو – سبتمبر', desc: 'عاصمة معمارية فريدة بتخطيط يشبه الطائرة.', people: 'ودودون ومنظمون.', emergencies: [{ label: 'الشرطة', number: '190', icon: '🚓' }], places: [{ id: 'br-iguazu', name: 'شلالات إغوازو العظيمة', cat: 'waterfalls', lat: -25.6953, lng: -54.4367, rating: 5.0, address: 'حدود البرازيل والأرجنتين', openHours: '09:00 ص – 05:00 م', desc: 'أضخم نظام شلالات مائية في العالم بأكثر من 275 شلالاً.', tips: 'مشهد يحبس الأنفاس.' }] },
      { id: 'br-rio', name: 'ريو دي جانيرو', orderLabel: 'جنوب شرق البرازيل', lat: -22.9068, lng: -43.1729, bestTime: 'أبريل – أكتوبر', desc: 'شاطئ كوباكابانا وجبل رغيف السكر والمنظر البانورامي.', people: 'مبتسمون ومحبون للرياضة والبحر.', emergencies: [{ label: 'الشرطة', number: '190', icon: '🚓' }], places: [{ id: 'br-christ', name: 'قمة كوركوفادو وشاطئ كوباكابانا', cat: 'landmarks', lat: -22.9519, lng: -43.2105, rating: 4.9, address: 'ريو دي جانيرو', openHours: '08:00 ص – 07:00 م', desc: 'إحدى عجائب الدنيا السبع وإطلالة خيالية على المدينة والبحر.', tips: 'استقل القطار الجبلي صباحاً.' }] }
    ]
  },
  {
    id: 'argentina', name: 'الأرجنتين', englishName: 'Argentina', flag: '🇦🇷', continents: ['south_america'], capital: 'بوينس آيرس',
    currency: 'البيزو الأرجنتيني (ARS)', language: 'الإسبانية', callingCode: '+54', lat: -34.6037, lng: -58.3816, bestTime: 'أكتوبر – أبريل',
    desc: 'أرض الأنهار الجليدية في باتاغونيا وبوينس آيرس الأوروبية وشلالات إغوازو.',
    people: 'الأرجنتينيون دافئون وعاطفيون وعاشقون لكرة القدم والشواء (الأسادو).',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '911', icon: '🆘' }],
    provinces: [{ id: 'ar-ba', name: 'بوينس آيرس', isCapital: true, orderLabel: 'العاصمة', lat: -34.6037, lng: -58.3816, bestTime: 'أكتوبر – ديسمبر', desc: 'باريس أمريكا الجنوبية بمبانيها ومقاهيها الرائعة.', people: 'ودودون ومضيافون.', emergencies: [{ label: 'الطوارئ', number: '911', icon: '🆘' }], places: [{ id: 'ar-perito', name: 'النهر الجليدي بيريتو مورينو', cat: 'waterfalls', lat: -50.4957, lng: -73.1376, rating: 5.0, address: 'باتاغونيا', openHours: '08:00 ص – 04:00 م', desc: 'جدار جليدي أزرق ضخم ومذهل يتساقط في البحيرة.', tips: 'ارتدِ ملابس شتوية ثقيلة.' }] }]
  },
  {
    id: 'peru', name: 'بيرو', englishName: 'Peru', flag: '🇵🇪', continents: ['south_america'], capital: 'ليما',
    currency: 'السول البيروفي (PEN)', language: 'الإسبانية', callingCode: '+51', lat: -12.0464, lng: -77.0428, bestTime: 'مايو – أكتوبر',
    desc: 'موطن حضارة الإنكا ومدينة ماتشو بيتشو فوق السحاب وأشهر مطبخ لاتيني.',
    people: 'كرام ومضيافون وفخورون بتاريخهم.',
    emergencies: [{ label: 'الشرطة', number: '105', icon: '🚓' }, { label: 'الإسعاف', number: '106', icon: '🚑' }],
    provinces: [{ id: 'pe-lima', name: 'ليما وكوسكو', isCapital: true, orderLabel: 'العاصمة', lat: -12.0464, lng: -77.0428, bestTime: 'مايو – سبتمبر', desc: 'بوابة جبال الأنديز وماتشو بيتشو.', people: 'ودودون للغاية.', emergencies: [{ label: 'الشرطة', number: '105', icon: '🚓' }], places: [{ id: 'pe-machu', name: 'ماتشو بيتشو (المدينة المفقودة)', cat: 'landmarks', lat: -13.1631, lng: -72.5450, rating: 5.0, address: 'كوسكو', openHours: '06:00 ص – 05:30 م', desc: 'إحدى عجائب الدنيا السبع الجديدة فوق قمة الأنديز.', tips: 'احجز التذكرة والقطار قبل موعد السفر بشهرين.' }] }]
  },
  {
    id: 'colombia', name: 'كولومبيا', englishName: 'Colombia', flag: '🇨🇴', continents: ['south_america'], capital: 'بوغوتا',
    currency: 'البيزو الكولومبي (COP)', language: 'الإسبانية', callingCode: '+57', lat: 4.7110, lng: -74.0721, bestTime: 'ديسمبر – مارس',
    desc: 'أرض القهوة الفاخرة ومدينة الربيع الأبدي ميديلين وكارتاخينا الساحرة.',
    people: 'من أكثر الشعوب دفئاً وترحيباً بالزوار في العالم.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '123', icon: '🆘' }],
    provinces: [{ id: 'co-bogota', name: 'بوغوتا', isCapital: true, orderLabel: 'العاصمة', lat: 4.7110, lng: -74.0721, bestTime: 'ديسمبر – مارس', desc: 'مدينة جبلية ثقافية ومقاهي مختصة عالمية.', people: 'مبتسمون ولطفاء جداً.', emergencies: [{ label: 'الطوارئ', number: '123', icon: '🆘' }], places: [{ id: 'co-cocora', name: 'وادي كوكورا (أطول نخيل بالعالم)', cat: 'waterfalls', lat: 4.6378, lng: -75.4875, rating: 4.9, address: 'كينديو', openHours: 'نهاراً', desc: 'مناظر جبلية ضبابية ونخيل الشمع العملاق.', tips: 'مكان لا يُنسى لعشاق الطبيعة.' }] }]
  },

  // ===== أوقيانوسيا =====
  {
    id: 'australia', name: 'أستراليا', englishName: 'Australia', flag: '🇦🇺', continents: ['oceania'], capital: 'كانبرا',
    currency: 'الدولار الأسترالي (AUD)', language: 'الإنجليزية', callingCode: '+61', lat: -35.2809, lng: 149.1300, bestTime: 'أكتوبر – أبريل',
    desc: 'القارة الجزيرة بدار أوبرا سيدني والحاجز المرجاني العظيم والكنغر والكوالا وغولد كوست.',
    people: 'الأستراليون ودودون وبسطاء وعفويون ويحبون الطبيعة والشواطئ.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '000', icon: '🆘' }],
    provinces: [
      { id: 'au-canberra', name: 'كانبرا', isCapital: true, orderLabel: 'العاصمة', lat: -35.2809, lng: 149.1300, bestTime: 'أكتوبر – أبريل', desc: 'عاصمة هادئة وخضراء ومليئة بالمتاحف والبحيرات.', people: 'لطفاء ومنظمون.', emergencies: [{ label: 'الطوارئ', number: '000', icon: '🆘' }], places: [{ id: 'au-lake', name: 'بحيرة بيرلي غريفين والبرلمان', cat: 'parks', lat: -35.2966, lng: 149.1246, rating: 4.7, address: 'وسط كانبرا', openHours: '24 ساعة', desc: 'قلب كانبرا الأخضر وممشى الدراجات.', tips: 'رائع عند الغروب.' }] },
      { id: 'au-sydney', name: 'سيدني', orderLabel: 'جنوب شرق أستراليا', lat: -33.8688, lng: 151.2093, bestTime: 'أكتوبر – أبريل', desc: 'أشهر مدن أستراليا بأوبرا سيدني وجسر الميناء وشاطئ بوندي.', people: 'مبتسمون ومنفتحون.', emergencies: [{ label: 'الطوارئ', number: '000', icon: '🆘' }], places: [{ id: 'au-opera', name: 'دار أوبرا سيدني وجسر الميناء', cat: 'landmarks', lat: -33.8568, lng: 151.2153, rating: 5.0, address: 'ميناء سيدني', openHours: '24 ساعة', desc: 'أيقونة معمارية عالمية على واجهة الميناء.', tips: 'اركب العبّارة البحرية لمشاهدتها كاملة.' }] }
    ]
  },
  {
    id: 'new_zealand', name: 'نيوزيلندا', englishName: 'New Zealand', flag: '🇳🇿', continents: ['oceania'], capital: 'ويلينغتون',
    currency: 'الدولار النيوزيلندي (NZD)', language: 'الإنجليزية والماورية', callingCode: '+64', lat: -41.2865, lng: 174.7762, bestTime: 'ديسمبر – مارس',
    desc: 'أرض السحاب الأبيض الطويل والبحيرات الخيالية وميلفورد ساوند وكوينزتاون.',
    people: 'من ألطف شعوب العالم وأكثرهم احتراماً للطبيعة والزوار.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '111', icon: '🆘' }],
    provinces: [{ id: 'nz-wellington', name: 'ويلينغتون وكوينزتاون', isCapital: true, orderLabel: 'العاصمة', lat: -41.2865, lng: 174.7762, bestTime: 'ديسمبر – مارس', desc: 'طبيعة ساحرة وبحيرات صافية وجبال خلابة.', people: 'مسالمون ومضيافون.', emergencies: [{ label: 'الطوارئ', number: '111', icon: '🆘' }], places: [{ id: 'nz-milford', name: 'خليج ميلفورد ساوند', cat: 'waterfalls', lat: -44.6716, lng: 167.9256, rating: 5.0, address: 'الجزيرة الجنوبية', openHours: 'نهاراً', desc: 'شلالات عملاقة تصب من الجبال الشاهقة مباشرة في البحر.', tips: 'رحلة القارب فيه لا تُنسى.' }] }]
  },
  {
    id: 'fiji', name: 'فيجي', englishName: 'Fiji', flag: '🇫🇯', continents: ['oceania'], capital: 'سوفا',
    currency: 'الدولار الفيجي (FJD)', language: 'الإنجليزية والفيجية', callingCode: '+679', lat: -18.1416, lng: 178.4419, bestTime: 'مايو – أكتوبر',
    desc: 'جزر استوائية حالمة بشعاب مرجانية ومياه صافية وابتسامات لا تنتهي.',
    people: 'يحيّونك بكلمة (بولا!) الدافئة بابتسامة عريضة.',
    emergencies: [{ label: 'الطوارئ الموحدة', number: '911', icon: '🆘' }],
    provinces: [{ id: 'fj-suva', name: 'سوفا وجزر مامانوكا', isCapital: true, orderLabel: 'العاصمة', lat: -18.1416, lng: 178.4419, bestTime: 'مايو – أكتوبر', desc: 'أرخبيل الاستجمام الهادئ في المحيط الهادئ.', people: 'ودودون لأبعد حد.', emergencies: [{ label: 'الطوارئ', number: '911', icon: '🆘' }], places: [{ id: 'fj-reef', name: 'جزر مامانوكا المرجانية', cat: 'resorts', lat: -17.6500, lng: 177.1200, rating: 4.9, address: 'غرب فيجي', openHours: '24 ساعة', desc: 'منتجعات استوائية هادئة وسط المياه الفيروزية.', tips: 'جنة لعشاق الهدوء والغطس.' }] }]
  }
];
