// 繁體中文文字檔（預設語系）。build 時由 builder 套用到 data-i18n 標記，不會打包進 dist。
export default {
  "nav.collection": "時計系列",
  "nav.boutique": "專賣店",
  "nav.boutique.store": "關於專賣店",
  "nav.boutique.team": "我們的團隊",
  "nav.boutique.about": "關於永新",
  "nav.service": "維修保養",
  "nav.contact": "聯絡我們",

  "cta.booking": "預約服務",

  "lang.zh": "中文",
  "lang.en": "EN",

  // 首頁 Banner 輪播（src/pages/index.html），三張共用同一組文字；標題用 data-i18n-html，Nautilus 換成英文字型。
  "home.seoTitle": "永新鐘錶百達翡麗專賣店",
  "home.hero.title": '百達翡麗金鷹<span class="font-display">Nautilus</span>五十週年四大限量紀念款',
  "home.hero.cta": "探索更多",
  "home.intro.title": "Patek Philippe Boutique Taipei by Yung Hsin Watch",
  "home.intro.body":
    "以誠信為本、以服務為念，Patek Philippe Boutique Taipei by Yung Hsin Watch 誠摯歡迎您的蒞臨。專賣店座落於台北市士林區忠誠路一段82號，以明亮而沉穩的空間設計，呈現百達翡麗經典與創新兼具的品牌精神，提供腕錶鑑賞、系列探索、選購諮詢與完善的售後服務。我們期待透過專業分享與真誠交流，陪伴您深入認識百達翡麗深厚的品牌歷史與卓越製錶工藝，感受跨越世代、歷久彌新的時計價值。",

  // 首頁的「我要預約」橫幅（src/pages/index.html），點擊開啟預約彈跳視窗。
  "home.appointment.title": "我要預約",
  "home.appointment.subtitle": "Schedule an Appointment",
  "home.contact.title": "聯絡我們",
  "home.contact.body":
    "永新鐘錶歡迎愛錶人士，不論是鐘錶維修問題、如何保養、或是其他專業諮詢，我們都將誠摯為您服務。",

  // 首頁文章區塊（src/pages/index.html）；英文依 Figma Article（1036:7599）。
  "home.article1.title": "首度加入日出日落 Grand Complications 6105G-001",
  "home.article1.body":
    "當時間不再只是指針的流動，而化為一場關於宇宙運行的精密演繹，PATEK PHILIPPE Ref. 6105G-001 以嶄新高度重新定義天文複雜功能腕錶。此款 2026 年話題之作首度將日出與日落時間顯示納入，結合星空圖、月相與日期等多重天文資訊，並透過六項專利加持的機械結構，實現夏令與冬令時間的同步校正，作為百達翡麗天文顯示時計悠久傳統的延續之作。",
  "home.article1.alt": "百達翡麗 Grand Complications 6105G-001 腕錶",
  "home.article2.title": "百達翡麗 5396R 年曆腕錶三十週年致敬之作",
  "home.article2.body":
    "回顧現代高級製錶發展，一項真正具有影響力的複雜功能，往往不只是增加腕錶的技術含量，也可能重新改變市場對實用性的理解。1996 年，Patek Philippe 百達翡麗推出 Ref. 5035，首度將獲得專利的年曆複雜功能帶到世人面前。它既不是萬年曆的簡化版本，也不只是全日曆的小幅改良，而是一套能夠自動辨識 30 天與 31 天月份的機制。換句話說，佩戴者一年只需要在二月底手動調校一次。這項設計正好填補全日曆與萬年曆之間的空白，也憑藉更貼近日常使用的特性，逐漸成為百達翡麗最具代表性的複雜功能之一。",
  "home.article2.alt": "百達翡麗 5396R 年曆腕錶",
  "home.article3.title": "百達翡麗Twenty~4",
  "home.article3.body":
    "Twenty~4時計於一九九九年面世，是百達翡麗首枚女士專屬的腕錶款式。腕錶設計時尚，誠為相伴現代女性多采多姿的生活而設。顧名思義，腕錶日夜佩戴皆可，莊閒場合皆宜，堪稱永恆優雅與卓越不凡的典範。編號4910／1201R-001新款腕錶搭配石英機芯，是第三枚展現Twenty~4時計全新面貌的法式袖口腕錶款是。集18K金錶殼和朱古力啡色放射狀錶面於一身，盡顯女性的溫婉、精緻與魅力。",
  "home.article3.alt": "百達翡麗 Twenty~4 4910/1201R-001 腕錶",

  // 預約彈跳視窗（src/components/booking-modal/），全站每頁都有。
  // 服務項目沿用 service.card.*、門市沿用 store.*.name，不在這裡重複一份。
  "booking.eyebrow": "Booking",
  "booking.title": "填寫預約資料",

  "booking.field.selectPlaceholder": "請選擇",
  "booking.field.service.label": "服務項目",
  "booking.field.service.viewing": "賞錶預約",
  "booking.field.service.error": "請選擇服務項目",
  "booking.field.store.label": "門市分店",
  "booking.field.store.error": "請選擇門市分店",

  // 服務人員設計稿未定義真實姓名，先用編號代稱；要換成團隊頁的實際人員時改這裡即可。
  "booking.field.staff.label": "服務人員",
  "booking.field.staff.staff1": "服務人員1",
  "booking.field.staff.staff2": "服務人員2",
  "booking.field.staff.staff3": "服務人員3",
  "booking.field.staff.error": "請選擇服務人員",

  "booking.field.date.label": "預約日期",
  "booking.field.date.error": "請選擇預約日期",
  "booking.field.time.label": "預約時間",
  "booking.field.time.error": "請選擇預約時間",

  "booking.consent.before": "我同意依據",
  "booking.consent.link": "隱私政策",
  "booking.consent.after": "收集與處理我的個人資料，以便回覆此詢問。",
  "booking.consent.error": "請先同意隱私政策",
  "booking.next": "下一步",

  "booking.field.salutation.label": "稱謂",
  "booking.field.salutation.mr": "先生",
  "booking.field.salutation.ms": "女士",
  "booking.field.salutation.error": "請選擇稱謂",
  "booking.field.lastName.label": "姓氏",
  "booking.field.lastName.placeholder": "請輸入姓氏",
  "booking.field.lastName.error": "請輸入姓氏",
  "booking.field.firstName.label": "名字",
  "booking.field.firstName.placeholder": "請輸入名字",
  "booking.field.firstName.error": "請輸入名字",
  "booking.field.email.label": "電子郵件",
  "booking.field.email.placeholder": "請輸入電子郵件",
  "booking.field.email.error": "請輸入電子郵件",
  "booking.field.phone.label": "聯絡電話",
  "booking.field.phone.countryLabel": "國碼",
  "booking.field.phone.placeholder": "請輸入聯絡電話",
  "booking.field.phone.error": "請輸入聯絡電話",
  "booking.field.message.label": "留言內容",
  "booking.field.message.placeholder": "請輸入留言內容",
  "booking.field.message.error": "請輸入留言內容",
  "booking.back": "返回",
  "booking.submit": "確認送出",

  "collection.meta.title": "時計系列｜永新鐘錶百達翡麗專賣店",
  "collection.meta.description": "探索百達翡麗時計系列，領略品牌對製錶工藝、品質與創新的堅持。",
  "collection.heading": "百達翡麗時計系列",
  "collection.description":
    "百達翡麗常規系列擁有逾150個錶款型號，每款作品均限量生產，旨在確保符合百達翡麗印記的至高品質標準。",

  // 單系列列表頁（src/pages/collection/series.html），各系列共用同一份版型。
  "series.meta.title": "Golden Ellipse 系列｜永新鐘錶百達翡麗專賣店",
  "series.meta.description":
    "探索百達翡麗 Golden Ellipse 系列，感受經典橢圓造型與和諧比例所展現的優雅美學。",
  "series.heading": "GOLDEN ELLIPSE",
  "series.headingSuffix": " 系列",
  "series.description":
    "深入探索 Golden Ellipse 系列的迷人世界，其悠久歷史在百達翡麗各大時計中位列第二，僅次於 Calatrava 系列。",
  "series.watchName": "GOLDEN ELLIPSE",
  "series.discoverTitle": "繼續探索",
  "series.discover.prev": "上一個系列",
  "series.discover.next": "下一個系列",

  // 單錶介紹頁（src/pages/collection/model.html）。
  // model.spec.*.label 為各頁共用的規格欄位名稱，model.spec.*.value 為此錶款的內容。
  "model.meta.title": "GOLDEN ELLIPSE 5204G-010 腕錶｜永新鐘錶百達翡麗專賣店",
  "model.meta.description":
    "認識百達翡麗 GOLDEN ELLIPSE 5204G-010 腕錶，橄欖綠色放射狀錶面搭配白金錶殼，展現經典橢圓造型的和諧比例。",
  "model.description":
    "CHR 29-535 PS Q 人手上弦機芯，配備雙針計時秒時功能和萬年曆。備有雙導柱輪及橫向離合器。30 分鐘瞬跳計算器位於錶面 3 時位置。小三針位於 9 時位置。七項專利創新技術，其中六項用於計時功能，一項用於雙針計時秒裝置。海軍藍色放射狀錶面，錶面 12 時位置以雙顯示窗展示星期及月份。6 時位置顯示月相，並以指針展示日期。速度計刻度以白色印製。40 毫米白金錶殼全經拋光處理。海軍藍色複合物料錶帶綴以織物圖案，搭配紅色縫線，呈現鮮明的對比，搭配白金專利三片式摺疊扣。額外奉附深藍色鱷魚皮錶帶，作為百達翡麗天文顯示時計悠久傳統的延續之作。",
  "model.recommendWatchName": "GOLDEN ELLIPSE",
  "model.recommendTitle": "推薦其他腕錶",
  "model.gallery.prev": "上一張",
  "model.gallery.next": "下一張",

  "model.spec.dial.label": "錶面",
  "model.spec.dial.value":
    "橄欖綠色放射狀，白金巴頓式立體小時刻度；18K 金錶面底板；白金「cheveu」式指針",
  "model.spec.case.label": "錶殼",
  "model.spec.case.value": "白金製；大小：31.1 x 35.6 毫米；厚度：5.9 毫米",
  "model.spec.waterResistance.label": "防水深度",
  "model.spec.waterResistance.value": "防水深度 30 米",
  "model.spec.caseBack.label": "錶殼底蓋/錶背",
  "model.spec.caseBack.value": "實心錶殼底蓋",
  "model.spec.strap.label": "錶帶",
  "model.spec.strap.value": "小牛皮，亮麗橄欖綠色；白金針扣",
  "model.spec.gemSetting.label": "寶石鑲嵌",
  "model.spec.gemSetting.value": "無鑲鑽",
  "model.spec.movement.label": "機芯",
  "model.spec.movement.value": "240 機芯；超薄；自動上弦；頻率：21,600 次/小時",
  "model.spec.powerReserve.label": "動力儲備",
  "model.spec.powerReserve.value": "最少 48 小時",
  "model.spec.display.label": "顯示器",
  "model.spec.display.value": "時針、分針",
  "model.spec.seal.label": "印記",
  "model.spec.seal.value": "百達翡麗印記",

  // 專賣店介紹頁（src/pages/boutique.html）與 store-locator 組件共用。
  // 門市名稱與地址整理自百達翡麗官方銷售點的台灣地區列表，目前只列台北 4 處。
  "boutique.meta.title": "品牌專賣店｜永新鐘錶百達翡麗專賣店",
  "boutique.meta.description":
    "走進永新鐘錶百達翡麗專賣店，感受稀缺工藝與精準美學交織的空間，並查詢台北地區的官方銷售點。",
  "boutique.hero.eyebrow": "Boutique",
  "boutique.hero.title": "Patek Philippe Boutique Taipei by Yung Hsin Watch",
  "boutique.intro.title": "聚光燈下的鐘錶城堡",
  "boutique.intro.body":
    "以「稀缺工藝」與「精準美學」，永新百達翡麗專館透過傳承與創新，訴說時間的璀璨永恆。",
  // 換行寫 \n，builder 會輸出成 <br />（data-i18n 會 escape，不能直接寫 <br>）。
  "boutique.story.body":
    "在時間的長河中，鐘錶不僅是計時工具，\n更是藝術、工藝與情感的載體。\n永新鐘錶以深厚的技藝底蘊與誠信的經營哲學，\n成為無數愛錶人士心中的殿堂。",
  // MD 以下設計稿把最後兩句合成一段、讓它自然折行（共 4 行），
  // 桌機則是四句各一行。兩種斷行差一行高度，所以拆成兩個 key。
  "boutique.story.bodySm":
    "在時間的長河中，鐘錶不僅是計時工具，\n更是藝術、工藝與情感的載體。\n永新鐘錶以深厚的技藝底蘊與誠信的經營哲學，成為無數愛錶人士心中的殿堂。",
  "boutique.carousel.prev": "上一張",
  "boutique.carousel.next": "下一張",
  "boutique.appointment.title": "我要預約",
  "boutique.appointment.subtitle": "Schedule an Appointment",

  // 我們的團隊頁（src/pages/team.html）。
  "team.meta.title": "我們的團隊｜永新鐘錶百達翡麗專賣店",
  "team.meta.description":
    "認識永新鐘錶百達翡麗專賣店的團隊，八位鐘錶顧問以專業與真誠，陪伴每一位藏家走過收藏旅程。",
  "team.hero.eyebrow": "Boutique",
  "team.hero.title": "我們的團隊",
  "team.intro.logoAlt": "永新鐘錶",
  "team.intro.body":
    '<strong class="font-bold">一座鐘錶城堡，承載品牌傳承與時間的故事</strong>\n永新鐘錶自1995年起與百達翡麗攜手合作，開啟深厚而長遠的夥伴關係。2004年，永新鐘錶遷址至台北天母忠誠路82號，於這座人文薈萃的城市一隅，打造專屬的鐘錶城堡，展現深耕高級鐘錶市場的堅定承諾。2013年，全台首間百達翡麗全新形象專館於此落成，以嶄新的品牌空間，呈現百達翡麗卓越的製錶工藝與世代傳承的品牌精神。不僅成為天母獨具特色的奢華地標，更為台灣高級鐘錶文化寫下重要篇章。',

  // 職稱：後六位成員都是銷售顧問，共用同一個 key。
  "team.role.gm": "總經理",
  "team.role.manager": "經理",
  "team.role.sales": "銷售顧問",

  // 成員簡介：team.html 用 data-i18n-html 原樣插入，段落之間用 \n（builder 輸出成 <br />）。
  // 內文裡的英文字包 <span lang="en">，改用 Inter（Figma Mockup comment #18）。
  "team.member.henryLai.bio":
    '在名錶薈萃與顧客期待交織的頂級鐘錶世界裡，身為永新鐘錶第二代經營者，<span lang="en">Henry</span>始終抱持感恩與謙遜，他認為頂級鐘錶服務真正珍貴的，是一份長久累積的信任，如朋友、家人般的真誠交流。這份長期價值的堅持，也呼應了百達翡麗「傳承」精神——從製錶工藝、銷售服務到維修保養，始終重視品質與時間的累積，而非追逐一時的市場熱度。\n面對鐘錶市場的快速變化，<span lang="en">Henry</span>觀察到「價值觀會改變審美觀」。在他眼中，鐘錶不只是收藏，更承載著一個人的品味、個性與人生選擇。因此，他以「先交流，再交心，再交易」為理念，希望陪伴藏家跳脫市場與社群的外在眼光，重新找回收藏最純粹的樂趣，選擇真正符合自身品味的時計。對<span lang="en">Henry</span>而言，永新鐘錶所傳承的，更是一份關於時間、信任與工藝的價值。',
  "team.member.leoChuang.bio":
    '於永新鐘錶服務近三十年，鐘錶業的服務精神早已深植於莊良鈺的<span lang="en">DNA</span>。面對高端藏家，他始終認為，專業是立足的根本，而真誠與信任更是建立長久關係的關鍵。真正的信任從來不是一朝一夕，而是透過每一次的用心互動，在歲月中積累而成。\n直率真誠的牡羊座性格，始終秉持「別人對你好，就要加倍對別人好。」的信念，將一路支持永新的藏家放在心上，以感恩的心守護長年累積的信任，珍惜每一份託付，盡力回應顧客的需求。未來也將持續秉持這份熱忱與初心，回應每一位選擇永新的朋友。',
  "team.member.jayChien.bio":
    "深耕永新鐘錶近二十年，資深銷售顧問簡士傑始終保持對高級鐘錶的熱情。當初踏入鐘錶產業，源自於興趣與喜愛，而這份熱忱也隨著歲月累積成深厚的專業。每逢品牌推出新品，總會持續掌握製錶技術與設計的最新發展，再將所學轉化為與顧客分享的樂趣。\n對簡士傑而言，百達翡麗最令人著迷之處，在於兼顧傳承與創新。深厚的家族歷史與獨立經營傳統，讓品牌得以延續經典，同時持續挑戰製錶工藝的無限可能。面對專業且眼光獨到的收藏家，他以專業知識與長期陪伴建立信任，依照每位藏家的需求與收藏歷程，從經典開始，逐步探索功能性、高複雜乃至頂級典藏作品，陪伴收藏一路成長。未來，他也期許持續累積專業、提升服務品質，與永新鐘錶及品牌一同走得更長久，陪伴更多鐘錶愛好者探索高級製錶的魅力。",
  "team.member.carlKao.bio":
    "深耕高級鐘錶領域、進入永新鐘錶百達翡麗專館服務超過十一年，高楷聖始終秉持對機械工藝的熱忱與求知精神，透過持續的自主研究與專業培訓，以專業為核心，深入研究產品並提供詳細解說，讓客戶更容易理解產品價值，為客戶提供兼具專業度與溫度的諮詢服務。\n高度認同百達翡麗獨立製錶的堅持與發揚精湛工藝的精神，使高楷聖對品牌價值的傳遞充滿使命感。深信機械錶不僅是計時工具，更是工藝、品味與身分的重要象徵。其服務理念以客戶需求為核心，力求做到最好、最完善，以專業和細心提供符合不同客戶需求的服務。未來，將持續以匠心精神深耕專業，協助每一位客戶尋找專屬於己的時計臻品。",
  "team.member.elmoWang.bio":
    "擁有時尚精品銷售經驗的王士瑋，將精品所累積的美學品味與服務經驗，融會於高級鐘錶領域，成為自身的專業優勢。他重視高效、簡潔且精準的溝通，認為鐘錶是一門深厚的學問，專業顧問的價值，在於能以最清楚的方式，將機芯運作、設計理念與品牌故事轉化為顧客容易理解的語言，讓顧客在理解腕錶工藝的同時，也能感受其中的賞玩樂趣。\n面對鐘錶市場的不斷變化，王士瑋始終給予顧客最直接的建議：「喜歡最重要。」他認為，收藏不應被市場價格或流行趨勢牽著走，唯有選擇真正喜愛的腕錶，才能獲得長久的情感滿足與陪伴。這份務實的態度，也讓他忠於鐘錶服務的價值——尊重每一位顧客的選擇，享受收藏最純粹的樂趣。",
  "team.member.dorisChen.bio":
    "具有鐘錶媒體工作背景的陳臆婷，帶著對鐘錶的熱愛，從媒體人轉型以銷售的身份，開啟了腕錶銷售顧問之路。憑藉著過去積累的專業知識，當面對顧客時，不僅提供了愉快且輕鬆的互動氛圍，也能提供更具深度的分析。「我希望讓顧客明白，他所購買的不僅是一只錶，更是一份值得擁有的價值。」\n在加入百達翡麗後，陳臆婷體會到品牌最經典的廣告語：「沒有人能真正擁有百達翡麗，只不過是為下一代保管而已。」「這不僅是一個口號，在現實中我也看到許多社會地位極高的顧客，他們購買手錶是為了傳給孩子、妻子或是家人。」她認為，擁有深厚歷史底蘊的百達翡麗，其耐用與經典正是支撐這份傳承意義的基石。",
  "team.member.phoebeChen.bio":
    "具有金融業相關經歷的陳璇，在她眼中，一只頂級腕錶承載的不只是紀錄時間的軌跡，更凝聚了品牌歷史、設計美學與個人品味。從細微零件的打磨到複雜機械結構，每一個細節都是製錶工藝的累積；而顧客選擇佩戴的腕錶，也往往映照出自身的風格與生活態度。\n面對高階消費客群，她認為「真誠」與「專業」是建立信任的關鍵。她始終站在客戶的角度思考，透過換位思考與真誠交流，縮短彼此距離，建立長久的信任關係。面對網路資訊高度普及，陳璇也認為銷售顧問的重要職責之一，是協助顧客建立正確的期待，透過專業溝通，讓顧客真正理解品牌背後的精神與價值，讓每一次選錶，都建立在充分理解與信任之上。",
  "team.member.jessieJiang.bio":
    "多年來專注於鐘錶領域，江詠婕在第一線服務中累積了豐富經驗，也深刻理解不同階段藏家對腕錶的需求與憧憬。面對初次到店、或許有些拘謹的顧客，她總以親切、自然的方式營造放鬆的氛圍，傾聽每個人的喜好與收藏想法。\n江詠婕也見證著百達翡麗「傳承」最真實的樣貌——百達翡麗「一代傳一代」的精神在永新鐘錶不是一句口號，而是每天都在發生的真實故事。許多認識數十年的老客戶，持續帶著珍藏多年的腕錶回店維護保養，只為將這份珍貴的經典完整交給下一代，甚至下下一代。這也成為她對服務的期許：不只陪伴當下的藏家，更希望在未來，持續成為整個家族世代信任的專屬顧問，讓腕錶所承載的情感與價值，在時間中延續。",

  // 關於永新頁（src/pages/about.html）。
  "about.meta.title": "關於永新｜永新鐘錶百達翡麗專賣店",
  "about.meta.description":
    "永新鐘錶自 1986 年深耕台北天母，2013 年成立全台首間百達翡麗專館，以誠信與服務承載家族傳承的品牌故事。",
  "about.hero.eyebrow": "Boutique",
  "about.hero.title": "關於永新",
  "about.intro.title": "以信立人 以誠傳家",
  "about.founders.body":
    "創辦人賴建發先生與莊美玲小姐夫婦，攜手第二代亦是現任總經理Henry，延續永新鐘錶以「誠信與服務」為本的經營特色，建構起頂級腕錶藏家無可取代的信任，也是永新鐘錶一路走來最珍貴、無可取代的基石。",
  "about.renewal.body":
    "2025年永新鐘錶百達翡麗專館換上新裝，亦是永新鐘錶與百達翡麗合作歷程中的重要篇章。整體設計完整承襲品牌嶄新全球形象設計概念，將傳承精神與現代體驗完美結合。全新內裝主要由鳥眼楓木與印度玫瑰木，搭配咖啡色大理石和黃銅金屬等材質為主，共同組成深棕色經典色系，營造出沉穩而典雅溫馨的氛圍。獨棟建築的空間結構引進大量自然光，室內展示櫃擴大的間距，更提升顧客鑑賞腕錶時的舒適度。位於二樓的VIP室以歐陸溫暖格調營造頂級質感，提供顧客靜謐雅致的賞錶空間。",
  "about.service.body":
    "永新鐘錶珍惜每一次與顧客的相遇，以專業與親切服務，致力提供獨特且尊榮的體驗，建立長期的信賴感，呼應百達翡麗品牌價值的具體展現。",
  "about.legacy.body":
    "百達翡麗最經典的品牌精神，凝聚在這句名言中：「你從來不曾真正擁有一支百達翡麗，你只是為下一代保管它。」永新鐘錶同樣希望將百達翡麗「家族傳承、工藝精神、創新語言」的價值，透過專業而體貼的陪伴與交流，將代代相傳落實在服務中，成為百達翡麗與永新鐘錶，品牌共同的核心精神。",

  // 維修保養頁（src/pages/service.html）。
  // FAQ 答案中文多半是一整段，英文才拆成多段，所以 a*.p2／p3 在中文留空字串，
  // 由 HTML 的 empty:hidden 收掉空段落。
  "service.meta.title": "維修保養｜永新鐘錶百達翡麗專賣店",
  "service.meta.description":
    "永新鐘錶提供鐘錶養護、保養保固與專業諮詢服務，並整理腕錶洗油、防磁、防水與錶帶保養的使用須知。",
  "service.hero.eyebrow": "After-Sales Service",
  "service.hero.title": "維修保養",
  "service.intro.title": "快速服務腕錶維護與保養項目",
  "service.intro.g1.title": "佩戴調整與外觀維護",
  "service.intro.g1.i1.title": "錶帶尺寸調整",
  "service.intro.g1.i1.body": "依據手腕尺寸與佩戴習慣，提供精準的錶帶調整及佩戴舒適度建議。",
  "service.intro.g1.i2.title": "腕錶清潔",
  "service.intro.g1.i2.body": "提供錶殼、錶帶及外部零件的日常清潔與護理，維持腕錶外觀與整潔。",
  "service.intro.g1.i3.title": "錶帶與電池更換",
  "service.intro.g1.i3.body":
    "提供原廠正品錶帶及錶目更換與訂購服務\n更換電池（防水及耗電測試、更換膠圈），維護腕錶的完整性與品質。",
  "service.intro.g2.title": "機芯與性能檢測",
  "service.intro.g2.i1.title": "走時精準度與功能檢測",
  "service.intro.g2.i1.body":
    "檢測腕錶走時狀況，評估時間偏差，檢查機芯運作、上鍊功能、日曆及各項功能是否正常。",
  "service.intro.g2.i2.title": "防水性能檢測",
  "service.intro.g2.i2.body": "檢測腕錶防水性能與密封狀態，確認日常佩戴的防護能力。",
  "service.intro.g2.i3.title": "磁化檢測與消磁",
  "service.intro.g2.i3.body": "檢查腕錶是否受到磁場影響，並視情況提供專業消磁處理。",
  "service.intro.g3.title": "定期保養與售後服務",
  "service.intro.g3.i1.title": "定期保養與維修服務",
  "service.intro.g3.i1.body": "依據腕錶狀況，提供定期保養建議、維修諮詢及送修安排。",
  "service.intro.g3.i2.title": "專業售後諮詢",
  "service.intro.g3.i2.body":
    "針對腕錶使用、操作、保養週期及異常狀況，提供專業說明與後續服務建議。",
  "service.card.care": "鐘錶養護",
  "service.card.warranty": "保養保固",
  "service.card.consultation": "專業諮詢",
  "service.faq.eyebrow": "FAQ",
  "service.faq.title": "腕錶使用與保養須知",

  "service.faq.q1": "機械錶洗油保養",
  "service.faq.a1.p1":
    "多久要洗油保養？是錶主非常關心的問題，即使目前走時正常，機芯內精密的擒縱結構與寶石軸承需要適當潤滑。一般而言，多數機械錶的洗油保養週期約為 3～5年，但仍要配合佩戴頻率、走時狀況與測試數據判斷。實際週期會受到佩戴頻率、使用環境與機芯狀況影響。如果每天佩戴、使用環境較複雜，可能需要提早保養；若佩戴頻率低、運作狀況良好，週期則可以延長。",
  "service.faq.a1.p2": "",

  "service.faq.q2": "機械錶防磁知識",
  "service.faq.a2.p1":
    "生活中存在不少磁場來源，腕錶若長時間接近強磁場，都可能受到影響。腕錶受磁可能造成腕錶突然走快、走時異常。若腕錶突然出現不尋常的明顯快走或走時異常，除了考慮機芯故障，可以考慮是否曾接觸強磁場，並交由專業鐘錶維修師檢測。腕錶經過消磁處理後，可大幅減少走時誤差。",
  "service.faq.a2.p2": "",

  "service.faq.q3": "腕錶基礎防水",
  "service.faq.a3.p1":
    "腕錶的防水主要依靠錶冠、底蓋等位置的防水膠圈。一般30米的日常基礎防水，遇到少量潑水或下雨狀況，可保有防水功能，實際使用還會受到水流、手部動作、溫度與防水膠圈老化等因素影響。由於手錶的防水圈在長期使用後難免有損耗，膠圈長時間使用或放置過久，都可能出現彈性疲乏、密合度下降的情況，因此即使腕錶原本具有防水性能，也不能認為它永久防水。在不清楚錶款本身的防水狀態之前，需避免戴手錶洗澡或游泳。尤其是溫熱水的水蒸氣分子小，容易滲入造成內部損壞。",
  "service.faq.a3.p2": "",
  "service.faq.a3.p3": "",

  "service.faq.q4": "手上鍊腕錶佩戴須知",
  "service.faq.a4.p1":
    "手上鍊腕錶由於內部機械精密，若配戴時發現觸感明顯不順、卡澀，或自動盤與機芯聲音出現異常，這可能代表發條系統、齒輪、軸承、錶冠管或相關潤滑部位出現問題，可視為送檢的初步警訊。建議可從手上鍊觸感、自動盤聲音與機芯運作聲音觀察手錶狀況。",
  "service.faq.a4.p2": "",

  "service.faq.q5": "腕錶基礎日常保養",
  "service.faq.a5.p1":
    "腕錶在日常配戴時，建議定期使用柔軟乾布擦去灰塵、汗水、水分與異物，並避免碰撞；這是最基本且風險較低的日常保養方式。",

  "service.faq.q6": "錶帶保養小常識",
  "service.faq.a6.leather.label": "皮質錶帶：",
  "service.faq.a6.leather.body":
    "因為汗水中含有鹽分等化學物質，長期附著在皮革上可能造成侵蝕。簡單的方法，就是用皮革保養油，用乾淨軟布沾取，再擦拭乾淨。皮錶帶上的金屬扣環可用牙刷沾肥皂水輕輕刷洗，小心別碰到皮革部分，結束後再盡快用乾布擦乾。如果容易流汗，可以盡量避免在大量出汗時佩戴皮錶帶，平時也要擦拭錶帶內側。",
  "service.faq.a6.metal.label": "金屬錶帶：",
  "service.faq.a6.metal.body":
    "可用清水清洗。而當污垢嚴重時，泡肥皂水或與水調和的溫和中性清潔劑，再使用軟性牙刷輕輕刷洗即可，過程要小心避免沾濕錶殼，以免影響性能。清洗完後用乾布仔細擦乾，避免水分殘留錶帶縫隙。",
  "service.faq.a6.fabric.label": "布質錶帶：",
  "service.faq.a6.fabric.body": "同樣和金屬錶帶可用肥皂水與牙刷清潔，清潔後可用吹風機將它吹乾。",
  "service.faq.a6.gold.label": "K金錶帶：",
  "service.faq.a6.gold.body":
    "它的質地比較軟，通常可用K金擦拭布來清理，能擦去污垢，還能清除上頭的氧化斑。若有污垢也是需要泡肥皂水來清洗。",
  "service.faq.a6.special": "如果是特殊材質的錶帶保養，需請教專業鐘錶錶店師傅處理。",

  "service.faq.q7": "腕錶保養檢修項目",
  "service.faq.a7.p1":
    "腕錶保養或維修的服務流程，將視不同的腕錶需求進行安排，處理項目如：外觀檢查、維修紀錄確認、機芯拆解、零件檢查、清洗與上油、重新組裝、面盤與指針安裝、錶殼拋光與清潔、防水測試、入殼，以及最後的走時精準度與防水品質檢測。鐘錶從初步診斷到最後的走時精度與防水測試，都需要專業技術與儀器，並由受過相應訓練的專業技師處理。",
  "service.faq.a7.p2": "",

  "service.appointment.title": "聯絡我們",
  "service.appointment.subtitle": "Schedule an Appointment",

  // 聯絡我們頁（src/pages/contact.html）。
  // 稱謂的選項設計稿未定義，暫依既有服務範圍擬定。
  "contact.meta.title": "聯絡我們｜永新鐘錶百達翡麗專賣店",
  "contact.meta.description":
    "與永新鐘錶百達翡麗專賣店聯繫，填寫表單詢問腕錶選購、維修保養或預約服務，我們將於 2 個工作日內回覆。",
  "contact.hero.eyebrow": "Get in Touch",
  "contact.hero.title": "聯絡我們",

  "contact.field.selectPlaceholder": "請選擇",
  "contact.field.salutation.label": "稱謂",
  "contact.field.salutation.mr": "先生",
  "contact.field.salutation.ms": "女士",
  "contact.field.salutation.error": "請選擇稱謂",
  "contact.field.lastName.label": "姓氏",
  "contact.field.lastName.placeholder": "請輸入姓氏",
  "contact.field.lastName.error": "請輸入姓氏",
  "contact.field.firstName.label": "名字",
  "contact.field.firstName.placeholder": "請輸入名字",
  "contact.field.firstName.error": "請輸入名字",
  "contact.field.email.label": "電子郵件",
  "contact.field.email.placeholder": "請輸入電子郵件",
  "contact.field.email.error": "請輸入電子郵件",
  "contact.field.phone.label": "聯絡電話",
  "contact.field.phone.countryLabel": "國碼",
  "contact.field.phone.placeholder": "請輸入聯絡電話",
  "contact.field.phone.error": "請輸入聯絡電話",
  // 國家選項直接寫在 contact.html（中英文版都用英文國名），這裡只有欄位標籤。
  "contact.field.country.label": "居住國家 / 地區",
  "contact.field.message.label": "留言內容",
  "contact.field.message.placeholder": "請輸入留言內容",
  "contact.field.message.error": "請輸入留言內容",

  "contact.consent.before": "我同意依據",
  "contact.consent.link": "隱私政策",
  "contact.consent.after": "收集與處理我的個人資料，以便回覆此詢問。",
  // 同意項的錯誤訊息設計稿沒有定義，比照其他欄位的寫法補上。
  "contact.consent.error": "請先同意隱私政策",
  "contact.submit": "確認送出",
  "contact.complete.meta.title": "訊息已發送｜永新鐘錶百達翡麗專賣店",
  "contact.complete.meta.description":
    "您的訊息已送出，永新鐘錶百達翡麗專賣店的專業顧問將會儘快與您聯繫。",
  "contact.complete.title": "訊息已發送",
  "contact.complete.body": "感謝您的留言，聯絡訊息已送出，\n我們的專業顧問將會儘快與您聯繫。",

  // 服務條款頁（src/pages/terms.html）。
  "terms.meta.title": "服務條款｜永新鐘錶百達翡麗專賣店",
  "terms.meta.description":
    "永新鐘錶百達翡麗專賣店網站服務條款，說明使用條件、會員規範、個人資料使用、禁止行為與免責聲明等事項。",
  "terms.hero.eyebrow": "Terms",
  "terms.hero.title": "本站條款與細則",
  "terms.intro":
    "本網站服務條款（下稱「本條款」）為您進入本網站或使用本網站服務前，所須了解並同意的事項。為保障您的權益及合法使用本網站服務，請您詳細閱讀本條款內容。",

  "terms.operator.title": "網站營運者資訊",
  "terms.operator.p1": "本網站係由【永新鐘錶股份有限公司】（下稱「本公司」）所有及營運。",
  "terms.operator.p2": "本公司相關資訊如下：",
  "terms.operator.p3": "電話：02-8866 1975",
  "terms.operator.p4": "客服電郵信箱：yung.hsin@xuite.net",
  "terms.operator.p5": "地址：台北市士林區忠誠路一段 28 號",

  "terms.conditions.title": "使用條件",
  "terms.conditions.p1":
    "本條款適用於本網站的使用者。瀏覽或使用本網站，即表示您同意和接受瀏覽或使用時有效之本條款版本，本條款內容並構成您與本公司之間的契約。若您不同意本條款內容，請立刻停止瀏覽或使用本網站。",
  "terms.conditions.p2":
    "本公司有權隨時修改本條款內容，並不作另行預先通知。本條款內容一經修改並於本網站公告後，如您仍繼續使用本網站，則該修改內容即對您產生效力。",

  "terms.registration.title": "會員註冊及規範遵守",
  "terms.registration.p1":
    "您得於本網站註冊成為會員。惟若您未滿二十歲，則應事先經法定代理人同意後，始得申請加入成為會員。申請程序完畢，即視為您已取得法定代理人之同意及瞭解。",

  "terms.memberData.title": "會員資料",
  "terms.memberData.p1":
    "基於使用本網站提供之各項服務，您同意於註冊會員時提供正確詳實之個人資料，您所註冊之資料如事後有變更時，應隨時於線上更新之。您提供之個人資料若有填寫不實，或原註冊之資料已過時而未適時更新，本公司保留隨時終止您的會員資格及使用各項服務資格之權利。如有任何虛假或冒用他人名義註冊，您應自負法律責任。倘有涉及不法嫌疑，本公司並得向司法機關舉發。",

  "terms.password.title": "密碼與帳號",
  "terms.password.p1":
    "如因任何原因致帳號密碼遭人非法使用，其衍生之相關費用、成本及損失等應由會員自行負擔。若損及本公司或第三人權益，會員應負相關法律與賠償責任。",
  "terms.password.p2":
    "當您註冊成為會員後將取得一組帳號及密碼，作為日後進入本網站會員系統之憑證。為維持會員個人之權益，會員使用本網站服務時，應使用自己帳號及密碼登入系統，不得提供、轉讓或授權他人使用自己之帳號或密碼。以同一組帳號和密碼使用本網站服務所進行的所有行為，皆視為擁有該帳號及密碼之會員行為，會員應負完全的責任。",

  "terms.personalData.title": "個人資料使用與告知事項",
  "terms.personalData.p1":
    "本公司為提供、優化本網站服務相關功能、處理帳務及行銷等目的，會蒐集、處理、利用您所提供的個人資料，包括但不限於姓名、性別、電話、電子郵件、地址、照片等基本資訊，以及使用本網站服務所產生之個人偏好、搜尋記錄、購買記錄、網路位置、瀏覽器種類、付款資訊等其他直接或間接得識別您個人的資訊（以下合稱「個人資料」）。",
  "terms.personalData.p2":
    "您的個人資料僅會於上述特定目的之必要合理範圍內，在中華民國境、內外利用至前述特定目的消失為止。",
  "terms.personalData.p3":
    "依據個人資料保護法第 3 條規定，您可以向本公司請求查詢或閱覽、製給複製本、補充或更正、停止蒐集/處理/利用或刪除您的個人資料。您可透過電子郵件向本公司聯絡以行使前開權利，惟本公司可能收取必要之費用。",
  "terms.personalData.p4":
    "如您不提供或未提供正確之個人資料，或要求停止蒐集/處理/利用/刪除個人資料，本公司可能無法為您提供服務，或可能導致您無法正常使用本網站全部或一部之功能。",

  "terms.prohibited.title": "禁止行為",
  "terms.prohibited.intro": "您於使用本網站服務時，不得有下列行為：",
  "terms.prohibited.item1": "不得登載或寄發各種廣告或有廣告嫌疑之圖形、文字或其他表徵。",
  "terms.prohibited.item2": "不得冒用他人之個人資料、密碼或帳號使用本網站服務。",
  "terms.prohibited.item3": "不當蒐集、公開或提供他人的個人資料、註冊資料、使用記錄資料等的行為。",
  "terms.prohibited.item4":
    "干擾本網站服務的伺服器或網路系統的行為、利用作弊工具、其他技術性手段不當操作本網站服務的行為、故意利用本網站服務漏洞的行為，或其他妨礙本公司提供本網站服務或其他使用者使用本網站服務，並製造干擾的行為。",
  "terms.prohibited.item5":
    "非經本公司同意，不得進行或引誘第三人為買賣、租賃、贈送或其他具有商業性質之行為。",
  "terms.prohibited.item6":
    "不得進行侵害或疑似侵害本公司或第三人之名譽權、隱私秘密權、智慧財產權或其他權利之行為。",
  "terms.prohibited.item7": "不得為其他違反法令或經本公司認為不適當之行為。",
  "terms.prohibited.outro":
    "本公司得就會員使用情形不定時予以審查。如發現有違反前項規定之情事者，本公司得逕行禁止會員使用本網站服務，或暫停或終止其會員資格。倘有涉及不法嫌疑，並得主動向司法機關舉發。",

  "terms.suspension.title": "服務中止與修改",
  "terms.suspension.intro":
    "您瞭解本網站提供之服務或功能可能因例行性之維護、改置或變動發生服務暫停或中斷，本公司將於暫停或中斷前以公告或其他適當之方式告知，惟有下列情事者，將逕行暫停或中斷會員服務之全部或一部，且本公司對因此造成任何不便或損害，均不負任何賠償或補償之責任：",
  "terms.suspension.item1": "您有任何違反政府法令或本條款情形。",
  "terms.suspension.item2":
    "非本公司所得控制之事由致會員服務資訊顯示不正確、或遭偽造、竄改、刪除或擷取、或致系統中斷或不能正常運作時。",
  "terms.suspension.item3": "其他有對相關軟硬體設備提供緊急搬遷、更換、升級、保養或維修之必要時。",

  "terms.ip.title": "智慧財產權之聲明",
  "terms.ip.p1":
    "本公司就本網站上提供之服務或功能、公佈之所有圖文、商標、檔案、資訊、網頁設計或其他內容、表徵，除法律另有規定外，均擁有智慧財產權與其他權利或已取得授權。任何人非經本公司事先書面同意，不得逕自重製、改作、散佈或為其他妨礙本公司或第三人權益之行為。",

  "terms.risk.title": "風險承擔",
  "terms.risk.p1":
    "您瞭解使用本網站上提供之各項服務是基於您的個人意願，並同意自負任何風險，包括因為自本網站下載資料或圖片，或自本網站服務中獲得之資料導致您終端設備之系統損壞，或是發生任何資料流失等結果。",

  "terms.disclaimer.title": "免責聲明",
  "terms.disclaimer.p1":
    "本公司並未明示或默示保證本網站服務（包括內容）無事實上或法律上之瑕疵（包括但不限於穩定性、可靠性、正確性、完整性、有效性、符合特定目的、安全有關之缺陷、錯誤、故障，或對他人權利之侵害）。本公司並不負責提供無上述瑕疵之本網站服務。",
  "terms.disclaimer.p2":
    "除法令另有規定者外，用戶因本網站服務所受任何直接或間接損害及損失，本公司概不負任何責任。",
  "terms.disclaimer.p3":
    "使用者與本網站上其他使用者或第三方之間產生的其他問題或爭議，應由使用者與他方自行協商解決，本公司概不介入亦不負擔任何責任。",

  "terms.liability.title": "責任限制",
  "terms.liability.p1":
    "本公司不對任何因使用本網站或不能使用本網站、自本網站購買商品、本網站其他使用者的行為（不論線上或離線的行為）、參加本公司活動或任何使用者產生內容而引起的直接、特殊、附隨，間接或衍生性損害承擔責任，包括任何利益損失或資料遺失。就您對本網站的使用，您須承擔全部責任。",

  "terms.thirdParty.title": "第三方連結",
  "terms.thirdParty.p1":
    "本網站在服務相關網頁上所提供之所有連結，可能連結到其他個人、公司或組織之網頁。提供該等連結之目的，僅係為便利您自行搜集或取得資訊，本網站對於被連結之該等個人、公司或組織網頁上所提供之產品、服務或資訊，既不擔保其真實性、完整性、即時性或可信度，該等個人、公司或組織亦不因此而就與本公司有任何僱傭、委任、代理、合夥或其他類似之關係。",

  "terms.indemnity.title": "損害賠償",
  "terms.indemnity.p1":
    "若您因違反相關法令或本條款，致本公司或其關係企業、董事、經理人、受僱人、受託人、代理人及其他相關履行輔助人因此而受有損害或支出費用(包括但不限於因進行民事、刑事及行政程序所支出之律師費用等)時，您應負擔損害賠償責任或補償其費用。",

  "terms.general.title": "一般事項",
  "terms.general.p1":
    "如本條款有任何約定被管轄法院認定為無效，不影響本條款中其他約定之有效性及可執行性。未執行本條款中任何約定，不得視為將進一步或繼續放棄執行該條或其他條文之約定。本公司如未主張本條款中所得行使之權利或相關條文，不得視為本公司已經放棄行使該權利或執行該條文。",

  "terms.notice.title": "通知",
  "terms.notice.before":
    "您依本條款之約定而有通知本公司必要時，請以電子郵件方式寄送予本公司（電子信箱：",
  "terms.notice.after":
    "）或以掛號信件郵寄至下列地址：台北市士林區忠誠路一段 28 號。在本公司未收到您的通知前，尚未發生通知之效力。",

  "terms.governingLaw.title": "準據法及管轄法院",
  "terms.governingLaw.p1":
    "本條款之解釋及適用、以及您因使用本網站服務而與本公司間所生之權利義務關係，應依中華民國法令解釋適用之。若有涉訟或爭議，均同意以台北地方法院為第一審管轄法院。",

  // 隱私權政策頁（src/pages/privacy.html）。
  "privacy.meta.title": "隱私權政策｜永新鐘錶百達翡麗專賣店",
  "privacy.meta.description":
    "永新鐘錶百達翡麗專賣店的著作權聲明、隱私權聲明與免責聲明，說明個人資料的蒐集、利用與更正方式。",
  "privacy.hero.eyebrow": "Terms",
  "privacy.hero.title": "隱私政策",

  "privacy.copyright.title": "著作權聲明",
  "privacy.copyright.item1":
    "「永新鐘錶股份有限公司」(以下簡稱本公司)網站內容，包含自製、綜合外電翻譯、品牌公關資料，或其他授權本公司使用的內容等。如果發現本網站內容可能侵權，請立即使用本網站之「聯絡我們」功能與我們連絡，以做適當處置。",
  "privacy.copyright.item2":
    "本公司網站上刊載的所有內容，包括但不限於文字、照片、影像、插圖、網站畫面的安排、網頁設計等素材，均受到中華民國著作權法、國際著作權法律及智慧財產權相關法律的保障，此相關智慧財產權包括但不限於商標權、專利權、著作權、營業秘密與專有技術等。",
  "privacy.copyright.item3":
    "本公司網站所刊載之內容，或有提供或建置相關連結至第三人網頁，該等連結所指向之網頁或資料，均為被連結網站所提供，相關權利為該等網站或合法權利人所有，本站不擔保其正確性、即時性或完整性。",
  "privacy.copyright.item4":
    "本公司網站的內容或服務僅限於供個人、非商業用途之使用，任何人不得未經本公司同意，以任何形式傳輸、散布或提供予公眾。",
  "privacy.copyright.item5":
    "使用人利用時必須遵守著作權法的所有相關規定，不可變更、發行、播送、轉賣、重製、改作、散布、表演、展示或利用本公司網站上局部或全部內容及服務以賺取利益。",
  "privacy.copyright.item6":
    "本聲明的解釋與適用，以及有關的爭議，均應以中華民國法律為準據法（不包括依據涉外民事法律適用法而應適用外國法律的規定）。",

  "privacy.statement.title": "隱私權聲明",
  "privacy.statement.before":
    "本公司網站是由永新鐘錶股份有限公司所經營。為了支持個人資料的保護，以維護線上隱私權，本網站謹以下列聲明，對外說明本網站相關網站在線上搜集使用者個人資料的方式、範圍、利用方法、以及查詢或更正的方式等事項。 使用者如果對於本公司網站隱私權聲明、或與個人資料有關之相關事項有任何疑問，可以利用電子郵件 ",
  "privacy.statement.after": " 與本網站管理員聯絡，本公司將儘快回覆說明。",
  "privacy.statement.item1":
    "原則上，使用者進入本公司網站時，並不需要輸入姓名或電子郵件地址等任何個人資料，除非明確告知，本網站不會在使用者不知情的情況下，取得使用者此等個人資料；本網站會記錄使用者上站的位址、以及在本網站內的瀏覽活動等資料，但是這些資料僅供作流量分析和網路行為調查，以便於改善本網站的服務品質，這些資料也只是總量上的分析，不會和特定個人相連繫。在某些情況下，例如當使用者主動與本站聯繫或要求參加其他活動時，本網站或其合作對象可能會要求使用者登錄個人資料，以便於和使用者聯繫並提供服務；在此等情況下，本網站或其合作對象將明白告知使用者此等事實，如果使用者選擇不接收任何廣告或聯繫資訊，本網站將完全予以尊重。",
  "privacy.statement.item2":
    "本公司網站所取得的個人資料，都僅供網站於其內部、依照原來所說明的使用目的和範圍加以使用， 除非事先說明、或依照相關法律規定，否則本網站不會將使用者個人資料提供給第三人、或移作其他目的使用。",
  "privacy.statement.item3":
    "本公司網站將盡力以合理之技術及程序，保障所有個人資料之安全。 使用者個人資料有變更、或發現個人資料不正確的時候，可以隨時在本網站中要求更正，包括要求停止寄發相關訊息等。",
  "privacy.statement.item4":
    "本公司網站或網頁都可能包含其他網站或網頁的連結，對於此等連結之網站或網頁，不論關於其內容或隱私權政策，均與本網站無關。",
  "privacy.statement.item5":
    "為了便利使用者，本公司可能使用 cookie 技術，以便於提供更適合使用者個人需要的服務；cookie 是網站伺候器用來和使用者瀏覽器進行溝通的一種技術，它可能在使用者的電腦中儲存某些資訊，但是使用者可以經由瀏覽器的設定，取消或限制此項功能。 如果使用者想知道如何取消、或限制此項功能，可以用電子郵件和本網站管理員聯絡。",
  "privacy.statement.item6":
    "本聲明的解釋與適用，以及有關的爭議，均應以中華民國法律為準據法（不包括依據涉外民事法律適用法而應適用外國法律的規定）。",

  "privacy.disclaimer.title": "免責聲明",
  "privacy.disclaimer.p1":
    "本公司網站旨在提供即時而豐富的鐘錶精品相關商品資訊。本網站內容所提供的相關內容，僅為參考，對於有相關需求的網友，建議請接洽經銷服務人員。",

  "store.view.list": "門市列表",
  "store.view.map": "地圖檢視",
  "store.map.title": "門市位置地圖",

  "store.yungHsin.name": "永新鐘錶百達翡麗專賣店",
  "store.yungHsin.address": "台北市士林區忠誠路一段 82 號",
  "store.cortina.name": "高登鐘錶百達翡麗專賣店",
  "store.cortina.address": "台北市信義區市府路 45 號 台北 101 購物中心 2 樓",
  "store.kingSign.name": "金生儀鐘錶百達翡麗專賣店",
  "store.kingSign.address": "台北市大安區忠孝東路四段 231-1 號",
  "store.nineTwo.name": "九二鐘錶百達翡麗專賣店",
  "store.nineTwo.address": "台北市大同區延平北路一段 109 號",

  "store.detail.close": "關閉",
  "store.detail.more": "路線導航",
  "store.yungHsin.hours": "週一至週日 11:00 - 19:00\n(每月第四個星期日公休)",
  "store.hours.title": "營業時間：",
  "store.hours.dayOff": "公休",
  "store.day.mon": "星期一",
  "store.day.tue": "星期二",
  "store.day.wed": "星期三",
  "store.day.thu": "星期四",
  "store.day.fri": "星期五",
  "store.day.sat": "星期六",
  "store.day.sun": "星期日",
  "store.yungHsin.url":
    "https://www.google.com/maps/dir/?api=1&destination=Patek%20Philippe%20Boutique%20Taipei%20by%20Yung%20Hsin%20Watch%20%E5%8F%B0%E5%8C%97%E5%B8%82%E5%A3%AB%E6%9E%97%E5%8D%80%E5%BF%A0%E8%AA%A0%E8%B7%AF%E4%B8%80%E6%AE%B582%E8%99%9F&destination_place_id=ChIJyY1wnWCvQjQRJk6jz6KfQJQ&hl=zh-TW",
  "store.cortina.url":
    "https://www.google.com/maps/dir/?api=1&destination=%E9%AB%98%E7%99%BB%E9%90%98%E9%8C%B6%E7%99%BE%E9%81%94%E7%BF%A1%E9%BA%97%E5%B0%88%E8%B3%A3%E5%BA%97%20%E5%8F%B0%E5%8C%97%E5%B8%82%E4%BF%A1%E7%BE%A9%E5%8D%80%E5%B8%82%E5%BA%9C%E8%B7%AF45%E8%99%9F%20%E5%8F%B0%E5%8C%97101%E8%B3%BC%E7%89%A9%E4%B8%AD%E5%BF%832%E6%A8%93&destination_place_id=ChIJU4LG0LarQjQRGgS4z9lSb9Q&hl=zh-TW",
  "store.kingSign.url":
    "https://www.google.com/maps/dir/?api=1&destination=%E9%87%91%E7%94%9F%E5%84%80%E9%90%98%E9%8C%B6%E7%99%BE%E9%81%94%E7%BF%A1%E9%BA%97%E5%B0%88%E8%B3%A3%E5%BA%97%20%E5%8F%B0%E5%8C%97%E5%B8%82%E5%A4%A7%E5%AE%89%E5%8D%80%E5%BF%A0%E5%AD%9D%E6%9D%B1%E8%B7%AF%E5%9B%9B%E6%AE%B5231-1%E8%99%9F&destination_place_id=ChIJ21SQz8WrQjQRlw3b__SizOU&hl=zh-TW",
  "store.nineTwo.url":
    "https://www.google.com/maps/dir/?api=1&destination=%E4%B9%9D%E4%BA%8C%E9%90%98%E9%8C%B6%E7%99%BE%E9%81%94%E7%BF%A1%E9%BA%97%E5%B0%88%E8%B3%A3%E5%BA%97%20%E5%8F%B0%E5%8C%97%E5%B8%82%E5%A4%A7%E5%90%8C%E5%8D%80%E5%BB%B6%E5%B9%B3%E5%8C%97%E8%B7%AF%E4%B8%80%E6%AE%B5109%E8%99%9F&destination_place_id=ChIJNzkQrKSpQjQRfu2OTNy21gA&hl=zh-TW",

  "footer.address": "台北市士林區忠誠路一段 82 號 (第一銀行旁)",
  "footer.terms": "服務條款",
  "footer.privacy": "隱私權政策",
  "footer.cookie": '<span class="font-label">Cookie</span>偏好',
  "cookie.title": "在永新鐘錶百達翡麗專賣店，我們重視您的隱私",
  "cookie.description":
    '我們的網站使用 <span class="font-label">Cookies</span> 來提供更好的用戶體驗。透過點擊「我接受所有 <span class="font-label">Cookies</span>」，我們將視為您願意收到本網站上的所有 <span class="font-label">Cookies</span>。',
  "cookie.accept": '我接受所有 <span class="font-label">Cookies</span>',
  "cookie.reject": '我不接受 <span class="font-label">Cookies</span>',
  "cookie.necessary.title": "絕對必要",
  "cookie.necessary.text":
    '必要的 <span class="font-label">Cookies</span> 將啟用網站核心功能，例如頁面導覽和瀏覽安全區域。沒有這些 <span class="font-label">Cookies</span>，網站將無法正常運行。',
  "cookie.analytics.title": "分析和統計",
  "cookie.analytics.text":
    '分析性 <span class="font-label">Cookies</span> 透過收集和報告有關其使用情況的資訊，來幫助我們改進我們的網站；例如，網頁使用者瀏覽了哪些頁面，停留了多長時間，或者是否有返回。收集的數據保持匿名。',
  "cookie.ga.text":
    '<span class="font-label">Google</span> 網站分析 <span class="font-label">Cookie</span>，建立網站造訪的統計資料。如需更多資訊，請參閱<a href="https://policies.google.com/privacy" target="_blank" rel="noopener"><span class="font-label">Google</span> 隱私權聲明</a>',
  "cookie.patek.text":
    '了解有關 <a href="https://www.patek.com/en/legal-notices/cookie-policy" target="_blank" rel="noopener"><span class="font-label">Patek Philippe cookie</span> 政策</a>',
  "cookie.marketing.title": "廣告與行銷",
  "cookie.marketing.text":
    '這類 <span class="font-label">Cookies</span> 透過收集您的個人偏好及在網站上的行為（例如點選過的商品或頁面），讓我們與協力廠商廣告夥伴（如 <span class="font-label">Google、Meta</span>）能更精準地向您推播感興趣的內容。',
  "footer.gotop": "回到頁面頂端",
  "footer.copyright": "© 2026 Yung Hsin Watch All rights reserved.",
};
