/* ============================================================
   GMT INTERNATIONAL — script.js
   i18n (AR / FR / EN) + UI interactions + GMT Assistant chat
   ============================================================ */

/* ---------------------------------------------------------
   1) TRANSLATIONS
   --------------------------------------------------------- */
var translations = {

  ar: {
    perk1_t: "الخصومات",
    perk1_d: "عروض وخصومات مدروسة على مستوى نقاط البيع تحفّز الشراء وترفع حجم السلة دون المساس بصورة العلامة.",
    perk2_t: "التحليل",
    perk2_d: "تحليل البيانات الحية وأداء كل نقطة بيع لاتخاذ قرارات أسرع وأدق مبنية على أرقام حقيقية.",
    perk3_t: "التسويق",
    perk3_d: "حملات تسويقية متكاملة ميدانياً ورقمياً تصل إلى المتسوّق المناسب في الوقت المناسب.",
    perk4_t: "جوائز الوفاء",
    perk4_d: "برامج مكافآت تُكافئ العملاء الأوفياء وتحوّلهم إلى سفراء دائمين لعلامتك.",
    ai_title: "دخلت علامتك التجارية إلى ساحة المحادثات",
    ai_text1: "عزّز فرص اكتشاف متجرك عبر قنوات الذكاء الاصطناعي. يُتم المتسوقون عملية الدفع مباشرةً من داخل الدردشة، دون أي تدخّل منك. كل ذلك بدعم من",
    ai_link: "واجهات المتاجر القائمة على وكلاء الذكاء الاصطناعي",
    nav_home: "الرئيسية", nav_services: "خدماتنا", nav_about: "من نحن",
    nav_testimonials: "آراء العملاء", nav_contact: "تواصل معنا", nav_login: "دخول GMT eye",
        nav_hint_text: "يمكنك الوصول لكل المعلومات مباشرة عبر القائمة أعلاه، دون الحاجة للتمرير في الصفحة.",
    partners_label: "شركاؤنا",partners_label: "شركاؤنا",
    partners_see_all: "عرض الكل",
    partners_video_label: "دليل GMT التعريفي",
    partners_show_less: "إظهار أقل",

    hero_line1: "كل يوم، للجميع",
    hero_line2: "كل ما تحتاجه لتنمية أعمالك",
    hero_line3: "نضمن أفضل حلول الأعمال لعملائنا",
    hero_line4: "نقدّم حلولاً إبداعية للأعمال",
    map_hours: "أوقات العمل: من الاثنين إلى الجمعة",
    hero_eyebrow: "وكالة الميرشاندايزينغ والتسويق الميداني — تونس",
    hero_title_1: "نصنع حضوراً",
    hero_rotate_1: "كل ما تحتاجه لصنع الفارق",
    hero_rotate_2: "فريقنا يعمل على المساعدة في بروز منتجاتك",
    hero_rotate_3: "إنضم و كن واحداً من الفريق",
    ask_gpt: "اسأل ChatGPT عن GMT International",
    ask_claude: "اسأل Claude عن GMT International",
    svc_video_soon: "النص قريباً",
    svc1_win_title: "اجعل علامتك التجارية تتميّز",
    svc2_win_title: "نساعد علامتك التجارية على التميّز",
    svc3_win_title: "نجعل علامتك التجارية في متناول المستهلكين",
    svc4_win_title: "مروّجون وسفراء عالو الكفاءة ومدرَّبون جيداً",
    svc5_win_title: "نجمع الرؤى والمعطيات من شبكة واسعة من تجّار التجزئة",
    svc6_win_title: "GMT eye: برمجيتنا المخصّصة التي تعتمد على البيانات الحيّة",
    svc7_win_title: "مكافآت تحفيزية فعّالة تبني الولاء",
    svc8_win_title: "تدريب العاملين يساعد عملك على رفع الإنتاجية",
    svc_video_btn: "التفاصيل",
    team_show_more: "إظهار المزيد",
    svc_discover_btn: "اكتشف الخدمات",
    nav_partners: "الشركاء",
    team_name_ph: "الاسم الكامل", team_role_ph: "المنصب", team_ceo_role: "المدير العام",
    partners_see_all: "عرض كل الشركاء",
    team_join: "كن جزءاً من الفريق",
    why_title: "لماذا تختارنا",
    why_title_a: "لماذا",
    why_title_b: "تختارنا؟",
    why_yellow: "نحن وكالة تسويق ميداني رائدة",
    why_gray_1: "باستخدام مزيج من التكنولوجيا المتطورة والبيانات الحية والتحليلات التنبؤية،",
    why_gray_2: "يتولى خبراء التجزئة لدينا يومياً ابتكار طرق جديدة لبيع المزيد من المنتجات وتحقيق نمو طويل الأمد لجميع عملائنا.",
    why_pink: "نستثمر في التكنولوجيا والابتكار",
    about_rot_1: "ابدأ الآن",
    about_rot_2: "أنجزنا +24 مشروعاً سنوياً",
    nav_tagline: "كل ما تحتاجه لتنمية أعمالك",
    svc_rotate_1: "نضع منتجك في المكان الصحيح",
    svcdeck_txt_0: "ثماني خدمات ميدانية متكاملة: ميرشاندايزينغ، براندينغ وتركيب PLV، توزيع، ومروّجون ميدانيون، لنضع منتجك في المكان الصحيح داخل نقطة البيع.",
    svcdeck_txt_1: "تدقيق واستطلاعات السوق وتحليل بيانات EPOS لنحوّل ما يحدث في نقاط البيع إلى أرقام واضحة تدعم قراراتك.",
    svcdeck_txt_2: "GMT eye منصتنا الخاصة التي تعمل ببيانات حية: تتابع المخزون والزيارات والنتائج لحظة بلحظة من حساب العميل.",
    svcdeck_txt_3: "مروّجون وسفراء مدرَّبون، وبرامج حوافز وولاء، وتدريب ميداني مستمر، لفريق يعرف علامتك ويبيعها بثقة.",
    svc_rotate_2: "من المستودع إلى الرف… نحن معك",
    svc_rotate_3: "خدمات ميدانية بجودة تُرى",
    hero_title_2: "لا يُنافَس في الرفوف",
    hero_text: "منذ 2015، نرافق كبرى العلامات التجارية في تونس داخل نقاط البيع: من الميرشاندايزينغ والتوزيع إلى التدقيق الميداني وبرامج الولاء، بفريق ميداني وتقنية GMT eye لمتابعة أدائك لحظة بلحظة.",
    hero_cta: "اكتشف خدماتنا →",
    hero_panel_cta: "اطلب عرض أسعار",

    slide1_title: "تغطية ميدانية في كامل الجمهورية",
    slide1_text: "أكثر من 500 زيارة أسبوعية لنقاط البيع و10+ شركاء عالميين نثق بمنتجاتهم.",
    slide2_title: "ميرشاندايزينغ يرفع المبيعات",
    slide2_text: "عرض منتجاتك بالطريقة الأنسب لزيادة الظهور والتحويل داخل المتجر.",
    slide3_title: "بيانات حيّة عبر GMT eye",
    slide3_text: "متابعة أداء منتجاتك ومخزونك في الوقت الحقيقي أينما كنت.",

            services_discover_more: "اكتشف المزيد",
    video_placeholder_label: "مكان مخصص للفيديو — بانتظار الرابط",
    services_eyebrow: "خدماتنا",
    services_title: "كل ما تحتاجه علامتك لتنمو داخل نقطة البيع",
    services_subtitle: "ثماني خدمات متكاملة تغطي رحلة منتجك من المستودع إلى يد المستهلك.",
    services_see_all: "عرض كل الخدمات",
    services_show_steps: "عرض كخطوات",
    svc1_title: "الميرشاندايزينغ", svc1_text: "عرض منتجاتك بالشكل الذي يجعلها تتميّز فعلياً على الرفوف.",
    svc2_title: "البراندينغ وتركيب PLV", svc2_text: "مساعدة علامتك على البروز داخل المتجر بمواد عرض احترافية.",
    svc3_title: "التوزيع", svc3_text: "جعل منتجاتك في متناول المستهلك أينما كان.",
    svc4_title: "مروّجون ميدانيون", svc4_text: "سفراء علامتك يتمتعون بخبرة بيعية واسعة داخل نقاط البيع.",
    svc5_title: "تدقيق واستطلاعات السوق", svc5_text: "جمع معطيات دقيقة عبر شبكة واسعة من تجار التجزئة.",
    svc6_title: "تحليل ومعالجة البيانات EPOS", svc6_text: "تتبّع تطور وأداء منتجاتك بمؤشرات واضحة وقابلة للقياس.",
    svc7_title: "برامج الحوافز والولاء", svc7_text: "مكافآت تحفيزية تبني ولاءً حقيقياً تجاه علامتك.",
    svc8_title: "التدريب والفعاليات الميدانية", svc8_text: "تكوين الفرق الميدانية لخدمة أفضل لأعمالك.",

    eye_eyebrow: "تقنية GMT eye",
        eye_title: "راقب أداء منتجاتك في السوق لحظة بلحظة",
    eye_rotate_2: "بيانات حيّة من كل نقطة بيع",
    eye_rotate_3: "قرارات أذكى، أسرع",
    eye_text: "منصة GMT eye تعرض بيانات حيّة عن منتجات عملائنا، وتحلّل معطيات المبيعات لرصد الاتجاهات وتوفير اختصارات للمعلومات التي يحتاجها فريقنا الميداني يومياً. الدخول مخصص حصرياً لعملائنا الحاليين.",
    eye_feat1: "◆ متابعة المخزون داخل نقاط البيع في الوقت الحقيقي",
    eye_feat2: "◆ تحليلات تنبؤية لأداء المبيعات",
    eye_feat3: "◆ تقارير ميدانية فورية لفريق المبيعات",
    eye_panel_title: "دخول العملاء",
    eye_panel_text: "هذا الدخول مخصص للعملاء الحاصلين على حساب فقط، ولا يشمل إمكانية إنشاء حساب جديد.",
    eye_panel_btn: "تسجيل الدخول إلى GMT eye",

    about_eyebrow: "من نحن",
    about_title: "نبني علاقات، ونصبح جزءاً من فريقك، وننمّي علامتك",
    about_p1: "منذ تأسيسنا سنة 2015، نفخر بالعلاقات التي بنيناها مع العاملين داخل نقاط البيع، ما يمكّننا من تحقيق أقصى استفادة من كل زيارة وضمان أعلى مستوى خدمة ممكن.",
    about_p2: "نحب أن نصبح جزءاً من فريق عملائنا، وهذا يجعل موظفينا منغمسين فعلاً في ثقافة العلامة التجارية، فنفهم متطلبات كل حملة بدقة.",
    stat1: "مشروعاً سنوياً", stat2: "موظف بدوام كامل", stat3: "زيارة أسبوعية لنقاط البيع", stat4: "سنوات من الخبرة",

    testi_eyebrow: "آراء العملاء",
    testi_title: "قصص من عملاء وثقوا بفريقنا الميداني",
    testi1: "فريق GMT عنصر أساسي في تحقيق توزيع سريع وامتثال ممتاز للمساحات المخصصة لمنتجاتنا. علاقاتهم القوية داخل نقاط البيع تجعلهم امتداداً حقيقياً لفريق مبيعاتنا.",
    testi2: "يسعدنا العمل معكم، ونقدّر الجدية والاحترام المتبادل، دون أن ننسى الكفاءة والمهنية العالية في كل مهمة.",
    testi3: "كان الفريق الميداني عنصراً أساسياً في نمونا السريع، من خلال ضمان توفر منتجاتنا الدائم على الرفوف.",
    testi4: "العمل مع GMT وفرق المتاجر انعكس مباشرة على تحسّن أداء علامتنا في تجار التجزئة الذين استهدفناهم.",

    feedback_title: "شاركنا رأيك",
    feedback_subtitle: "هل تعاملت مع فريق GMT؟ أخبرنا برأيك باختصار.",
    feedback_name_placeholder: "اسمك",
    feedback_message_placeholder: "رأيك بإيجاز...",
    feedback_submit: "إرسال الرأي",
    feedback_success: "شكراً لك! تم تجهيز رأيك للإرسال عبر تطبيق البريد.",
    feedback_error_empty: "يرجى كتابة اسمك ورأيك قبل الإرسال.",

    footer_address: "عدد006، نهج حسن ابن نعمان — المنزه 7 - أريانة 2091، تونس",
    footer_links_title: "روابط سريعة",
    footer_sub_title: "اشترك في نشرتنا",
    footer_sub_text: "آخر أخبار الميرشاندايزينغ والتوزيع في تونس، مباشرة إلى بريدك.",
    footer_sub_placeholder: "بريدك الإلكتروني",
    footer_sub_btn: "اشتراك",
    footer_rights: "جميع الحقوق محفوظة.",
        footer_credit: "تصميم وتطوير — GMT International",
    cookie_text: "نستخدم ملفات تعريف الارتباط (Cookies) لتحسين تجربتك على الموقع.",
    cookie_accept: "موافق",
    cookie_learn_more: "معرفة المزيد",
    subscribe_success: "تم تسجيل بريدك بنجاح، شكراً لاشتراكك.",

    login_eyebrow: "منصة GMT eye",
    login_title: "تسجيل الدخول",
    login_subtitle: "هذا الدخول مخصص حصرياً لعملائنا الحاليين الذين يملكون حساباً على GMT eye. لا يمكن إنشاء حساب جديد من هذه الصفحة.",
    field_email: "البريد الإلكتروني",
    field_password: "كلمة المرور",
    remember_me: "تذكرني",
    forgot_password: "نسيت كلمة المرور؟",
    login_submit: "دخول",
    login_note: "لا تملك حساب عميل؟ <strong>يُرجى التواصل مباشرة مع فريق GMT International</strong> لتفعيل دخولك إلى المنصة.",
    back_link: "← العودة إلى الموقع الرئيسي",
    login_error_empty: "يرجى إدخال البريد الإلكتروني وكلمة المرور.",
    login_checking: "جاري التحقق من بيانات الدخول...",
    forgot_message: "يرجى التواصل مع فريق GMT International لإعادة تعيين كلمة المرور.",

        tooltip_partner: "انضم كشريك رسمي معنا",
        tooltip_eye: "منصة متابعة أداء عملائنا",
    tooltip_team: "فريقنا",
    team_eyebrow: "فريقنا",
    team_title: "الأشخاص الذين يقفون خلف GMT",
    partner_nav: "كن شريكاً",
    partner_rail_cta: "كن شريكاً معنا",
    partner_eyebrow: "شراكات جديدة",
    partner_title: "هل تريد أن تصبح شريكاً لـ GMT International؟",
    partner_subtitle: "عرّفنا بنفسك وبمنتجك، وسيتواصل معك فريقنا لدراسة إمكانية الشراكة.",
    field_fullname: "الاسم الكامل",
    field_company: "اسم الشركة",
    field_product: "قدّم منتجك أو شركتك",
    field_product_placeholder: "اكتب هنا عن منتجك، السوق المستهدف، ولماذا ترى GMT International شريكاً مناسباً...",
    partner_submit: "إرسال طلب الشراكة",
    partner_note: "سيتم فتح تطبيق البريد الإلكتروني لديك لإرسال الطلب مباشرة إلى فريق الشراكات.",
    partner_success: "تم تجهيز طلبك — أكمل الإرسال من تطبيق البريد الذي فُتح لديك.",
    partner_error_empty: "يرجى تعبئة جميع الحقول قبل الإرسال.",

    chat_title: "Gem",
    map_title: "موقعنا",
    map_sub: "أين تجدنا",
    map_open: "فتح في خرائط Google",
    chat_subtitle: "نجيبك عن الموقع وخدماتنا",
    chat_greeting: "أهلاً بك 👋 أنا Gem، شخصية GMT International الخيالية. اسألني عن خدماتنا، GMT eye، شركائنا، أو كيفية التواصل معنا.",
    chat_placeholder: "اكتب سؤالك هنا...",
    chat_send: "إرسال",
    chat_fallback: "شكراً لسؤالك! لا أملك إجابة دقيقة على ذلك حالياً، لكن يمكنك التواصل مباشرة مع فريقنا عبر قسم «تواصل معنا» أسفل الصفحة وسنعاود الاتصال بك بسرعة.",
        chat_r_greeting: "أهلاً بك! 👋 يسعدني مساعدتك. اسألني عن خدماتنا، GMT eye، شركائنا، أو طريقة التواصل معنا.",
    chat_r_services: "نقدّم 8 خدمات رئيسية: الميرشاندايزينغ، البراندينغ وPLV، التوزيع، مروّجون ميدانيون، تدقيق السوق، تحليل بيانات EPOS، برامج الولاء، والتدريب الميداني. يمكنك مشاهدة التفاصيل في قسم «خدماتنا».",
    chat_r_eye: "GMT eye هي منصتنا لمتابعة أداء منتجاتك ومخزونك في نقاط البيع لحظة بلحظة. الدخول مخصص للعملاء الحاليين فقط عبر زر «دخول GMT eye» في الأعلى.",
    chat_r_partners: "نعمل مع علامات عالمية مثل Haier Europe وGE Appliances وHoover وCandy وTCL وBIC وFisher & Paykel Healthcare وZerowatt. يمكنك رؤية شعاراتهم في القائمة الجانبية.",
    chat_r_contact: "يمكنك التواصل معنا عبر قسم «تواصل معنا» أسفل الصفحة، أو الاشتراك في نشرتنا البريدية لتصلك آخر الأخبار.",
    chat_r_about: "GMT International وكالة ميرشاندايزينغ وتسويق ميداني تأسست سنة 2015 في تونس، ولدينا أكثر من 100 موظف بدوام كامل و500+ زيارة أسبوعية لنقاط البيع.",
    chat_r_location: "مقرنا في عدد006، نهج حسن ابن نعمان، المنزه 7 - أريانة 2091، تونس، وفريقنا الميداني يغطي كامل الجمهورية.",
    chat_suggest_1: "ما هي GMT؟",
    chat_suggest_2: "أين تقع GMT؟",
    chat_suggest_3: "كيف أصبح شريكاً؟",
    chat_suggest_4: "ما هو GMT eye؟",
    chat_suggest_bye: "وداعاً",
    chat_r_bye: "شكراً لك! 👋 كان من دواعي سروري مساعدتك. أراك قريباً مع GMT International.",
    chat_r_hours: "فريقنا الميداني نشط طوال أيام الأسبوع لتغطية نقاط البيع، أما مكاتبنا فمتاحة في أوقات العمل الرسمية من الاثنين إلى الجمعة.",
    chat_r_pricing: "الأسعار تختلف حسب حجم المشروع ونوع الخدمة. يرجى طلب عرض أسعار عبر زر «اطلب عرض أسعار» في الصفحة الرئيسية وسيتواصل معك فريقنا."
  },

  fr: {
    perk1_t: "Remises",
    perk1_d: "Des offres et remises étudiées en point de vente pour stimuler l’achat sans abîmer l’image de la marque.",
    perk2_t: "Analyse",
    perk2_d: "Analyse des données en direct et de la performance de chaque magasin pour décider plus vite et mieux.",
    perk3_t: "Marketing",
    perk3_d: "Campagnes intégrées, sur le terrain et en ligne, pour toucher le bon client au bon moment.",
    perk4_t: "Récompenses de fidélité",
    perk4_d: "Des programmes qui récompensent les clients fidèles et en font des ambassadeurs de votre marque.",
    ai_title: "Votre marque entre dans l’arène des conversations",
    ai_text1: "Augmentez les chances que votre boutique soit découverte via les canaux d’IA. Les acheteurs finalisent leur paiement directement dans le chat, sans aucune intervention de votre part. Le tout grâce aux",
    ai_link: "vitrines agentiques basées sur des agents d’IA",
    nav_home: "Accueil", nav_services: "Services", nav_about: "À propos",
    nav_testimonials: "Témoignages", nav_contact: "Contact", nav_login: "Connexion GMT eye",
        nav_hint_text: "Vous pouvez accéder directement à toutes les informations via le menu ci-dessus, sans avoir à faire défiler la page.",
    partners_label: "Partenaires",partners_label: "Partenaires",
    partners_see_all: "Voir tout",
    partners_video_label: "Guide de présentation GMT",
    partners_show_less: "Afficher moins",

    hero_line1: "Chaque jour, pour tous",
    hero_line2: "Tout ce qu'il faut pour développer votre activité",
    hero_line3: "Nous garantissons la meilleure solution business à nos clients",
    hero_line4: "Nous proposons un business créatif",
    map_hours: "Horaires : du lundi au vendredi",
    hero_eyebrow: "Agence de merchandising et marketing terrain — Tunisie",
    hero_title_1: "Une présence en rayon",
    hero_rotate_1: "Tout ce qu'il vous faut pour faire la différence",
    hero_rotate_2: "Notre équipe s'engage à faire ressortir vos produits",
    hero_rotate_3: "Rejoignez-nous et faites partie de l'équipe",
    ask_gpt: "Demandez à ChatGPT à propos de GMT International",
    ask_claude: "Demandez à Claude à propos de GMT International",
    svc_video_soon: "Texte bientôt disponible",
    svc1_win_title: "Faites ressortir votre marque",
    svc2_win_title: "Aider votre marque à se démarquer",
    svc3_win_title: "Rendre votre marque accessible aux consommateurs",
    svc4_win_title: "Promoteurs et ambassadeurs hautement qualifiés et formés",
    svc5_win_title: "Recueillir des informations auprès d'un large éventail de détaillants",
    svc6_win_title: "GMT eye : notre logiciel sur mesure exploitant des données en direct",
    svc7_win_title: "Des récompenses motivantes qui fonctionnent et cultivent la fidélité",
    svc8_win_title: "Former les équipes aide votre entreprise à améliorer sa productivité",
    svc_video_btn: "Détails",
    team_show_more: "Afficher plus",
    svc_discover_btn: "Découvrir les services",
    nav_partners: "Partenaires",
    team_name_ph: "Nom complet", team_role_ph: "Poste", team_ceo_role: "Directeur général",
    partners_see_all: "Voir tous les partenaires",
    team_join: "Faites partie de l'équipe",
    why_title: "Pourquoi nous choisir",
    why_title_a: "Pourquoi",
    why_title_b: "nous choisir ?",
    why_yellow: "Nous sommes une agence de marketing terrain de premier plan",
    why_gray_1: "grâce à un mélange de technologies de pointe, de données en temps réel et d'analyses prédictives,",
    why_gray_2: "nos experts du retail s'emploient chaque jour à trouver de nouvelles façons de vendre davantage de produits et de créer une croissance durable pour tous nos clients.",
    why_pink: "Nous investissons dans la technologie et l'innovation",
    about_rot_1: "Lancez-vous",
    about_rot_2: "Nous réalisons +24 projets par an",
    nav_tagline: "Tout ce dont vous avez besoin pour développer votre entreprise",
    svc_rotate_1: "Votre produit, au bon endroit",
    svcdeck_txt_0: "Huit services terrain complets : merchandising, branding et pose de PLV, distribution et promoteurs, pour placer votre produit au bon endroit dans le point de vente.",
    svcdeck_txt_1: "Audits, études de marché et analyse des données EPOS : nous transformons ce qui se passe en magasin en chiffres clairs pour appuyer vos décisions.",
    svcdeck_txt_2: "GMT eye, notre plateforme exclusive à données en temps réel : stocks, visites et résultats suivis en direct depuis votre compte client.",
    svcdeck_txt_3: "Promoteurs et ambassadeurs formés, programmes de motivation et de fidélité, formation terrain continue : une équipe qui connaît votre marque et la vend avec confiance.",
    svc_rotate_2: "De l'entrepôt au rayon… on vous accompagne",
    svc_rotate_3: "Des services terrain dont on voit la qualité",
    hero_title_2: "qui ne laisse aucune place à la concurrence",
    hero_text: "Depuis 2015, nous accompagnons les plus grandes marques en Tunisie au cœur du point de vente : merchandising, distribution, audit terrain et programmes de fidélité, avec une équipe terrain et la technologie GMT eye pour suivre vos performances en temps réel.",
    hero_cta: "Découvrir nos services →",
    hero_panel_cta: "Demander un devis",

    slide1_title: "Une couverture terrain nationale",
    slide1_text: "Plus de 500 visites hebdomadaires en point de vente et 10+ partenaires internationaux nous font confiance.",
    slide2_title: "Un merchandising qui booste les ventes",
    slide2_text: "Une mise en avant optimale de vos produits pour plus de visibilité et de conversion en magasin.",
    slide3_title: "Des données en direct via GMT eye",
    slide3_text: "Suivez la performance de vos produits et de votre stock en temps réel, où que vous soyez.",

            services_discover_more: "Découvrir plus",
    video_placeholder_label: "Emplacement vidéo — en attente du lien",
    services_eyebrow: "Nos services",
    services_title: "Tout ce dont votre marque a besoin pour croître en point de vente",
    services_subtitle: "Huit services intégrés qui couvrent le parcours de votre produit, de l'entrepôt jusqu'au consommateur.",
    services_see_all: "Voir tous les services",
    services_show_steps: "Revenir aux étapes",
    svc1_title: "Merchandising", svc1_text: "Mettre en valeur vos produits pour qu'ils se démarquent réellement en rayon.",
    svc2_title: "Branding & installation PLV", svc2_text: "Aider votre marque à se démarquer en magasin grâce à un matériel de présentation professionnel.",
    svc3_title: "Distribution", svc3_text: "Rendre vos produits accessibles au consommateur, où qu'il se trouve.",
    svc4_title: "Promoteurs terrain", svc4_text: "Des ambassadeurs de votre marque avec une solide expérience commerciale en point de vente.",
    svc5_title: "Audit & études de marché", svc5_text: "Collecte de données précises via un large réseau de détaillants.",
    svc6_title: "Analyse des données EPOS", svc6_text: "Suivez l'évolution et la performance de vos produits avec des indicateurs clairs et mesurables.",
    svc7_title: "Programmes d'incentive & fidélité", svc7_text: "Des récompenses motivantes qui créent une fidélité réelle envers votre marque.",
    svc8_title: "Formation & animations terrain", svc8_text: "Former les équipes terrain pour un meilleur service à votre activité.",

    eye_eyebrow: "Technologie GMT eye",
    eye_title: "Suivez la performance de vos produits en temps réel",
    eye_rotate_2: "Des données en direct de chaque point de vente",
    eye_rotate_3: "Des décisions plus intelligentes, plus rapides",
    eye_text: "La plateforme GMT eye affiche des données en direct sur les produits de nos clients et analyse les ventes pour repérer les tendances, avec des raccourcis vers les informations dont notre équipe terrain a besoin au quotidien. L'accès est exclusivement réservé à nos clients actuels.",
    eye_feat1: "◆ Suivi du stock en point de vente en temps réel",
    eye_feat2: "◆ Analyses prédictives des ventes",
    eye_feat3: "◆ Rapports terrain instantanés pour l'équipe commerciale",
    eye_panel_title: "Espace clients",
    eye_panel_text: "Cet accès est réservé aux clients disposant déjà d'un compte, sans possibilité de créer un nouveau compte.",
    eye_panel_btn: "Se connecter à GMT eye",

    about_eyebrow: "À propos",
    about_title: "Nous construisons des relations, intégrons vos équipes, et développons votre marque",
    about_p1: "Depuis notre création en 2015, nous sommes fiers des relations construites avec les équipes en point de vente, ce qui nous permet de tirer le meilleur parti de chaque visite et de garantir le plus haut niveau de service possible.",
    about_p2: "Nous aimons devenir partie intégrante de l'équipe de nos clients, ce qui immerge réellement nos collaborateurs dans la culture de la marque et nous permet de comprendre précisément les exigences de chaque campagne.",
    stat1: "projets par an", stat2: "employés à temps plein", stat3: "visites hebdomadaires en point de vente", stat4: "années d'expérience",

    testi_eyebrow: "Témoignages",
    testi_title: "Des clients qui font confiance à notre équipe terrain",
    testi1: "L'équipe GMT est essentielle pour une distribution rapide et un excellent respect des espaces alloués à nos produits. Leurs relations solides en point de vente en font une véritable extension de notre équipe commerciale.",
    testi2: "C'est un plaisir de travailler avec vous : nous apprécions le sérieux et le respect mutuel, sans oublier l'efficacité et le grand professionnalisme sur chaque mission.",
    testi3: "L'équipe terrain a été essentielle à notre croissance rapide, en garantissant une disponibilité constante de nos produits en rayon.",
    testi4: "Travailler avec GMT et les équipes en magasin s'est directement traduit par une amélioration de la performance de notre marque chez les distributeurs ciblés.",

    feedback_title: "Partagez votre avis",
    feedback_subtitle: "Vous avez travaillé avec l'équipe GMT ? Dites-nous ce que vous en pensez.",
    feedback_name_placeholder: "Votre nom",
    feedback_message_placeholder: "Votre avis en quelques mots...",
    feedback_submit: "Envoyer mon avis",
    feedback_success: "Merci ! Votre avis est prêt à être envoyé via votre application e-mail.",
    feedback_error_empty: "Veuillez indiquer votre nom et votre avis avant d'envoyer.",

    footer_address: "N°006, rue Hassen Ibn Nooman — El Menzah 7, Ariana 2091, Tunisie",
    footer_links_title: "Liens rapides",
    footer_sub_title: "Abonnez-vous à notre newsletter",
    footer_sub_text: "Les dernières actualités du merchandising et de la distribution en Tunisie, directement dans votre boîte mail.",
    footer_sub_placeholder: "Votre adresse e-mail",
    footer_sub_btn: "S'abonner",
    footer_rights: "Tous droits réservés.",
        footer_credit: "Conception et développement — GMT International",
    cookie_text: "Nous utilisons des cookies pour améliorer votre expérience sur ce site.",
    cookie_accept: "Accepter",
    cookie_learn_more: "En savoir plus",
    subscribe_success: "Votre e-mail a bien été enregistré, merci pour votre inscription.",

    login_eyebrow: "Plateforme GMT eye",
    login_title: "Connexion",
    login_subtitle: "Cet accès est réservé exclusivement à nos clients actuels disposant d'un compte GMT eye. La création de compte n'est pas possible depuis cette page.",
    field_email: "Adresse e-mail",
    field_password: "Mot de passe",
    remember_me: "Se souvenir de moi",
    forgot_password: "Mot de passe oublié ?",
    login_submit: "Se connecter",
    login_note: "Vous n'avez pas de compte client ? <strong>Veuillez contacter directement l'équipe GMT International</strong> pour activer votre accès à la plateforme.",
    back_link: "← Retour au site principal",
    login_error_empty: "Veuillez saisir votre e-mail et votre mot de passe.",
    login_checking: "Vérification de vos identifiants...",
    forgot_message: "Veuillez contacter l'équipe GMT International pour réinitialiser votre mot de passe.",

        tooltip_partner: "Rejoignez-nous en tant que partenaire",
        tooltip_eye: "Plateforme de suivi pour nos clients",
    tooltip_team: "Notre équipe",
    team_eyebrow: "Notre équipe",
    team_title: "Les personnes derrière GMT",
    partner_nav: "Devenir partenaire",
    partner_rail_cta: "Devenir partenaire",
    partner_eyebrow: "Nouveaux partenariats",
    partner_title: "Vous souhaitez devenir partenaire de GMT International ?",
    partner_subtitle: "Présentez-vous ainsi que votre produit, notre équipe vous contactera pour étudier un partenariat possible.",
    field_fullname: "Nom complet",
    field_company: "Nom de l'entreprise",
    field_product: "Présentez votre produit ou votre entreprise",
    field_product_placeholder: "Décrivez ici votre produit, votre marché cible, et pourquoi GMT International serait un bon partenaire...",
    partner_submit: "Envoyer la demande de partenariat",
    partner_note: "Votre application e-mail s'ouvrira pour envoyer la demande directement à notre équipe partenariats.",
    partner_success: "Votre demande est prête — finalisez l'envoi depuis l'application e-mail ouverte.",
    partner_error_empty: "Veuillez remplir tous les champs avant d'envoyer.",

    chat_title: "Gem",
    map_title: "Où nous trouver",
    map_sub: "Notre adresse sur la carte",
    map_open: "Ouvrir dans Google Maps",
    chat_subtitle: "Nous répondons à vos questions",
    chat_greeting: "Bonjour 👋 Moi, c'est Gem, le personnage de GMT International. Posez-moi vos questions sur nos services, GMT eye, nos partenaires ou comment nous contacter.",
    chat_placeholder: "Écrivez votre question ici...",
    chat_send: "Envoyer",
    chat_fallback: "Merci pour votre question ! Je n'ai pas de réponse précise pour le moment, mais vous pouvez contacter directement notre équipe via la section « Contact » en bas de page, nous reviendrons vite vers vous.",
        chat_r_greeting: "Bonjour ! 👋 Ravi de vous aider. Posez-moi vos questions sur nos services, GMT eye, nos partenaires ou comment nous contacter.",
    chat_r_services: "Nous proposons 8 services principaux : merchandising, branding & PLV, distribution, promoteurs terrain, audit de marché, analyse de données EPOS, programmes de fidélité et formation terrain. Détails dans la section « Services ».",
    chat_r_eye: "GMT eye est notre plateforme de suivi en temps réel de la performance de vos produits et de votre stock en point de vente. L'accès est réservé aux clients actuels via le bouton « Connexion GMT eye » en haut de page.",
    chat_r_partners: "Nous travaillons avec des marques internationales telles que Haier Europe, GE Appliances, Hoover, Candy, TCL, BIC, Fisher & Paykel Healthcare et Zerowatt. Retrouvez leurs logos dans la barre latérale.",
    chat_r_contact: "Vous pouvez nous contacter via la section « Contact » en bas de page, ou vous abonner à notre newsletter pour recevoir nos actualités.",
    chat_r_about: "GMT International est une agence de merchandising et de marketing terrain fondée en 2015 en Tunisie, avec plus de 100 employés à temps plein et 500+ visites hebdomadaires en point de vente.",
    chat_r_location: "Notre siège est au N°006, rue Hassen Ibn Nooman, El Menzah 7, Ariana 2091, Tunisie, et notre équipe terrain couvre tout le pays.",
    chat_suggest_1: "Qu'est-ce que GMT ?",
    chat_suggest_2: "Où se trouve GMT ?",
    chat_suggest_3: "Comment devenir partenaire ?",
    chat_suggest_4: "Qu'est-ce que GMT eye ?",
    chat_suggest_bye: "Au revoir",
    chat_r_bye: "Merci ! 👋 Ce fut un plaisir de vous aider. À bientôt chez GMT International.",
    chat_r_hours: "Notre équipe terrain est active toute la semaine pour couvrir les points de vente ; nos bureaux sont ouverts aux horaires habituels du lundi au vendredi.",
    chat_r_pricing: "Les tarifs varient selon la taille du projet et le type de service. Merci de demander un devis via le bouton « Demander un devis » sur la page d'accueil ; notre équipe vous contactera."
  },

  en: {
    perk1_t: "Discounts",
    perk1_d: "Smart in-store offers and discounts that drive purchase and basket size without hurting the brand.",
    perk2_t: "Analytics",
    perk2_d: "Live data and per-store performance analysis for faster, sharper decisions.",
    perk3_t: "Marketing",
    perk3_d: "Integrated field and digital campaigns that reach the right shopper at the right time.",
    perk4_t: "Loyalty rewards",
    perk4_d: "Reward programs that turn loyal customers into lasting ambassadors for your brand.",
    ai_title: "Your brand has entered the conversation",
    ai_text1: "Boost the chances of your store being discovered through AI channels. Shoppers complete checkout right inside the chat, with no action needed from you. All powered by",
    ai_link: "agentic storefronts built on AI agents",
    nav_home: "Home", nav_services: "Services", nav_about: "About",
    nav_testimonials: "Testimonials", nav_contact: "Contact", nav_login: "GMT eye login",
        nav_hint_text: "You can access all information directly from the menu above, without needing to scroll.",
    partners_label: "Our partners",partners_label: "Our partners",
    partners_see_all: "See all",
    partners_video_label: "GMT introduction guide",
    partners_show_less: "Show less",

    hero_line1: "Everyday for everyone",
    hero_line2: "Everything you need to grow your business",
    hero_line3: "We make sure best business solution for our client",
    hero_line4: "We provide creative business",
    map_hours: "Working hours: Monday – Friday",
    hero_eyebrow: "Merchandising & field marketing agency — Tunisia",
    hero_title_1: "We build shelf presence",
    hero_rotate_1: "Everything you need to make the difference",
    hero_rotate_2: "Our team works to help your products stand out",
    hero_rotate_3: "Join us and become part of the team",
    ask_gpt: "Ask ChatGPT about GMT International",
    ask_claude: "Ask Claude about GMT International",
    svc_video_soon: "Text coming soon",
    svc1_win_title: "Make your brand stand out",
    svc2_win_title: "Helping your brand stand out",
    svc3_win_title: "Making your brand accessible to consumers",
    svc4_win_title: "Highly skilled and trained promoters & ambassadors",
    svc5_win_title: "Gathering insight across a wide range of retailers",
    svc6_win_title: "GMT eye: our bespoke software using live data",
    svc7_win_title: "Motivational rewards that work and cultivate loyalty",
    svc8_win_title: "Training workers will help your business improve productivity",
    svc_video_btn: "Details",
    team_show_more: "Show more",
    svc_discover_btn: "Discover services",
    nav_partners: "Partners",
    team_name_ph: "Full name", team_role_ph: "Role", team_ceo_role: "General Manager",
    partners_see_all: "See all partners",
    team_join: "Be part of the team",
    why_title: "Why choose us",
    why_title_a: "Why",
    why_title_b: "choose us?",
    why_yellow: "We are a leading field marketing agency",
    why_gray_1: "using a mix of cutting-edge technology, live data and predictive analytics,",
    why_gray_2: "our retail experts are tasked daily with coming up with new ways of selling more products and creating long-term growth for all of our clients.",
    why_pink: "We invest in technology and innovation",
    about_rot_1: "Just start",
    about_rot_2: "We complete +24 projects yearly",
    nav_tagline: "All you need to grow your business",
    svc_rotate_1: "Your product, in the right place",
    svcdeck_txt_0: "Eight complete field services: merchandising, branding and PLV installation, distribution and field promoters, putting your product in the right place inside the store.",
    svcdeck_txt_1: "Market audits and surveys plus EPOS data analysis, turning what happens in stores into clear numbers that support your decisions.",
    svcdeck_txt_2: "GMT eye, our own platform powered by live data: follow stock, visits and results moment by moment from your client account.",
    svcdeck_txt_3: "Trained promoters and ambassadors, motivation and loyalty programs, and ongoing field training: a team that knows your brand and sells it with confidence.",
    svc_rotate_2: "From warehouse to shelf — we're with you",
    svc_rotate_3: "Field services you can see the quality of",
    hero_title_2: "that leaves no room for competitors",
    hero_text: "Since 2015, we've been supporting leading brands in Tunisia inside the point of sale: merchandising, distribution, field audits and loyalty programs, backed by a field team and GMT eye technology to track your performance in real time.",
    hero_cta: "Discover our services →",
    hero_panel_cta: "Request a quote",

    slide1_title: "Nationwide field coverage",
    slide1_text: "Over 500 weekly point-of-sale visits and 10+ global partners who trust us with their products.",
    slide2_title: "Merchandising that drives sales",
    slide2_text: "Displaying your products the right way to boost visibility and conversion in store.",
    slide3_title: "Live data through GMT eye",
    slide3_text: "Track your product and stock performance in real time, wherever you are.",

            services_discover_more: "Discover more",
    video_placeholder_label: "Video placeholder — link coming soon",
    services_eyebrow: "Our services",
    services_title: "Everything your brand needs to grow at the point of sale",
    services_subtitle: "Eight integrated services covering your product's journey from warehouse to consumer.",
    services_see_all: "See all services",
    services_show_steps: "Show as steps",
    svc1_title: "Merchandising", svc1_text: "Displaying your products so they truly stand out on the shelf.",
    svc2_title: "Branding & POS material setup", svc2_text: "Helping your brand stand out in store with professional display materials.",
    svc3_title: "Distribution", svc3_text: "Making your products available to consumers wherever they are.",
    svc4_title: "Field promoters", svc4_text: "Brand ambassadors with strong sales experience at the point of sale.",
    svc5_title: "Market audits & surveys", svc5_text: "Gathering accurate data across a wide retailer network.",
    svc6_title: "EPOS data analysis", svc6_text: "Track your products' evolution and performance with clear, measurable indicators.",
    svc7_title: "Incentive & loyalty programs", svc7_text: "Motivating rewards that build genuine loyalty to your brand.",
    svc8_title: "Field training & activations", svc8_text: "Training field teams to better serve your business.",

    eye_eyebrow: "GMT eye technology",
        eye_title: "Monitor your products' market performance in real time",
    eye_rotate_2: "Live data from every point of sale",
    eye_rotate_3: "Smarter decisions, faster",
    eye_text: "The GMT eye platform shows live data on our clients' products and analyzes sales data to spot trends, with quick access to the information our field team needs every day. Access is exclusively reserved for our current clients.",
    eye_feat1: "◆ Real-time stock tracking at the point of sale",
    eye_feat2: "◆ Predictive sales performance analytics",
    eye_feat3: "◆ Instant field reports for the sales team",
    eye_panel_title: "Client login",
    eye_panel_text: "This login is reserved for clients who already have an account, with no option to create a new one.",
    eye_panel_btn: "Log in to GMT eye",

    about_eyebrow: "About us",
    about_title: "We build relationships, become part of your team, and grow your brand",
    about_p1: "Since our founding in 2015, we take pride in the relationships we've built with point-of-sale staff, allowing us to make the most of every visit and guarantee the highest possible level of service.",
    about_p2: "We love becoming part of our clients' teams, which truly immerses our staff in the brand's culture, so we understand the requirements of every campaign in detail.",
    stat1: "projects per year", stat2: "full-time employees", stat3: "weekly point-of-sale visits", stat4: "years of experience",

    testi_eyebrow: "Testimonials",
    testi_title: "Stories from clients who trust our field team",
    testi1: "The GMT team is essential in achieving fast distribution and excellent compliance with the shelf space allocated to our products. Their strong relationships at the point of sale make them a true extension of our sales team.",
    testi2: "We enjoy working with you, and we appreciate the seriousness and mutual respect, not to mention the efficiency and high professionalism on every assignment.",
    testi3: "The field team was essential to our rapid growth, by ensuring our products were constantly available on the shelf.",
    testi4: "Working with GMT and the in-store teams directly translated into improved performance for our brand at the retailers we targeted.",

    feedback_title: "Share your feedback",
    feedback_subtitle: "Worked with the GMT team? Tell us what you think.",
    feedback_name_placeholder: "Your name",
    feedback_message_placeholder: "Your feedback in a few words...",
    feedback_submit: "Send feedback",
    feedback_success: "Thank you! Your feedback is ready to send via your email app.",
    feedback_error_empty: "Please enter your name and feedback before sending.",

    footer_address: "No.006, Rue Hassen Ibn Nooman — El Menzah 7, Ariana 2091, Tunisia",
    footer_links_title: "Quick links",
    footer_sub_title: "Subscribe to our newsletter",
    footer_sub_text: "The latest merchandising and distribution news in Tunisia, straight to your inbox.",
    footer_sub_placeholder: "Your email address",
    footer_sub_btn: "Subscribe",
    footer_rights: "All rights reserved.",
        footer_credit: "Designed and developed — GMT International",
    cookie_text: "We use cookies to improve your experience on this site.",
    cookie_accept: "Accept",
    cookie_learn_more: "Learn more",
    subscribe_success: "Your email has been registered successfully, thank you for subscribing.",

    login_eyebrow: "GMT eye platform",
    login_title: "Log in",
    login_subtitle: "This login is exclusively reserved for our current clients who have a GMT eye account. Creating a new account is not possible from this page.",
    field_email: "Email address",
    field_password: "Password",
    remember_me: "Remember me",
    forgot_password: "Forgot your password?",
    login_submit: "Log in",
    login_note: "Don't have a client account? <strong>Please contact the GMT International team directly</strong> to activate your access to the platform.",
    back_link: "← Back to the main site",
    login_error_empty: "Please enter your email and password.",
    login_checking: "Checking your credentials...",
    forgot_message: "Please contact the GMT International team to reset your password.",

        tooltip_partner: "Join us as an official partner",
        tooltip_eye: "Client performance tracking platform",
    tooltip_team: "Our team",
    team_eyebrow: "Our team",
    team_title: "The people behind GMT",
    partner_nav: "Become a partner",
    partner_rail_cta: "Become a partner",
    partner_eyebrow: "New partnerships",
    partner_title: "Want to become a GMT International partner?",
    partner_subtitle: "Tell us about yourself and your product, and our team will reach out to discuss a possible partnership.",
    field_fullname: "Full name",
    field_company: "Company name",
    field_product: "Present your product or company",
    field_product_placeholder: "Tell us about your product, your target market, and why GMT International would be a good partner...",
    partner_submit: "Send partnership request",
    partner_note: "Your email app will open to send the request directly to our partnerships team.",
    partner_success: "Your request is ready — finish sending it from the email app that opened.",
    partner_error_empty: "Please fill in all fields before sending.",

    chat_title: "Gem",
    map_title: "Find us",
    map_sub: "Our location on the map",
    map_open: "Open in Google Maps",
    chat_subtitle: "We answer your questions",
    chat_greeting: "Hi there 👋 I'm Gem, GMT International's own character. Ask me about our services, GMT eye, our partners, or how to get in touch.",
    chat_placeholder: "Type your question here...",
    chat_send: "Send",
    chat_fallback: "Thanks for your question! I don't have a precise answer for that right now, but you can reach our team directly through the \"Contact\" section at the bottom of the page and we'll get back to you quickly.",
        chat_r_greeting: "Hi there! 👋 Happy to help. Ask me about our services, GMT eye, our partners, or how to reach us.",
    chat_r_services: "We offer 8 core services: merchandising, branding & POS material, distribution, field promoters, market audits, EPOS data analysis, loyalty programs, and field training. See the \"Services\" section for details.",
    chat_r_eye: "GMT eye is our platform for tracking your products' and stock's performance at the point of sale in real time. Access is reserved for current clients via the \"GMT eye login\" button at the top of the page.",
    chat_r_partners: "We work with global brands such as Haier Europe, GE Appliances, Hoover, Candy, TCL, BIC, Fisher & Paykel Healthcare, and Zerowatt. You can see their logos in the side rail.",
    chat_r_contact: "You can reach us via the \"Contact\" section at the bottom of the page, or subscribe to our newsletter for the latest news.",
    chat_r_about: "GMT International is a merchandising and field marketing agency founded in 2015 in Tunisia, with over 100 full-time employees and 500+ weekly point-of-sale visits.",
    chat_r_location: "Our office is at N.006, Rue Hassen Ibn Nooman, El Menzah 7, Ariana 2091, Tunisia, and our field team covers the whole country.",
    chat_suggest_1: "What is GMT?",
    chat_suggest_2: "Where is GMT located?",
    chat_suggest_3: "How do I become a partner?",
    chat_suggest_4: "What is GMT eye?",
    chat_suggest_bye: "Goodbye",
    chat_r_bye: "Thank you! 👋 It was a pleasure helping you. See you soon at GMT International.",
    chat_r_hours: "Our field team is active throughout the week to cover points of sale; our offices are open during regular business hours, Monday to Friday.",
    chat_r_pricing: "Pricing varies depending on project size and service type. Please request a quote via the \"Request a quote\" button on the homepage and our team will get in touch."
  },

  zh: {
    perk1_t: "折扣",
    perk1_d: "在门店层面精心设计的优惠与折扣，促进购买、提高客单价，同时维护品牌形象。",
    perk2_t: "数据分析",
    perk2_d: "实时数据与各门店表现分析，帮助更快、更准确地决策。",
    perk3_t: "营销",
    perk3_d: "线下与线上整合的营销活动，在合适的时间触达合适的消费者。",
    perk4_t: "忠诚奖励",
    perk4_d: "奖励忠实客户的计划，让他们成为您品牌的长期代言人。",
    ai_title: "您的品牌已进入对话场景",
    ai_text1: "通过人工智能渠道提升您的店铺被发现的机会。购物者可直接在聊天中完成付款，无需您任何干预。这一切由以下方案支持：",
    ai_link: "基于 AI 代理的智能店面",
    nav_home: "首页", nav_services: "服务", nav_about: "关于我们",
    nav_testimonials: "客户评价", nav_contact: "联系我们", nav_login: "GMT eye 登录",
        nav_hint_text: "您可以直接通过上方菜单访问所有信息，无需滚动页面。",
    partners_label: "合作伙伴",partners_label: "合作伙伴",
    partners_see_all: "查看全部",
    partners_video_label: "GMT 介绍指南",
    partners_show_less: "收起",

    hero_line1: "每一天，为每一个人",
    hero_line2: "发展业务所需的一切",
    hero_line3: "我们确保为客户提供最佳商业解决方案",
    hero_line4: "我们提供创意商业服务",
    map_hours: "工作时间：周一至周五",
    hero_eyebrow: "商品陈列与现场营销机构 — 突尼斯",
    hero_title_1: "打造无可比拟的",
    hero_rotate_1: "打造差异所需的一切",
    hero_rotate_2: "我们的团队致力于让您的产品脱颖而出",
    hero_rotate_3: "加入我们，成为团队的一员",
    ask_gpt: "向 ChatGPT 询问 GMT International",
    ask_claude: "向 Claude 询问 GMT International",
    svc_video_soon: "内容即将上线",
    svc1_win_title: "让您的品牌脱颖而出",
    svc2_win_title: "助力您的品牌脱颖而出",
    svc3_win_title: "让消费者轻松接触到您的品牌",
    svc4_win_title: "高技能、训练有素的推广员与品牌大使",
    svc5_win_title: "从众多零售商处收集市场洞察",
    svc6_win_title: "GMT eye：基于实时数据的专属软件",
    svc7_win_title: "行之有效、培养忠诚度的激励奖励",
    svc8_win_title: "培训员工将帮助您的企业提升生产力",
    svc_video_btn: "详情",
    team_show_more: "显示更多",
    svc_discover_btn: "探索服务",
    nav_partners: "合作伙伴",
    team_name_ph: "姓名", team_role_ph: "职位", team_ceo_role: "总经理",
    partners_see_all: "查看所有合作伙伴",
    team_join: "成为团队的一员",
    why_title: "为什么选择我们",
    why_title_a: "为什么",
    why_title_b: "选择我们？",
    why_yellow: "我们是一家领先的现场营销机构",
    why_gray_1: "我们结合前沿技术、实时数据和预测分析，",
    why_gray_2: "我们的零售专家每天都在想方设法销售更多产品，并为所有客户创造长期增长。",
    why_pink: "我们投资于技术与创新",
    about_rot_1: "即刻开始",
    about_rot_2: "我们每年完成 24+ 个项目",
    nav_tagline: "发展业务所需的一切",
    svc_rotate_1: "让您的产品出现在对的位置",
    svcdeck_txt_0: "八项完整的现场服务：陈列、品牌与 PLV 安装、分销以及现场促销员，让您的产品出现在门店的正确位置。",
    svcdeck_txt_1: "市场审计与调研以及 EPOS 数据分析，将门店里发生的一切转化为清晰的数据，支持您的决策。",
    svcdeck_txt_2: "GMT eye 是我们自主研发、基于实时数据的平台：在客户账户中实时跟踪库存、拜访与成果。",
    svcdeck_txt_3: "经过培训的促销员与品牌大使、激励与忠诚计划以及持续的现场培训，打造了解并自信销售您品牌的团队。",
    svc_rotate_2: "从仓库到货架，我们与您同行",
    svc_rotate_3: "看得见品质的现场服务",
    hero_title_2: "货架陈列存在感",
    hero_text: "自2015年以来，我们在突尼斯为各大知名品牌提供销售点服务：商品陈列、分销、现场审计和忠诚度计划，配备专业现场团队和 GMT eye 技术，实时追踪您的业绩表现。",
    hero_cta: "了解我们的服务 →",
    hero_panel_cta: "索取报价",

    slide1_title: "覆盖全国的现场服务网络",
    slide1_text: "每周超过500次销售点巡访，10多个国际品牌信赖我们的产品。",
    slide2_title: "提升销售的商品陈列",
    slide2_text: "以最佳方式展示您的产品，提高店内曝光率和转化率。",
    slide3_title: "通过 GMT eye 获取实时数据",
    slide3_text: "随时随地实时追踪您产品和库存的表现。",

            services_discover_more: "了解更多",
    video_placeholder_label: "视频占位 — 等待链接",
    services_eyebrow: "我们的服务",
    services_title: "您的品牌在销售点成长所需的一切",
    services_subtitle: "八项整合服务，覆盖产品从仓库到消费者手中的全过程。",
    services_see_all: "查看全部服务",
    services_show_steps: "以步骤查看",
    svc1_title: "商品陈列", svc1_text: "以真正脱颖而出的方式展示您的产品。",
    svc2_title: "品牌塑造与POS物料安装", svc2_text: "通过专业展示材料帮助您的品牌在店内脱颖而出。",
    svc3_title: "分销", svc3_text: "让消费者无论身在何处都能买到您的产品。",
    svc4_title: "现场推广员", svc4_text: "拥有丰富销售点经验的品牌大使。",
    svc5_title: "市场审计与调研", svc5_text: "通过庞大的零售网络收集精准数据。",
    svc6_title: "EPOS数据分析", svc6_text: "通过清晰、可衡量的指标追踪产品的发展和表现。",
    svc7_title: "激励与忠诚度计划", svc7_text: "打造真正忠于您品牌的激励性奖励机制。",
    svc8_title: "现场培训与活动", svc8_text: "培训现场团队，更好地服务您的业务。",

    eye_eyebrow: "GMT eye 技术",
        eye_title: "实时监控您产品在市场中的表现",
    eye_rotate_2: "来自每个销售点的实时数据",
    eye_rotate_3: "更智能、更快速的决策",
    eye_text: "GMT eye 平台展示客户产品的实时数据，分析销售数据以发现趋势，并为我们的现场团队每日所需信息提供快捷入口。此平台仅面向现有客户开放。",
    eye_feat1: "◆ 销售点库存实时追踪",
    eye_feat2: "◆ 预测性销售业绩分析",
    eye_feat3: "◆ 销售团队即时现场报告",
    eye_panel_title: "客户登录",
    eye_panel_text: "此登录入口仅供已有账户的客户使用，不提供新账户注册功能。",
    eye_panel_btn: "登录 GMT eye",

    about_eyebrow: "关于我们",
    about_title: "我们建立关系，融入您的团队，助力品牌成长",
    about_p1: "自2015年成立以来，我们为与销售点员工建立的关系感到自豪，这让我们能充分利用每次巡访，确保提供最高水平的服务。",
    about_p2: "我们乐于成为客户团队的一部分，这让我们的员工真正融入品牌文化，从而精准理解每次活动的需求。",
    stat1: "个年度项目", stat2: "名全职员工", stat3: "次每周销售点巡访", stat4: "年行业经验",

    testi_eyebrow: "客户评价",
    testi_title: "信任我们现场团队的客户故事",
    testi1: "GMT团队对实现快速分销和确保我们产品陈列空间的高度合规至关重要。他们在销售点的深厚关系使其成为我们销售团队真正的延伸。",
    testi2: "很高兴与你们合作，我们欣赏这种认真和相互尊重，更不用说每次任务中的高效率和专业精神了。",
    testi3: "现场团队对我们的快速增长至关重要，确保了我们产品在货架上的持续供应。",
    testi4: "与GMT及店内团队的合作直接提升了我们品牌在目标零售商处的业绩表现。",

    feedback_title: "分享您的反馈",
    feedback_subtitle: "与GMT团队合作过吗？告诉我们您的看法。",
    feedback_name_placeholder: "您的姓名",
    feedback_message_placeholder: "简要说明您的看法...",
    feedback_submit: "发送反馈",
    feedback_success: "谢谢！您的反馈已准备好通过邮件应用发送。",
    feedback_error_empty: "发送前请填写姓名和反馈内容。",

    footer_address: "突尼斯，阿里亚纳2091，梅纳扎7区，哈桑·本·努曼街006号",
    footer_links_title: "快速链接",
    footer_sub_title: "订阅我们的通讯",
    footer_sub_text: "突尼斯商品陈列与分销领域的最新资讯，直接发送至您的邮箱。",
    footer_sub_placeholder: "您的电子邮箱",
    footer_sub_btn: "订阅",
    footer_rights: "版权所有。",
        footer_credit: "设计与开发 — GMT International",
    cookie_text: "我们使用Cookie以改善您在本网站上的体验。",
    cookie_accept: "接受",
    cookie_learn_more: "了解更多",
    subscribe_success: "您的邮箱已成功注册，感谢您的订阅。",

    login_eyebrow: "GMT eye 平台",
    login_title: "登录",
    login_subtitle: "此登录入口仅面向拥有 GMT eye 账户的现有客户开放，本页面不支持创建新账户。",
    field_email: "电子邮箱",
    field_password: "密码",
    remember_me: "记住我",
    forgot_password: "忘记密码？",
    login_submit: "登录",
    login_note: "还没有客户账户？<strong>请直接联系 GMT International 团队</strong>以激活您的平台访问权限。",
    back_link: "← 返回主网站",
    login_error_empty: "请输入您的电子邮箱和密码。",
    login_checking: "正在验证您的登录信息...",
    forgot_message: "请联系 GMT International 团队重置您的密码。",

        tooltip_partner: "成为我们的官方合作伙伴",
        tooltip_eye: "客户业绩追踪平台",
    tooltip_team: "我们的团队",
    team_eyebrow: "我们的团队",
    team_title: "GMT 背后的团队成员",
    partner_nav: "成为合作伙伴",
    partner_rail_cta: "成为合作伙伴",
    partner_eyebrow: "新合作伙伴",
    partner_title: "您想成为 GMT International 的合作伙伴吗？",
    partner_subtitle: "向我们介绍您自己和您的产品，我们的团队将与您联系，探讨合作的可能性。",
    field_fullname: "全名",
    field_company: "公司名称",
    field_product: "介绍您的产品或公司",
    field_product_placeholder: "请在此描述您的产品、目标市场，以及为什么 GMT International 是合适的合作伙伴...",
    partner_submit: "发送合作申请",
    partner_note: "您的电子邮箱应用将打开，以便将申请直接发送给我们的合作伙伴团队。",
    partner_success: "您的申请已准备就绪 — 请在打开的邮箱应用中完成发送。",
    partner_error_empty: "请在发送前填写所有字段。",

    chat_title: "Gem",
    map_title: "找到我们",
    map_sub: "我们在地图上的位置",
    map_open: "在 Google 地图中打开",
    chat_subtitle: "为您解答关于网站的问题",
    chat_greeting: "您好 👋 我是 Gem，GMT International 的专属角色。您可以询问我们的服务、GMT eye、合作伙伴，或如何联系我们。",
    chat_placeholder: "在此输入您的问题...",
    chat_send: "发送",
    chat_fallback: "感谢您的提问！我目前没有确切的答案，但您可以通过页面底部的“联系我们”栏目直接联系我们的团队，我们会尽快回复您。",
        chat_r_greeting: "您好！👋 很高兴为您服务。您可以询问我们的服务、GMT eye、合作伙伴，或如何联系我们。",
    chat_r_services: "我们提供8项核心服务：商品陈列、品牌塑造与POS物料、分销、现场推广员、市场审计、EPOS数据分析、忠诚度计划和现场培训。详情请见“服务”栏目。",
    chat_r_eye: "GMT eye 是我们用于实时追踪产品和库存在销售点表现的平台。仅现有客户可通过页面顶部的“GMT eye 登录”按钮访问。",
    chat_r_partners: "我们与Haier Europe、GE Appliances、Hoover、Candy、TCL、BIC、Fisher & Paykel Healthcare和Zerowatt等国际品牌合作。您可以在侧边栏查看他们的标志。",
    chat_r_contact: "您可以通过页面底部的“联系我们”栏目联系我们，或订阅我们的通讯以获取最新资讯。",
    chat_r_about: "GMT International 是一家于2015年在突尼斯成立的商品陈列与现场营销机构，拥有100多名全职员工，每周巡访销售点超过500次。",
    chat_r_location: "我们的总部位于突尼斯阿里亚纳2091梅纳扎7区哈桑·本·努曼街006号，现场团队覆盖全国。",
    chat_suggest_1: "什么是GMT？",
    chat_suggest_2: "GMT位于哪里？",
    chat_suggest_3: "如何成为合作伙伴？",
    chat_suggest_4: "什么是GMT eye？",
    chat_suggest_bye: "再见",
    chat_r_bye: "谢谢！👋 很高兴为您服务，期待与 GMT International 再次相见。",
    chat_r_hours: "我们的现场团队全周活跃以覆盖销售点；我们的办公室在周一至周五的正常工作时间开放。",
    chat_r_pricing: "价格因项目规模和服务类型而异。请通过首页的“索取报价”按钮提出请求，我们的团队将与您联系。"
  },

  it: {
    perk1_t: "Sconti",
    perk1_d: "Offerte e sconti studiati nel punto vendita per stimolare l’acquisto senza danneggiare il brand.",
    perk2_t: "Analisi",
    perk2_d: "Dati in tempo reale e analisi delle prestazioni di ogni negozio per decisioni più rapide e precise.",
    perk3_t: "Marketing",
    perk3_d: "Campagne integrate sul campo e online per raggiungere il cliente giusto al momento giusto.",
    perk4_t: "Premi fedeltà",
    perk4_d: "Programmi che premiano i clienti fedeli e li trasformano in ambasciatori del tuo brand.",
    ai_title: "Il tuo brand è entrato nell’arena delle conversazioni",
    ai_text1: "Aumenta le possibilità che il tuo negozio venga scoperto tramite i canali di intelligenza artificiale. Gli acquirenti completano il pagamento direttamente nella chat, senza alcun intervento da parte tua. Il tutto grazie alle",
    ai_link: "vetrine agentiche basate su agenti di IA",
    nav_home: "Home", nav_services: "Servizi", nav_about: "Chi siamo",
    nav_testimonials: "Testimonianze", nav_contact: "Contatti", nav_login: "Accesso GMT eye",
        nav_hint_text: "Puoi accedere direttamente a tutte le informazioni tramite il menu qui sopra, senza dover scorrere la pagina.",
    partners_label: "I nostri partner",partners_label: "I nostri partner",
    partners_see_all: "Vedi tutto",
    partners_video_label: "Guida introduttiva GMT",
    partners_show_less: "Mostra meno",

    hero_line1: "Ogni giorno, per tutti",
    hero_line2: "Tutto ciò che serve per far crescere il tuo business",
    hero_line3: "Garantiamo la migliore soluzione di business ai nostri clienti",
    hero_line4: "Offriamo business creativo",
    map_hours: "Orari di lavoro: dal lunedì al venerdì",
    hero_eyebrow: "Agenzia di merchandising e marketing sul campo — Tunisia",
    hero_title_1: "Costruiamo una presenza a scaffale",
    hero_rotate_1: "Tutto ciò che serve per fare la differenza",
    hero_rotate_2: "Il nostro team lavora per far risaltare i tuoi prodotti",
    hero_rotate_3: "Unisciti a noi e fai parte del team",
    ask_gpt: "Chiedi a ChatGPT di GMT International",
    ask_claude: "Chiedi a Claude di GMT International",
    svc_video_soon: "Testo in arrivo",
    svc1_win_title: "Fai risaltare il tuo brand",
    svc2_win_title: "Aiutiamo il tuo brand a distinguersi",
    svc3_win_title: "Rendiamo il tuo brand accessibile ai consumatori",
    svc4_win_title: "Promoter e ambassador altamente qualificati e formati",
    svc5_win_title: "Raccogliamo insight da un'ampia gamma di retailer",
    svc6_win_title: "GMT eye: il nostro software su misura basato su dati in tempo reale",
    svc7_win_title: "Premi motivazionali che funzionano e alimentano la fedeltà",
    svc8_win_title: "Formare i collaboratori aiuta la tua azienda a migliorare la produttività",
    svc_video_btn: "Dettagli",
    team_show_more: "Mostra altro",
    svc_discover_btn: "Scopri i servizi",
    nav_partners: "Partner",
    team_name_ph: "Nome completo", team_role_ph: "Ruolo", team_ceo_role: "Direttore generale",
    partners_see_all: "Vedi tutti i partner",
    team_join: "Entra a far parte del team",
    why_title: "Perché sceglierci",
    why_title_a: "Perché",
    why_title_b: "sceglierci?",
    why_yellow: "Siamo un'agenzia leader nel field marketing",
    why_gray_1: "grazie a un mix di tecnologia all'avanguardia, dati in tempo reale e analisi predittive,",
    why_gray_2: "i nostri esperti retail sono impegnati ogni giorno a trovare nuovi modi per vendere più prodotti e creare una crescita a lungo termine per tutti i nostri clienti.",
    why_pink: "Investiamo in tecnologia e innovazione",
    about_rot_1: "Inizia ora",
    about_rot_2: "Completiamo +24 progetti all'anno",
    nav_tagline: "Tutto ciò che serve per far crescere il tuo business",
    svc_rotate_1: "Il tuo prodotto, al posto giusto",
    svcdeck_txt_0: "Otto servizi sul campo completi: merchandising, branding e installazione PLV, distribuzione e promoter, per collocare il tuo prodotto nel posto giusto del punto vendita.",
    svcdeck_txt_1: "Audit e indagini di mercato e analisi dei dati EPOS: trasformiamo ciò che accade nei punti vendita in numeri chiari a supporto delle tue decisioni.",
    svcdeck_txt_2: "GMT eye, la nostra piattaforma proprietaria basata su dati in tempo reale: scorte, visite e risultati seguiti momento per momento dal tuo account cliente.",
    svcdeck_txt_3: "Promoter e ambasciatori formati, programmi di motivazione e fedeltà e formazione continua sul campo: un team che conosce il tuo brand e lo vende con sicurezza.",
    svc_rotate_2: "Dal magazzino allo scaffale, siamo con te",
    svc_rotate_3: "Servizi sul campo di cui si vede la qualità",
    hero_title_2: "che non lascia spazio alla concorrenza",
    hero_text: "Dal 2015 affianchiamo i grandi marchi in Tunisia nel punto vendita: merchandising, distribuzione, audit sul campo e programmi fedeltà, con un team sul territorio e la tecnologia GMT eye per monitorare le vostre performance in tempo reale.",
    hero_cta: "Scopri i nostri servizi →",
    hero_panel_cta: "Richiedi un preventivo",

    slide1_title: "Copertura sul campo su tutto il territorio",
    slide1_text: "Oltre 500 visite settimanali nei punti vendita e 10+ partner internazionali che si fidano dei nostri servizi.",
    slide2_title: "Un merchandising che aumenta le vendite",
    slide2_text: "Esposizione ottimale dei vostri prodotti per una maggiore visibilità e conversione in negozio.",
    slide3_title: "Dati in tempo reale con GMT eye",
    slide3_text: "Monitorate le performance dei vostri prodotti e del vostro stock in tempo reale, ovunque vi troviate.",

            services_discover_more: "Scopri di più",
    video_placeholder_label: "Spazio video — link in arrivo",
    services_eyebrow: "I nostri servizi",
    services_title: "Tutto ciò di cui il vostro marchio ha bisogno per crescere nel punto vendita",
    services_subtitle: "Otto servizi integrati che coprono il percorso del vostro prodotto, dal magazzino al consumatore.",
    services_see_all: "Vedi tutti i servizi",
    services_show_steps: "Mostra come passaggi",
    svc1_title: "Merchandising", svc1_text: "Esporre i vostri prodotti in modo che si distinguano davvero sullo scaffale.",
    svc2_title: "Branding e allestimento materiali POP", svc2_text: "Aiutare il vostro marchio a distinguersi in negozio con materiali espositivi professionali.",
    svc3_title: "Distribuzione", svc3_text: "Rendere i vostri prodotti disponibili al consumatore ovunque si trovi.",
    svc4_title: "Promotori sul campo", svc4_text: "Ambasciatori del marchio con solida esperienza commerciale nel punto vendita.",
    svc5_title: "Audit e ricerche di mercato", svc5_text: "Raccolta di dati precisi attraverso un'ampia rete di rivenditori.",
    svc6_title: "Analisi dei dati EPOS", svc6_text: "Monitorare l'evoluzione e le performance dei vostri prodotti con indicatori chiari e misurabili.",
    svc7_title: "Programmi di incentivazione e fedeltà", svc7_text: "Ricompense motivanti che creano una fedeltà autentica verso il vostro marchio.",
    svc8_title: "Formazione e attivazioni sul campo", svc8_text: "Formare i team sul campo per servire al meglio la vostra attività.",

    eye_eyebrow: "Tecnologia GMT eye",
        eye_title: "Monitorate le performance dei vostri prodotti sul mercato in tempo reale",
    eye_rotate_2: "Dati in diretta da ogni punto vendita",
    eye_rotate_3: "Decisioni più intelligenti, più rapide",
    eye_text: "La piattaforma GMT eye mostra dati in tempo reale sui prodotti dei nostri clienti e analizza i dati di vendita per individuare le tendenze, con accesso rapido alle informazioni di cui il nostro team sul campo ha bisogno ogni giorno. L'accesso è riservato esclusivamente ai nostri clienti attuali.",
    eye_feat1: "◆ Monitoraggio dello stock nel punto vendita in tempo reale",
    eye_feat2: "◆ Analisi predittive delle performance di vendita",
    eye_feat3: "◆ Report sul campo istantanei per il team commerciale",
    eye_panel_title: "Area clienti",
    eye_panel_text: "Questo accesso è riservato ai clienti che dispongono già di un account, senza possibilità di crearne uno nuovo.",
    eye_panel_btn: "Accedi a GMT eye",

    about_eyebrow: "Chi siamo",
    about_title: "Costruiamo relazioni, diventiamo parte del vostro team e facciamo crescere il vostro marchio",
    about_p1: "Dalla nostra fondazione nel 2015, siamo orgogliosi delle relazioni costruite con il personale dei punti vendita, che ci permettono di sfruttare al meglio ogni visita e garantire il massimo livello di servizio possibile.",
    about_p2: "Amiamo diventare parte del team dei nostri clienti: questo immerge realmente i nostri collaboratori nella cultura del marchio, permettendoci di comprendere con precisione le esigenze di ogni campagna.",
    stat1: "progetti all'anno", stat2: "dipendenti a tempo pieno", stat3: "visite settimanali nei punti vendita", stat4: "anni di esperienza",

    testi_eyebrow: "Testimonianze",
    testi_title: "Storie di clienti che si fidano del nostro team sul campo",
    testi1: "Il team GMT è essenziale per garantire una distribuzione rapida e un'ottima conformità agli spazi assegnati ai nostri prodotti. Le loro solide relazioni nel punto vendita li rendono una vera estensione del nostro team commerciale.",
    testi2: "È un piacere lavorare con voi: apprezziamo la serietà e il rispetto reciproco, oltre all'efficienza e all'alta professionalità in ogni incarico.",
    testi3: "Il team sul campo è stato essenziale per la nostra rapida crescita, garantendo una disponibilità costante dei nostri prodotti sullo scaffale.",
    testi4: "Lavorare con GMT e i team in negozio si è tradotto direttamente in un miglioramento delle performance del nostro marchio presso i rivenditori target.",

    feedback_title: "Condividi la tua opinione",
    feedback_subtitle: "Hai lavorato con il team GMT? Raccontaci la tua esperienza.",
    feedback_name_placeholder: "Il tuo nome",
    feedback_message_placeholder: "La tua opinione in breve...",
    feedback_submit: "Invia la tua opinione",
    feedback_success: "Grazie! La tua opinione è pronta per essere inviata tramite la tua app email.",
    feedback_error_empty: "Inserisci il tuo nome e la tua opinione prima di inviare.",

    footer_address: "N°006, Rue Hassen Ibn Nooman — El Menzah 7, Ariana 2091, Tunisia",
    footer_links_title: "Link rapidi",
    footer_sub_title: "Iscriviti alla nostra newsletter",
    footer_sub_text: "Le ultime notizie sul merchandising e la distribuzione in Tunisia, direttamente nella vostra casella di posta.",
    footer_sub_placeholder: "Il tuo indirizzo email",
    footer_sub_btn: "Iscriviti",
    footer_rights: "Tutti i diritti riservati.",
        footer_credit: "Progettazione e sviluppo — GMT International",
    cookie_text: "Utilizziamo i cookie per migliorare la tua esperienza su questo sito.",
    cookie_accept: "Accetta",
    cookie_learn_more: "Scopri di più",
    subscribe_success: "La tua email è stata registrata con successo, grazie per l'iscrizione.",

    login_eyebrow: "Piattaforma GMT eye",
    login_title: "Accedi",
    login_subtitle: "Questo accesso è riservato esclusivamente ai nostri clienti attuali che dispongono di un account GMT eye. Da questa pagina non è possibile creare un nuovo account.",
    field_email: "Indirizzo email",
    field_password: "Password",
    remember_me: "Ricordami",
    forgot_password: "Password dimenticata?",
    login_submit: "Accedi",
    login_note: "Non hai un account cliente? <strong>Contatta direttamente il team GMT International</strong> per attivare il tuo accesso alla piattaforma.",
    back_link: "← Torna al sito principale",
    login_error_empty: "Inserisci la tua email e la tua password.",
    login_checking: "Verifica delle credenziali in corso...",
    forgot_message: "Contatta il team GMT International per reimpostare la tua password.",

        tooltip_partner: "Diventa nostro partner ufficiale",
        tooltip_eye: "Piattaforma di monitoraggio clienti",
    tooltip_team: "Il nostro team",
    team_eyebrow: "Il nostro team",
    team_title: "Le persone dietro GMT",
    partner_nav: "Diventa partner",
    partner_rail_cta: "Diventa partner",
    partner_eyebrow: "Nuove partnership",
    partner_title: "Vuoi diventare partner di GMT International?",
    partner_subtitle: "Presentati insieme al tuo prodotto: il nostro team ti contatterà per valutare una possibile collaborazione.",
    field_fullname: "Nome completo",
    field_company: "Nome dell'azienda",
    field_product: "Presenta il tuo prodotto o la tua azienda",
    field_product_placeholder: "Descrivi qui il tuo prodotto, il mercato di riferimento, e perché GMT International sarebbe un buon partner...",
    partner_submit: "Invia la richiesta di partnership",
    partner_note: "Si aprirà la tua applicazione email per inviare la richiesta direttamente al nostro team partnership.",
    partner_success: "La tua richiesta è pronta — completa l'invio dall'applicazione email che si è aperta.",
    partner_error_empty: "Compila tutti i campi prima di inviare.",

    chat_title: "Gem",
    map_title: "Dove siamo",
    map_sub: "La nostra posizione sulla mappa",
    map_open: "Apri in Google Maps",
    chat_subtitle: "Rispondiamo alle tue domande",
    chat_greeting: "Ciao 👋 Sono Gem, il personaggio di GMT International. Chiedimi pure dei nostri servizi, di GMT eye, dei nostri partner o di come contattarci.",
    chat_placeholder: "Scrivi qui la tua domanda...",
    chat_send: "Invia",
    chat_fallback: "Grazie per la tua domanda! Al momento non ho una risposta precisa, ma puoi contattare direttamente il nostro team tramite la sezione \"Contatti\" in fondo alla pagina: ti risponderemo rapidamente.",
        chat_r_greeting: "Ciao! 👋 Felice di aiutarti. Chiedimi pure dei nostri servizi, di GMT eye, dei nostri partner o di come contattarci.",
    chat_r_services: "Offriamo 8 servizi principali: merchandising, branding e materiali POP, distribuzione, promotori sul campo, audit di mercato, analisi dati EPOS, programmi fedeltà e formazione sul campo. Dettagli nella sezione \"Servizi\".",
    chat_r_eye: "GMT eye è la nostra piattaforma per monitorare in tempo reale le performance dei vostri prodotti e del vostro stock nel punto vendita. L'accesso è riservato ai clienti attuali tramite il pulsante \"Accesso GMT eye\" in cima alla pagina.",
    chat_r_partners: "Collaboriamo con marchi internazionali come Haier Europe, GE Appliances, Hoover, Candy, TCL, BIC, Fisher & Paykel Healthcare e Zerowatt. Trovate i loro loghi nella barra laterale.",
    chat_r_contact: "Potete contattarci tramite la sezione \"Contatti\" in fondo alla pagina, oppure iscrivervi alla nostra newsletter per ricevere le ultime notizie.",
    chat_r_about: "GMT International è un'agenzia di merchandising e marketing sul campo fondata nel 2015 in Tunisia, con oltre 100 dipendenti a tempo pieno e più di 500 visite settimanali nei punti vendita.",
    chat_r_location: "La nostra sede è al N°006, Rue Hassen Ibn Nooman, El Menzah 7, Ariana 2091, Tunisia, e il nostro team sul campo copre tutto il paese.",
    chat_suggest_1: "Cos'è GMT?",
    chat_suggest_2: "Dove si trova GMT?",
    chat_suggest_3: "Come diventare partner?",
    chat_suggest_4: "Cos'è GMT eye?",
    chat_suggest_bye: "Arrivederci",
    chat_r_bye: "Grazie! 👋 È stato un piacere aiutarti. A presto da GMT International.",
    chat_r_hours: "Il nostro team sul campo è attivo tutta la settimana per coprire i punti vendita; i nostri uffici sono aperti nei normali orari lavorativi, dal lunedì al venerdì.",
    chat_r_pricing: "I prezzi variano in base alle dimensioni del progetto e al tipo di servizio. Richiedi un preventivo tramite il pulsante \"Richiedi un preventivo\" sulla homepage: il nostro team ti contatterà."
  }
};

