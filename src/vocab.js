import {finalVocab} from './final-vocab.js';
import {extra} from './extra.js';
import {more} from './more.js';
import {missions} from './missions.js';
// Original starter curriculum. Levels are game difficulty bands, not official TOPIK lists.
const raw = `1|안녕하세요|Hello|สวัสดี|안녕하세요, 만나서 반가워요.|Hello, nice to meet you.|สวัสดี ยินดีที่ได้รู้จัก
1|감사합니다|Thank you|ขอบคุณ|도와주셔서 감사합니다.|Thank you for helping me.|ขอบคุณที่ช่วยฉัน
1|사람|person|คน|저 사람은 제 친구예요.|That person is my friend.|คนนั้นคือเพื่อนของฉัน
1|친구|friend|เพื่อน|친구와 같이 가요.|I am going with a friend.|ฉันไปกับเพื่อน
1|학교|school|โรงเรียน|학교에 가요.|I go to school.|ฉันไปโรงเรียน
1|학생|student|นักเรียน|저는 학생이에요.|I am a student.|ฉันเป็นนักเรียน
1|선생님|teacher|คุณครู|선생님이 오세요.|The teacher is coming.|คุณครูกำลังมา
1|집|home|บ้าน|집에서 쉬어요.|I rest at home.|ฉันพักผ่อนที่บ้าน
1|물|water|น้ำ|물을 마셔요.|I drink water.|ฉันดื่มน้ำ
1|밥|rice; meal|ข้าว; มื้ออาหาร|밥을 먹어요.|I eat a meal.|ฉันกินข้าว
1|커피|coffee|กาแฟ|커피 한 잔 주세요.|One cup of coffee, please.|ขอกาแฟหนึ่งแก้ว
1|책|book|หนังสือ|책을 읽어요.|I read a book.|ฉันอ่านหนังสือ
1|오늘|today|วันนี้|오늘 날씨가 좋아요.|The weather is nice today.|วันนี้อากาศดี
1|내일|tomorrow|พรุ่งนี้|내일 만나요.|See you tomorrow.|เจอกันพรุ่งนี้
1|어제|yesterday|เมื่อวาน|어제 비가 왔어요.|It rained yesterday.|เมื่อวานฝนตก
1|시간|time|เวลา|시간이 있어요?|Do you have time?|มีเวลาไหม
1|이름|name|ชื่อ|이름이 뭐예요?|What is your name?|ชื่ออะไร
1|가다|to go|ไป|공원에 가요.|I go to the park.|ฉันไปสวนสาธารณะ
1|오다|to come|มา|친구가 집에 와요.|My friend comes home.|เพื่อนมาที่บ้าน
1|먹다|to eat|กิน|사과를 먹어요.|I eat an apple.|ฉันกินแอปเปิล
1|마시다|to drink|ดื่ม|차를 마셔요.|I drink tea.|ฉันดื่มชา
1|보다|to see; watch|ดู; เห็น|영화를 봐요.|I watch a movie.|ฉันดูหนัง
1|듣다|to listen|ฟัง|음악을 들어요.|I listen to music.|ฉันฟังเพลง
1|읽다|to read|อ่าน|신문을 읽어요.|I read the newspaper.|ฉันอ่านหนังสือพิมพ์
1|쓰다|to write|เขียน|편지를 써요.|I write a letter.|ฉันเขียนจดหมาย
1|좋다|to be good|ดี|이 책이 좋아요.|This book is good.|หนังสือเล่มนี้ดี
1|크다|to be big|ใหญ่|가방이 커요.|The bag is big.|กระเป๋าใหญ่
1|작다|to be small|เล็ก|방이 작아요.|The room is small.|ห้องเล็ก
1|빵|bread|ขนมปัง|빵을 사요.|I buy bread.|ฉันซื้อขนมปัง
1|사과|apple|แอปเปิล|사과가 맛있어요.|The apple is delicious.|แอปเปิลอร่อย
1|시장|market|ตลาด|시장에서 과일을 사요.|I buy fruit at the market.|ฉันซื้อผลไม้ที่ตลาด
1|공원|park|สวนสาธารณะ|공원에서 걸어요.|I walk in the park.|ฉันเดินในสวน
1|버스|bus|รถเมล์|버스를 타요.|I take the bus.|ฉันขึ้นรถเมล์
1|고양이|cat|แมว|고양이가 자요.|The cat sleeps.|แมวนอน
1|강아지|puppy|ลูกสุนัข|강아지가 뛰어요.|The puppy runs.|ลูกสุนัขวิ่ง
1|음악|music|ดนตรี|음악을 좋아해요.|I like music.|ฉันชอบดนตรี
1|의자|chair|เก้าอี้|의자에 앉아요.|I sit on a chair.|ฉันนั่งบนเก้าอี้
1|길|road; way|ทาง; ถนน|이 길로 가세요.|Please go this way.|กรุณาไปทางนี้
1|돈|money|เงิน|돈이 없어요.|I have no money.|ฉันไม่มีเงิน
1|얼마|how much|เท่าไร|이거 얼마예요?|How much is this?|อันนี้ราคาเท่าไร
2|예약|reservation|การจอง|호텔을 예약했어요.|I booked a hotel.|ฉันจองโรงแรมแล้ว
2|역|station|สถานี|역 앞에서 만나요.|Let's meet in front of the station.|เจอกันหน้าสถานี
2|지하철|subway|รถไฟใต้ดิน|지하철이 편리해요.|The subway is convenient.|รถไฟใต้ดินสะดวก
2|병원|hospital|โรงพยาบาล|병원에 가야 해요.|I need to go to the hospital.|ฉันต้องไปโรงพยาบาล
2|약국|pharmacy|ร้านขายยา|약국이 어디에 있어요?|Where is the pharmacy?|ร้านขายยาอยู่ที่ไหน
2|도서관|library|ห้องสมุด|도서관에서 공부해요.|I study at the library.|ฉันเรียนที่ห้องสมุด
2|은행|bank|ธนาคาร|은행에서 돈을 찾아요.|I withdraw money at the bank.|ฉันถอนเงินที่ธนาคาร
2|식당|restaurant|ร้านอาหาร|식당에서 저녁을 먹어요.|I have dinner at a restaurant.|ฉันกินมื้อเย็นที่ร้านอาหาร
2|메뉴|menu|เมนู|메뉴를 보여 주세요.|Please show me the menu.|ขอดูเมนูหน่อย
2|주문|order|การสั่งอาหาร|지금 주문할게요.|I will order now.|ฉันจะสั่งตอนนี้
2|여행|travel|การท่องเที่ยว|한국으로 여행을 가요.|I travel to Korea.|ฉันไปเที่ยวเกาหลี
2|사진|photo|รูปถ่าย|같이 사진을 찍어요.|Let's take a photo together.|ถ่ายรูปด้วยกันเถอะ
2|날씨|weather|สภาพอากาศ|날씨가 추워졌어요.|The weather has become cold.|อากาศหนาวขึ้นแล้ว
2|우산|umbrella|ร่ม|우산을 가져가세요.|Please take an umbrella.|เอาร่มไปด้วยนะ
2|운동|exercise|การออกกำลังกาย|매일 운동을 해요.|I exercise every day.|ฉันออกกำลังกายทุกวัน
2|약속|appointment; promise|นัดหมาย; สัญญา|친구와 약속이 있어요.|I have an appointment with a friend.|ฉันมีนัดกับเพื่อน
2|취미|hobby|งานอดิเรก|제 취미는 그림 그리기예요.|My hobby is drawing.|งานอดิเรกของฉันคือวาดรูป
2|도착하다|to arrive|มาถึง|곧 도착할 거예요.|I will arrive soon.|ฉันจะถึงเร็ว ๆ นี้
2|출발하다|to depart|ออกเดินทาง|기차가 출발했어요.|The train departed.|รถไฟออกแล้ว
2|기다리다|to wait|รอ|여기에서 기다려 주세요.|Please wait here.|กรุณารอที่นี่
2|빌리다|to borrow|ยืม|책을 빌렸어요.|I borrowed a book.|ฉันยืมหนังสือ
2|돌아가다|to return|กลับไป|집으로 돌아가요.|I return home.|ฉันกลับบ้าน
2|배우다|to learn|เรียนรู้|한국어를 배우고 있어요.|I am learning Korean.|ฉันกำลังเรียนภาษาเกาหลี
2|가르치다|to teach|สอน|동생에게 수학을 가르쳐요.|I teach my younger sibling math.|ฉันสอนคณิตศาสตร์ให้น้อง
2|열다|to open|เปิด|문을 열어 주세요.|Please open the door.|กรุณาเปิดประตู
2|닫다|to close|ปิด|창문을 닫아요.|I close the window.|ฉันปิดหน้าต่าง
2|바쁘다|to be busy|ยุ่ง|오늘은 좀 바빠요.|I'm a little busy today.|วันนี้ฉันยุ่งนิดหน่อย
2|편하다|to be comfortable|สบาย|이 의자가 편해요.|This chair is comfortable.|เก้าอี้ตัวนี้นั่งสบาย
2|조용하다|to be quiet|เงียบ|이곳은 조용해요.|This place is quiet.|ที่นี่เงียบ
2|깨끗하다|to be clean|สะอาด|방이 깨끗해요.|The room is clean.|ห้องสะอาด
3|경험|experience|ประสบการณ์|좋은 경험을 했어요.|I had a good experience.|ฉันได้รับประสบการณ์ที่ดี
3|기회|opportunity|โอกาส|새로운 기회가 생겼어요.|A new opportunity arose.|มีโอกาสใหม่เกิดขึ้น
3|계획|plan|แผน|주말 계획을 세워요.|I make weekend plans.|ฉันวางแผนวันหยุด
3|목표|goal|เป้าหมาย|제 목표는 한국어를 잘하는 거예요.|My goal is to speak Korean well.|เป้าหมายของฉันคือใช้ภาษาเกาหลีได้ดี
3|습관|habit|นิสัย; ความเคยชิน|일찍 일어나는 습관이 있어요.|I have a habit of getting up early.|ฉันมีนิสัยตื่นเช้า
3|이유|reason|เหตุผล|늦은 이유를 말해 주세요.|Please tell me why you were late.|กรุณาบอกเหตุผลที่มาสาย
3|방법|method|วิธี|더 쉬운 방법이 있어요.|There is an easier method.|มีวิธีที่ง่ายกว่า
3|문제|problem; question|ปัญหา; คำถาม|문제를 해결했어요.|I solved the problem.|ฉันแก้ปัญหาแล้ว
3|관심|interest|ความสนใจ|한국 문화에 관심이 많아요.|I am very interested in Korean culture.|ฉันสนใจวัฒนธรรมเกาหลีมาก
3|문화|culture|วัฒนธรรม|다른 문화를 배워요.|We learn about other cultures.|เราเรียนรู้วัฒนธรรมอื่น
3|환경|environment|สิ่งแวดล้อม|환경을 보호해야 해요.|We must protect the environment.|เราต้องปกป้องสิ่งแวดล้อม
3|의견|opinion|ความคิดเห็น|제 의견을 말할게요.|I will share my opinion.|ฉันจะบอกความคิดเห็นของฉัน
3|선택|choice|ตัวเลือก; การเลือก|선택은 여러분에게 달려 있어요.|The choice is up to you.|ทางเลือกขึ้นอยู่กับคุณ
3|기억|memory|ความทรงจำ|좋은 기억이 많아요.|I have many good memories.|ฉันมีความทรงจำดี ๆ มากมาย
3|약하다|to be weak|อ่อนแอ|이 신호가 약해요.|This signal is weak.|สัญญาณนี้อ่อน
3|실수하다|to make a mistake|ทำผิดพลาด|누구나 실수할 수 있어요.|Anyone can make mistakes.|ทุกคนทำผิดพลาดได้
3|준비하다|to prepare|เตรียม|시험을 준비하고 있어요.|I am preparing for the exam.|ฉันกำลังเตรียมสอบ
3|설명하다|to explain|อธิบาย|다시 설명해 주세요.|Please explain again.|กรุณาอธิบายอีกครั้ง
3|참여하다|to participate|เข้าร่วม|행사에 참여했어요.|I participated in the event.|ฉันเข้าร่วมกิจกรรม
3|비교하다|to compare|เปรียบเทียบ|두 가격을 비교해요.|I compare the two prices.|ฉันเปรียบเทียบราคาทั้งสอง
3|결정하다|to decide|ตัดสินใจ|아직 결정하지 않았어요.|I haven't decided yet.|ฉันยังไม่ได้ตัดสินใจ
3|노력하다|to make an effort|พยายาม|매일 조금씩 노력해요.|I make a little effort each day.|ฉันพยายามวันละนิด
3|성공하다|to succeed|ประสบความสำเร็จ|마침내 성공했어요.|I finally succeeded.|ในที่สุดฉันก็สำเร็จ
3|실패하다|to fail|ล้มเหลว|실패해도 다시 시작해요.|Even if I fail, I start again.|แม้จะล้มเหลวก็เริ่มใหม่
3|익숙하다|to be familiar|คุ้นเคย|이 길이 익숙해요.|This road is familiar.|ฉันคุ้นเคยกับถนนนี้
3|불편하다|to be inconvenient|ไม่สะดวก|교통이 조금 불편해요.|Transportation is a little inconvenient.|การเดินทางไม่ค่อยสะดวก
3|복잡하다|to be complicated|ซับซ้อน|설명이 너무 복잡해요.|The explanation is too complicated.|คำอธิบายซับซ้อนเกินไป
3|다양하다|to be diverse|หลากหลาย|다양한 음식을 맛봐요.|I try a variety of foods.|ฉันลองชิมอาหารหลากหลาย
3|충분하다|to be sufficient|เพียงพอ|시간은 충분해요.|There is enough time.|มีเวลาเพียงพอ
3|특별하다|to be special|พิเศษ|오늘은 특별한 날이에요.|Today is a special day.|วันนี้เป็นวันพิเศษ
4|사회|society|สังคม|사회는 빠르게 변하고 있어요.|Society is changing rapidly.|สังคมกำลังเปลี่ยนแปลงอย่างรวดเร็ว
4|경제|economy|เศรษฐกิจ|경제에 관한 기사를 읽었어요.|I read an article about the economy.|ฉันอ่านบทความเกี่ยวกับเศรษฐกิจ
4|교육|education|การศึกษา|교육은 매우 중요해요.|Education is very important.|การศึกษาสำคัญมาก
4|기술|technology; skill|เทคโนโลยี; ทักษะ|새로운 기술을 배우고 있어요.|I am learning a new technology.|ฉันกำลังเรียนรู้เทคโนโลยีใหม่
4|연구|research|การวิจัย|그는 언어 연구를 해요.|He conducts language research.|เขาวิจัยด้านภาษา
4|자료|material; data|ข้อมูล; เอกสาร|발표 자료를 준비했어요.|I prepared presentation materials.|ฉันเตรียมเอกสารนำเสนอ
4|분석|analysis|การวิเคราะห์|결과를 분석하고 있어요.|We are analyzing the results.|เรากำลังวิเคราะห์ผลลัพธ์
4|원인|cause|สาเหตุ|문제의 원인을 찾았어요.|I found the cause of the problem.|ฉันพบสาเหตุของปัญหา
4|결과|result|ผลลัพธ์|좋은 결과를 기대해요.|I expect a good result.|ฉันหวังผลลัพธ์ที่ดี
4|변화|change|การเปลี่ยนแปลง|큰 변화가 일어났어요.|A major change took place.|เกิดการเปลี่ยนแปลงครั้งใหญ่
4|영향|influence; effect|อิทธิพล; ผลกระทบ|음악은 기분에 영향을 줘요.|Music affects one's mood.|ดนตรีส่งผลต่ออารมณ์
4|정보|information|ข้อมูล|필요한 정보를 찾았어요.|I found the information I needed.|ฉันพบข้อมูลที่ต้องการ
4|책임|responsibility|ความรับผิดชอบ|자기 행동에 책임을 져야 해요.|You must take responsibility for your actions.|ต้องรับผิดชอบต่อการกระทำของตนเอง
4|권리|right|สิทธิ|누구나 배울 권리가 있어요.|Everyone has the right to learn.|ทุกคนมีสิทธิเรียนรู้
4|규칙|rule|กฎ|규칙을 지켜 주세요.|Please follow the rules.|กรุณาปฏิบัติตามกฎ
4|제안하다|to propose|เสนอ|새로운 방법을 제안했어요.|I proposed a new method.|ฉันเสนอวิธีใหม่
4|인정하다|to acknowledge|ยอมรับ|자신의 실수를 인정했어요.|I admitted my mistake.|ฉันยอมรับความผิดพลาดของตัวเอง
4|유지하다|to maintain|รักษาไว้|균형을 유지해야 해요.|We must maintain balance.|เราต้องรักษาสมดุล
4|개선하다|to improve|ปรับปรุง|서비스를 개선할 필요가 있어요.|The service needs improvement.|จำเป็นต้องปรับปรุงบริการ
4|발전하다|to develop|พัฒนา|도시가 빠르게 발전했어요.|The city developed rapidly.|เมืองพัฒนาอย่างรวดเร็ว
4|해결하다|to resolve|แก้ไข|함께 문제를 해결해요.|Let's solve the problem together.|มาแก้ปัญหาด้วยกัน
4|관련되다|to be related|เกี่ยวข้อง|이 내용은 역사와 관련돼요.|This content is related to history.|เนื้อหานี้เกี่ยวข้องกับประวัติศาสตร์
4|적절하다|to be appropriate|เหมาะสม|적절한 표현을 선택하세요.|Choose an appropriate expression.|เลือกสำนวนที่เหมาะสม
4|구체적|concrete; specific|เป็นรูปธรรม; เฉพาะเจาะจง|구체적인 예를 들어 주세요.|Please give a specific example.|กรุณายกตัวอย่างที่เจาะจง
4|효과적|effective|มีประสิทธิผล|효과적인 학습 방법을 찾았어요.|I found an effective learning method.|ฉันพบวิธีเรียนที่มีประสิทธิผล
5|관점|perspective|มุมมอง|다른 관점에서 생각해 보세요.|Try thinking from another perspective.|ลองคิดจากมุมมองอื่น
5|가치관|values|ค่านิยม|사람마다 가치관이 달라요.|Everyone has different values.|แต่ละคนมีค่านิยมต่างกัน
5|갈등|conflict|ความขัดแย้ง|대화로 갈등을 풀었어요.|We resolved the conflict through conversation.|เราแก้ความขัดแย้งด้วยการพูดคุย
5|편견|prejudice|อคติ|편견 없이 사람을 대해야 해요.|We should treat people without prejudice.|เราควรปฏิบัติต่อผู้คนโดยไม่มีอคติ
5|현상|phenomenon|ปรากฏการณ์|이 현상을 설명하기 어려워요.|It's difficult to explain this phenomenon.|ปรากฏการณ์นี้อธิบายยาก
5|추세|trend|แนวโน้ม|온라인 학습이 늘어나는 추세예요.|Online learning is on the rise.|การเรียนออนไลน์มีแนวโน้มเพิ่มขึ้น
5|기준|standard; criterion|เกณฑ์|평가 기준이 명확해야 해요.|Evaluation criteria must be clear.|เกณฑ์การประเมินต้องชัดเจน
5|근거|basis; evidence|หลักฐาน; เหตุผลรองรับ|주장에 대한 근거를 제시했어요.|I presented evidence for the claim.|ฉันนำเสนอหลักฐานสนับสนุนข้อกล่าวอ้าง
5|대안|alternative|ทางเลือกอื่น|다른 대안을 검토해요.|We examine another alternative.|เราพิจารณาทางเลือกอื่น
5|전략|strategy|กลยุทธ์|장기적인 전략이 필요해요.|A long-term strategy is needed.|จำเป็นต้องมีกลยุทธ์ระยะยาว
5|제도|system; institution|ระบบ; สถาบัน|새로운 제도가 도입됐어요.|A new system was introduced.|มีการนำระบบใหม่มาใช้
5|성과|achievement; outcome|ผลงาน; ผลสำเร็จ|팀의 성과가 향상됐어요.|The team's performance improved.|ผลงานของทีมดีขึ้น
5|한계|limit; limitation|ข้อจำกัด|이 방법에도 한계가 있어요.|This method also has limitations.|วิธีนี้ก็มีข้อจำกัด
5|가능성|possibility|ความเป็นไปได้|성공할 가능성이 있어요.|There is a possibility of success.|มีความเป็นไปได้ที่จะสำเร็จ
5|접근하다|to approach|เข้าถึง; เข้าใกล้|문제에 신중하게 접근해야 해요.|We must approach the problem carefully.|เราต้องเข้าหาปัญหาอย่างรอบคอบ
5|검토하다|to review|ตรวจพิจารณา|제안을 검토하고 있어요.|We are reviewing the proposal.|เรากำลังพิจารณาข้อเสนอ
5|강조하다|to emphasize|เน้นย้ำ|안전의 중요성을 강조했어요.|I emphasized the importance of safety.|ฉันเน้นย้ำความสำคัญของความปลอดภัย
5|극복하다|to overcome|เอาชนะ; ก้าวข้าม|어려움을 함께 극복했어요.|We overcame difficulties together.|เราก้าวข้ามความยากลำบากด้วยกัน
5|반영하다|to reflect; incorporate|สะท้อน; นำมาปรับใช้|의견을 계획에 반영했어요.|I incorporated the feedback into the plan.|ฉันนำความคิดเห็นมาปรับใช้ในแผน
5|완화하다|to alleviate|บรรเทา|긴장을 완화하는 데 도움이 돼요.|It helps relieve tension.|ช่วยบรรเทาความตึงเครียด
5|객관적|objective|เป็นกลาง|객관적인 자료를 사용하세요.|Use objective data.|ใช้ข้อมูลที่เป็นกลาง
5|지속적|continuous; sustained|ต่อเนื่อง|지속적인 노력이 필요해요.|Sustained effort is necessary.|จำเป็นต้องพยายามอย่างต่อเนื่อง
5|합리적|reasonable; rational|สมเหตุสมผล|합리적인 결정을 내렸어요.|I made a rational decision.|ฉันตัดสินใจอย่างสมเหตุสมผล
5|불가피하다|to be inevitable|หลีกเลี่ยงไม่ได้|일정 변경이 불가피해요.|A schedule change is inevitable.|การเปลี่ยนตารางหลีกเลี่ยงไม่ได้
5|바람직하다|to be desirable|พึงประสงค์|충분한 대화가 바람직해요.|Sufficient communication is desirable.|การพูดคุยอย่างเพียงพอเป็นสิ่งที่พึงประสงค์
6|통찰|insight|ความเข้าใจอย่างลึกซึ้ง|그 책은 인간에 대한 통찰을 제공해요.|The book provides insight into human beings.|หนังสือให้ความเข้าใจอย่างลึกซึ้งเกี่ยวกับมนุษย์
6|함의|implication|นัยยะ|이 결과의 함의를 검토해야 해요.|We must examine the implications of this result.|เราต้องพิจารณานัยยะของผลลัพธ์นี้
6|맥락|context|บริบท|문장의 맥락을 이해하세요.|Understand the sentence's context.|ทำความเข้าใจบริบทของประโยค
6|모순|contradiction|ความขัดแย้งในตัวเอง|그 주장에는 모순이 있어요.|There is a contradiction in that argument.|ข้อโต้แย้งนั้นมีความขัดแย้งในตัวเอง
6|균형|balance|สมดุล|일과 휴식의 균형을 유지해요.|Maintain a balance between work and rest.|รักษาสมดุลระหว่างงานกับการพักผ่อน
6|타협|compromise|การประนีประนอม|서로 타협할 필요가 있어요.|We need to compromise with each other.|เราจำเป็นต้องประนีประนอมกัน
6|공존|coexistence|การอยู่ร่วมกัน|자연과 인간의 공존이 중요해요.|Coexistence between nature and humans is important.|การอยู่ร่วมกันของธรรมชาติและมนุษย์สำคัญ
6|신뢰|trust|ความไว้วางใจ|신뢰를 쌓는 데 시간이 걸려요.|Building trust takes time.|การสร้างความไว้วางใจต้องใช้เวลา
6|책무|duty; obligation|ภาระหน้าที่|맡은 책무를 다해야 해요.|We must fulfill our assigned duties.|เราต้องทำหน้าที่ที่ได้รับมอบหมายให้ครบถ้วน
6|격차|gap; disparity|ช่องว่าง; ความเหลื่อมล้ำ|지역 간 격차를 줄여야 해요.|We must reduce disparities between regions.|เราต้องลดความเหลื่อมล้ำระหว่างภูมิภาค
6|전환|transition|การเปลี่ยนผ่าน|새로운 체제로 전환하고 있어요.|We are transitioning to a new system.|เรากำลังเปลี่ยนผ่านสู่ระบบใหม่
6|잠재력|potential|ศักยภาพ|아이들의 잠재력을 발견해요.|We discover the children's potential.|เราค้นพบศักยภาพของเด็ก ๆ
6|정당성|legitimacy|ความชอบธรรม|결정의 정당성을 검토했어요.|We examined the legitimacy of the decision.|เราตรวจสอบความชอบธรรมของการตัดสินใจ
6|실효성|practical effectiveness|ประสิทธิผลในทางปฏิบัติ|정책의 실효성을 평가해야 해요.|We must assess the policy's practical effectiveness.|เราต้องประเมินประสิทธิผลของนโยบายในทางปฏิบัติ
6|인과관계|causal relationship|ความสัมพันธ์เชิงเหตุและผล|두 현상의 인과관계를 분석해요.|We analyze the causal relationship between two phenomena.|เราวิเคราะห์ความสัมพันธ์เชิงเหตุและผลของสองปรากฏการณ์
6|촉진하다|to promote; facilitate|ส่งเสริม; เร่งให้เกิด|교류는 이해를 촉진해요.|Exchange promotes understanding.|การแลกเปลี่ยนส่งเสริมความเข้าใจ
6|저해하다|to hinder|ขัดขวาง|소음은 집중을 저해해요.|Noise hinders concentration.|เสียงรบกวนขัดขวางสมาธิ
6|도출하다|to derive|สรุปออกมา; ได้มาจาก|자료에서 결론을 도출했어요.|We derived a conclusion from the data.|เราได้ข้อสรุปจากข้อมูล
6|시사하다|to suggest; indicate|บ่งชี้|연구 결과는 변화의 필요성을 시사해요.|The findings suggest a need for change.|ผลวิจัยบ่งชี้ถึงความจำเป็นในการเปลี่ยนแปลง
6|간과하다|to overlook|มองข้าม|작은 차이를 간과해서는 안 돼요.|We must not overlook small differences.|เราไม่ควรมองข้ามความแตกต่างเล็กน้อย
6|수용하다|to accept; accommodate|ยอมรับ; รองรับ|다양한 견해를 수용해야 해요.|We must accept diverse views.|เราต้องยอมรับมุมมองที่หลากหลาย
6|공고하다|to be firm; solid|มั่นคง|두 나라의 관계가 더욱 공고해졌어요.|The relationship between the two countries became stronger.|ความสัมพันธ์ของสองประเทศมั่นคงขึ้น
6|내재하다|to be inherent|แฝงอยู่ภายใน|이 구조에는 위험이 내재해 있어요.|Risk is inherent in this structure.|โครงสร้างนี้มีความเสี่ยงแฝงอยู่
6|다각적|multifaceted|หลายแง่มุม|다각적인 분석이 필요해요.|A multifaceted analysis is necessary.|จำเป็นต้องวิเคราะห์หลายแง่มุม
6|본질적|fundamental; essential|เป็นแก่นแท้; พื้นฐาน|본질적인 문제를 해결해야 해요.|We must solve the fundamental problem.|เราต้องแก้ปัญหาที่เป็นแก่นแท้`;
const base=(raw+'\n'+extra+'\n'+more).split('\n').map((line,id)=>{const [level,ko,en,th,sentence,sen,sth]=line.split('|');return {id,level:Number(level),ko,en,th,sentence,sen,sth}});
const seen=new Set();
export const vocab=base.filter(w=>{if(seen.has(w.ko))return false;seen.add(w.ko);return true});
for(const m of missions) for(let i=0;i<m.topics.length;i++){let t=m.topics[i],q=m.questions[i*10].question;if(!seen.has(t.ko)){seen.add(t.ko);vocab.push({id:base.length+vocab.length,level:m.level,...t,sentence:q.ko,sen:q.en,sth:q.th})}}
let nextId=Math.max(...vocab.map(w=>w.id))+1;
for(const line of finalVocab.split('\n')){const [level,ko,en,th,sentence,sen,sth]=line.split('|');if(!seen.has(ko)){seen.add(ko);vocab.push({id:nextId++,level:Number(level),ko,en,th,sentence,sen,sth})}}
export const levelNames=['Beginner','Elementary','Intermediate','Upper intermediate','Advanced','Expert'];
