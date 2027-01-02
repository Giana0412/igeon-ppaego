// 후보 선물. why·price 는 GenRank 에 기록된 AI 답을 읽고 짧게 옮긴 것이다.
// price 단위는 만 원, by 는 그 가격을 적은 AI. 꼽은 AI 수는 여기 적지 않고 data/answers.json 에서 센다.
const C="claude",G="gemini",O="gpt",A="google",T="navertab",B="naverbrief";
const q={brand:"products-best-general-2",wine:"food-wine-best-wine-gift",whisky:"food-spirits-best-gift",cos:"beauty-best-general-4",scarf:"fashion-accessories-best-scarf-2",wallet:"long-wallets-gifts-mom",bifold:"mens-bifold-wallets-gifts",hat:"flat-caps-fedoras-gifts-dad",under:"premium-thermal-underwear-gifts-parents",yang:"yanggaeng-wagashi-gifts-elders",hangwa:"hangwa-holiday-gift-sets",sool:"food-makgeolli-best-general-4",tea:"food-tea-best-gift-set",rice:"rice-brands-gift-packaging",decor:"home-decor-transactional-objet-vase",towel:"home-bedding-transactional-towel",hand:"beauty-bath-best-hand-cream",baby:"baby-clothing-best-baby-gift",bag:"school-entrance-gift-backpacks-kids",toy:"baby-toys-best-general-2",sock:"gift-socks-nice-designs",muff:"winter-scarves-for-gifts",cookie:"wedding-favor-cookies",cake:"rice-cake-favors-nationwide-delivery",bread:"regional-specialty-bread-gifts",choco:"chocolates-gifting-ko"};
const i=(id,qk,entity,name,kind,to,tags,why,price)=>({id,q:q[qk],entity,name,kind,to,tags,why,price:price?{lo:price[0],hi:price[1],by:price[2],of:price[3]}:null});
const M="mom",D="dad",E="elders",H="home",Y="baby",S="school",K="thanks";
export const items=[
i("jungkwanjang","brand","정관장 (KGC인삼공사 브랜드)","정관장 홍삼","홍삼",[M,D,E],["food","ginseng"],"부모님 건강 선물로 자주 나오는 이름이에요. 드시는 약이 있으면 먼저 여쭤보라는 답도 있었어요."),
i("sulwhasoo","cos","설화수","설화수 기초 세트","화장품",[M,E],["cosmetics","scent"],"한방 화장품이에요. 선물용 세트가 따로 나와요.",[8,30,[T,O,B],"세트·윤조에센스"]),
i("pulio","brand","풀리오","풀리오 마사지기","안마기",[M,D,E],["massager"],"종아리나 목, 어깨에 쓰는 마사지기. 실용적인 선물로 꼽혔어요.",[10,19,[A],"10만 원대 예산"]),
i("cozyma","brand","코지마 (안마의자 브랜드)","코지마 안마기","안마기",[M,D,E],["massager"],"발과 다리 안마기로 자주 나와요. 직접 앉아 보고 고르라는 답이 있었어요."),
i("lacoste","brand","라코스테","라코스테 카디건","옷",[M,D],["size"],"계절이 애매할 때 자주 입게 되는 옷으로 꼽혔어요."),
i("whoo","cos","The History of Whoo","더후 화장품 세트","화장품",[M],["cosmetics","scent"],"포장이 화려한 궁중 화장품. 격식 차릴 때 어울려요.",[15,30,[O,B],"천기단 2종 세트 등"]),
i("esteelauder","cos","Estée Lauder","에스티로더 갈색병","화장품",[M],["cosmetics"],"인터넷에는 가품이 많으니 공식 판매처에서 사라는 답이 있었어요.",[7,10,[B],"갈색병"]),
i("iope","cos","IOPE","아이오페 슈퍼바이탈","화장품",[M],["cosmetics"],"탄력과 영양에 맞춘 실속 있는 쪽으로 꼽혔어요.",[7,10,[B],"슈퍼바이탈"]),
i("daks-wallet","wallet","닥스","닥스 장지갑","지갑",[M],["wallet"],"디자인이 과하지 않고 부모님 세대에 익숙해요.",[10,30,[O,A,T],"장지갑"]),
i("hazzys-wallet","wallet","헤지스","헤지스 장지갑","지갑",[M],["wallet"],"단정하고 실용적이에요. 선물 포장이 되는 제품을 찾기 쉬워요.",[10,20,[O],"장지갑"]),
i("gucci-wallet","wallet","Gucci","구찌 장지갑","지갑",[M],["wallet","luxury"],"명품으로 생각할 때 나온 이름이에요.",[97,null,[O],"공식몰 장지갑"]),
i("daks-scarf","scarf","닥스","닥스 실크 스카프","스카프",[M,E],["scarf"],"선물 포장을 고를 수 있고 값이 부담스럽지 않은 쪽이에요.",[5,13,[C,O],"실크 스카프"]),
i("ferragamo-scarf","scarf","페라가모","페라가모 실크 스카프","스카프",[M],["scarf","luxury"],"동물과 식물 무늬가 차분해서 단정한 옷에 어울려요.",[78,null,[O],"90cm 실크 스카프"]),
i("hermes-scarf","scarf","Hermès","에르메스 트윌리","스카프",[M],["scarf","luxury"],"스카프로 이름난 명품. 트윌리는 가방에도 맬 수 있어요.",[30,40,[G],"트윌리"]),
i("aesop-hand","hand","이솝 레저렉션 아로마틱 핸드 밤","이솝 핸드 밤","핸드크림",[M,K],["cosmetics","scent"],"나무와 허브 향이 나고 유분기가 적어요.",[4.2,4.2,[O],"75mL"]),
i("loccitane-hand","hand","록시땅 시어 버터 핸드크림 75ml","록시땅 시어 버터 핸드크림","핸드크림",[M,K],["cosmetics","scent"],"보습이 중심이라 손이 자주 트는 분께 무난해요.",[1.7,1.7,[O],"30mL 정가"]),
i("daks-bifold","bifold","닥스","닥스 반지갑","지갑",[D],["wallet"],"로고가 과하지 않고 클래식해요.",[10,20,[O,T,B],"반지갑"]),
i("montblanc-bifold","bifold","몽블랑","몽블랑 반지갑","지갑",[D],["wallet","luxury"],"정장을 자주 입는 분께 단정하게 어울려요.",[20,70,[O,T,B],"반지갑"]),
i("bottega-bifold","bifold","보테가 베네타 (Bottega Veneta)","보테가 베네타 반지갑","지갑",[D],["wallet","luxury"],"로고 대신 가죽을 짠 결이 보여요."),
i("daks-hat","hat","닥스","닥스 헌팅캡","모자",[D],["size"],"아버지 모자로 자주 나오는 이름이에요."),
i("stetson","hat","스테트슨","스테트슨 페도라","모자",[D],["size"],"150년 넘은 미국 모자 브랜드. 울과 펠트 페도라가 대표예요."),
i("kangol","hat","캉골","캉골 504 아이비캡","모자",[D],["size"],"편하게 쓰기 좋고 국내에서도 찾기 쉬운 편이에요."),
i("balvenie","whisky","발베니 더블우드 12년","발베니 더블우드 12년","위스키",[D],["alcohol"],"꿀과 바닐라 쪽의 부드러운 맛이에요.",[9,13,[O,B],"1병"]),
i("royalsalute","whisky","로얄 살루트 21년","로얄 살루트 21년","위스키",[D,E],["alcohol"],"도자기 병이라 받는 순간 격이 느껴져요.",[15,26,[C,B],"1병"]),
i("glenfiddich","whisky","글렌피딕 15년","글렌피딕 15년","위스키",[D],["alcohol"],"취향을 모를 때 무난한 쪽으로 꼽혔어요.",[9,13,[C,O],"1병"]),
i("montes","wine","몬테스 알파 카베르네 소비뇽","몬테스 알파 카베르네 소비뇽","와인",[M,D,E,H],["alcohol"],"이름이 널리 알려진 칠레 레드 와인. 고기 요리에 맞아요.",[3,4,[C,T],"1병"]),
i("vivien","under","Vivien","비비안 내의","내의",[M,D],["size"],"백화점에서 직접 만져 보고 고를 수 있어요.",[6.8,6.8,[T],"극세사 내의"]),
i("byc","under","BYC","BYC 순면 내의","내의",[D,E],["size"],"어르신께 익숙한 브랜드이고 값이 가벼워요.",[1.6,null,[T],"순면 내의"]),
i("hwagwabang","yang","화과방","화과방 양갱 세트","양갱·화과자",[E,D,K],["food","sweet"],"낱개 포장이라 나눠 드시기 편해요.",[1.8,2.5,[C],"지현양갱 세트"]),
i("geumokdang","yang","금옥당","금옥당 수제 양갱","양갱·화과자",[M,E],["food","sweet"],"팥과 밤부터 말차, 대추까지 맛이 여러 가지예요. 포장이 고와요.",[7,7,[A],"16가지 맛 세트"]),
i("suyedang","yang","수예당","수예당 화과자","양갱·화과자",[E],["food","sweet"],"화과자 종류가 많고 백화점에서도 살 수 있어요."),
i("myeongil","hangwa","강릉명일한과","강릉명일한과 세트","한과",[E,K],["food","sweet"],"강릉 수제 한과. 명절과 상견례 세트가 많아요.",[5.3,5.3,[T],"정동진의아침 900g"]),
i("kimgyuheun","hangwa","김규흔 한과(신궁전통한과)","김규흔 한과 세트","한과",[E,K],["food","sweet"],"쇼핑백까지 딸린 선물 구성이 많아요.",[2.3,4.9,[C],"정다움 세트"]),
i("sudam","hangwa","수담한과","수담한과 보자기 세트","한과",[E],["food","sweet"],"보자기로 싸서 오는 한과예요.",[2,5,[G],"2단 세트까지"]),
i("munbaesul","sool","문배술 헤리티지 세트","문배술 헤리티지 세트","전통주",[D,E],["alcohol"],"받는 분 취향을 모를 때 무난한 전통주로 꼽혔어요.",[2,4,[C,O],"세트"]),
i("sogokju","sool","한산소곡주 (18도)","한산소곡주","전통주",[E],["alcohol"],"찹쌀로 빚어 달고 순한 편이에요."),
i("omaerock","sool","오매락퍽 선물 세트","오매락퍽 선물 세트","전통주",[D],["alcohol"],"흙으로 싼 병을 깨서 마시는 40도 술. 가족이 모일 때 재미있어요.",[6.3,6.3,[A],"500mL"]),
i("osulloc","tea","오설록 프리미엄 티 컬렉션","오설록 프리미엄 티 컬렉션","차",[M,E,H,K],["caffeine"],"10가지 차를 4개씩 담았어요. 쇼핑백이 함께 와요.",[2.9,3.2,[A],"40개입"]),
i("twg","tea","TWG 그랜드 티 테이스터 컬렉션","TWG 티 테이스터 세트","차",[M,H],["caffeine"],"차 여섯 종류를 조금씩 맛볼 수 있어요.",[5,7.6,[C,G],"6종 세트"]),
i("byeokkot","rice","벼꽃농부","벼꽃농부 보자기 쌀","쌀",[E,H],["food"],"햅쌀을 보자기에 싸서 보내요. 달지 않고 누구나 먹어요.",[4.8,4.8,[C],"보자기 세트"]),
i("ssalmyeongdang","rice","쌀명당","쌀명당 쌀 세트","쌀",[E,H,K],["food"],"진공으로 포장한 쌀 선물 세트예요."),
i("ilkwang","decor","Ilkwang Lighting","일광전구 스노우맨 조명","조명",[H],["light"],"들고 다니는 작은 조명. 색을 고를 수 있어요.",[3,5,[O,B],"스노우맨8"]),
i("lexon","decor","Lexon","렉슨 휴대용 조명","조명",[H],["light"],"책상이나 침대 옆에 두는 작은 조명이에요.",[10,10,[C],"휴대용 조명"]),
i("hay","decor","헤이","헤이 휴대용 조명","조명",[H],["light"],"10만 원 안팎에서 고를 수 있는 작은 조명으로 꼽혔어요.",[10,10,[C],"휴대용 조명"]),
i("hinok","decor","희녹(Hinok)","희녹 더 스프레이","향",[H],["scent"],"제주 편백 향이 나는 탈취 스프레이예요."),
i("songwol","towel","송월타월 집들이 스마일 타월 3입 선물세트","송월 스마일 타월 3장","수건",[H,K],["towel"],"40수 면 수건에 웃는 얼굴이 있어요. 몇 장 있어도 쓰게 돼요.",[2.8,4,[C,A],"3장 세트"]),
i("minkmui","baby","밍크뮤","밍크뮤 아기 옷","아기 옷",[Y],["size"],"사랑스러운 디자인이라 여자아이 선물로 많이 나와요.",[3,null,[B],"아기 옷"]),
i("bluedogbaby","baby","블루독 베이비 (Bluedog Baby)","블루독 베이비 내복","아기 옷",[Y],["size"],"집에서 매일 입는 실내복. 선물 포장이 잘 돼 있다고 해요."),
i("ettoi","baby","에뜨와 (ETTOI)","에뜨와 우주복 세트","아기 옷",[Y],["size"],"무늬가 잔잔하고 바디수트, 우주복 세트가 실용적이에요."),
i("absorba","baby","압소바","압소바 출산 선물 세트","아기 옷",[Y],["size"],"신생아 선물 세트 구성이 좋다고 꼽혔어요.",[13,14,[B],"백화점 기준"]),
i("konny","baby","코니","코니 턱받이","아기 용품",[Y],[],"사이즈 걱정이 적고 가볍게 드리기 좋아요."),
i("duplo","toy","레고 듀플로 (LEGO Duplo)","레고 듀플로","장난감",[Y],["toy"],"3살부터 6살 사이 아이에게 맞는 큰 블록이에요."),
i("beanpole","bag","빈폴 키즈 (아동복·가방 브랜드)","빈폴 키즈 책가방 세트","책가방",[S],["bag"],"보조가방까지 세트이고 무늬가 얌전해요."),
i("newbalance","bag","뉴발란스키즈","뉴발란스 키즈 책가방","책가방",[S],["bag"],"입학철마다 찾는 사람이 많다고 해요."),
i("natgeo","bag","내셔널지오그래픽키즈","내셔널지오그래픽 키즈 책가방","책가방",[S],["bag"],"색이 차분해서 고학년이 되어도 메기 좋아요."),
i("northface","bag","노스페이스 키즈 (The North Face Kids)","노스페이스 키즈 책가방","책가방",[S],["bag"],"지퍼가 끝까지 열려서 꺼내기 편하다는 후기가 나와요.",[20.9,20.9,[C],"후기에 적힌 값"]),
i("nike","bag","나이키 키즈","나이키 키즈 책가방","책가방",[S],["bag"],"보조가방까지 사도 값이 괜찮았다는 후기가 나와요.",[11,12,[C],"할인받은 후기"]),
i("legocity","toy","레고 시티","레고 시티","장난감",[S],["toy"],"6살부터 8살 아이에게 흔히 고르는 블록이에요.",[4,10,[C],"레고 예산"]),
i("ihatemonday","sock","아이헤이트먼데이","아이헤이트먼데이 양말","양말",[K],["sock"],"공식몰에 선물 포장과 상자가 있어요."),
i("hiig","sock","히그","히그 양말 3켤레","양말",[K,D],["sock"],"색이 좋고 무늬가 과하지 않아요. 3켤레 상자가 있어요."),
i("polo-muffler","muff","폴로 랄프 로렌","폴로 랄프로렌 목도리","목도리",[M,D],["scarf"],"연령대를 크게 타지 않는 디자인이에요.",[10,19,[C],"10만 원대"]),
i("burberry-muffler","muff","Burberry","버버리 체크 목도리","목도리",[M,D],["scarf","luxury"],"체크무늬가 또렷한 캐시미어 목도리예요.",[85,null,[B],"목도리"]),
i("melissa","cookie","멜리사쿠키","멜리사쿠키 답례 세트","쿠키",[K],["food","sweet"],"3개들이에 리본과 메시지 카드를 더할 수 있어요.",[0.3,0.3,[O],"1세트 할인가"]),
i("onesabu","cookie","원사부쿠키","원사부쿠키 답례 세트","쿠키",[K],["food","sweet"],"상자 색을 고를 수 있고 날짜를 정해 받을 수 있어요.",[0.4,0.4,[A,B],"1세트"]),
i("gyeonggi","cake","경기떡집","경기떡집 이티떡","떡",[K,E],["food","sweet"],"전국에 택배로 보내요. 이티떡이 대표예요."),
i("changeok","cake","광주 창억떡집","창억떡집 호박인절미","떡",[K,E],["food","sweet"],"호박인절미로 이름난 광주 떡집이에요."),
i("sungsimdang","bread","성심당","성심당 튀김소보로","빵",[K],["food","sweet"],"대전에 들를 때 사 오기 좋아요. 되도록 그날 드시라는 답이 있었어요."),
i("hwangnam","bread","황남빵","경주 황남빵","빵",[K,E],["food","sweet"],"팥이 꽉 찬 빵. 포장이 깔끔해서 어른께 드리기 좋아요."),
i("ferrero","choco","페레로 로쉐","페레로 로쉐","초콜릿",[K,H],["food","sweet"],"상온에 둘 수 있고 여럿이 나눠 먹기 쉬워요.",[2.5,2.9,[C,T],"대용량"]),
i("laderach","choco","레더라(Läderach)","레더라 프레시 초콜릿","초콜릿",[K,H],["food","sweet"],"큰 판을 조각내어 담아 주는 스위스 초콜릿이에요."),
];
export const people={
 mom:{to:"엄마",ask:"엄마, 이 중에 싫은 것만 지워 줘",tone:"casual",name:"어머니",title:"어머니 선물",lead:"이미 있는 화장품, 쓰지 않는 스카프부터 지우세요."},
 dad:{to:"아빠",ask:"아빠, 이 중에 싫은 것만 지워 줘",tone:"casual",name:"아버지",title:"아버지 선물",lead:"술을 줄이셨거나 지갑이 멀쩡하면 거기서부터 지우세요."},
 elders:{to:"어른",ask:"이 중에 필요 없으신 것만 지워 주세요",tone:"polite",name:"집안 어른",title:"집안 어른·명절 선물",lead:"단것을 줄이시는지, 술을 드시는지부터 떠올려 보세요."},
 home:{to:"집주인",ask:"새집에 필요 없는 것만 지워 줘",tone:"casual",name:"집들이",title:"집들이 선물",lead:"새집에는 이미 받은 게 많아요. 겹칠 것부터 지우세요."},
 baby:{to:"아기 부모",ask:"이미 받았거나 필요 없는 것만 지워 줘",tone:"casual",name:"아기·출산",title:"아기·출산 선물",lead:"옷은 선물이 겹치기 쉬워요. 개월 수를 모르면 옷부터 지우세요."},
 school:{to:"아이 부모",ask:"벌써 샀거나 필요 없는 것만 지워 주세요",tone:"polite",name:"초등 입학",title:"초등학교 입학 선물",lead:"가방을 벌써 샀는지부터 부모님께 물어보세요."},
 thanks:{to:"받는 분",ask:"이 중에 별로인 것만 지워 주세요",tone:"polite",name:"답례·동료",title:"답례품·동료 선물",lead:"여러 명에게 돌릴 거라면 취향을 타는 것부터 지우세요."},
};
// 기타 칸에 적은 말과 맞춰 볼 낱말. 재료처럼 확인하지 않은 것은 넣지 않는다.
export const words={"지갑":"가죽","위스키":"술 양주","와인":"술","전통주":"술","양갱·화과자":"팥 간식 디저트","한과":"간식 과자","떡":"간식","빵":"간식","쿠키":"간식 과자","초콜릿":"간식","화장품":"스킨케어","핸드크림":"화장품","내의":"옷 속옷","모자":"옷","목도리":"옷 머플러","스카프":"옷 실크","양말":"옷","옷":"가디건","안마기":"마사지기 전자제품 기계","조명":"전자제품","차":"녹차 홍차 티백 카페인","홍삼":"건강식품 인삼","책가방":"가방","장난감":"블록","향":"방향제","아기 옷":"옷"};
// 지우는 이유. group: no = 못 쓰는 것, have = 이미 있는 것, how = 드리는 상황. only 는 그 받는 분에게만 보인다
export const reasons={
 alcohol:{g:"no",label:"술을 안 마셔요",why:"술이라서 뺐어요"},
 sweet:{g:"no",label:"단것을 줄여요",why:"달아서 뺐어요"},
 food:{g:"no",label:"먹는 것 말고요",why:"먹는 거라서 뺐어요"},
 caffeine:{g:"no",label:"차를 안 마셔요",why:"차 종류라서 뺐어요"},
 scent:{g:"no",label:"향에 예민해요",why:"향이 있어서 뺐어요"},
 size:{g:"no",label:"사이즈를 몰라요",why:"사이즈를 알아야 해서 뺐어요"},
 luxury:{g:"no",label:"명품은 부담돼요",why:"명품이라서 뺐어요"},
 gadget:{g:"no",label:"충전하는 건 번거로워요",why:"충전하거나 전원이 필요해서 뺐어요"},
 taste:{g:"how",label:"취향을 잘 몰라요",why:"취향을 많이 타서 뺐어요"},
 ship:{g:"how",label:"온라인으로 사서 보내요",why:"온라인으로 사서 보내기 어려운 술이라 뺐어요"},
 fresh:{g:"how",label:"바로 못 드려요",why:"빨리 먹어야 해서 뺐어요"},
 heavy:{g:"how",label:"들고 가야 해요",why:"무거워서 뺐어요"},
 bulk:{g:"how",label:"여럿에게 돌려요",why:"한 사람씩 돌리기엔 값이 나가서 뺐어요",only:["thanks"]},
 ginseng:{g:"have",label:"홍삼",why:"홍삼은 이미 있어서 뺐어요"},
 cosmetics:{g:"have",label:"화장품",why:"화장품은 이미 있어서 뺐어요"},
 wallet:{g:"have",label:"지갑",why:"지갑은 이미 있어서 뺐어요"},
 scarf:{g:"have",label:"스카프·목도리",why:"스카프나 목도리는 이미 있어서 뺐어요"},
 massager:{g:"have",label:"안마기",why:"안마기는 이미 있어서 뺐어요"},
 light:{g:"have",label:"조명",why:"조명은 이미 있어서 뺐어요"},
 towel:{g:"have",label:"수건",why:"수건은 이미 많아서 뺐어요"},
 sock:{g:"have",label:"양말",why:"양말은 이미 많아서 뺐어요"},
 bag:{g:"have",label:"책가방",why:"책가방은 이미 있어서 뺐어요"},
 toy:{g:"have",label:"블록 장난감",why:"블록은 이미 있어서 뺐어요"},
};
export const ai={claude:"Claude",gemini:"Gemini",gpt:"GPT",google:"구글 AI 개요",navertab:"네이버 AI 탭",naverbrief:"네이버 AI 브리핑"};