var slideOrder = ['slide1', 'slide2', 'slide3'];
var currentLang = 'ar';
var slideIndex = 0;

/* ---------------------------------------------------------
   2) APPLY LANGUAGE
   --------------------------------------------------------- */
function applyLanguage(lang) {
  if (!translations[lang]) lang = 'ar';
  currentLang = lang;
  var dict = translations[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  try { localStorage.setItem('gmt_lang', lang); } catch (e) {}

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      if (key === 'login_note') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
    var key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  document.querySelectorAll('[data-i18n-tooltip]').forEach(function (el) {
    var key = el.getAttribute('data-i18n-tooltip');
    if (dict[key] !== undefined) el.setAttribute('data-tooltip', dict[key]);
  });

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.classList.toggle('is-active', btn.getAttribute('data-lang') === lang);
  });

  renderSlide();
  renderChatStatic();
}

function renderSlide() {
  var dict = translations[currentLang];
  var key = slideOrder[slideIndex];
  var titleEl = document.getElementById('slideTitle');
  var textEl = document.getElementById('slideText');
  if (titleEl && dict[key + '_title']) titleEl.textContent = dict[key + '_title'];
  if (textEl && dict[key + '_text']) textEl.textContent = dict[key + '_text'];
}

/* ---------------------------------------------------------
   3) DOM READY — wire up everything
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {

  /* -- initial language: saved preference or Arabic default -- */
  var savedLang = 'ar';
  try { savedLang = localStorage.getItem('gmt_lang') || 'ar'; } catch (e) {}
  applyLanguage(savedLang);

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Hero services carousel ---------- */
  var prevBtn = document.getElementById('prevSlide');
  var nextBtn = document.getElementById('nextSlide');

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', function () {
      slideIndex = (slideIndex - 1 + slideOrder.length) % slideOrder.length;
      renderSlide();
    });
    nextBtn.addEventListener('click', function () {
      slideIndex = (slideIndex + 1) % slideOrder.length;
      renderSlide();
    });
  }

  /* ---------- Newsletter subscribe (visual only) ---------- */
  var subscribeForm = document.getElementById('subscribeForm');
  var subscribeNote = document.getElementById('subscribeNote');

  if (subscribeForm && subscribeNote) {
    subscribeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = subscribeForm.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        subscribeNote.textContent = translations[currentLang].subscribe_success;
        subscribeForm.reset();
      }
    });
  }

  /* ---------- Login form (client-side placeholder) ---------- */
  var loginForm = document.getElementById('loginForm');
  var loginStatus = document.getElementById('loginStatus');
  var forgotLink = document.getElementById('forgotLink');

  if (loginForm && loginStatus) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('email').value.trim();
      var password = document.getElementById('password').value.trim();

      if (!email || !password) {
        loginStatus.textContent = translations[currentLang].login_error_empty;
        loginStatus.className = 'form-status is-error';
        return;
      }

      // NOTE: front-end placeholder only.
      // Replace this block with a real authentication request to your backend/API.
      loginStatus.textContent = translations[currentLang].login_checking;
      loginStatus.className = 'form-status is-ok';
    });
  }

  if (forgotLink) {
    forgotLink.addEventListener('click', function (e) {
      e.preventDefault();
      if (loginStatus) {
        loginStatus.textContent = translations[currentLang].forgot_message;
        loginStatus.className = 'form-status is-ok';
      }
    });
  }

  /* ---------- Become a Partner form (mailto-based, no backend) ---------- */
  var partnerForm = document.getElementById('partnerForm');
  var partnerStatus = document.getElementById('partnerStatus');

  if (partnerForm && partnerStatus) {
    partnerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var fullname = document.getElementById('p_fullname').value.trim();
      var company = document.getElementById('p_company').value.trim();
      var email = document.getElementById('p_email').value.trim();
      var product = document.getElementById('p_product').value.trim();

      if (!fullname || !company || !email || !product) {
        partnerStatus.textContent = translations[currentLang].partner_error_empty;
        partnerStatus.className = 'form-status is-error';
        return;
      }

      // NOTE: front-end only — uses the visitor's own email client (mailto:).
      // For automatic delivery without opening an email app, connect this
      // form later to a backend endpoint or a service like Formspree/EmailJS.
      var subject = 'طلب شراكة جديد - ' + company;
      var body =
        'الاسم الكامل: ' + fullname + '\n' +
        'اسم الشركة: ' + company + '\n' +
        'البريد الإلكتروني للرد: ' + email + '\n\n' +
        'وصف المنتج / الشركة:\n' + product;

      var mailtoLink = 'mailto:partners@gmtinternational.tn' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      window.location.href = mailtoLink;

      partnerStatus.textContent = translations[currentLang].partner_success;
      partnerStatus.className = 'form-status is-ok';
    });
  }

  /* ---------- Feedback form (testimonials section, mailto-based) ---------- */
  var feedbackForm = document.getElementById('feedbackForm');
  var feedbackStatus = document.getElementById('feedbackStatus');

  if (feedbackForm && feedbackStatus) {
    feedbackForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('fb_name').value.trim();
      var message = document.getElementById('fb_message').value.trim();

      if (!name || !message) {
        feedbackStatus.textContent = translations[currentLang].feedback_error_empty;
        feedbackStatus.className = 'form-status is-error';
        return;
      }

      var subject = 'رأي جديد من زائر الموقع - ' + name;
      var body = 'الاسم: ' + name + '\n\nالرأي:\n' + message;
      var mailtoLink = 'mailto:contact@gmt-tn.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      window.location.href = mailtoLink;

      feedbackStatus.textContent = translations[currentLang].feedback_success;
      feedbackStatus.className = 'form-status is-ok';
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- GMT Assistant chat widget ---------- */
  initChatWidget();

  /* ---------- New: theme, scroll progress, back-to-top, animated stats ---------- */
  initTheme();
  initScrollProgress();
  initServicesDropdown();
  initServiceCardVideos();
  initPartnersDropdown();
  (function(){var h=document.querySelector('.site-header');if(!h)return;function t(){h.classList.toggle('is-scrolled',(window.scrollY||document.documentElement.scrollTop)>60);}window.addEventListener('scroll',t,{passive:true});t();})();
  initBackToTop();
  initStatCounters();

  /* ---------- New: intro splash screen ---------- */
  initIntroScreen();

  /* ---------- New: rotating image carousels (hero + about) ---------- */
  /* Disabled: these slots are now video placeholders, see initVideoPlaceholders() */

  /* ---------- New: persistent floating stats badge/dashboard ---------- */
  initStatsBadge();

  /* ---------- New: services stepped reveal + See All toggle ---------- */
  initServicesStepper();

  /* ---------- New: partners "See all" modal ---------- */
  initPartnersModal();

  /* ---------- New: partners list continuous auto-scroll ---------- */
  initPartnersAutoScroll();

  /* ---------- New: services workflow lightbox ---------- */
  initWorkflowModal();

  /* ---------- New: GMT eye video lightbox ---------- */
  initEyeVideoModal();

  /* ---------- New: rotating hero title ---------- */
  initHeroRotator();
  initAboutRotator();
  initLangDropdown();
  initServicesPhotos();
  initServicesSlides();
  initWhyPhotos();
  initWhyShots();
  initMapSection();
  initTypingHeadings();
  initTeamModal();
  initServicesRotator();

  /* ---------- New: rotating GMT eye title ---------- */
  initEyeTitleRotator();

  /* ---------- New: cookie consent banner ---------- */
  initCookieConsent();

  /* ---------- New: nav hint banner ---------- */
  initNavHint();
});

