window.MASAN_BOOK_ASSETS={"f0":["f0-1.webp","f0-2.webp"],"f1":["f1-1.webp"],"f2":["f2-1.webp"],"f3":["f3-1.webp"],"f4":["f4-1.webp","f4-2.webp"],"f5":["f5-2.webp","f5-1.webp"],"w0":["w0-1.webp","w0-2.webp"],"w1":["w1-1.webp","w1-2.webp","w1-3.webp","w1-4.webp"],"w2":["w2-1.webp","w2-2.webp"],"w3":["w3-1.webp","w3-2.webp","w3-3.webp","w3-4.webp"],"w4":["w4-1.webp","w4-2.webp","w4-3.webp"]};
(()=>{
'use strict';
const opt=(label,s)=>[label,s.split('|')];
const portrait='본인 사진에 보이는 얼굴의 구조와 특징을 유지해. 표정·조명·포즈만 요청대로 바꾸고 과도한 보정, 다른 인물 합성, 무관한 글자나 로고는 넣지 마.';
const blank='사진 없이 연습하려면 가상 인물로 진행해. 실제 사람의 사진은 본인이거나 사용 동의를 받은 것만 첨부해.';
const prep='지금은 이미지를 만들지 말고 아래 조건을 반영한 최종 이미지 프롬프트만 한국어로 보여줘. 내가 확인 후 생성하라고 할 때만 이미지를 만들어.';
const mk=(n,steps,opts,task)=>({n,steps:steps.split('|'),opts,task});
const fall=[
mk('현재의 나 · 가을 화보','밝은 정면 사진 1장을 같은 대화에 첨부해요.|장소·빛·표정을 고르고 화보 한 장을 만들어요.|원본 얼굴과 비교하고 저장해요.',[opt('장소','파리 센강|교토 단풍길|경주 은행나무길|창원 공원'),opt('빛','따뜻한 오후|부드러운 아침|금빛 노을'),opt('표정·포즈','살짝 웃으며 걷기|고개를 살짝 돌리기|낙엽을 손에 들어 보기'),opt('옷차림','가벼운 가을 재킷|따뜻한 니트|단정한 트렌치코트')],'현재의 나를 주인공으로 한 세로형 잡지 화보 1장을 만들어. 풍경 속에 인물이 자연스럽게 어울리도록 빛과 그림자를 맞추고 화면 가장자리를 넉넉히 남겨. '+portrait),
mk('과거의 나 · 추억 한 장','앞 실습과 같은 대화에서 이어 가요.|그리운 시절과 기억나는 장면을 고른 뒤 내 추억 한 줄을 적어요.|그때의 옷차림과 빛이 살아났는지 확인해요.',[opt('시절','1980년대|1990년대|2000년대 초반|나의 첫 출근 때'),opt('추억 장면','음악다방|동네 롤러장|대천 바닷가|첫 출근길|학교 앞 문방구'),opt('그때 내 나이대','10대|20대|30대|40대|50대 이상'),opt('지금 내 나이대 · 선택','쓰지 않음|30대|40대|50대|60대|70대 이상'),opt('사진 느낌','따뜻한 필름|빛바랜 앨범|선명한 스냅')],'입력한 추억을 현재 원본과 구분해서 그 시절을 상상한 장면 한 장으로 만들어. 의상·머리·배경 소품은 선택 시대에 자연스럽게 맞추되, 말하지 않은 가족사나 사건을 사실처럼 꾸미지 마. '+portrait),
mk('미래의 나 · 10년 뒤 한 장','10년 뒤 하고 싶은 일과 나에게 건넬 한마디를 적어요.|어떤 장면에서 무엇을 하고 있는지 정해요.|표정과 미래의 모습이 과장되지 않았는지 확인해요.',[opt('미래 모습','나만의 가게를 운영하는 나|누군가에게 가르쳐 주는 나|새로운 곳을 여행하는 나|작품을 전시하는 나'),opt('장면','일하는 순간|꿈을 완성한 날|함께 웃는 순간'),opt('한마디','내 속도로 잘 걸어왔어|새로 시작하기에 늦지 않았어|해보길 정말 잘했어')],'10년 뒤 바라는 나의 모습을 상상한 화보 1장을 만들어. 나이 변화는 아주 살짝만 표현하고, 꿈이 보이는 행동과 소품을 담아. 고른 문장은 이미지 하단의 문구와 별도 복사용 텍스트로 제공해. 글자가 깨지면 무문자 이미지와 문구를 분리해. '+portrait),
mk('내 인생 영화 포스터','같은 대화에서 현재·과거·미래 시안을 확인해요.|만든 이미지 또는 원본 사진을 필요한 만큼 다시 첨부해요.|제목, 자막, 얼굴을 확인하고 포스터를 저장해요.',[opt('영화 분위기','따뜻한 성장 영화|잔잔한 다큐멘터리|유쾌한 인생 코미디|빛나는 모험'),opt('포인트 색','가을 코랄|금빛 노을|진청록과 크림|필름 브라운'),opt('제목 방향','다시 시작하는 나|내 속도로 걷는 길|나의 다음 장')],'현재의 나를 가운데 가장 크게, 과거와 미래를 작은 장면으로 위쪽에 두어 세로 영화 포스터를 설계하고 한 장을 만들어. 내가 준 이야기만으로 제목 한 줄과 예고편 자막 네 줄을 별도로 써. 글자 없는 바탕도 선택할 수 있게 안내하고 역할·연도 등을 지어내지 마. '+portrait),
mk('나에게 보내는 마음챙김 엽서','사진 없이 앞 실습의 이야기나 새로 적은 기억을 사용해요.|엽서 앞면 한 줄과 뒷면 편지를 확인해요.|마음에 드는 말만 골라 저장해요.',[opt('전하고 싶은 마음','나의 수고 인정|새 출발 응원|조용한 위로|작은 성취 축하'),opt('엽서 배경','단풍과 따뜻한 빛|창가에 비친 햇살|노을 바다|잔잔한 들꽃'),opt('말투','따뜻하고 담백하게|편지처럼 다정하게|짧지만 힘 있게')],'이 대화에서 내가 직접 이야기한 경험만 바탕으로 내게 보내는 엽서를 만들어. 앞면은 짧은 응원 문구와 여백 있는 그림, 뒷면은 구체적인 수고 한 가지와 앞으로의 응원 한 가지를 담은 다섯 문장 안팎의 편지. 문구는 복사할 수 있도록 이미지 아래에도 써. 이름이 없으면 부르지 말고, 과장된 조언이나 단정은 피해야 해.'),
mk('보너스 · 나의 시간 이모티콘 12칸','ChatGPT 대화창에 지금의 내 사진 한 장만 첨부해요. 이미 첨부했다면 그대로 써요.|과거에 돌아가 보고 싶은 나이와 미래에 보고 싶은 나이를 고르거나 직접 적어요. 현재는 사진 속 지금의 모습으로 만들어요.|프롬프트를 보내 과거·현재·미래를 각각 4칸씩, 총 12칸 이미지 한 장으로 만들어요.',[opt('과거에 다시 만나고 싶은 나이','20대|10대|30대|40대|50대|60대'),opt('현재 모습','첨부한 사진 속 지금의 나'),opt('미래에 만나고 싶은 나이','10년 후|5년 후|20년 후|50대|60대|70대|80대'),opt('이모티콘 용도','나에게 건네는 응원|가족에게 보내는 안부|나의 변화 기록'),opt('문구','추억과 장소를 넣기|내가 해낸 일과 물건을 넣기|미래의 꿈과 약속을 넣기'),opt('배경','투명 또는 흰색|연한 크림색|여백 있는 단색')],'실사풍 이모티콘 이미지 한 장을 바로 만들어. 가로 4칸씩 3줄로 총 12칸이야. 첫 줄은 내가 고른 과거 나이, 가운데 줄은 사진 속 지금의 나, 마지막 줄은 고른 미래 나이 또는 몇 년 뒤의 나야. 얼굴형·눈매·코·입과 피부 톤을 살려 모두 같은 사람으로 알아볼 수 있게 해. 과거와 미래는 상상한 모습으로 표현하고, 모르는 실제 사연이나 미래를 사실처럼 말하지 마. 표정과 동작은 12칸 모두 다르게 해. 입력한 추억이나 바람이 있으면 반영하고, 없으면 인사·미소·응원으로 구성해. 짧은 한글 문구 12개는 이미지 밖에도 적어 줘.')

];
const book=[
[
mk('① 짧은 요청으로 비교','한 줄 요청으로 한 장을 만들어 봐요.|AI가 알아서 정한 요소를 찾아요.|② 상세 요청과 결과를 나란히 비교해요.',[opt('소재','찻잔 속 가을 마을|유리병 속 겨울 마을|종이 상자 속 봄 정원')],'선택한 소재를 이미지 한 장으로 그려 줘. 내가 정하지 않은 세부는 자유롭게 제안해 줘.'),
mk('② 상세 프롬프트 읽기','피사체·소품·빛·카메라 구도를 나눠 봐요.|①과 달라지는 결과를 예상해요.|조건을 조절한 뒤 ③에서 글부터 다듬어요.',[opt('장면','금테 찻잔 안 가을 마을|커피잔 안 작은 책방|유리컵 안 숲속 오솔길'),opt('조명','부드러운 노을|창가 자연광|따뜻한 램프'),opt('구도','찻잔 전체가 보이는 대각선|정면 가까이|위를 살짝 내려보기')],'작은 마을을 정교한 디오라마처럼 설계해. 용기의 테두리와 손잡이, 모형 건물 3채, 굽은 길과 나무, 앞뒤 공간감을 살려. 배경은 단순하게 하고 선택한 빛과 구도를 반영해. 결과물은 세부 설명과 제작 프롬프트로 먼저 정리해.'),
mk('③ 글로 고친 뒤 생성','기존 프롬프트를 아래 입력 칸에 넣어요.|바꿀 것과 남길 것을 정하고 수정본을 읽어요.|원하는 문장이 되면 같은 대화에 이제 만들어 달라고 해요.',[opt('바꿀 요소','계절과 색|집과 소품|카메라와 조명|크기와 비율'),opt('유지할 것','찻잔과 마을 공간감|주인공과 장소|원래 구도와 빛')],prep+' 원본과 달라진 조건을 세 항목 이내로 정리해.'),
mk('④ 한옥 마을 팝업북','책을 중심으로 소품과 시간대를 정해요.|종이 공예로 솟아오르는 장면을 요청해요.|책과 건물이 잘리지 않았는지 확인해요.',[opt('장면','한옥과 감나무|돌담길과 작은 등불|한옥 마당과 가을 낙엽'),opt('재질','종이 공예|따뜻한 수채화 종이|정교한 미니어처')],prep+' 펼친 책 위에서 한옥이 층층이 솟아오르는 장면이야. 종이 접힌 선과 책장 두께를 보여 주고 배경은 단정하게 남겨.')
],[
mk('⑤ 두 사진 합성 · 인물과 상대','내 사진을 1번으로 첨부해요.|2번은 허락받은 상대 사진 또는 가상 인물로 준비해요.|두 사람이 같은 공간에 있는 것처럼 크기와 빛을 맞춰요.',[opt('상황','기술 행사에서 악수|창업 행사에서 대화|무대 뒤 기념 사진'),opt('구도','두 사람 상반신|전신 기념 사진|카메라를 보지 않는 자연스런 순간')],prep+' 이미지 1은 나, 이미지 2는 허락받은 동행 인물(없으면 가상 인물)이야. 실제 참석이나 만남의 증거가 아닌 합성 연습임을 구분해. '+portrait),
mk('⑥ 토크쇼 게스트 연출','내 사진 1장을 첨부해요.|토크쇼 분위기와 소개 자막을 선택해요.|실제 방송 출연처럼 오해되지 않게 가상 시안으로 저장해요.',[opt('세트','따뜻한 인터뷰 스튜디오|차분한 라디오 부스|동네 공개 토크'),opt('복장','정장|단정한 캐주얼|내 옷 그대로')],prep+' 내 사진을 가상 토크쇼의 초대 손님으로 연출해. 실제 방송 로고나 공인 얼굴은 넣지 말고 소개 자막은 따로 제공해. '+portrait),
mk('⑦ 야구장 응원과 전광판','내 사진과 응원 상황을 정해요.|관중석 사진 또는 가상 배경을 사용해요.|팀 이름·로고는 허용된 경우만 사용해요.',[opt('장면','관중석에서 응원|가상 전광판 속 팬|경기 끝난 뒤 기념 사진'),opt('색','남색 응원복|하얀 점퍼|초록 모자')],prep+' 야구장의 원근과 조명에 맞춰 내 인물을 합성해. 선택한 응원 색과 행동만 반영하고 손가락·발 그림자와 전광판 테두리를 확인해. '+portrait),
mk('⑧ 여행지에서 찍은 내 사진','첫 번째는 내 사진, 두 번째는 여행지 이미지로 첨부해요.|장소·동작·빛·옷차림을 고르고 문장을 확인해요.|얼굴과 손, 배경과 접지 그림자를 비교해요.',[opt('장소','파리|교토|산토리니|바르셀로나|베네치아|시드니'),opt('행동','가볍게 웃으며 걷기|뒤돌아 손 흔들기|난간 옆에서 풍경 바라보기'),opt('빛','여린 아침 햇살|노을|맑은 오후'),opt('표정','원본 그대로|살짝 미소|활짝 웃기')],prep+' 이미지1은 나, 이미지2는 배경. 이미지를 첨부 순서로 구분하고 실제 여행 기록이 아닌 합성 시안으로 만듭니다. '+portrait)
],[
mk('⑨ 공개 프롬프트 예제','짧은 예제나 사용이 허용된 프롬프트를 준비해요.|그대로 사용하기 전 인물·배경·구도를 표시해요.|⑩에서 문장을 해체해요.',[opt('예제','밝은 스튜디오의 재킷 인물|카페 창가의 인물|미니 정원의 책표지')],'내가 고른 예제를 인물·옷·배경·표정·빛·카메라가 분명한 기본 이미지 요청문 한 개로 정리해. 아직 이미지는 만들지 마.'),
mk('⑩ 항목별로 뜯어보기','기존 프롬프트를 입력해요.|무슨 요소인지 항목별 풀이를 받아요.|내가 바꿀 줄과 유지할 줄을 표시해요.',[opt('먼저 볼 것','인물·배경|화풍·분위기|빛과 구도|옷과 소품')],'이미지는 만들지 마. 입력한 요청문을 역할·피사체·배경·화풍·구도·빛·제약으로 나누고 각 줄이 결과에서 하는 일을 쉽고 짧게 써. 애매한 영어나 용어는 한국어로 풀어.'),
mk('⑪ 넣고 빼고 바꾸기','⑩을 실행한 대화창에서 계속해요.|추가·삭제·교체 중 하나를 고르고 새 조건을 써요.|바뀐 줄과 유지할 줄을 확인해요.',[opt('변경 방식','배경 교체|소품 추가|불필요한 요소 삭제|표정만 수정'),opt('나머지','인물 유지|빛과 구도 유지|나머지 모두 유지')],prep+' 변경 전·후 문장과 그대로 둘 조건을 분리해서 보여줘.'),
mk('⑫ 화풍만 바꾸기','대상과 구도를 그대로 둬요.|화풍만 골라 문장을 고쳐요.|두 버전의 차이를 한 줄로 비교해요.',[opt('화풍','실사|수채화|3D 애니메이션|만화|연필 드로잉|필름 사진|종이 공예')],prep+' 화풍만 바꾸고 인물·동작·배경·구도·빛은 그대로 둬.'),
mk('⑬ 최종 이미지·역프롬프트','최종 조건을 한 번 점검해요.|같은 대화에서 이미지 1장을 만들어요.|이미지와 최종 프롬프트를 같이 저장해요.',[opt('진행','고친 프롬프트로 한 장 생성|참고 그림의 빛과 구도를 보고 글로 역설계'),opt('비율','1:1|세로 4:5|가로 16:9')],'최종 요청문으로 결과물 한 장을 만들어. 역설계 모드라면 아직 생성하지 말고 내가 준 이미지의 구도·빛·색·재질을 설명한 뒤 가상 실습용 프롬프트를 써. 타인의 이름이나 고유 캐릭터를 그대로 끌어오지 마.')
],[
mk('⑭ 시트 구성 맛보기','오리지널 캐릭터 또는 가상 예시를 준비해요.|앞·옆·뒤와 표정을 한눈에 비교해요.|다음 실습에서 같은 틀을 내 캐릭터에 써요.',[opt('예시','동그란 눈의 부엉이|귀가 긴 토끼|모자를 쓴 고양이'),opt('표정','기쁨·놀람·슬픔·화남|설렘·피곤·뿌듯·반가움')],'독창적인 예시 캐릭터를 흰 바탕의 가로 시트 한 장에 앞·옆·뒤 전신 3개와 선택한 표정 4개로 배치해. 모든 컷의 눈·머리·색과 옷을 유지하고 컷 간격을 맞춰.'),
mk('⑮ 내 사진을 캐릭터로','사용 동의한 내 사진 1장을 붙여요.|얼굴에서 남길 특징과 바꿀 의상을 골라요.|한 장만 만들고 마음에 드는 모습을 확정해요.',[opt('그림체','웹툰체|따뜻한 수채화|3D 애니메이션|귀여운 2등신|레트로 만화'),opt('남길 특징','안경과 헤어|눈매와 미소|얼굴형과 머리색|원본 인상 전체')],prep+' 얼굴 특징을 알아볼 수 있는 내 캐릭터 한 명 전신으로 설계해. 후속 시트에서 유지할 색 3개와 옷·소품 기준을 같이 적어. '+blank),
mk('⑯ 나의 캐릭터 시트 완성','앞에서 확정한 캐릭터를 사용해요.|전신 3방향과 표정 4개를 만들어요.|다음 웹툰을 위해 시트와 캐릭터 설명을 저장해요.',[opt('표정 세트','기쁨·놀람·슬픔·화남|행복·긴장·민망·자신감'),opt('배치','가로 흰 바탕|가로 크림 바탕|설정표와 색상칩 포함')],'방금 만든 내 캐릭터를 기준으로 전신 앞·옆·뒤와 표정 4개의 캐릭터 시트 한 장을 만들어. 동일한 얼굴·머리·의상·비율·주요 색을 유지하고 웹툰에 필요한 이름·성격·색상표는 이미지 밖에도 써.')
],[
mk('⑰ 내 캐릭터 웹툰 5장 설계','⑯에서 저장한 캐릭터 시트를 첨부해요.|단군신화 속 역할 또는 나만의 소재를 고르세요.|그림 만들기 전에 5장 전체 이야기와 대사를 확인해요.',[opt('역할·소재','단군신화 속 곰|단군신화 속 호랑이|나의 첫 출근|내 작은 도전'),opt('느낌','유쾌한 생활툰|차분한 이야기|따뜻한 성장 만화')],'아직 그림을 만들지 마. 캐릭터 시트를 바탕으로 세로 웹툰 5장을 기획해. 장마다 장면·구도·표정과 행동·한글 대사·유지할 외형을 표로 써. 시트의 색과 옷을 그대로 유지하고 앞뒤 장면이 이어지게 만들어.'),
mk('⑱ 웹툰 첫 장부터 한 장씩','설계안과 캐릭터 시트가 있는 같은 대화에서 해요.|한 화면에 몰지 말고 만들 장 번호를 한 번에 하나만 골라요.|한글 대사와 얼굴을 확인한 뒤 다음 장으로 넘어가요.',[opt('지금 만들 장','1장|2장|3장|4장|5장'),opt('말풍선','이미지에 한글 대사 포함|빈 말풍선과 한글 대사 별도')],'확정한 5장 웹툰 설계 중 선택한 장만 세로 이미지로 만들어. 캐릭터 시트의 얼굴·머리·의상과 화풍을 고정하고, 이 장의 동작·배경·대사만 적용해. 여러 장을 붙이지 마.'),
mk('⑲ 달라진 얼굴만 다시 맞추기','문제가 있는 장과 캐릭터 시트를 동시에 확인해요.|달라진 요소 하나만 골라 수정해요.|일관성이 잡힌 뒤 1~5장을 개별 저장해요.',[opt('고칠 것','얼굴 특징|머리와 의상 색|눈 모양|그림체'),opt('그대로 둘 것','장면과 한글 대사|배경과 카메라 구도|표정과 자세')],'선택한 오류만 원래 캐릭터 시트에 맞춰 고쳐 같은 장을 다시 만들어. 지정하지 않은 장면·대사·구도는 그대로 두고 마무리에 무엇을 고쳤는지 한 줄로 알려 줘.')
]];
const labels=['이미지 프롬프트와 한옥 팝업북','내 사진 합성·여행지 편집','공개 프롬프트를 내 것으로','나의 캐릭터와 캐릭터 시트','내 캐릭터로 웹툰 5장'];
const sections={};
const pack=(code,title,group,items,index)=>{const b=P(code,'',title,'교재 흐름을 따라 예시, 선택 조건과 복사용 프롬프트를 확인해요.','','교재 연계 실습',[],'완성 결과를 확인하세요.','','실습 결과');sections[code]={group,items,index,title};return b;};
fall.forEach((f,i)=>ROUNDS[1].blocks.push(pack('2FALL'+i,'가을 특강 · '+f.n,'fall',[f],i)));
book.forEach((list,i)=>ROUNDS[4].blocks.push(pack('5BOOK'+i,'왕초탈 '+(i+1)+'강 · '+labels[i],'book',list,i)));
const E=(tag,c,s)=>{const x=document.createElement(tag);if(c)x.className=c;if(s)x.textContent=s;return x;};
const B=(caption,cls,fn)=>{const x=E('button',cls,caption);x.type='button';x.onclick=fn;return x;};
const state=new Map();
const css=E('style');css.textContent='.course-media img{display:block;width:100%;max-height:540px;object-fit:contain;background:#faf7ee;border-radius:9px}.course-media .lab-picks{margin:9px 0}.course-source{font-size:12px;color:#476257}.course-badge{background:#fff3c5;border-radius:5px;padding:3px 8px}.course-steps{padding-left:1.35em;margin:8px 0}.course-steps li{margin:.35em 0}.course-input{box-sizing:border-box;width:100%;min-width:0}.course-lab .studio-prompt{min-width:0}.course-lab .ys-paper{width:100%;box-sizing:border-box;resize:vertical;min-height:190px;border:1px solid #cbdad0;border-radius:9px;padding:10px;line-height:1.55}.course-source-list{display:flex;flex-wrap:wrap;gap:6px}';document.head.append(css);
const sourceIds=['1cFre8Fvejz-UYaZlVX_g7wWBCMJHhoGz','1W0ZAVpzqs70UX56LMBHKW4u2-xfHSINO','1lhpV1roPJx9QhgKoiPww2aq1fdVL4WsV','1g-MYY9BsVx-uGP0RwCeL0lfS4dsXNjlE','1xo7xH8gTHsbM6q63GRQEArItcvFxuVmp'];
const counts=[0,0,0,0,0];
function lab(root,info,code){
 const selected=state.get(code)||0;
 const practical=info.items[selected];
 const example=E('div','usecard course-media'), deck=E('div','click-studio lab-desk ys-desk course-lab'),left=E('section','studio-choice'),right=E('section','studio-prompt'),toolbar=E('div','ys-head prompt-actions'),prompt=E('textarea','ys-paper'),status=E('div','muted'),chosen={};
 prompt.rows=11;prompt.setAttribute('aria-label','선택에 맞춘 복사용 프롬프트');status.setAttribute('aria-live','polite');
 function update(){
  prompt.value='[역할]\n'+(info.group==='fall'?'내 이야기를 존중하는 인물 이미지 연출가와 편집자':'초보자가 이미지 제작을 한 단계씩 익히도록 돕는 실습 코치')+'\n\n[상황·목표]\n'+practical.n+'\n\n[내가 고른 조건]\n'+Object.entries(chosen).filter(([,v])=>v.trim()).map(([k,v])=>'- '+k+': '+v).join('\n')+'\n\n[작업 요청]\n'+practical.task+'\n\n[확인 기준]\n요청과 무관한 사실·개인정보를 덧붙이지 말고, 첨부 자료가 필요한데 없다면 필요한 자료만 짧게 물어봐.';
 }
 async function launch(url){
  const text=prompt.value;
  let copy;try{copy=navigator.clipboard.writeText(text);}catch{}
  if(url)window.open(url,'_blank','noopener,noreferrer');
  try{if(!copy)throw Error('clipboard unavailable');await copy;status.textContent=url?'복사했어요. AI 입력창에 붙여넣으세요.':'프롬프트를 복사했어요.';}catch{prompt.focus();prompt.select();status.textContent='복사가 차단됐어요. 선택된 문장을 Ctrl+C로 복사하세요.';}
 }
 toolbar.append(E('b','','선택 즉시 바뀌는 프롬프트'),B('복사','btn ghost',()=>launch()),B('ChatGPT','btn',()=>launch('https://chatgpt.com/')),B('제미나이','btn',()=>launch('https://gemini.google.com/')));
 const out=E('section','usecard');out.append(toolbar,prompt,status);right.append(out);
 if(info.items.length>1){
  const box=E('section','cfg-group cfg-person'),chips=E('div','lab-picks');
  info.items.forEach((x,i)=>{const b=B(x.n,'studio-chip',()=>{state.set(code,i);lab(root,info,code);});b.setAttribute('aria-pressed',String(i===selected));chips.append(b);});
  box.append(E('label','','1 · 교과서 순서로 선택'),chips);left.append(box);
 }
 const options=[...practical.opts,['내 이야기·추가 조건 또는 사용할 원문',[]]];
 options.forEach(([label,items],i)=>{
  const box=E('section','cfg-group '+['cfg-answer','cfg-unknown','cfg-source','cfg-emoji'][i%4]),chips=E('div','lab-picks'),inp=E(items.length?'input':'textarea','course-input');
  inp.setAttribute('aria-label',label+' 직접 입력');inp.value=items[0]??'';chosen[label]=inp.value;
  if(!items.length)inp.placeholder=code==='2FALL5'?'예: 20대 첫 출근이 떠올라요. 10년 뒤에는 내 가게에서 웃고 싶어요.':'예: 첨부 사진 1번은 내 사진, 2번은 배경. 내 얼굴은 그대로.';
  const bs=items.map(t=>{const btn=B(t,'studio-chip',()=>{inp.value=t;sync();});chips.append(btn);return [t,btn];});
  if(items.length)chips.append(B('기타 · 직접 입력','studio-chip',()=>inp.focus()));
  function sync(){chosen[label]=inp.value;bs.forEach(([t,b])=>b.setAttribute('aria-pressed',String(inp.value===t)));update();}
  inp.oninput=sync;box.append(E('label','',(i+(info.items.length>1?2:1))+' · '+label),chips,inp);left.append(box);sync();
 });
 const steps=E('ol','course-steps');practical.steps.forEach(x=>steps.append(E('li','',x)));
 const how=E('section','usecard');how.append(E('b','','따라 하는 순서'),steps);right.append(how);
 if(info.group==='fall'&&info.index<4){const tip=E('p','muted','얼굴이 달라졌다면 가장 먼저 넣은 원본을 다시 첨부하세요. ①부터 포스터·엽서까지 같은 AI 대화에 붙여넣으면 앞 이야기를 이어 쓸 수 있어요.');how.append(tip);}
 const assets=window.MASAN_BOOK_ASSETS?.[info.group==='book'?'w'+info.index:'f'+info.index]??[];
 example.append(E('b','',code==='2FALL5'?'완성 예시 · 첨부할 사진이 아니에요':'예시 이미지'));
 if(assets.length){
  const im=E('img');im.alt='교재 연계 예시 이미지';im.loading='lazy';const controls=E('div','lab-picks');let ix=0;
  const counter=E('span','muted');
  const paint=()=>{im.src='assets/book-practice/'+assets[ix];counter.textContent=(ix+1)+' / '+assets.length;};
  if(assets.length>1)controls.append(B('이전 이미지','studio-chip',()=>{ix=(ix+assets.length-1)%assets.length;paint();}),counter,B('다음 이미지','studio-chip',()=>{ix=(ix+1)%assets.length;paint();}));
  paint();example.append(im,controls);
 }else example.append(E('p','muted','작품을 만들 때는 실습 순서대로 사진이나 캐릭터 시트를 첨부하세요. 원본 자료는 아래 링크에서 확인할 수 있어요.'));
 const source=E('div','course-source-list'),a=E('a','btn ghost',info.group==='book'?'교과서 원본 보기':'가을 특강 실습 교과서 보기');a.target='_blank';a.rel='noopener';a.href=info.group==='book'?'https://drive.google.com/file/d/'+sourceIds[info.index]+'/view':'https://drive.google.com/file/d/1nmdtjCTx1XPobIt_ITwjCW7sm1sVRjds/view';source.append(a);
 if(info.group==='book'&&info.index===1){const zip=E('a','btn ghost','여행지 배경 이미지 9장');zip.href='assets/travel-backgrounds.zip';zip.download='해외_여행지_배경사진_9장.zip';source.append(zip);}
 example.append(source);right.append(example);
 deck.append(left,right);root.replaceChildren(E('p','course-source',info.group==='fall'?'교재 연계 · 가을, 다시 만나는 나':'교재 연계 · 왕초탈 이미지 '+(info.index+1)+'강'),E('h2','',info.items.length===1?practical.n:info.title),deck);
}
const prev=render;
render=function(){prev();if(view.tab!=='home'||view.r<0)return;const code=ROUNDS[view.r]?.blocks[view.b]?.code,target=document.querySelector('#lesson-panel .det');if(target&&sections[code])lab(target,sections[code],code);};
const autumnShort=['가을 화보','과거의 나','10년 뒤의 나','내 인생 영화 포스터','나에게 쓰는 엽서','시간 이모티콘 12칸'];
const kingShort=['이미지 프롬프트','내 사진 합성','공개 프롬프트 편집','나의 캐릭터 시트','내 캐릭터로 웹툰'];
for(const [code,x] of Object.entries(sections))SHORT_LESSON[code]=x.group==='fall'?autumnShort[x.index]:'왕초탈 '+(x.index+1)+'강 · '+kingShort[x.index];
render();
})();
