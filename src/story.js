// Branches intentionally allow revisiting chapters. All choices are valid.
const rows=[
['잊혀진 문','The Forgotten Gate','ประตูที่ถูกลืม','비 오는 저녁, 영화관의 화면에서 푸른빛이 흘러나왔다. 문 뒤에서 누군가 당신의 이름을 부른다.','On a rainy evening, blue light spills from the cinema screen. Someone beyond a door calls your name.','ในคืนฝนตก แสงสีฟ้าไหลออกจากจอหนัง ใครบางคนหลังประตูเรียกชื่อคุณ',[
['문을 연다','Open the door','เปิดประตู',2],['먼저 주변을 살핀다','Look around first','สำรวจรอบ ๆ ก่อน',3],['목소리에 대답한다','Answer the voice','ตอบเสียงนั้น',2]]],
['별의 소녀','The Girl of Stars','เด็กสาวแห่งดวงดาว','숲에서 별 모양 목걸이를 한 소녀가 기다리고 있다. 그녀는 사라진 마을을 찾고 있다고 말한다.','A girl with a star necklace waits in the forest. She is looking for a missing village.','เด็กสาวที่สวมสร้อยรูปดาวรออยู่ในป่า เธอบอกว่ากำลังตามหาหมู่บ้านที่หายไป',[
['함께 마을을 찾는다','Find the village together','ไปตามหาหมู่บ้านด้วยกัน',3],['목걸이의 비밀을 묻는다','Ask about the necklace','ถามความลับของสร้อย',4],['숲의 길을 탐험한다','Explore the forest path','สำรวจทางในป่า',5]]],
['사라진 마을','The Missing Village','หมู่บ้านที่หายไป','마을은 텅 비어 있지만 따뜻한 빵과 편지가 남아 있다. 편지에는 시계 탑의 그림이 있다.','The village is empty, but warm bread and a letter remain. A clock tower is drawn on the letter.','หมู่บ้านว่างเปล่า แต่มีขนมปังอุ่นและจดหมายอยู่ จดหมายมีภาพหอนาฬิกา',[
['편지를 읽는다','Read the letter','อ่านจดหมาย',4],['시계 탑으로 간다','Go to the clock tower','ไปหอนาฬิกา',7],['사람들의 흔적을 찾는다','Search for traces','ตามหาร่องรอยผู้คน',5]]],
['금지된 도서관','The Forbidden Library','ห้องสมุดต้องห้าม','책들이 공중에 떠 있다. 한 권의 책에는 미래를 바꾸는 주문이 적혀 있다. 사서는 조용히 고개를 젓는다.','Books float in the air. One contains a spell that changes the future. The librarian quietly shakes her head.','หนังสือลอยอยู่ในอากาศ เล่มหนึ่งมีมนตร์เปลี่ยนอนาคต บรรณารักษ์ส่ายหน้าเบา ๆ',[
['사서의 이야기를 듣는다','Listen to the librarian','ฟังบรรณารักษ์',5],['주문을 연구한다','Study the spell','ศึกษามนตร์',7],['책을 원래 자리에 둔다','Return the book','คืนหนังสือเข้าที่',6]]],
['용의 비밀','The Dragon’s Secret','ความลับของมังกร','산꼭대기에서 은빛 용이 잠들어 있다. 용의 꿈 속에는 왕국을 밝히는 작은 별이 숨어 있다.','A silver dragon sleeps on the mountain. A tiny star that lights the kingdom hides inside its dream.','มังกรเงินหลับอยู่บนยอดเขา ดวงดาวเล็ก ๆ ที่ส่องแสงให้อาณาจักรซ่อนอยู่ในความฝันของมัน',[
['용을 깨우지 않는다','Let the dragon sleep','ปล่อยให้มังกรหลับ',6],['꿈 속으로 들어간다','Enter the dream','เข้าสู่ความฝัน',8],['별을 지키겠다고 약속한다','Promise to protect the star','สัญญาจะปกป้องดวงดาว',6]]],
['부서진 왕국','The Shattered Kingdom','อาณาจักรที่แตกสลาย','왕궁의 정원에 두 길이 있다. 한쪽에서는 아이들이 노래하고 다른 쪽에서는 시계가 거꾸로 움직인다.','Two paths cross the palace garden. Children sing on one side; clocks run backward on the other.','สวนวังมีสองเส้นทาง เด็ก ๆ ร้องเพลงด้านหนึ่ง อีกด้านนาฬิกาเดินถอยหลัง',[
['아이들의 노래를 따라간다','Follow the children’s song','ตามเสียงเพลงเด็ก ๆ',8],['시계를 조사한다','Examine the clock','ตรวจสอบนาฬิกา',7],['정원을 함께 고친다','Restore the garden together','ซ่อมสวนด้วยกัน',9]]],
['시간의 수호자','Keeper of Time','ผู้พิทักษ์เวลา','수호자가 세 개의 모래시계를 보여 준다. 과거를 바꾸면 새로운 기억이 생기지만 모든 것을 되돌릴 수는 없다.','The keeper shows three hourglasses. Changing the past creates new memories, but not everything can be undone.','ผู้พิทักษ์แสดงนาฬิกาทรายสามเรือน การเปลี่ยนอดีตสร้างความทรงจำใหม่ แต่ไม่ใช่ทุกสิ่งย้อนกลับได้',[
['마을로 돌아간다','Return to the village','ย้อนกลับไปหมู่บ้าน (บท 3)',3],['잃어버린 기억을 찾는다','Recover the lost memories','ตามหาความทรงจำที่หายไป',8],['미래의 문을 연다','Open the future gate','เปิดประตูอนาคต',9]]],
['세상의 진실','The Truth of the World','ความจริงของโลก','이 세계는 사람들이 기억하는 이야기로 만들어졌다. 누군가 이야기를 잊으면 별 하나가 사라진다.','This world is made from the stories people remember. When someone forgets a story, a star disappears.','โลกนี้สร้างจากเรื่องราวที่ผู้คนจดจำ เมื่อใครลืมเรื่องหนึ่ง ดวงดาวก็หายไปดวงหนึ่ง',[
['이야기를 기록한다','Record the stories','บันทึกเรื่องราว',9],['소녀의 기억을 되찾는다','Restore the girl’s memories','คืนความทรงจำของเด็กสาว',9],['숨겨진 별을 찾는다','Seek the hidden star','ตามหาดาวลับ',10,'E']]],
['마지막 약속','The Last Promise','คำสัญญาครั้งสุดท้าย','새벽이 오고 있다. 소녀는 당신에게 함께 왕국을 지킬지, 고향으로 돌아갈지 묻는다.','Dawn approaches. The girl asks whether you will protect the kingdom together or return home.','รุ่งสางใกล้มาถึง เด็กสาวถามว่าจะปกป้องอาณาจักรด้วยกันหรือกลับบ้าน',[
['새벽을 함께 맞는다','Welcome the dawn together','ต้อนรับรุ่งอรุณด้วยกัน',10,'A'],['소녀를 먼저 지킨다','Protect the girl first','ปกป้องเด็กสาวก่อน',10,'B'],['시간의 수호자가 된다','Become the keeper of time','เป็นผู้พิทักษ์เวลา',10,'C']]],
['새로운 시작','A New Beginning','การเริ่มต้นใหม่','마지막 문이 열렸다. 별빛이 당신의 선택을 기억하고 있다. 어떤 길을 걸어가고 싶은가요?','The final door opens. Starlight remembers your choices. Which path will you take?','ประตูสุดท้ายเปิดขึ้น แสงดาวจดจำทางเลือกของคุณ คุณอยากเดินเส้นทางไหน',[
['선택한 길을 걷는다','Follow the chosen path','เดินตามเส้นทางที่เลือก','ending'],['집으로 돌아간다','Return home','กลับบ้าน','ending','D'],['별빛 너머로 간다','Go beyond the starlight','เดินทางเหนือแสงดาว','ending','E']]]
];
export const story=rows.map((r,i)=>({n:i+1,ko:r[0],en:r[1],th:r[2],body:r[3],sen:r[4],sth:r[5],choices:r[6].map(c=>({ko:c[0],en:c[1],th:c[2],next:c[3],ending:c[4]}))}));
export const endings={
 A:['새로운 새벽','A New Dawn','รุ่งอรุณใหม่','왕국은 다시 빛나고 사람들은 함께 이야기를 나눈다.','The kingdom shines again, and people share their stories.','อาณาจักรกลับมาสว่างไสว ผู้คนแบ่งปันเรื่องราวกัน'],
 B:['영원한 밤','Eternal Night','ราตรีนิรันดร์','소녀는 안전하지만 하늘의 별빛은 천천히 사라진다. 둘은 새로운 방법을 찾기로 한다.','The girl is safe, but the starlight slowly fades. They decide to find a new way.','เด็กสาวปลอดภัย แต่แสงดาวค่อย ๆ หายไป ทั้งสองตัดสินใจหาทางใหม่'],
 C:['시간의 수호자','Timekeeper','ผู้พิทักษ์เวลา','당신은 시간을 지키며 수많은 이야기가 사라지지 않도록 돕는다.','You guard time and help countless stories survive.','คุณดูแลเวลาและช่วยให้เรื่องราวมากมายไม่สูญหาย'],
 D:['귀향','Homecoming','การกลับบ้าน','당신은 영화관으로 돌아오지만 마음속에는 별 하나가 빛난다.','You return to the cinema, with a star shining in your heart.','คุณกลับโรงหนัง แต่ดวงดาวยังส่องแสงในหัวใจ'],
 E:['숨겨진 세계','The Hidden World','โลกที่ซ่อนอยู่','별빛 너머에서 아직 아무도 쓰지 않은 새로운 이야기가 시작된다.','Beyond the starlight, a story no one has written begins.','เหนือแสงดาว เรื่องราวที่ยังไม่มีใครเขียนได้เริ่มต้นขึ้น']
};