/* ---------------------------------------------------------
   4) GMT ASSISTANT — simple keyword-based chat widget
   --------------------------------------------------------- */
var chatKeywordMap = [
  { keys: ['goodbye', 'bye', 'au revoir', 'arrivederci', 'وداع', 'مع السلامة', '再见'], reply: 'chat_r_bye' },
  { keys: ['hello', 'hi', 'hey', 'hola', 'مرحبا', 'اهلا', 'أهلا', 'سلام', 'bonjour', 'salut', 'coucou', 'ciao', 'buongiorno', 'buonasera', '你好', '嗨', '您好'], reply: 'chat_r_greeting' },
  { keys: ['خدم', 'service', 'ميرشاندايز', 'merchandis', 'براندينغ', 'brand', 'توزيع', 'distrib'], reply: 'chat_r_services' },
  { keys: ['اين', 'أين', 'وين', 'موقع', 'عنوان', 'location', 'address', 'located', 'où est', 'où se', 'dove si trova', 'dove siete', '在哪', '位于', '地址'], reply: 'chat_r_location' },
  { keys: ['شريك', 'partner', 'partenaire', '合作伙伴', 'haier', 'hoover', 'candy', 'tcl', 'bic', 'zerowatt', 'fisher', 'paykel', 'ge '], reply: 'chat_r_partners' },
  { keys: ['eye', 'آي', 'اي', 'منصة', 'platform', 'دخول', 'login', 'مخزون', 'stock'], reply: 'chat_r_eye' },
  { keys: ['تواصل', 'contact', 'اتصال', 'phone', 'هاتف', 'ايميل', 'email', 'بريد'], reply: 'chat_r_contact' },
  { keys: ['من نحن', 'about', 'what is gmt', 'ما هي', 'ما هو', "qu'est-ce", 'cos\'è', '什么是', 'تاريخ', 'history', 'تأسس', 'founded', 'شركة', 'company'], reply: 'chat_r_about' },
  { keys: ['وقت', 'ساعات', 'hour', 'دوام', 'schedule', 'يوم'], reply: 'chat_r_hours' },
  { keys: ['سعر', 'ثمن', 'تكلفة', 'price', 'cost', 'devis', 'quote', 'tarif'], reply: 'chat_r_pricing' }
];