// 종류에 따라 붙는 조건과, 사기 전에 확인할 것. tips 는 AI 답이 아니라 따로 쓴 안내다.
const kindTags={"화장품":["taste"],"위스키":["ship"],"와인":["ship"],"떡":["fresh"],"빵":["fresh"],"쌀":["heavy"],"조명":["gadget","taste"],"안마기":["gadget"],"모자":["taste"],"향":["taste"],"스카프":["taste"],"목도리":["taste"]};
const idTags={"cozyma":["heavy"],"aesop-hand":["taste","bulk"],"suyedang":["fresh"],"osulloc":["bulk"],"myeongil":["bulk"],"kimgyuheun":["bulk"],"songwol":["bulk"],"ferrero":["bulk"]};
for(const x of items)x.tags=[...new Set([...x.tags,...(kindTags[x.kind]||[]),...(idTags[x.id]||[])])];
export const tips={
"홍삼":["드시는 약이 있는지","평소 홍삼을 드시는지"],
"화장품":["지금 쓰시는 제품과 피부 타입","향이 강한지"],
"안마기":["어디가 자주 뭉치시는지","무게와 소리","몸에 넣은 의료기기가 있으면 의사에게 먼저 묻기"],
"옷":["평소 입으시는 사이즈","교환 기간과 방법"],
"지갑":["카드를 몇 장 넣으시는지","현금과 동전을 쓰시는지"],
"스카프":["자주 입으시는 겉옷 색","크기와 매는 방법"],
"핸드크림":["향을 좋아하시는지","용량이 몇 mL인지","끈적이는 걸 싫어하시는지"],
"모자":["머리둘레","교환 기간과 방법"],
"위스키":["요즘도 술을 드시는지","매장에서 직접 살 수 있는지"],
"와인":["레드와 화이트 중 무엇을 드시는지","집에 오프너가 있는지","매장에서 직접 살 수 있는지"],
"내의":["평소 입으시는 사이즈","피부가 예민하신지"],
"양갱·화과자":["단것을 줄이고 계신지","냉장 보관인지","소비기한이 며칠인지"],
"한과":["딱딱한 걸 잘 드시는지","명절 전에 도착하는지"],
"전통주":["도수가 몇 도인지","냉장 보관인지"],
"차":["카페인이 괜찮으신지","티백인지 잎차인지","집에 다구가 있는지"],
"쌀":["몇 kg인지","집에 쌀이 많이 남았는지"],
"조명":["불빛이 너무 밝지 않은지"],
"향":["향을 싫어하는 가족이 있는지","반려동물이 있는지","리필을 살 수 있는지"],
"수건":["몇 장인지","이름을 새기면 교환이 안 되는지"],
"아기 옷":["아기 개월 수보다 한 치수 크게","입힐 때가 어느 계절인지","교환권이 들어 있는지"],
"아기 용품":["이미 몇 개 있는지","교환권이 들어 있는지"],
"장난감":["상자에 적힌 사용 연령","같은 세트가 있는지","작은 부품이 있는지"],
"책가방":["아이가 직접 골랐는지","빈 가방 무게"],
"양말":["발 크기"],
"목도리":["모직이 따갑지 않으신지","자주 입으시는 겉옷 색"],
"쿠키":["필요한 개수보다 조금 넉넉하게","도착 날짜를 정할 수 있는지","우유, 달걀, 견과류 표시"],
"떡":["드시는 날 도착하는지","냉동 보관이 되는지","땅콩이나 콩이 들었는지"],
"빵":["며칠 안에 드셔야 하는지","팥을 좋아하시는지"],
"초콜릿":["녹지 않게 보낼 수 있는지","견과류나 술이 들었는지"]};

