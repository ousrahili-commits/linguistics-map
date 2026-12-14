// Part 4 · Syntax. One Darija line per section, in section order.
export default {
  '4-1': [
    'كل فرع عندو الوحدة ديالو: phonology الفونيم، morphology المورفيم، و syntax الجملة. القواعد محدودة، ولكن الجمل ما عندهاش نهاية: ديما تقدر تزيد ...that... هادي سميتها productivity، والقاعدة اللي كتعاود راسها سميتها recursion.',
    'قواعد الـ syntax عندها تلاتة ديال الخدمات: 1) ترتيب الكلمات: النجليزية SVO (فاعل + فعل + مفعول). 2) المعنى: نفس الكلمات بترتيب آخر كتعطي معنى آخر (I mean what I say ≠ I say what I mean). 3) شكون دار شنو لمن: Your dog chased my cat ماشي هي My cat chased your dog.',
    'العلامات: G (ولا بلا علامة) = الجملة صحيحة نحويا. * = غالطة، كتخرق قاعدة ديال syntax. ! = صحيحة نحويا ولكن المعنى غريب (!The table drank the coffee). والصحة النحوية ما كتعلقش بالمعنى ولا بالصدق: Colorless green ideas sleep furiously ما عندها معنى، ولكن صحيحة نحويا.',
    'كل فعل كيختار شنو يجي معاه (selection). find خاصها مفعول، إذن *The boy found غالطة. sleep ما كتاخدش مفعول، إذن *Michael slept the baby غالطة. may (مستقبل) مع yesterday (ماضي) ما كيتفقوش. Unicorns are sleeping in my garden ماشي صحيحة فالواقع، ولكن نحويا G.',
    'تمرن: Mouse the chased cat the = * (الترتيب كيخرق SVO). The table drank the coffee = ! (الطبلة ما كتشربش، ولكن البنية مزيانة). Nadia slept the sofa = * (sleep بلا مفعول). Dragons are cooking in my kitchen = G (ماشي صحيحة فالواقع، ولكن نحويا صحيحة).',
  ],
  '4-2': [
    'كاينين جوج أنواع ديال الغموض (ambiguity): lexical: كلمة وحدة عندها جوج معاني والبنية هي هي (bank = بنكة ولا حاشية الواد). structural: الكلمات واضحين، ولكن كيتجمعو بجوج طرق (old men and women). الاختبار: واش تقدر تلوم كلمة وحدة؟ إيه = lexical. لا، المشكل فشكون مع شكون = structural.',
    'فالامتحان: 1) كتب جوج معاني، كل واحد فجملة واضحة. 2) قول النوع: lexical ولا structural. 3) بين: إلا كان lexical قول شمن كلمة، وإلا كان structural عطي جوج ديال الأقواس ولا جوج ديال الشجرات.',
    'أمثلة: The magician touched the child with the wand: يا الساحر استعمل العصا، يا الدري اللي عندو العصا (structural). I saw the man with the telescope: يا أنا اللي عندي التيليسكوب، يا الراجل اللي عندو (structural). Old men and women: يا غير الرجال كبار، يا جوج كبار (structural).',
    'أمثلة أخرى من القسم: Intelligent boys and girls: يا غير الدراري ذكيين، يا جوج ذكيين. Egyptian cotton shirts: قمجان من القطن المصري، ولا قمجان ديال القطن تصاوبو فمصر. والـ ICA كتقطع الجملة ف جوج بلايص مختالفين، وكل قطعة كتعطي معنى.',
  ],
  '4-3': [
    'كاينين تلاتة ديال المستويات: lexical (الكلمة): N، V، A، P، Adv. phrasal (المجموعة): NP، VP، AP، PP، AdvP، يعني مجموعة مبنية على كلمة lexical (the hot sun = NP). functional: Det (a، the، my) و T/Aux (will، can، may).',
    'التعريف بالمعنى ما كيخدمش: appetite اسم ولكن ماشي "حاجة"، و seem فعل ولكن ماشي "حركة". داكشي علاش كنعرفو النوع بالشكل والبلاصة: الاسم كياخد -s وكيجي مورا Det، الفعل كياخد -ed و -ing وكيجي مورا Aux، والصفة كتاخد -er وكتجي بين Det و N.',
    'الفعل المساعد (auxiliary) ماشي بحال الفعل العادي: فالنفي كيدخل not ديريكت (I will not)، فالسؤال كيتقدم (Will you come?)، وما كياخدش -s (ما كاينش *he wills). أما الفعل العادي خاصو do. والضمير (pronoun) كيعوض NP كاملة، و my كتجي قبل الاسم (Det).',
    'الاختبار ديال NP: حط الكلمات ف "Who found ___ ?". إلا خدمات راها NP: a bird، the red banjo، it، John. أما with a balloon (PP) و went (V) ما كيخدموش.',
    'تمرن: عطي النوع ديال كل كلمة ف The hot sun may melt the ice very quickly in the morning. The = Det، hot = A، sun = N، may = T (modal)، melt = V، very و quickly = Adv، in = P. الكلمات functional: the و may.',
  ],
  '4-4': [
    'constituent هي مجموعة ديال الكلمات كتخدم كوحدة. تلاتة ديال الاختبارات: 1) كتقدر تجي بوحدها كجواب (Where? In the garden). 2) كتقدر تعوضها بكلمة وحدة (there، it، do so). 3) كتقدر تحركها كبلوك (In the garden is where...). وكاين حتى cleft: It is ___ who...',
    'الفخ المشهور: Jack ran up the hill: up the hill هي constituent (PP)، حيت Up the hill Jack ran صحيحة. ولكن Jack looked up the word: looked up فعل واحد (phrasal verb) و the word هي المفعول، إذن *Up the word Jack looked غالطة.',
    'ICA هي الطريقة ديال القسم: قطع الجملة ديما على جوج (binary). القطعة اللولة: الجملة = الفاعل + الخبر (subject + predicate). ومن بعد قطع كل جزء على جوج حتى توصل لكلمات بوحدهم. immediate constituents هوما جوج القطع ديال كل مرة، و ultimate هوما الكلمات فاللخر.',
    'المجموعة تقدر تكبر وتبقى دير نفس الخدمة (expansion): man، a nice man، an elegant nice man. الكلمة اللي كتبقى وما يمكنش تحيدها هي الـ head (هنا man). وملي كنجمعو جوج حوايج متساويين بـ and كنسميوها coordination.',
    'الـ ICA كتحل الغموض: intelligent | boys and girls = جوج ذكيين. intelligent boys | and girls = غير الدراري ذكيين. القطعة اللولة مختالفة، إذن المعنى مختالف.',
  ],
  '4-5': [
    'القواعد ديال القسم: S → NP VP (الجملة = فاعل + خبر)، ولا S → NP Aux VP إلا كان فعل مساعد (will). NP → Det N (an apple). VP → V NP (bought an apple). VP → V NP PP (put the cup on the table). PP → P NP. والأقواس ( ) معناها اختياري.',
    'من بعد القواعد، كاينين قواعد ديال إدخال الكلمات (lexical insertion): كنحطو الكلمات الحقيقية تحت الأنواع: V = meet، N = John، P = at، Det = the، Aux = will.',
    'باش ترسم شجرة: 1) بدا بـ S لفوق. 2) قطع S لـ NP + VP، ولا NP + Aux + VP إلا كان will ولا can. 3) قطع كل مجموعة بقاعدة حتى توصل لكلمات بوحدهم. 4) تأكد: كل كلمة تحت النوع ديالها، وكل مجموعة فيها الـ head ديالها (NP فيها N).',
    'القواعد generative: ما كتحسبش الجمل، كتعطيك الطريقة باش تبنيهم. و recursive: القاعدة تقدر تعاود راسها: NP → Det N PP و PP → P NP كيعطيو the book on the shelf in the corner of the bedroom... بلا نهاية.',
  ],
  '4-6': [
    'من الشجرة للأقواس: حل القوس، كتب النوع، حط اللي داخل، وسد القوس. [S [NP [N John]] [VP [V bought] [NP [Det an] [N apple]]]]. فاللخر حسب الأقواس: كل [ خاصو ] ديالو، وإلا نقص واحد البنية كتبدل.',
    'تمرن: كتب الأقواس ديال كل جملة ومن بعد قلب الكارطة. بدا ديما بـ S، ومن بعد NP و VP، ومن بعد الكلمات.',
    'جوج شجرات لنفس الجملة: الكلمات هي هي، غير البلاصة فين معلقة الـ PP كتبدل. إلا كانت الـ PP تحت VP: الساحر استعمل العصا. إلا كانت داخل NP: الدري هو اللي عندو العصا.',
    'الأقواس كيبينو حتى الغموض ديال and: [[old men] and women] = غير الرجال كبار. [old [men and women]] = جوج كبار.',
  ],
  '4-7': [
    'الـ head هي الكلمة اللي ما يمكنش المجموعة تستغنى عليها، وهي اللي كتعطيها النوع ديالها. the price of bread، الـ head هي price (N)، إذن NP. write a letter، الـ head هي write (V)، إذن VP.',
    'complement كيكمل الـ head وكيجي حداه ديريكت (price of bread). specifier كيجي اللول فالمجموعة، اختياري، وقبل الـ head فالنجليزية (the price، very proud). adjunct زيادة اختيارية، وتقدر تزيد منو بزاف (in the library on Sunday).',
    'X-bar كيقول: أي مجموعة XP = specifier + X′، و X′ = الـ head X + complement. X يقدر يكون N ولا V ولا A ولا P. والعربية والنجليزية الـ head فيهم اللول (في البيت، read a book)، والتركية واليابانية الـ head فاللخر.',
    'تمرن: proud of his daughter = AP، ما فيهاش specifier، الـ head هي proud، والـ complement هو of his daughter. just over the wall = PP، الـ specifier هو just، الـ head هي over، والـ complement هو the wall.',
  ],
  '4-8': [
    'كل فعل كيختار شحال من حاجة خاصو (selection ولا valency): intransitive غير الفاعل (John snores). transitive فاعل + مفعول (John buys a candy). ditransitive فاعل + جوج مفاعيل (John gives his friend a book). و put خاصها NP و PP. حتى الصفات كيختارو: fond خاصها of.',
    'الفاعل (subject) غالبا هو اللي دار الفعل، وكيجي قبل الفعل فالنجليزية. المفعول (object) كيجي مورا الفعل، وفالمبني للمجهول كيولي فاعل (Mary is loved). باش تلقى الفاعل: الضمير اللي فـ tag question هو الفاعل (The girl wrote a book, didn\'t she?).',
    'case هو تبديل فالشكل ديال الكلمة كيبين الخدمة ديالها فالجملة. فالنجليزية غير فالضمائر: he (فاعل) و him (مفعول). فاللاتينية deus فاعل و deum مفعول. والتشيكية كتبين الفاعل والمفعول باللواحق، ماشي بالترتيب.',
    'agreement يعني الفاعل والفعل كيتفقو ف الشخص والعدد. الإسبانية عندها 6 ديال الأشكال (hablo، hablas، habla...). النجليزية غير -s ديال الشخص التالت المفرد (I write، he writes). والعربية كتتفق فالشخص والعدد والجنس.',
    'adjuncts (often، in the morning) كيمشيو مع أي فعل تقريبا، وتقدر تعاودهم. و syntax كتوصف البنية ماشي اللي واقع: I ate a cake و I entered a room عندهم نفس البنية (فاعل + فعل + مفعول)، ولكن الكيكة مشات والبيت باقي.',
    'لقى الغلط: *The girl found: find خاصها مفعول. *Ali slept the baby: sleep ما كتاخدش مفعول. *Sara will travel yesterday: will مع yesterday ما كيتفقوش. *He want: خاص -s. *I see she: المفعول خاصو يكون her.',
  ],
};