/* ملصقات Gem: ضع مسار صورة صغيرة لكل سؤال/إجابة (PNG شفاف مثلاً). تظهر الصورة أولاً ثم تظهر الإجابة في الشات.
   اترك المسار فارغاً '' لعدم عرض ملصق. */
var GEM_STICKERS = {
  chat_greeting:   '',   // أول رسالة ترحيب عند فتح الشات
  chat_r_greeting: '',   // مرحبا / hello
  chat_r_services: '',   // سؤال الخدمات
  chat_r_eye:      '',   // سؤال GMT eye
  chat_r_partners: '',   // سؤال الشركاء / كيف أصبح شريكاً
  chat_r_location: '',   // أين تقع GMT
  chat_r_contact:  '',   // التواصل
  chat_r_about:    '',   // ما هي GMT
  chat_r_hours:    '',   // أوقات الدوام
  chat_r_pricing:  '',   // الأسعار
  chat_r_bye:      '',   // عند الضغط على Goodbye
  chat_fallback:   ''    // عندما لا يفهم السؤال
};

/* صور Gem: ضع اسم/مسار صورة لكل سؤال (PNG/JPG/WebP). مثال: 'gem-services.png' (يُبحث عنها في assets/gem/ ثم assets/ ...).
   إذا وُضعت صورة تظهر كبيرة مع الإجابة في الشات؛ اتركها '' لعدم عرض صورة. */