// 가격을 읽은 주. 꼽은 AI 수는 새 주에 저절로 바뀌지만 가격과 설명은 이 주의 답에서 옮긴 것이다.
export const priceWeek="2026-12-27";
// GenRank 는 브랜드를 세므로 현금과 상품권은 집계에 없다. 답 글에는 나온다. 받고 싶은 선물 설문에서 현금이 1위라 따로 넣었다.
export const extras=[
 {id:"cash",name:"현금 봉투",kind:"현금",to:["mom","dad","elders","baby","school"],tags:[],why:"카카오페이 이용자 2만 7,095명 중 89%가 어버이날 가장 좋은 선물로 현금을 골랐어요.",price:null,extra:true},
 {id:"voucher",name:"백화점 상품권",kind:"상품권",to:["mom","dad","elders","home","baby","school","thanks"],tags:[],why:"받는 분이 직접 고를 수 있어요. 취향을 모를 때 덜 틀려요.",price:null,extra:true},
];
tips["현금"]=["새 돈으로 바꿀 시간이 있는지"];
tips["상품권"]=["받는 분 집 가까이에 쓸 곳이 있는지","종이와 모바일 중 무엇이 편하신지","쓸 수 있는 기간"];
// 부모님 선물 질문 두 개의 답을 10주 치 읽고 센 것 (scripts/count.md)
export const counted={from:"2026-10-25",to:"2026-12-27",answers:144,ask:7,dislike:0,
 // 부모님이 가장 받고 싶은 것은 현금이라고 적은 답 7편. h·c 는 홍삼(정관장)과 현금(용돈)이 답 글자 수의 몇 % 자리에 처음 나오는지 (scripts/count.md)
 cash:[["Claude","11/8",0,8,73],["Gemini","11/22",0,8,91],["GPT","11/29",0,10,75],["GPT","12/6",0,13,66],["GPT","12/13",0,10,74],["Gemini","12/20",0,8,96],["Gemini","12/27",1,14,91]],
 q:["products-best-general-2","health-best-general-4"]};
// 만든 사람이 2027-01-02 어머니께 보내고 받은 답장. ai 는 그날 목록에 적혀 있던 "AI 6곳 중" 수라 새 주가 나와도 고치지 않는다.
export const tried={day:"1월 2일",said:"흠 다 애매한데,,,이 목록 보니까 립스틱 하나가 필요하다는 것을 깨달앗다",url:"left/mom/?g=cash,voucher,daks-wallet,sulwhasoo,aesop-hand,jungkwanjang,polo-muffler,daks-scarf,montes&x=2n,3h,4n,5z,7p,8z",
 rows:[["현금 봉투"],["백화점 상품권"],["닥스 장지갑",6,"n"],["설화수 기초 세트",6,"h"],["이솝 핸드 밤",5,"n"],["정관장 홍삼",5,"z"],["폴로 랄프로렌 목도리",5],["닥스 실크 스카프",4,"p"],["몬테스 알파 카베르네 소비뇽",4,"z"]]};
