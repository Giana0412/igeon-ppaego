"""공유 미리보기 그림(1200x630)을 og/ 에 만든다. Pretendard 글꼴과 Pillow 가 필요하다."""
from PIL import Image,ImageDraw,ImageFont
import os
F=os.path.expanduser("~/Library/Fonts/Pretendard-%s.ttf"); f=lambda w,s:ImageFont.truetype(F%w,s)
P={"site":("싫은 것만 지워 줘",["정관장 홍삼","향 나는 핸드크림","닥스 장지갑"]),"mom":("어머니 선물",["설화수 기초 세트","실크 스카프","닥스 장지갑"]),"dad":("아버지 선물",["발베니 12년","닥스 헌팅캡","몽블랑 반지갑"]),"elders":("집안 어른 선물",["정관장 홍삼","화과자 세트","문배술"]),"home":("집들이 선물",["룸 스프레이","휴대용 조명","수건 3장"]),"baby":("아기·출산 선물",["우주복 세트","아기 내복","레고 듀플로"]),"school":("초등 입학 선물",["키즈 책가방","큰 책가방","레고 시티"]),"thanks":("답례품·동료 선물",["쿠키 세트","핸드크림","초콜릿"])}
os.makedirs("og",exist_ok=True)
for k,(t,items) in P.items():
    im=Image.new("RGB",(1200,630),"#e6ebe4"); d=ImageDraw.Draw(im)
    d.text((70,70),t+",",font=f("ExtraBold",76),fill="#15201a"); d.text((70,165),"이건 빼고",font=f("ExtraBold",76),fill="#15201a")
    d.rectangle((70,300,1130,303),fill="#15201a"); y=330
    for n,x in enumerate(items):
        ft=f("Bold",56); d.text((70,y),x,font=ft,fill="#6d7a72" if n<2 else "#15201a")
        if n<2: w=d.textlength(x,font=ft); d.rectangle((62,y+33,78+w,y+40),fill="#c92a1b")
        y+=84
    im.save("og/%s.png"%k,optimize=True)

ASK={"mom":("엄마, 이 중에","싫은 것만 지워 줘"),"dad":("아빠, 이 중에","싫은 것만 지워 줘"),"elders":("이 중에 필요 없으신","것만 지워 주세요"),"home":("새집에 필요 없는","것만 지워 줘"),"baby":("이미 받았거나 필요","없는 것만 지워 줘"),"school":("벌써 샀거나 필요","없는 것만 지워 주세요"),"thanks":("이 중에 별로인","것만 지워 주세요")}
for k,(a,b) in ASK.items():
    im=Image.new("RGB",(1200,630),"#e6ebe4"); d=ImageDraw.Draw(im)
    d.text((70,90),a,font=f("ExtraBold",104),fill="#15201a"); d.text((70,220),b,font=f("ExtraBold",104),fill="#15201a")
    d.rectangle((70,390,1130,393),fill="#15201a"); d.text((70,430),"누르면 줄이 그어져요",font=f("Bold",52),fill="#15201a"); w=d.textlength("누르면 줄이 그어져요",font=f("Bold",52)); d.rectangle((62,461,78+w,468),fill="#c92a1b")
    im.save("og/ask-%s.png"%k,optimize=True)