var GEM_IMAGES = {
  chat_greeting:   '',   // أول رسالة ترحيب عند فتح الشات
  chat_r_greeting: '',   // مرحبا / hello
  chat_r_services: '',   // سؤال الخدمات
  chat_r_eye:      '',   // سؤال GMT eye
  chat_r_partners: '',   // سؤال الشركاء / كيف أصبح شريكاً
  chat_r_location: '',   // أين تقع GMT
  chat_r_contact:  '',   // التواصل
  chat_r_about:    '',   // ما هي GMT
  chat_r_hours:    '',   // أوقات الدوام
  chat_r_pricing:  '',   // الأسعار
  chat_r_bye:      '',   // عند الضغط على Goodbye
  chat_fallback:   ''    // عندما لا يفهم السؤال
};
/* true = إجابات Gem بالصور فقط (بدون أي نص). false = الصورة ثم النص تحتها */
var GEM_IMAGE_ONLY = false;
/* true = أثناء التجربة: إذا لم تُحمَّل صورة تظهر رسالة تحذير حمراء داخل الشات تشرح السبب. غيّرها إلى false قبل نشر الموقع. */
var GEM_DEBUG = false;

var chatInitialized = false;
var chatHistoryLog = []; // {who:'bot'|'user', key?:string, text?:string}

function initChatWidget() {
  if (chatInitialized) return;
  chatInitialized = true;

  var toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'chat-toggle';
  toggle.id = 'chatToggle';
  toggle.setAttribute('aria-label', 'Gem');
  /* small image slot inside the messages bubble: put the file at assets/logos/chat-bubble.png */
  var bubbleImg = document.createElement('img');
  bubbleImg.className = 'chat-toggle__img';
  bubbleImg.alt = '';
  bubbleImg.addEventListener('load', function () { toggle.classList.add('has-img'); });
  var bubbleTry = 0;
  bubbleImg.addEventListener('error', function () {
    toggle.classList.remove('has-img');
    if (bubbleTry++ === 0) bubbleImg.src = 'assets/logos/chat-bubble.png';
  });
  bubbleImg.src = 'assets/gem/gem.png';   /* وجه Gem على زر الشات (يُجرَّب أولاً)، وإلا assets/logos/chat-bubble.png */
  toggle.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
  toggle.appendChild(bubbleImg);

  var panel = document.createElement('div');
  panel.className = 'chat-panel';
  panel.id = 'chatPanel';
  panel.innerHTML =
    '<div class="chat-panel__header">' +
      '<img class="chat-avatar" src="assets/gem/gem.png" alt="" onerror="this.style.display=\'none\'">' +
      '<div>' +
        '<strong data-i18n="chat_title">Gem</strong>' +
        '<span data-i18n="chat_subtitle">نجيبك عن الموقع وخدماتنا</span>' +
      '</div>' +
      '<button type="button" class="chat-close" id="chatClose" aria-label="close">×</button>' +
    '</div>' +
    '<div class="chat-panel__body" id="chatBody"></div>' +
    '<div class="chat-suggestions" id="chatSuggestions">' +
      '<button type="button" class="chat-suggestion-btn" data-i18n="chat_suggest_1">ما هي GMT؟</button>' +
      '<button type="button" class="chat-suggestion-btn" data-i18n="chat_suggest_2">أين تقع GMT؟</button>' +
      '<button type="button" class="chat-suggestion-btn" data-i18n="chat_suggest_3">كيف أصبح شريكاً؟</button>' +
      '<button type="button" class="chat-suggestion-btn" data-i18n="chat_suggest_4">ما هو GMT eye؟</button>' +
      '<button type="button" class="chat-suggestion-btn chat-suggestion-btn--bye" data-i18n="chat_suggest_bye">Goodbye</button>' +
    '</div>' +
    '<form class="chat-panel__form" id="chatForm">' +
      '<input type="text" id="chatInput" data-i18n-placeholder="chat_placeholder" placeholder="اكتب سؤالك هنا..." autocomplete="off">' +
      '<button type="submit" data-i18n="chat_send">إرسال</button>' +
    '</form>';

  document.body.appendChild(toggle);
  document.body.appendChild(panel);
  var tSt = document.getElementById('chatToggleSticker');
  if (tSt) tSt.addEventListener('click', function () { toggle.click(); });

  /* stickers live in index.html (#chatStickers) */
  var stickers = document.getElementById('chatStickers') || document.createElement('div');

  toggle.addEventListener('click', function () {
    var isOpen = panel.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    stickers.classList.toggle('is-open', isOpen);
    if (isOpen && chatHistoryLog.length === 0) {
      pushChatMessage('bot', 'chat_greeting');
    }
  });

  document.getElementById('chatClose').addEventListener('click', function () {
    panel.classList.remove('is-open');
    toggle.classList.remove('is-open');
    stickers.classList.remove('is-open');
  });

  function sendChatText(value) {
    value = (value || '').trim();
    if (!value) return;
    pushChatMessage('user', null, value);

    setTimeout(function () {
      var replyKey = matchChatReply(value);
      pushChatMessage('bot', replyKey);
      if (replyKey === 'chat_r_bye') setTimeout(function () { var c = document.getElementById('chatClose'); if (c) c.click(); }, 2800);
    }, 450);
  }

  document.getElementById('chatForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = document.getElementById('chatInput');
    sendChatText(input.value);
    input.value = '';
  });

  document.getElementById('chatSuggestions').addEventListener('click', function (e) {
    var btn = e.target.closest('.chat-suggestion-btn');
    if (!btn) return;
    sendChatText(btn.textContent);
  });

  // apply current language strings to the freshly-created widget
  applyLanguage(currentLang);
}

function matchChatReply(text) {
  var lower = text.toLowerCase();
  for (var i = 0; i < chatKeywordMap.length; i++) {
    var entry = chatKeywordMap[i];
    for (var j = 0; j < entry.keys.length; j++) {
      if (lower.indexOf(entry.keys[j]) !== -1) return entry.reply;
    }
  }
  return 'chat_fallback';
}

function pushChatMessage(who, key, rawText) {
  chatHistoryLog.push({ who: who, key: key, text: rawText });
  renderChatMessage(who, key, rawText);
}

function renderChatMessage(who, key, rawText) {
  var body = document.getElementById('chatBody');
  if (!body) return;
  var bubble = document.createElement('div');
  bubble.className = 'chat-bubble chat-bubble--' + who;
  if (key) bubble.setAttribute('data-i18n-msg', key);
  bubble.textContent = key ? translations[currentLang][key] : rawText;
  var imageSrc = (who === 'bot' && key && GEM_IMAGES[key]) ? GEM_IMAGES[key] : '';
  var hasImage = false;
  if (imageSrc) {
    var gi = document.createElement('img');
    gi.className = 'chat-image';
    gi.alt = '';
    var ic = imageSrc.indexOf('/') === -1
      ? ['assets/gem/', 'assets/', 'assets/images/', 'assets/logos/', ''].map(function (d) { return d + imageSrc; })
      : [imageSrc];
    var ii = 0;
    gi.addEventListener('load', function () { body.scrollTop = body.scrollHeight; });
    gi.addEventListener('error', function () {
      ii++;
      if (ii < ic.length) { gi.src = ic[ii]; }
      else {
        console.warn('Gem image not found: ' + imageSrc + ' (tried: ' + ic.join(', ') + ')');
        if (GEM_DEBUG) {
          var note = document.createElement('div');
          note.className = 'chat-video-note';
          note.textContent = '\u26a0 Gem image problem: "' + imageSrc + '" - file not found in assets/gem/ (check the name and the extension, e.g. .png).';
          gi.replaceWith(note);
        } else { gi.remove(); }
      }
    });
    gi.src = ic[0];
    body.appendChild(gi);
    hasImage = true;
  }
  var stickerSrc = (!hasImage && who === 'bot' && key && GEM_STICKERS[key]) ? GEM_STICKERS[key] : '';
  if (stickerSrc) {
    var st = document.createElement('img');
    st.className = 'chat-sticker';
    st.alt = '';
    /* a bare file name (e.g. 'gemwave.png') is searched in the usual folders */
    var cands = stickerSrc.indexOf('/') === -1
      ? ['assets/gem/', 'assets/', 'assets/images/', 'assets/logos/', ''].map(function (d) { return d + stickerSrc; })
      : [stickerSrc];
    var ci = 0;
    st.addEventListener('error', function () {
      ci++;
      if (ci < cands.length) st.src = cands[ci];
      else { console.warn('Gem sticker not found: ' + stickerSrc + ' (tried: ' + cands.join(', ') + ')'); st.remove(); }
    });
    st.src = cands[0];
    body.appendChild(st);
    bubble.classList.add('chat-bubble--after-sticker');
  }
  if (GEM_IMAGE_ONLY && who === 'bot') {
    /* no text answers: only the image. While testing (GEM_DEBUG) an empty answer shows a dashed slot telling which key needs an image */
    if (!hasImage && !stickerSrc && GEM_DEBUG && key) {
      var slot = document.createElement('div');
      slot.className = 'chat-image-slot';
      slot.textContent = '\ud83d\uddbc ' + key + "  ->  GEM_IMAGES['" + key + "']";
      body.appendChild(slot);
    }
  } else {
    body.appendChild(bubble);
  }
  body.scrollTop = body.scrollHeight;
}

/* Re-render static widget labels + replay translated bot messages on language change */
function renderChatStatic() {
  var body = document.getElementById('chatBody');
  if (!body) return;
  body.innerHTML = '';
  chatHistoryLog.forEach(function (m) {
    renderChatMessage(m.who, m.key, m.text);
  });
}

/* ---------------------------------------------------------
   5) NEW: Day / Night theme toggle (persisted)
   --------------------------------------------------------- */
function applyTheme(theme) {
  if (theme !== 'dark' && theme !== 'light') theme = 'light';
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('gmt_theme', theme); } catch (e) {}
  var btn = document.getElementById('themeToggle');
  if (btn) {
    btn.innerHTML = theme === 'dark'
      ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.2" y1="4.2" x2="5.6" y2="5.6"/><line x1="18.4" y1="18.4" x2="19.8" y2="19.8"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.2" y1="19.8" x2="5.6" y2="18.4"/><line x1="18.4" y1="5.6" x2="19.8" y2="4.2"/></svg>'
      : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode');
  }
}

function initTheme() {
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'themeToggle';
  btn.className = 'theme-toggle';

  var nav = document.getElementById('mainNav');
  if (nav) {
    (nav.querySelector('.nav-side--right') || nav).appendChild(btn);
  } else {
    btn.classList.add('theme-toggle--floating');
    document.body.appendChild(btn);
  }

  var saved = 'light';
  try { saved = localStorage.getItem('gmt_theme') || 'light'; } catch (e) {}
  applyTheme(saved);

  btn.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

/* ---------------------------------------------------------
   6) NEW: scroll progress bar (easier orientation on long pages)
   --------------------------------------------------------- */
function initScrollProgress() {
  var bar = document.createElement('div');
  bar.id = 'scrollProgress';
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);

  function update() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + '%';
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ---------------------------------------------------------
   7) NEW: back-to-top floating button (easier navigation on long pages)
   --------------------------------------------------------- */
function initBackToTop() {
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'backToTop';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>';
  document.body.appendChild(btn);

  window.addEventListener('scroll', function () {
    btn.classList.toggle('is-visible', (window.scrollY || document.documentElement.scrollTop) > 500);
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------------------------------------------------
   8) NEW: animated stat counters (re-triggers each time visible)
   --------------------------------------------------------- */
function initStatCounters() {
  var statEls = document.querySelectorAll('.stat-grid strong');
  if (!statEls.length || !('IntersectionObserver' in window)) return;

  statEls.forEach(function (el) {
    if (!el.getAttribute('data-target')) {
      el.setAttribute('data-target', el.textContent.trim());
    }
  });

  function animateCount(el) {
    var raw = el.getAttribute('data-target');
    var match = raw.match(/(\D*)(\d+)(\D*)/);
    if (!match) return;
    var prefix = match[1], target = parseInt(match[2], 10), suffix = match[3];
    var duration = 1200;
    var startTime = null;

    function step(ts) {
      if (!startTime) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(eased * target);
      el.textContent = prefix + value + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = raw;
    }
    requestAnimationFrame(step);
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) animateCount(entry.target);
    });
  }, { threshold: 0.5 });

  statEls.forEach(function (el) { observer.observe(el); });
}

/* ---------------------------------------------------------
   9) NEW: intro splash screen (shown on every load/reload)
   --------------------------------------------------------- */
function initIntroScreen() {
  var intro = document.getElementById('introScreen');
  if (!intro) return;

  /* the intro plays on every load / reload of the home page */
  document.body.classList.add('intro-locked');

  function hideIntro() {
    intro.classList.add('is-hidden');
    document.body.classList.remove('intro-locked');
  }

  var vid = document.getElementById('introVideo');
  var hasVideo = vid && (vid.getAttribute('src') || '').trim() !== '';
  var autoHide = null;
  if (hasVideo) {
    intro.classList.add('has-video');
    vid.addEventListener('ended', hideIntro);
    vid.addEventListener('error', function () { console.warn('Intro video could not be loaded: ' + vid.getAttribute('src')); hideIntro(); });
    vid.addEventListener('playing', function () { vid.classList.add('is-playing'); });
    var pp = vid.play();
    if (pp && pp.catch) pp.catch(hideIntro);
  } else {
    /* no video yet: skip the intro entirely */
    intro.style.display = 'none';
    document.body.classList.remove('intro-locked');
    return;
  }

  intro.addEventListener('click', function () {
    if (vid) { try { vid.pause(); } catch (e) {} }
    clearTimeout(autoHide);
    hideIntro();
  });
}


/* ---------------------------------------------------------
   10) NEW: rotating image carousels (hero + about section)
   Each slot cycles through its images automatically,
   crossfading every 4 seconds, looping forever.
   --------------------------------------------------------- */
var CAROUSEL_IMAGES = {
  hero: [
    "data:image/jpeg;base64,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",
    "data:image/jpeg;base64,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"
  ],
  about1: [
    "data:image/jpeg;base64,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",
    "data:image/jpeg;base64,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"
  ],
  about2: [
    "data:image/jpeg;base64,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",
    "data:image/jpeg;base64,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"
  ]
};

function initImageCarousel(containerId, images, altText, intervalMs) {
  var el = document.getElementById(containerId);
  if (!el || !images || !images.length) return;

  el.classList.add('carousel-slot');
  images.forEach(function (src, i) {
    var img = document.createElement('img');
    img.src = src;
    img.alt = altText || '';
    if (i === 0) img.classList.add('is-active');
    el.appendChild(img);
  });

  if (images.length < 2) return;

  var slides = el.querySelectorAll('img');
  var index = 0;
  setInterval(function () {
    slides[index].classList.remove('is-active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('is-active');
  }, intervalMs || 4000);
}

function initImageCarousels() {
  initImageCarousel('about1Carousel', CAROUSEL_IMAGES.about1, 'فريق GMT في اجتماع عمل', 4000);
  initImageCarousel('about2Carousel', CAROUSEL_IMAGES.about2, 'فريق GMT يتعاون في المكتب', 4000);
}

/* ---------------------------------------------------------
   11) NEW: persistent floating stats badge + dashboard popup
   Stays visible while scrolling. Click opens a small panel
   with the About-us stats (same colors), closable by button.
   --------------------------------------------------------- */
function initStatsBadge() {
  var statEls = document.querySelectorAll('.stat-grid > div');
  if (!statEls.length) return;

  var entries = [];
  var dotColors = ['#F2B705', '#E53935', '#2E9E4A', 'var(--ink)'];
  statEls.forEach(function (el, i) {
    var strongEl = el.querySelector('strong');
    var spanEl = el.querySelector('span');
    if (!strongEl || !spanEl) return;
    entries.push({
      value: strongEl.getAttribute('data-target') || strongEl.textContent.trim(),
      labelKey: spanEl.getAttribute('data-i18n'),
      fallbackLabel: spanEl.textContent.trim(),
      color: dotColors[i] || 'var(--ink)'
    });
  });
  if (!entries.length) return;

  var badge = document.createElement('button');
  badge.type = 'button';
  badge.className = 'stats-badge';
  badge.id = 'statsBadge';
  badge.setAttribute('aria-label', 'GMT stats');
  badge.innerHTML = '<svg class="eye-svg" viewBox="0 0 48 32" width="30" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 16C8 6 16 2 24 2s16 4 22 14c-6 10-14 14-22 14S8 26 2 16z"/><circle class="eye-iris" cx="24" cy="16" r="7"/><circle class="eye-pupil" cx="24" cy="16" r="3" fill="currentColor" stroke="none"/></svg><span class="stats-badge__label">' + ((translations[currentLang] && translations[currentLang].nav_login) || 'GMT eye login') + '</span>';
  badge.setAttribute('aria-label', 'GMT eye login');

  var panel = document.createElement('div');
  panel.className = 'stats-dashboard';
  panel.id = 'statsDashboard';

  var rowsHtml = entries.map(function (e) {
    var label = (e.labelKey && translations[currentLang][e.labelKey]) || e.fallbackLabel;
    return '<div class="stats-dashboard__row">' +
      '<span class="stats-dashboard__dot" style="background:' + e.color + '"></span>' +
      '<strong>' + e.value + '</strong>' +
      '<span>' + label + '</span>' +
      '</div>';
  }).join('');

  panel.innerHTML =
    '<div class="stats-dashboard__header">' +
      '<strong>GMT International</strong>' +
      '<button type="button" class="stats-dashboard__close" id="statsDashboardClose" aria-label="close">×</button>' +
    '</div>' +
    rowsHtml;

  document.body.appendChild(badge);
  document.body.appendChild(panel);

  badge.addEventListener('click', function () {
    window.location.href = 'login.html';
  });
  document.getElementById('statsDashboardClose').addEventListener('click', function () {
    panel.classList.remove('is-open');
  });
  document.addEventListener('click', function (e) {
    if (!panel.contains(e.target) && e.target !== badge && !badge.contains(e.target)) {
      panel.classList.remove('is-open');
    }
  });
}

/* ---------------------------------------------------------
   12) NEW: services stepped reveal (one card at a time,
   auto-advancing) with dot navigation and a "See all"
   toggle that switches to the full grid.
   --------------------------------------------------------- */
function initServicesStepper() {
  var grid = document.getElementById('servicesGrid');
  var stepsWrap = document.getElementById('servicesSteps');
  var seeAllBtn = document.getElementById('servicesSeeAll');
  if (!grid || !stepsWrap || !seeAllBtn) return;

  var cards = grid.querySelectorAll('.service-card');
  if (!cards.length) return;

  var index = 0;
  var timer = null;
  var stepped = true;

  cards.forEach(function (card, i) {
    var dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'services-steps__dot';
    if (i === 0) dot.classList.add('is-active');
    dot.setAttribute('aria-label', 'Step ' + (i + 1));
    dot.addEventListener('click', function () {
      goTo(i);
      restartTimer();
    });
    stepsWrap.appendChild(dot);
  });
  var dots = stepsWrap.querySelectorAll('.services-steps__dot');

  /* زر الفيديو في شريط التحكم السفلي (موجود في الـHTML): يشغّل فيديو الخطوة المعروضة حالياً */
  var vBtn = document.getElementById('servicesVideoBtn');
  if (vBtn) vBtn.addEventListener('click', function () {
    var c = cards[index], h3 = c.querySelector('h3');
    openSvcInfo(h3 ? h3.textContent : '', svcInfoParts(c));
  });

  function goTo(i) {
    index = i;
    cards.forEach(function (c, ci) { c.classList.toggle('is-active', ci === index); });
    dots.forEach(function (d, di) { d.classList.toggle('is-active', di === index); });
  }

  function next() {
    goTo((index + 1) % cards.length);
  }

  function startTimer() {
    timer = setInterval(next, 4000);
  }
  function restartTimer() {
    clearInterval(timer);
    if (stepped) startTimer();
  }

  function enableStepped() {
    stepped = true;
    grid.classList.add('is-stepped');
    goTo(0);
    startTimer();
    seeAllBtn.setAttribute('data-i18n', 'services_see_all');
    seeAllBtn.textContent = translations[currentLang].services_see_all;
  }

  function enableGridView() {
    stepped = false;
    clearInterval(timer);
    grid.classList.remove('is-stepped');
    seeAllBtn.setAttribute('data-i18n', 'services_show_steps');
    seeAllBtn.textContent = translations[currentLang].services_show_steps;
  }

  seeAllBtn.addEventListener('click', function () {
    if (stepped) enableGridView(); else enableStepped();
  });

  document.addEventListener('gmt:service-goto', function (e) {
    if (!stepped) enableStepped();
    goTo(e.detail.index);
    restartTimer();
  });

  enableStepped();
}

/* Navbar: Partners dropdown with "Become a partner" */
function initPartnersDropdown() {
  var link = document.getElementById('navPartnersLink');
  if (!link) return;
  var dd = document.createElement('div');
  dd.className = 'nav-dd';
  dd.setAttribute('role', 'menu');
  dd.innerHTML = '<a href="become-partner.html" role="menuitem"><svg class="nav-dd__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg><span data-i18n="partner_nav"></span></a>';
  document.body.appendChild(dd);
  var hideT = null;
  function label() { var sp = dd.querySelector('span'); sp.textContent = (translations[currentLang] || {}).partner_nav || 'Become a partner'; }
  function show() {
    if (window.innerWidth < 761) return;
    clearTimeout(hideT); label();
    var r = link.getBoundingClientRect();
    dd.style.left = Math.max(8, Math.min(r.left, window.innerWidth - 270)) + 'px';
    dd.style.top = r.bottom + 'px';
    dd.classList.add('is-open');
  }
  function hide() { hideT = setTimeout(function () { dd.classList.remove('is-open'); }, 160); }
  link.addEventListener('mouseenter', show); link.addEventListener('focus', show);
  link.addEventListener('mouseleave', hide);
  dd.addEventListener('mouseenter', function () { clearTimeout(hideT); });
  dd.addEventListener('mouseleave', hide);
  window.addEventListener('scroll', function () { dd.classList.remove('is-open'); }, { passive: true });
}

/* Navbar: Services dropdown listing the steps (clickable) */

/* Services — small window with the text you write for each step (Esc / ✕ closes it).
   اكتب النص داخل <div class="service-card__info"> في بطاقة كل خطوة في index.html */
function svcInfoParts(card) {
  var el = card.querySelector('.service-card__info');
  if (!el) return { headline: '', html: '', sticker: '' };
  var h = el.querySelector('.svc-vid__headline'), t = el.querySelector('.svc-vid__text'), st = el.querySelector('.svc-sticker');
  return {
    sticker: st ? (st.getAttribute('src') || '').trim() : '',
    headline: h ? h.textContent.trim() : '',
    html: (t && t.textContent.replace(/\s+/g, '').length) ? t.innerHTML.trim() : ''
  };
}
function svcWords(text) {
  if (/[\u3400-\u9fff]/.test(text)) {
    try {
      var seg = new Intl.Segmenter('zh', { granularity: 'word' }), out = [];
      [].forEach.call(seg.segment(text), function (x) { if (x.isWordLike) out.push(x.segment); else if (out.length) out[out.length - 1] += x.segment; });
      if (out.length > 1) return out;
    } catch (e) {}
    /* احتياطي: اترك الكلمات اللاتينية كاملة، وقسّم الحروف الصينية كل 3 حروف، والترقيم يلتصق بما قبله */
    var toks = text.match(/[A-Za-z0-9][A-Za-z0-9'&.-]*(?: [A-Za-z0-9][A-Za-z0-9'&.-]*)*|[\u3400-\u9fff]{1,3}|[^\s]/g) || [text], res = [];
    toks.forEach(function (t) {
      if (res.length && /^[\uff0c\u3002\uff1a\u3001\uff1b\uff01\uff1f,.:;!?]$/.test(t)) res[res.length - 1] += t; else res.push(t);
    });
    return res;
  }
  return text.split(/\s+/).filter(Boolean);
}
/* عنوان متحرك: كلمات صفراء/سوداء تدخل واحدة تلو الأخرى */
function svcHeadline(text) {
  var h = document.createElement('h4');
  h.className = 'svc-vid__headline';
  svcWords(text).forEach(function (w, i) {
    var sp = document.createElement('span');
    sp.className = 'hl-w ' + (i % 2 ? 'is-dark' : 'is-yellow');
    sp.style.setProperty('--i', i);
    sp.textContent = w;
    h.appendChild(sp);
    h.appendChild(document.createTextNode(' '));
  });
  return h;
}
function closeSvcVideo() {
  var old = document.getElementById('svcVid');
  if (old) old.remove();
}
function openSvcInfo(title, parts) {
  closeSvcVideo();
  parts = parts || { headline: '', html: '' };
  var box = document.createElement('div');
  box.id = 'svcVid';
  box.className = 'svc-vid svc-vid--text';
  box.setAttribute('role', 'dialog');
  box.innerHTML = '<div class="svc-vid__bar"><span class="svc-vid__title"></span><button type="button" class="svc-vid__x" aria-label="Close">\u2715</button></div><div class="svc-vid__body"></div>';
  box.querySelector('.svc-vid__title').textContent = title || '';
  var body = box.querySelector('.svc-vid__body');
  if (parts.headline) body.appendChild(svcHeadline(parts.headline));
  if (parts.html) {
    var tx = document.createElement('div');
    tx.className = 'svc-vid__text';
    tx.innerHTML = parts.html;
    body.appendChild(tx);
  } else {
    var p = document.createElement('p');
    p.className = 'svc-vid__empty';
    p.textContent = (translations[currentLang] || translations.ar).svc_video_soon || 'Coming soon';
    body.appendChild(p);
  }
  if (parts.sticker) {
    var stk = document.createElement('img');
    stk.className = 'svc-vid__sticker';
    stk.src = parts.sticker; stk.alt = '';
    stk.addEventListener('error', function () { stk.remove(); box.classList.remove('has-sticker'); });
    box.classList.add('has-sticker');
    box.appendChild(stk);
  }
  box.querySelector('.svc-vid__x').addEventListener('click', closeSvcVideo);
  document.body.appendChild(box);
}
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSvcVideo(); });

/* Services grid — small play button on each service card (same small square window) */
function initServiceCardVideos() {
  var cards = document.querySelectorAll('#servicesGrid .service-card');
  cards.forEach(function (card, i) {
    var h3 = card.querySelector('h3');
    var btn = card.querySelector('.service-card__play');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'service-card__play';
      btn.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.2"/></svg><span data-i18n="svc_video_btn">Details</span>';
      card.appendChild(btn);
    }
    btn.addEventListener('click', function (e) {
      e.preventDefault(); e.stopPropagation();
      openSvcInfo(h3 ? h3.textContent : '', svcInfoParts(card));
    });
  });
}

function initServicesDropdown() {
  var link = document.querySelector('.main-nav a[href="#services"]');
  var cards = document.querySelectorAll('#servicesGrid .service-card');
  if (!link || !cards.length) return;
  var dd = document.createElement('div');
  dd.className = 'svc-dd';
  dd.setAttribute('role', 'menu');
  document.body.appendChild(dd);
  var hideT = null;
  /* مكان أيقونة صغيرة بجانب كل مرحلة: ضع مسار الصورة (PNG/SVG صغيرة) بالترتيب من 01 إلى 08 */
  var SVC_ICONS = ['', '', '', '', '', '', '', ''];
  var SVC_DEFAULT = [
    '<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/>',
    '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>',
    '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    '<path d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
    '<path d="M18 20V10M12 20V4M6 20v-6"/>',
    '<path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    '<path d="M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5"/>'
  ];

  function build() {
    dd.innerHTML = '';
    cards.forEach(function (card, i) {
      var a = document.createElement('a');
      a.href = '#services';
      a.setAttribute('role', 'menuitem');
      var ic = SVC_ICONS[i] ? '<img class="svc-dd__icon" src="' + SVC_ICONS[i] + '" alt="">' : '<svg class="svc-dd__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + SVC_DEFAULT[i % SVC_DEFAULT.length] + '</svg>';
      a.innerHTML = ic + '<span>' + card.querySelector('h3').textContent + '</span>';
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        hide();
        var sec = document.getElementById('services');
        var grid = document.getElementById('servicesGrid');
        if (grid) {
          var y = grid.getBoundingClientRect().top + window.scrollY - 140;
          window.scrollTo({ top: y, behavior: 'smooth' });
        } else if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        document.dispatchEvent(new CustomEvent('gmt:service-goto', { detail: { index: i } }));
      });
      var row = document.createElement('div');
      row.className = 'svc-dd__row';
      row.appendChild(a);
      var vb = document.createElement('button');
      vb.type = 'button';
      vb.className = 'svc-dd__play';
      var vl = (translations[currentLang] || translations.ar).svc_video_btn || 'Details';
      vb.setAttribute('aria-label', vl); vb.title = vl;
      vb.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.2"/></svg>';
      vb.addEventListener('click', function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        openSvcInfo(card.querySelector('h3').textContent, svcInfoParts(card));
      });
      row.appendChild(vb);
      dd.appendChild(row);
    });
  }
  function show() {
    if (window.innerWidth < 1100) return;
    clearTimeout(hideT);
    build();
    var r = link.getBoundingClientRect();
    dd.style.left = Math.max(8, Math.min(r.left, window.innerWidth - 300)) + 'px';
    dd.style.top = r.bottom + 'px';
    dd.classList.add('is-open');
  }
  function hide() { hideT = setTimeout(function () { dd.classList.remove('is-open'); }, 160); }
  link.addEventListener('mouseenter', show);
  link.addEventListener('focus', show);
  link.addEventListener('mouseleave', hide);
  dd.addEventListener('mouseenter', function () { clearTimeout(hideT); });
  dd.addEventListener('mouseleave', hide);
  window.addEventListener('scroll', function () { dd.classList.remove('is-open'); }, { passive: true });
}

/* ---------------------------------------------------------
   13) NEW: partners "See all" modal
   --------------------------------------------------------- */
function initPartnersModal() {
  var btn = document.getElementById('partnersSeeAll');
  var modal = document.getElementById('partnersModal');
  var closeBtn = document.getElementById('partnersModalClose');
  if (!btn || !modal || !closeBtn) return;

  function open() {
    modal.classList.add('is-open');
    setTimeout(function () {
      modal.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }
  function close() { modal.classList.remove('is-open'); }

  btn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  var showLessBtn = document.getElementById('partnersShowLess');
  if (showLessBtn) showLessBtn.addEventListener('click', close);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) close();
  });
}

/* ---------------------------------------------------------
   14) NEW: partners list continuous auto-scroll (ticker)
   Duplicates the logo items once so the loop is seamless,
   then animates the whole list upward forever (paused on hover).
   --------------------------------------------------------- */
function initPartnersAutoScroll() {
  return; /* partners are now a static logo grid with hover portraits */
  var list = document.querySelector('.partners-strip__list');
  if (!list) return;
  var items = Array.prototype.slice.call(list.children);
  if (!items.length) return;
  var track = document.createElement('div');
  track.className = 'partners-strip__track';
  items.forEach(function (item) { track.appendChild(item); });
  items.forEach(function (item) { track.appendChild(item.cloneNode(true)); });
  list.appendChild(track);
}

/* ---------------------------------------------------------
   15) NEW: services "Discover more" -> workflow image lightbox
   --------------------------------------------------------- */
function initWorkflowModal() {
  var btn = document.getElementById('servicesDiscoverBtn');
  var modal = document.getElementById('workflowModal');
  var closeBtn = document.getElementById('workflowModalClose');
  if (!btn || !modal || !closeBtn) return;

  function open() { modal.classList.add('is-open'); }
  function close() { modal.classList.remove('is-open'); }

  btn.addEventListener('click', open);
  var goSteps = document.getElementById('workflowDiscoverMore');
  if (goSteps) {
    goSteps.addEventListener('click', function () {
      close();
      var grid = document.getElementById('servicesGrid');
      if (grid) setTimeout(function () { grid.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 100);
    });
  }
  
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) close();
  });
}

/* ---------------------------------------------------------
   16) NEW: cookie consent banner (shown once, all pages)
   --------------------------------------------------------- */
function initCookieConsent() {
  var consented = false;
  try { consented = localStorage.getItem('gmt_cookie_consent') === '1'; } catch (e) {}
  if (consented) return;

  var bar = document.createElement('div');
  bar.className = 'cookie-bar';
  bar.id = 'cookieBar';
  bar.innerHTML =
    '<p id="cookieText" data-i18n="cookie_text">نستخدم ملفات تعريف الارتباط (Cookies) لتحسين تجربتك على الموقع.</p>' +
    '<div class="cookie-bar__actions">' +
      '<button type="button" id="cookieAccept" data-i18n="cookie_accept">موافق</button>' +
    '</div>';

  document.body.appendChild(bar);
  requestAnimationFrame(function () { bar.classList.add('is-visible'); });

  document.getElementById('cookieAccept').addEventListener('click', function () {
    try { localStorage.setItem('gmt_cookie_consent', '1'); } catch (e) {}
    bar.classList.remove('is-visible');
    setTimeout(function () { bar.remove(); }, 400);
  });

  // translate the freshly-created banner to the current language
  applyLanguage(currentLang);
}

/* ---------------------------------------------------------
   17) NEW: nav hint banner — dismissible, and keeps the
   hero section correctly offset below the fixed header
   whether the hint is shown or closed.
   --------------------------------------------------------- */
function initNavHint() {
  var hint = document.getElementById('navHint');
  var closeBtn = document.getElementById('navHintClose');
  var header = document.querySelector('.site-header');
  if (!hint || !header) return;

  var dismissed = false;
  try { dismissed = localStorage.getItem('gmt_nav_hint_closed') === '1'; } catch (e) {}

  function updateOffset() {
    var headerH = header.offsetHeight;
    hint.style.marginTop = headerH + 'px';
    var hintH = (hint.style.display === 'none') ? 0 : hint.offsetHeight;
    var total = headerH + hintH + 20;
    document.documentElement.style.setProperty('--content-offset', total + 'px');
  }

  if (dismissed) {
    hint.style.display = 'none';
  }

  updateOffset();
  window.addEventListener('resize', updateOffset);

  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      hint.style.display = 'none';
      try { localStorage.setItem('gmt_nav_hint_closed', '1'); } catch (e) {}
      updateOffset();
    });
  }
}

/* ---------------------------------------------------------
   18) NEW: GMT eye "Discover more" -> video lightbox
   (clean white-card template)
   --------------------------------------------------------- */
function initEyeVideoModal() {
  var btn = document.getElementById('eyeDiscoverBtn');
  var modal = document.getElementById('eyeVideoModal');
  var closeBtn = document.getElementById('eyeVideoModalClose');
  if (!btn || !modal || !closeBtn) return;

  function open() { modal.classList.add('is-open'); }
  function close() { modal.classList.remove('is-open'); }

  btn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) close();
  });
}


/* ---------------------------------------------------------
   19) NEW: rotating hero title (changes every 3 seconds)
   --------------------------------------------------------- */
function initHeroRotator() {
  var el = document.getElementById('heroTitleRotate');
  if (!el) return;
  var keys = ['hero_rotate_1', 'hero_rotate_2', 'hero_rotate_3'];
  var i = 0;

  setInterval(function () {
    el.classList.add('is-fading');
    setTimeout(function () {
      i = (i + 1) % keys.length;
      el.setAttribute('data-i18n', keys[i]);
      el.textContent = translations[currentLang][keys[i]];
      el.classList.remove('is-fading');
    }, 400);
  }, 3000);
}


/* ---------------------------------------------------------
   20) NEW: rotating GMT eye title (changes every 3 seconds)
   --------------------------------------------------------- */
function initEyeTitleRotator() {
  var el = document.getElementById('eyeTitleRotate');
  if (!el) return;
  var keys = ['eye_title', 'eye_rotate_2', 'eye_rotate_3'];
  var i = 0;

  setInterval(function () {
    el.classList.add('is-fading');
    setTimeout(function () {
      i = (i + 1) % keys.length;
      el.setAttribute('data-i18n', keys[i]);
      el.textContent = translations[currentLang][keys[i]];
      el.classList.remove('is-fading');
    }, 400);
  }, 3000);
}


/* Services: 3 images changing every 3 seconds with a light bounce */
function initServicesSlides() {
  var cta = document.getElementById('svcDiscoverCenter');
  if (cta) cta.addEventListener('click', function (e) {
    e.preventDefault();
    var g = document.getElementById('servicesGrid');
    if (g) window.scrollTo({ top: g.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' });
  });
  var wrap = document.getElementById('servicesSlides');
  if (!wrap) return;
  var rot = wrap.closest('.services-rotator');
  var cards = [].slice.call(wrap.querySelectorAll('.svc-deck__card'));
  if (!cards.length) return;
  var groups = {};
  cards.forEach(function (c) { var g = c.getAttribute('data-g') || '0'; (groups[g] = groups[g] || []).push(c); });
  var titles = [].slice.call(wrap.querySelectorAll('.svc-deck__title'));
  var texts = [].slice.call(wrap.querySelectorAll('.svc-deck__text'));
  var vids = {};
  [].forEach.call(wrap.querySelectorAll('.svc-deck__video'), function (v) { vids[v.getAttribute('data-v')] = v; });
  /* ترتيب العرض: v = فيديو، g = مجموعة من 3 صور. غيّر الترتيب هنا كما تريد. */
  var SEQ = ['v0', 'g0', 'g1', 'v1', 'g2', 'g3'].filter(function (k) { return k.charAt(0) === 'v' ? vids[k.slice(1)] : groups[k.slice(1)]; });
  var cur = -1, timer = null;
  function leave(k) {
    if (!k) return;
    if (k.charAt(0) === 'g') groups[k.slice(1)].forEach(function (c) { c.classList.remove('is-active'); c.classList.add('is-leaving'); setTimeout(function () { if (!c.classList.contains('is-active')) c.classList.remove('is-leaving'); }, 900); });
    else { var v = vids[k.slice(1)]; v.classList.remove('is-active'); var vd = v.querySelector('video'); if (vd) { try { vd.pause(); } catch (e) {} } }
  }
  function next() { show((cur + 1) % SEQ.length); }
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(next, ms); }
  function show(n) {
    var prev = cur >= 0 ? SEQ[cur] : null;
    leave(prev);
    cur = n;
    var k = SEQ[cur], isVideo = k.charAt(0) === 'v', gid = isVideo ? null : k.slice(1);
    if (rot) rot.classList.toggle('is-video', isVideo);
    titles.forEach(function (t) { var on = t.getAttribute('data-g') === gid; t.classList.toggle('is-active', on); if (on) gmtTypeHeading(t, true); });
    texts.forEach(function (t) { t.classList.toggle('is-active', t.getAttribute('data-g') === gid); });
    if (isVideo) {
      var v = vids[k.slice(1)], vd = v.querySelector('video'), has = vd && (vd.getAttribute('src') || '').trim() !== '';
      void v.offsetWidth; v.classList.add('is-active');
      if (has) {
        try { vd.currentTime = 0; } catch (e) {}
        vd.onended = function () { if (SEQ[cur] === k) next(); };
        var p = vd.play && vd.play(); if (p && p.catch) p.catch(function () {});
        schedule(60000);   /* safety: never stay more than 60s on a video */
      } else { schedule(4000); }
    } else {
      groups[gid].forEach(function (c) { c.classList.remove('is-leaving'); void c.offsetWidth; c.classList.add('is-active'); });
      schedule(5200);
    }
  }
  show(0);
  if (SEQ.length < 2) return;
  /* manual arrows (left = previous, right = next); the automatic rotation keeps running and restarts after each click */
  var prevBtn = wrap.querySelector('.svc-deck__nav--prev'), nextBtn = wrap.querySelector('.svc-deck__nav--next');
  if (prevBtn) prevBtn.addEventListener('click', function () { show((cur - 1 + SEQ.length) % SEQ.length); });
  if (nextBtn) nextBtn.addEventListener('click', function () { show((cur + 1) % SEQ.length); });
}

/* Why choose us — photo on the right changes image by image (every 4s) */
function initWhyPhotos() {
  var imgs = [].slice.call(document.querySelectorAll('.why-photo__img')).filter(function (im) {
    return (im.getAttribute('src') || '').trim() !== '';
  });
  if (!imgs.length) return;
  var i = 0;
  imgs[0].classList.add('is-active');
  if (imgs.length < 2) return;
  setInterval(function () {
    imgs[i].classList.remove('is-active');
    i = (i + 1) % imgs.length;
    imgs[i].classList.add('is-active');
  }, 4000);
}

/* Why choose us — three stacked 16:9 images; click one to enlarge (arrows / Esc / click outside) */
function initWhyShots() {
  var shots = [].slice.call(document.querySelectorAll('.why-shot'));
  if (!shots.length) return;
  var box = null, idx = 0;
  function render() {
    var sh = shots[idx], im = sh.querySelector('img'), src = im ? (im.getAttribute('src') || '') : '';
    var big = box.querySelector('.why-lb__img');
    big.className = 'why-lb__img why-lb__img--g' + (idx % 3);
    if (src) { big.style.backgroundImage = 'url("' + src + '")'; } else { big.style.backgroundImage = ''; }
    box.querySelector('.why-lb__count').textContent = (idx + 1) + ' / ' + shots.length;
  }
  function close() { if (box) { box.remove(); box = null; document.removeEventListener('keydown', onKey); document.body.classList.remove('no-scroll-pw'); } }
  function go(d) { idx = (idx + d + shots.length) % shots.length; render(); }
  function onKey(e) { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); }
  function open(i) {
    close(); idx = i;
    box = document.createElement('div');
    box.className = 'why-lb';
    box.innerHTML = '<button type="button" class="why-lb__close" aria-label="close">\u00d7</button>' +
      '<button type="button" class="why-lb__nav why-lb__nav--prev" aria-label="prev">\u2039</button>' +
      '<div class="why-lb__img"></div>' +
      '<button type="button" class="why-lb__nav why-lb__nav--next" aria-label="next">\u203a</button>' +
      '<span class="why-lb__count"></span>';
    document.body.appendChild(box);
    document.body.classList.add('no-scroll-pw');
    box.addEventListener('click', function (e) {
      if (e.target.closest('.why-lb__close') || e.target === box) close();
      else if (e.target.closest('.why-lb__nav--prev')) go(-1);
      else if (e.target.closest('.why-lb__nav--next')) go(1);
    });
    document.addEventListener('keydown', onKey);
    render();
  }
  shots.forEach(function (sh, i) {
    sh.setAttribute('tabindex', '0');
    sh.setAttribute('role', 'button');
    sh.addEventListener('click', function () { open(i); });
    sh.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
  });
}

/* Map section: full-width image of the Google Map (assets/map.png) that opens Google Maps; while the image slot is empty a live embedded map is shown */
function initMapSection() {
  var img = document.getElementById('mapImg');
  var frame = document.getElementById('mapFrame');
  if (!img || !frame) return;
  function live() { if (!frame.getAttribute('src')) frame.setAttribute('src', frame.getAttribute('data-src')); img.style.display = 'none'; frame.style.display = 'block'; }
  var src = (img.getAttribute('src') || '').trim();
  if (!src) { live(); return; }
  img.addEventListener('error', live);
}

/* Typing animation: types the text of a heading (keeps nested spans/colors). force = re-type even if already typed */
function gmtTypeHeading(el, force) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (el.__typed && !force) return;
  el.__typed = true;
  if (el.__typeTimer) { clearInterval(el.__typeTimer); el.__typeTimer = null; if (el.__typeFull) { el.__typeFull.forEach(function (f) { if (f.node.isConnected) f.node.nodeValue = f.text; }); } }
  var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], n;
  while ((n = w.nextNode())) { if (n.nodeValue.trim()) nodes.push(n); }
  if (!nodes.length) return;
  var full = nodes.map(function (nd) { return { node: nd, text: nd.nodeValue, chars: Array.from(nd.nodeValue) }; });
  el.__typeFull = full;
  var total = full.reduce(function (a, c) { return a + c.chars.length; }, 0);
  el.style.minHeight = el.offsetHeight + 'px';
  nodes.forEach(function (nd) { nd.nodeValue = ''; });
  el.classList.add('is-typing');
  var step = Math.max(22, Math.min(60, Math.round(1700 / total)));
  var ni = 0, ci = 0;
  function finish() { clearInterval(el.__typeTimer); el.__typeTimer = null; el.classList.remove('is-typing'); el.style.minHeight = ''; }
  el.__typeTimer = setInterval(function () {
    if (!document.body.contains(full[ni].node)) { finish(); return; }   /* language switched mid-typing */
    ci++;
    full[ni].node.nodeValue = full[ni].chars.slice(0, ci).join('');
    if (ci >= full[ni].chars.length) { ni++; ci = 0; if (ni >= full.length) finish(); }
  }, step);
}

/* Typing animation for headings as they scroll into view */
function initTypingHeadings() {
  if (!('IntersectionObserver' in window)) return;
  var sel = 'section h2, .why-title, .partners-strip__title, .service-card h3, .feedback-area h3, .site-footer h4';
  var heads = [].slice.call(document.querySelectorAll(sel)).filter(function (h) {
    return !h.closest('.hero') && !h.querySelector('.hero__title-rotate, [id$="Rotate"], .eye-title-wave') && !h.closest('.svc-vid, .service-card__info');
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); gmtTypeHeading(en.target); } });
  }, { threshold: 0.35 });
  heads.forEach(function (h) { io.observe(h); });
}

/* NEW — rotating phrase beside the Services heading (every 3 seconds) */
function initServicesRotator() {
  var el = document.getElementById('servicesRotate');
  if (!el) return;
  var keys = ['svc_rotate_1', 'svc_rotate_2', 'svc_rotate_3'];
  var i = 0;
  setInterval(function () {
    el.classList.add('is-fading');
    setTimeout(function () {
      i = (i + 1) % keys.length;
      el.setAttribute('data-i18n', keys[i]);
      el.textContent = translations[currentLang][keys[i]];
      el.classList.remove('is-fading');
    }, 400);
  }, 3000);
}


/* NEW — Team "Discover more" lightbox (image slot) */
function initTeamModal() {
  var btn = document.getElementById('teamDiscoverBtn');
  var modal = document.getElementById('teamModal');
  var closeBtn = document.getElementById('teamModalClose');
  if (!btn || !modal || !closeBtn) return;
  function close() { modal.classList.remove('is-open'); }
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
}


/* NEW — services photos: 3 pages (4 + 4 + 2 & logo) rotating; "see all" shows every photo at once */
function initServicesPhotos() {
  var wrap = document.getElementById('servicesPhotos');
  var btn = document.getElementById('servicesPhotosSeeAll');
  if (!wrap) return;
  var pages = wrap.querySelectorAll('.services-photos__page');
  var p = 0;
  var showAll = false;
  if (pages.length > 1) {
    setInterval(function () {
      if (showAll) return;
      pages[p].classList.remove('is-active');
      p = (p + 1) % pages.length;
      pages[p].classList.add('is-active');
    }, 4000);
  }
  if (!btn) return;
  btn.addEventListener('click', function () {
    showAll = !showAll;
    wrap.classList.toggle('is-all', showAll);
    btn.setAttribute('data-i18n', showAll ? 'partners_show_less' : 'partners_see_all');
    btn.textContent = translations[currentLang][showAll ? 'partners_show_less' : 'partners_see_all'];
    if (!showAll) {
      pages.forEach(function (pg, i) { pg.classList.toggle('is-active', i === p); });
    }
  });
}


/* NEW — language dropdown bar (full names, e.g. "English (UK)") */
function initLangDropdown() {
  var box = document.getElementById('langSwitch');
  var toggle = document.getElementById('langToggle');
  var label = document.getElementById('langToggleLabel');
  if (!box || !toggle || !label) return;
  function sync() {
    var active = box.querySelector('.lang-btn.is-active');
    if (active) {
      label.textContent = active.textContent;
      var fi = active.querySelector('img'), tf = document.getElementById('langToggleFlag');
      if (fi && tf) tf.src = fi.getAttribute('src');
    }
  }
  function close() { box.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = box.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  box.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { sync(); close(); });
  });
  document.addEventListener('click', close);
  sync();
}


/* NEW — About us rotating headline: "Just start" -> "+24 projects yearly" -> relationships text */
function initAboutRotator() {
  var el = document.getElementById('aboutRotate');
  if (!el) return;
  var keys = ['about_rot_1', 'about_rot_2', 'about_title'];
  var i = 0;
  setInterval(function () {
    el.classList.add('is-fading');
    setTimeout(function () {
      i = (i + 1) % keys.length;
      el.setAttribute('data-i18n', keys[i]);
      el.textContent = translations[currentLang][keys[i]];
      el.classList.remove('is-fading');
    }, 400);
  }, 3500);
}


/* Home background image: spans from the top of the navbar to the end of the Home (hero) section */
function sizeHomeBg() {
  var img = document.getElementById('homeBgImg'), hero = document.getElementById('hero');
  if (!img || !hero) return;
  var r = hero.getBoundingClientRect();
  img.style.height = Math.max(0, r.bottom + window.pageYOffset) + 'px';
}
window.addEventListener('load', sizeHomeBg);
window.addEventListener('resize', sizeHomeBg);
document.addEventListener('DOMContentLoaded', sizeHomeBg);


/* Home video: glued to the navbar -> needs the hint banner height */
function setHintVar() {
  var hint = document.getElementById('navHint');
  var hh = (hint && hint.style.display !== 'none' && hint.offsetParent !== null) ? hint.offsetHeight : 0;
  document.documentElement.style.setProperty('--hint-h', hh + 'px');
  var hd = document.querySelector('.site-header');
  if (hd) document.documentElement.style.setProperty('--hdr-h', hd.offsetHeight + 'px');
}
window.addEventListener('load', setHintVar);
window.addEventListener('resize', setHintVar);
document.addEventListener('DOMContentLoaded', function () {
  setHintVar();
  var c = document.getElementById('navHintClose');
  if (c) c.addEventListener('click', function () { setTimeout(function(){ setHintVar(); sizeHomeBg(); }, 50); });
});


/* Hero home: a ribbon of images on the right, curved backwards (3D cylinder), rotating continuously. Arrows nudge it. Empty slots keep the brand colour. */
function initHeroRibbon() {
  var ring = document.getElementById('heroRing');
  if (!ring) return;
  var cards = [].slice.call(ring.querySelectorAll('.hero-ribbon__card')), n = cards.length;
  var imgs = [].slice.call(ring.querySelectorAll('img'));
  var def = (typeof CAROUSEL_IMAGES !== 'undefined' && CAROUSEL_IMAGES.hero) || [], di = 0;
  imgs.forEach(function (im) { if (!(im.getAttribute('src') || '').trim() && di < def.length) im.setAttribute('src', def[di++]); });
  imgs.forEach(function (im) { im.addEventListener('error', function () { im.removeAttribute('src'); }); });
  var step = 360 / n;
  function geom() {
    var w = ring.parentNode.clientWidth || 420, R = Math.max(150, Math.min(400, w * 0.5)), cw = Math.round(2 * R * Math.tan(Math.PI / n)) - 6;
    ring.style.setProperty('--R', R + 'px'); ring.style.setProperty('--cw', cw + 'px'); var hh = ring.parentNode.clientHeight || 420; ring.style.setProperty('--ch', Math.round(Math.min(cw * 2, hh * 0.78)) + 'px');
    cards.forEach(function (c, i) { c.style.transform = 'rotateY(' + (i * step) + 'deg) translateZ(' + R + 'px)'; });
    return R;
  }
  var R = geom();
  window.addEventListener('resize', function () { R = geom(); });
  var ang = 0, target = 0, speed = 0.12, last = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hover = false, box = document.getElementById('heroCarousel');
  if (box) { box.addEventListener('mouseenter', function () { hover = true; }); box.addEventListener('mouseleave', function () { hover = false; }); }
  function frame(t) {
    var dt = last ? Math.min(50, t - last) : 16; last = t;
    if (!reduce && !hover) target -= speed * dt / 16;
    ang += (target - ang) * 0.08;
    ring.style.transform = 'translateZ(' + (-R) + 'px) rotateY(' + ang.toFixed(2) + 'deg)';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  var pb = document.getElementById('prevSlide'), nb = document.getElementById('nextSlide');
  if (pb) pb.addEventListener('click', function () { target += step; });
  if (nb) nb.addEventListener('click', function () { target -= step; });
}
document.addEventListener('DOMContentLoaded', initHeroRibbon);


/* Partners: "See all partners" opens a centered window with every partner logo */
function initPartnersWindow() {
  var btn = document.getElementById('servicesDiscoverBtn');
  var win = document.getElementById('partnersWindow');
  var grid = document.getElementById('partnersWindowGrid');
  var closeBtn = document.getElementById('partnersWindowClose');
  if (!btn || !win || !grid || !closeBtn) return;
  var seen = {};
  document.querySelectorAll('.partners-strip a.partners-strip__item').forEach(function (a) {
    var key = a.getAttribute('href') || a.title;
    if (seen[key]) return; seen[key] = 1;
    var c = a.cloneNode(true);
    c.className = 'partners-window__item';
    grid.appendChild(c);
  });
  function open() { win.classList.add('is-open'); document.body.classList.add('no-scroll-pw'); closeBtn.focus(); }
  function close() { win.classList.remove('is-open'); document.body.classList.remove('no-scroll-pw'); }
  btn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  win.addEventListener('click', function (e) { if (e.target === win) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
}
document.addEventListener('DOMContentLoaded', initPartnersWindow);

/* Why choose us: reveal + interactive text */
function initWhyMotion() {
  var panel = document.querySelector('.why-panel');
  if (!panel) return;
  var els = panel.querySelectorAll('.why-yellow, .why-gray, .why-pink');
  var head = document.querySelector('.why-head');
  var targets = Array.prototype.slice.call(els);
  if (head) targets.unshift(head);
  targets.forEach(function (el, i) { el.classList.add('why-reveal'); el.style.setProperty('--d', (i * 140) + 'ms'); });
  if (!('IntersectionObserver' in window)) { targets.forEach(function (e) { e.classList.add('is-in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: 0.2 });
  targets.forEach(function (e) { io.observe(e); });
  /* text follows the pointer slightly (parallax) */
  var copy = panel.querySelector('.why-copy');
  if (copy && window.matchMedia('(hover: hover)').matches) {
    panel.addEventListener('mousemove', function (e) {
      var r = panel.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      copy.style.setProperty('--mx', (x * 14).toFixed(1) + 'px');
      copy.style.setProperty('--my', (y * 10).toFixed(1) + 'px');
    });
    panel.addEventListener('mouseleave', function () { copy.style.setProperty('--mx', '0px'); copy.style.setProperty('--my', '0px'); });
  }
}
document.addEventListener('DOMContentLoaded', initWhyMotion);


/* Team: one member every 2 seconds, each appearing next to the previous one ("Show more" reveals the next one immediately) */
function initTeamReveal() {
  var grid = document.querySelector('.team-grid--chain');
  var btn = document.getElementById('teamMoreBtn');
  if (!grid) return;
  var members = Array.prototype.slice.call(grid.querySelectorAll('.team-member'));
  if (!members.length) return;
  var shown = 0, timer = null, started = false;
  members.forEach(function (m) { m.classList.add('is-extra'); });
  grid.style.setProperty('--cols', 1);
  function next() {
    clearTimeout(timer);
    if (shown >= members.length) { if (btn) btn.parentNode.style.display = 'none'; return; }
    var m = members[shown];
    shown++;
    grid.style.setProperty('--cols', shown);
    m.classList.remove('is-extra');
    requestAnimationFrame(function () { requestAnimationFrame(function () { m.classList.add('is-in'); }); });
    if (shown >= members.length) { if (btn) btn.parentNode.style.display = 'none'; return; }
    timer = setTimeout(next, 2000);
  }
  function start() { if (started) return; started = true; next(); }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { io.disconnect(); start(); }
    }, { threshold: 0.2 });
    io.observe(grid.parentNode || grid);
  } else { start(); }
  if (btn) btn.addEventListener('click', function () { started = true; next(); });
}
document.addEventListener('DOMContentLoaded', initTeamReveal);

/* Light scroll animation for images / cards inside sections */
function initScrollFx() {
  var sel = '.why-shot, .stat-grid > div, .testi-card, #mapImg, .map-section img:not([aria-hidden]), .about-logo-slot, .team-logo-slot, .team-director';
  var els = Array.prototype.slice.call(document.querySelectorAll(sel));
  if (!els.length || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var groups = new Map();
  els.forEach(function (el) {
    var p = el.parentElement, n = groups.get(p) || 0; groups.set(p, n + 1);
    el.classList.add('fx'); el.style.setProperty('--fd', (n * 130) + 'ms');
    if (el.classList.contains('why-shot')) el.classList.add('fx--r');
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var t = en.target; t.classList.add('is-in'); io.unobserve(t);
      setTimeout(function () { t.classList.remove('fx', 'fx--r', 'is-in'); t.style.removeProperty('--fd'); }, 1700);
    });
  }, { threshold: 0.15 });
  els.forEach(function (e) { io.observe(e); });
}
document.addEventListener('DOMContentLoaded', initScrollFx);


/* Testimonials: pages of 2 stacked cards, arrows + dots + auto-slide */
function initTestiSlider() {
  var grid = document.querySelector('#testimonials .testi-grid');
  if (!grid || grid.classList.contains('is-slider')) return;
  var cards = [].slice.call(grid.querySelectorAll('.testi-card'));
  if (cards.length < 3) return;
  var track = document.createElement('div'); track.className = 'testi-track';
  var pages = [];
  for (var i = 0; i < cards.length; i += 2) {
    var pg = document.createElement('div'); pg.className = 'testi-page';
    pg.appendChild(cards[i]); if (cards[i + 1]) pg.appendChild(cards[i + 1]);
    track.appendChild(pg); pages.push(pg);
  }
  grid.appendChild(track); grid.classList.add('is-slider');
  var nav = document.createElement('div'); nav.className = 'testi-nav';
  nav.innerHTML = '<button type="button" class="testi-nav__btn" data-d="-1" aria-label="Previous">←</button><span class="testi-nav__dots"></span><button type="button" class="testi-nav__btn" data-d="1" aria-label="Next">→</button>';
  grid.parentNode.insertBefore(nav, grid.nextSibling);
  var dots = nav.querySelector('.testi-nav__dots');
  pages.forEach(function (_, k) { var b = document.createElement('button'); b.type = 'button'; b.className = 'testi-dot'; b.setAttribute('aria-label', 'Page ' + (k + 1)); b.addEventListener('click', function () { go(k, true); }); dots.appendChild(b); });
  var cur = 0, timer = null, hover = false;
  function go(k, user) {
    cur = (k + pages.length) % pages.length;
    track.style.transform = 'translateX(' + (-cur * 100) + '%)';
    [].forEach.call(dots.children, function (d, j) { d.classList.toggle('is-on', j === cur); });
    if (user) restart();
  }
  function restart() { clearInterval(timer); timer = setInterval(function () { if (!hover && !document.hidden) go(cur + 1); }, 6000); }
  nav.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (b) go(cur + parseInt(b.getAttribute('data-d'), 10), true); });
  grid.addEventListener('mouseenter', function () { hover = true; });
  grid.addEventListener('mouseleave', function () { hover = false; });
  go(0); restart();
}
document.addEventListener('DOMContentLoaded', initTestiSlider);


/* Home: rotating sentences, each shown for 5 seconds with an animated entrance */
function initHeroRotator() {
  var box = document.getElementById('heroRotator');
  if (!box) return;
  var items = [].slice.call(box.querySelectorAll('.hero-rotator__item'));
  if (!items.length) return;
  var i = 0;
  function show(k) {
    items.forEach(function (el) {
      var w = (el.textContent || '').trim().split(/\s+/).filter(Boolean).length;
      el.classList.toggle('is-short', w > 0 && w <= 3);
    });
    items.forEach(function (el, j) {
      el.classList.remove('is-on', 'is-out');
      if (j === k) { void el.offsetWidth; el.classList.add('is-on'); }
    });
  }
  show(0);
  setInterval(function () {
    if (document.hidden) return;
    items[i].classList.add('is-out'); items[i].classList.remove('is-on');
    i = (i + 1) % items.length;
    show(i);
  }, 5000);
}
document.addEventListener('DOMContentLoaded', initHeroRotator);


/* Why choose us: constellation network graph (hubs with radiating satellites, canvas) */
function initWhyGraph() {
  var cv = document.getElementById('whyGraphCanvas');
  if (!cv || cv.getAttribute('data-ready')) return;
  cv.setAttribute('data-ready', '1');
  var ctx = cv.getContext('2d'), box = document.getElementById('whyGraph');
  var list = document.getElementById('whyGraphList'), info = document.getElementById('whyGraphInfo');
  var D = {
    ar: { agentique: 'تجارة وكلاء الذكاء الاصطناعي: متجرك يُكتشف ويُباع عبر المحادثات.', online: 'حضور رقمي ومتاجر إلكترونية تبيع على مدار الساعة.', retail: 'خبرة ميدانية داخل نقاط البيع الكبرى في تونس.', ops: 'عمليات مضبوطة من المخزون حتى الميدان.', dev: 'تطوير منصات وأدوات وبرمجيات حسب الطلب.', shop: 'واجهات متاجر وتجربة شراء سلسة.', mkt: 'حملات تسويق قائمة على البيانات والنتائج.', merch: 'ميرشانديزينغ وتنظيم الرفوف لرفع المبيعات.', orders: 'معالجة الطلبات من التأكيد إلى التسليم.' },
    fr: { agentique: 'Commerce agentique : votre boutique découverte et vendue via les conversations IA.', online: 'Présence en ligne et boutiques ouvertes 24h/24.', retail: 'Expertise terrain dans les grandes enseignes.', ops: 'Opérations maîtrisées du stock au terrain.', dev: 'Développement de plateformes et outils sur mesure.', shop: 'Vitrines et parcours d’achat fluides.', mkt: 'Marketing piloté par les données.', merch: 'Merchandising et mise en rayon pour vendre plus.', orders: 'Traitement des commandes de la validation à la livraison.' },
    en: { agentique: 'Agentic commerce: your store discovered and sold inside AI conversations.', online: 'Online presence and storefronts selling around the clock.', retail: 'Field expertise inside major retail points of sale.', ops: 'Tight operations from stock to the shop floor.', dev: 'Custom platforms, tools and software development.', shop: 'Storefronts and a smooth buying experience.', mkt: 'Data-driven marketing campaigns.', merch: 'Merchandising and shelf execution that lifts sales.', orders: 'Order processing from confirmation to delivery.' }
  };
  /* hub positions are fractions of the canvas */
  var H = [
    { id: 'agentique', label: 'Agentique', fx: .56, fy: .14, n: 34 },
    { id: 'online', label: 'En ligne', fx: .37, fy: .33, n: 22 },
    { id: 'shop', label: 'Shop', fx: .55, fy: .46, n: 20 },
    { id: 'mkt', label: 'Marketing', fx: .84, fy: .84, n: 16 },
    { id: 'merch', label: 'Merchandising', fx: .78, fy: .27, n: 20 },
    { id: 'dev', label: 'Développeur', fx: .72, fy: .62, n: 40 },
    { id: 'orders', label: 'Traitement des commandes', fx: .30, fy: .62, n: 30 },
    { id: 'retail', label: 'Retail', fx: .13, fy: .84, n: 26 },
    { id: 'ops', label: 'Opérations', fx: .48, fy: .86, n: 30 }
  ];
  var W = 0, Hh = 0, dpr = 1, hover = null, drag = null, running = false, t0 = 0;
  var rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(7);
  H.forEach(function (h, i) {
    h.i = i; h.x = 0; h.y = 0; h.ox = 0; h.oy = 0; h.ph = rnd() * 6.28;
    h.sat = [];
    for (var k = 0; k < h.n; k++) {
      h.sat.push({ a: rnd() * 6.283, d: 22 + Math.pow(rnd(), 1.5) * 105, s: (rnd() - .5) * .0016, sq: rnd() < .14, z: 1.3 + rnd() * 2.2 });
    }
  });
  var links = [[0,1],[0,2],[0,5],[1,2],[2,6],[2,5],[5,4],[5,3],[6,7],[6,8],[8,3],[5,8],[4,0]];
  var cx0 = { x: .5, y: .5 };
  H.forEach(function (h, i) {
    var li = document.createElement('li'); li.tabIndex = 0;
    li.innerHTML = '<span>' + h.label + '</span><i>' + (i < 9 ? '0' : '') + (i + 1) + '</i>';
    li.addEventListener('mouseenter', function () { setHover(h); }); li.addEventListener('focus', function () { setHover(h); });
    li.addEventListener('mouseleave', function () { if (!drag) setHover(null); }); li.addEventListener('blur', function () { setHover(null); });
    list.appendChild(li); h.li = li;
  });
  function lang() { return (typeof currentLang !== 'undefined' && D[currentLang]) ? currentLang : 'en'; }
  function setHover(h) {
    hover = h;
    H.forEach(function (x) { x.li.classList.toggle('is-on', x === h); });
    if (h) { info.querySelector('b').textContent = h.label; info.querySelector('span').textContent = D[lang()][h.id]; info.classList.add('is-on'); }
    else info.classList.remove('is-on');
  }
  function resize() {
    var r = box.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; Hh = r.height; cv.width = W * dpr; cv.height = Hh * dpr; cv.style.width = W + 'px'; cv.style.height = Hh + 'px';
    H.forEach(function (h) { if (!h.moved) { h.bx = h.fx * W; h.by = h.fy * Hh; } });
    draw(performance.now());
  }
  function pos(h, t) { h.x = h.bx + Math.sin(t / 2600 + h.ph) * 9 + (h.dx || 0); h.y = h.by + Math.cos(t / 3100 + h.ph) * 9 + (h.dy || 0); }
  function draw(t) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, Hh);
    var sc = Math.min(1, W / 760) * 0.95 + 0.15;
    H.forEach(function (h) { pos(h, t); });
    /* faint hub-to-hub links + links to centre */
    var cx = W * cx0.x, cy = Hh * cx0.y;
    ctx.lineWidth = 1;
    links.forEach(function (l) {
      var a = H[l[0]], b = H[l[1]], on = hover && (a === hover || b === hover);
      ctx.strokeStyle = on ? 'rgba(46,229,157,.75)' : 'rgba(120,150,255,.16)';
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });
    H.forEach(function (h) {
      var on = hover === h, dim = hover && !on && !isNb(h);
      var col = on ? '46,229,157' : (dim ? '90,110,190' : '110,150,255');
      var al = dim ? .35 : 1;
      /* satellites */
      h.sat.forEach(function (s) {
        s.a += s.s * (on ? 3 : 1);
        var d = s.d * sc * (on ? 1.12 : 1), x = h.x + Math.cos(s.a) * d, y = h.y + Math.sin(s.a) * d;
        ctx.strokeStyle = 'rgba(' + col + ',' + (.30 * al + (on ? .25 : 0)) + ')'; ctx.lineWidth = .8;
        ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(x, y); ctx.stroke();
        if (s.sq) {
          var q = 7 * sc + 3;
          ctx.fillStyle = 'rgba(8,16,70,.9)'; ctx.strokeStyle = 'rgba(' + (on ? '46,229,157' : '170,190,255') + ',' + (.9 * al) + ')'; ctx.lineWidth = 1;
          ctx.fillRect(x - q / 2, y - q / 2, q, q); ctx.strokeRect(x - q / 2, y - q / 2, q, q);
          ctx.fillStyle = 'rgba(' + (on ? '46,229,157' : '214,51,108') + ',' + (.85 * al) + ')'; ctx.fillRect(x - q / 4, y - q / 4, q / 2, q / 2);
        } else {
          ctx.fillStyle = 'rgba(' + col + ',' + (.85 * al) + ')'; ctx.beginPath(); ctx.arc(x, y, s.z * .8, 0, 6.283); ctx.fill();
        }
      });
      /* hub core + glow */
      var g = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, on ? 46 : 30);
      g.addColorStop(0, 'rgba(' + (on ? '46,229,157' : '120,160,255') + ',' + (on ? .55 : .35 * al) + ')'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h.x, h.y, on ? 46 : 30, 0, 6.283); ctx.fill();
      ctx.fillStyle = on ? '#2ee59d' : 'rgba(' + (dim ? '120,140,220' : '170,200,255') + ',1)'; ctx.beginPath(); ctx.arc(h.x, h.y, on ? 6 : 4.5, 0, 6.283); ctx.fill();
      /* label with count */
      ctx.font = '500 ' + (W < 480 ? 11 : 13) + 'px Poppins, system-ui, sans-serif'; ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(255,255,255,' + (dim ? .4 : 1) + ')';
      var tx = h.x + 12, ty = h.y - 14; ctx.textAlign = 'left'; ctx.fillText(h.label, tx, ty);
      var wdt = ctx.measureText(h.label).width; ctx.font = '500 9px Poppins, system-ui, sans-serif'; ctx.fillText(String(h.n), tx + wdt + 3, ty - 6);
    });
    /* centre node */
    ctx.fillStyle = 'rgba(214,51,108,.9)'; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 6.283); ctx.fill();
    ctx.strokeStyle = 'rgba(214,51,108,.35)'; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, 6.283); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,150,255,.07)'; H.forEach(function (h) { ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(h.x, h.y); ctx.stroke(); });
  }
  function isNb(h) { if (!hover) return false; return links.some(function (l) { return (H[l[0]] === hover && H[l[1]] === h) || (H[l[1]] === hover && H[l[0]] === h); }); }
  function loop(t) { draw(t); if (running) requestAnimationFrame(loop); }
  function pt(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function hit(p) { var best = null, bd = 34; H.forEach(function (h) { var d = Math.hypot(h.x - p.x, h.y - p.y); if (d < bd) { bd = d; best = h; } }); return best; }
  cv.addEventListener('pointermove', function (e) {
    var p = pt(e);
    if (drag) { drag.bx = p.x - (drag.dx || 0) - Math.sin(performance.now() / 2600 + drag.ph) * 9; drag.by = p.y - (drag.dy || 0) - Math.cos(performance.now() / 3100 + drag.ph) * 9; drag.moved = true; return; }
    var h = hit(p); if (h !== hover) setHover(h); cv.style.cursor = h ? 'grab' : 'default';
  });
  cv.addEventListener('pointerdown', function (e) { var h = hit(pt(e)); if (h) { drag = h; cv.setPointerCapture(e.pointerId); setHover(h); cv.style.cursor = 'grabbing'; } });
  function up() { drag = null; cv.style.cursor = 'default'; }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', function () { if (!drag) setHover(null); });
  if (window.ResizeObserver) new ResizeObserver(resize).observe(box); else window.addEventListener('resize', resize);
  resize();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { var v = en[0].isIntersecting; if (v && !running) { running = true; requestAnimationFrame(loop); } else if (!v) running = false; }, { threshold: 0.05 }).observe(box);
  } else { running = true; requestAnimationFrame(loop); }
}
document.addEventListener('DOMContentLoaded', initWhyGraph);


/* AI section: portrait video, click to play / pause */
function initAiVideo() {
  var box = document.getElementById('aiVideo');
  if (!box) return;
  var v = box.querySelector('video'), btn = box.querySelector('.ai-video__play');
  function toggle() {
    if (!v.getAttribute('src')) return;
    if (v.paused) { v.play(); box.classList.add('is-playing'); v.controls = true; } else { v.pause(); box.classList.remove('is-playing'); }
  }
  btn.addEventListener('click', toggle);
  v.addEventListener('pause', function () { box.classList.remove('is-playing'); });
  v.addEventListener('play', function () { box.classList.add('is-playing'); });
}
document.addEventListener('DOMContentLoaded', initAiVideo);


/* Home logo: frameless, centred exactly under the "Home" nav cell */
function placeHeroLogo() {
  var logo = document.querySelector('.hero-logo'), home = document.querySelector('.site-header a[href="#hero"]');
  var hero = document.getElementById('hero'), hd = document.querySelector('.site-header');
  if (!logo || !home || !hero) return;
  var hr = hero.getBoundingClientRect(), r = home.getBoundingClientRect(), b = hd.getBoundingClientRect();
  if (r.width === 0) return;
  logo.style.left = Math.round(r.left + r.width / 2 - logo.offsetWidth / 2 - hr.left) + 'px';
  logo.style.top = Math.round(b.bottom - hr.top + 10) + 'px';
}
window.addEventListener('load', placeHeroLogo);
window.addEventListener('resize', placeHeroLogo);
document.addEventListener('DOMContentLoaded', function () { placeHeroLogo(); setTimeout(placeHeroLogo, 400); setTimeout(placeHeroLogo, 1500); });