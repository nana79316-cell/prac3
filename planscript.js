
// Achievement Standards Data
const standards = {
    korean: [
        { code: "[4국01-01]", desc: "중요한 내용과 주제를 파악하며 듣고 그 내용을 요약한다." },
        { code: "[4국02-01]", desc: "글의 의미를 파악하며 유창하게 글을 읽는다." },
        { code: "[4국03-01]", desc: "중심 문장과 뒷받침 문장을 갖추어 문단을 쓰고, 문장과 문단을 중심으로 고쳐 쓴다." },
        { code: "[4국04-01]", desc: "단어와 단어 간의 의미 관계를 파악한다." },
        { code: "[4국05-01]", desc: "인물과 이야기의 흐름을 중심으로 작품을 감상한다." }
    ],
    science: [
        { code: "[4과01-01]", desc: "일상생활에서 힘과 관련된 현상에 흥미를 갖고, 물체를 밀거나 당길 때 나타나는 현상을 관찰할 수 있다." },
        { code: "[4과02-01]", desc: "여러 가지 동물을 관찰하여 특징에 따라 동물을 분류할 수 있다." },
        { code: "[4과03-01]", desc: "여러 가지 식물을 관찰하여 특징에 따라 식물을 분류할 수 있다." },
        { code: "[4과04-01]", desc: "동물의 한살이를 직접 관찰하고, 관찰한 내용을 글과 그림으로 표현할 수 있다." },
        { code: "[4과05-01]", desc: "물체를 이루는 여러 가지 물질의 성질을 비교하고, 물질의 종류에 따라 물체를 분류할 수 있다." }
    ]
};

// Detailed Lesson Plans Database
const lessonPlansDB = {
    "[4국01-01]": {
        topic: "이야기 듣고 요약하기: '소금을 만드는 맷돌'",
        material: "전래동화 '소금을 만드는 맷돌' 구연 영상 또는 그림책",
        steps: [
            { event: "주의 획득", desc: "바닷물이 짠 이유에 대해 상상해보고, '맷돌' 소리 들려주며 흥미 유발", acts: ["흥미 유발하기", "질문하기"], strategies: ["① 예측안내하기"] },
            { event: "학습 목표 제시", desc: "이야기를 듣고 중요한 사건을 파악하여 내용을 요약할 수 있음을 안내", acts: ["학습목표 유지시키기"], strategies: ["⑩ QAR"] },
            { event: "선수 학습 회상", desc: "다른 전래동화를 읽고 내용을 간추려 본 경험 이야기하기", acts: ["배경 지식의 활용(활성화)"], strategies: ["⑦ KWL"] },
            { event: "자극 자료 제시", desc: "'소금을 만드는 맷돌' 이야기를 실감 나게 들려주거나 영상 제시", acts: ["기대행동 시범보이기"], strategies: [] },
            { event: "학습 안내 제공", desc: "육하원칙(누가, 언제, 어디서, 무엇을, 어떻게, 왜)을 이용하여 메모하는 방법 안내", acts: ["인지적 구조화", "사고과정 시범 보이기"], strategies: ["⑪ 이야기지도", "⑨ 그래픽조직자"] },
            { event: "수행 유도", desc: "짝과 함께 이야기의 시작, 중간, 끝을 정리하여 말해보기", acts: ["학습자 참여 권유하기", "단서 유도하기"], strategies: ["⑫ 생각 말하기"] },
            { event: "피드백 제공", desc: "중요한 사건이 빠지지 않았는지 확인해주고 칭찬하기", acts: ["피드백 주기", "이해 확인 및 명료화하기"], strategies: [] },
            { event: "수행 평가", desc: "이야기의 줄거리를 3~5문장으로 요약하여 공책에 쓰기", acts: ["질문하기"], strategies: ["⑧ 요약기법"] },
            { event: "파지 및 전이 증진", desc: "맷돌이 계속 돈다면 바다는 어떻게 되었을지 뒷이야기 상상하기", acts: ["연결된 담화 토론", "쓰기"], strategies: ["② 브레인스토밍"] }
        ]
    },
    "[4국02-01]": {
        topic: "정확하게 소리 내어 읽기: '지구를 살리는 우리들의 실천'",
        material: "환경 보호 관련 설명문 (교과서 제재 또는 신문 기사)",
        steps: [
            { event: "주의 획득", desc: "아픈 지구의 모습 사진(쓰레기 섬 등)을 보여주며 경각심과 관심 유발", acts: ["흥미 유발하기"], strategies: ["② 브레인스토밍"] },
            { event: "학습 목표 제시", desc: "글의 의미를 생각하며 틀린 글자 없이 유창하게 소리 내어 읽을 것을 안내", acts: ["학습목표 유지시키기"], strategies: [] },
            { event: "선수 학습 회상", desc: "받침이 있는 글자를 소리 내어 읽을 때 주의할 점(연음 법칙 등) 상기", acts: ["배경 지식의 활용(활성화)"], strategies: [] },
            { event: "자극 자료 제시", desc: "아나운서가 뉴스를 읽는 영상 또는 선생님의 시범 읽기 듣기", acts: ["모델링", "기대행동 시범보이기"], strategies: [] },
            { event: "학습 안내 제공", desc: "의미 단위로 띄어 읽는 곳을 V표시 하며 읽는 방법 지도", acts: ["직접적인 가르침", "과제 통제"], strategies: ["⑬ 건너뛰며 읽기(부분 적용)"] },
            { event: "수행 유도", desc: "한 문장씩 번갈아 가며 소리 내어 읽기, 녹음하여 들어보기", acts: ["실습 지도하고 조력하기"], strategies: ["⑫ 생각 말하기"] },
            { event: "피드백 제공", desc: "발음이 부정확한 부분이나 쉬어 읽기가 잘못된 부분을 교정", acts: ["피드백 주기", "유관 조절"], strategies: [] },
            { event: "수행 평가", desc: "지정된 문단을 정확한 발음과 알맞은 속도로 낭독하기", acts: ["위협적이지 않은 환경 제공하기"], strategies: [] },
            { event: "파지 및 전이 증진", desc: "가족들에게 환경 보호 실천 내용을 뉴스처럼 읽어주는 미션 부여", acts: ["상호작용 유창성"], strategies: [] }
        ]
    },
    "[4국03-01]": {
        topic: "문단 쓰기: '내가 좋아하는 계절'",
        material: "계절 관련 사진 자료, 문단 예시 글",
        steps: [
            { event: "주의 획득", desc: "사계절의 풍경 영상을 빠르게 보여주며 가장 눈길이 가는 계절 맞히기", acts: ["흥미 유발하기"], strategies: [] },
            { event: "학습 목표 제시", desc: "중심 문장과 뒷받침 문장을 갖춰 한 편의 글(문단)을 완성함을 안내", acts: ["학습목표 유지시키기"], strategies: [] },
            { event: "선수 학습 회상", desc: "문장의 호응 관계(주어와 서술어) 바르게 쓰기 복습", acts: ["자유의 정도 감소시키기"], strategies: [] },
            { event: "자극 자료 제시", desc: "잘 쓰인 문단과 어색한 문단의 예시 비교하여 보여주기", acts: ["비교/대조를 위한 자극 제시"], strategies: ["⑨ 그래픽조직자(비교)"] },
            { event: "학습 안내 제공", desc: "'중심 문장(주장)'을 처음에 쓰고 그 이유나 예시(뒷받침)를 이어 쓰는 구조(" + "두괄식 등) 설명", acts: ["설명 제공하기", "인지적 구조화"], strategies: ["⑨ 그래픽조직자(개요짜기)"] },
            { event: "수행 유도", desc: "자신이 좋아하는 계절을 골라 개요작성 후 문단 쓰기", acts: ["쓰기", "설정된 조력 제공하기"], strategies: ["② 브레인스토밍", "④ 마인드맵"] },
            { event: "피드백 제공", desc: "짝 활동을 통해 중심 문장과 뒷받침 문장이 잘 구분되는지 서로 점검", acts: ["학생의 기여에 반응하기", "피드백 주기"], strategies: [] },
            { event: "수행 평가", desc: "작성한 문단을 고쳐 쓰고 완성본 제출", acts: ["평가 상황에서의 안정감"], strategies: ["⑧ 요약기법(자신의 글 요약)"] },
            { event: "파지 및 전이 증진", desc: "학급 신문에 '우리 반이 좋아하는 계절' 코너 게시", acts: ["연결된 담화 토론"], strategies: [] }
        ]
    },
    "[4국04-01]": {
        topic: "낱말 관계 파악하기: '반대말과 비슷한말'",
        material: "동시 '키 대보기', 낱말 카드 세트",
        steps: [
            { event: "주의 획득", desc: "몸으로 말해요 퀴즈(크다/작다, 길다/짧다)로 반대 개념 직관적 이해", acts: ["흥미 유발하기", "시범"], strategies: [] },
            { event: "학습 목표 제시", desc: "낱말 사이의 비슷한 말, 반대말 관계를 이해하고 찾을 수 있음을 안내", acts: ["학습목표 유지시키기"], strategies: [] },
            { event: "선수 학습 회상", desc: "평소에 사용하는 비슷한 뜻의 단어(친구, 벗) 이야기해보기", acts: ["배경 지식의 활용(활성화)"], strategies: [] },
            { event: "자극 자료 제시", desc: "다양한 낱말 카드를 무작위로 보여주고 분류해 보게 하기", acts: ["과제 통제"], strategies: ["⑨ 그래픽조직자(분류)"] },
            { event: "학습 안내 제공", desc: "유의어와 반의어의 개념 정의 및 예시(가다↔오다, 기쁘다≒즐겁다) 설명", acts: ["직접적인 가르침"], strategies: ["⑤ 캐릭터 차트(단어 성격 분류)"] },
            { event: "수행 유도", desc: "동시에서 짝이 되는 낱말 찾아 연결하기 퀴즈", acts: ["학습자 참여 권유하기"], strategies: ["⑭ 훑어 읽기"] },
            { event: "피드백 제공", desc: "잘못 연결된 낱말 관계를 바로잡고 이유 설명해주기", acts: ["이해 확인 및 명료화하기"], strategies: [] },
            { event: "수행 평가", desc: "제시된 낱말의 반대말/비슷한말 쓰기 형성평가", acts: ["질문하기"], strategies: [] },
            { event: "파지 및 전이 증진", desc: "일상생활 대화에서 반대말 바꾸어 말하기 놀이 과제", acts: ["상호작용 유창성"], strategies: [] }
        ]
    },
    "[4국05-01]": {
        topic: "인물과 사건 감상: '강아지 똥'",
        material: "동화책 '강아지 똥' (권정생 저)",
        steps: [
            { event: "주의 획득", desc: "길가에 있는 민들레 사진 보여주며 무엇을 먹고 자랐을지 질문", acts: ["흥미 유발하기"], strategies: ["① 예측안내하기"] },
            { event: "학습 목표 제시", desc: "주인공 '강아지 똥'의 마음 변화와 사건 흐름을 파악하며 감상", acts: ["목표추구 유지하기"], strategies: [] },
            { event: "선수 학습 회상", desc: "자신이 쓸모없다고 느꼈던 경험이나 친구를 위로해준 경험 나누기", acts: ["배경 지식의 활용(활성화)"], strategies: ["⑥ 앙케이트/질문표"] },
            { event: "자극 자료 제시", desc: "주요 장면 그림(똥, 흙덩이, 민들레)을 순서 없이 제시", acts: ["중간단계의 거리두기"], strategies: [] },
            { event: "학습 안내 제공", desc: "인물의 표정과 대사에서 감정을 추론하는 방법 안내", acts: ["사고과정 시범 보이기"], strategies: ["⑤ 캐릭터 차트", "⑪ 이야기지도"] },
            { event: "수행 유도", desc: "이야기를 읽으며 강아지 똥의 감정 그래프 그리기", acts: ["실습 지도하고 조력하기"], strategies: ["⑨ 그래픽조직자(감정선)"] },
            { event: "피드백 제공", desc: "인물의 행동에 대한 다양한 해석을 존중하되 작품 흐름에 맞는 근거 제시 유도", acts: ["진술에 대한 근거 증가 유도"], strategies: ["⑫ 생각 말하기"] },
            { event: "수행 평가", desc: "가장 감동적인 장면을 골라 그 이유와 함께 발표하기", acts: ["질문하기"], strategies: ["③ SQ3R(Review 단계)"] },
            { event: "파지 및 전이 증진", desc: "강아지 똥에게 위로의 편지 쓰기", acts: ["쓰기"], strategies: [] }
        ]
    },
    "[4과01-01]": {
        topic: "물체 움직이기: '놀이터 속의 힘'",
        material: "미끄럼틀, 그네 사진, 장난감 자동차, 용수철",
        steps: [
            { event: "주의 획득", desc: "줄다리기 영상이나 무거운 물건을 미는 상황 보여주기", acts: ["흥미 유발하기"], strategies: [] },
            { event: "학습 목표 제시", desc: "물체를 밀거나 당길 때 나타나는 현상(움직임의 변화)을 관찰하기", acts: ["학습목표 유지시키기"], strategies: [] },
            { event: "선수 학습 회상", desc: "놀이터에서 친구를 밀어주거나 당겨본 경험 이야기", acts: ["사전지식활성화"], strategies: ["⑦ KWL"] },
            { event: "자극 자료 제시", desc: "장난감 자동차를 손으로 밀고 당기는 시범 보이기", acts: ["시범", "모델링"], strategies: [] },
            { event: "학습 안내 제공", desc: "'미는 힘'과 '당기는 힘'의 방향과 물체의 움직임 관계 관찰법 안내", acts: ["설명 제공하기"], strategies: ["① 예측안내하기"] },
            { event: "수행 유도", desc: "모둠별로 다양한 물건(의자, 책)을 밀고 당겨보며 관찰 일지 작성", acts: ["실습 지도하고 조력하기", "과제 통제"], strategies: ["⑨ 그래픽조직자(관찰기록)"] },
            { event: "피드백 제공", desc: "힘의 방향과 움직이는 방향의 일치성 발견하도록 질문", acts: ["단서 유도하기"], strategies: ["⑫ 생각 말하기"] },
            { event: "수행 평가", desc: "그림을 보고 밀고 있는지 당기고 있는지 구별하고 결과 예측하기", acts: ["높은 단계의 거리두기"], strategies: ["⑩ QAR"] },
            { event: "파지 및 전이 증진", desc: "일상생활에서 문을 '미시오/당기시오' 표지판 찾기 미션", acts: ["전이 증진"], strategies: [] }
        ]
    },
    "[4과02-01]": {
        topic: "동물 분류하기: '나만의 동물원 만들기'",
        material: "다양한 동물 카드(포유류, 조류, 어류, 곤충 등)",
        steps: [
            { event: "주의 획득", desc: "수수께끼 놀이(나는 날개가 있고 알을 낳아요)로 동물 맞히기", acts: ["흥미 유발하기"], strategies: ["② 브레인스토밍"] },
            { event: "학습 목표 제시", desc: "관찰한 특징(다리 수, 날개 유무 등)에 따라 동물을 기준 세워 분류하기", acts: ["학습목표 유지시키기"], strategies: [] },
            { event: "선수 학습 회상", desc: "3학년 때 배운 동물의 생김새 기억해내기", acts: ["자유의 정도 감소시키기"], strategies: [] },
            { event: "자극 자료 제시", desc: "여러 동물이 섞여 있는 동물원 그림 제시", acts: ["자극 제시"], strategies: ["⑭ 훑어 읽기(그림)"] },
            { event: "학습 안내 제공", desc: "'분류 기준'이 명확해야 함(예: 예쁜 동물(X) -> 날개가 있는가?(O)) 설명", acts: ["직접적인 가르침", "인지적 구조화"], strategies: ["⑨ 그래픽조직자(분류도)"] },
            { event: "수행 유도", desc: "동물 카드를 자신만의 기준(사는 곳, 다리 수)으로 분류해보기", acts: ["학습자 참여 권유하기"], strategies: ["⑬ 건너뛰며 읽기(특징 파악)"] },
            { event: "피드백 제공", desc: "기준이 객관적인지 확인하고 분류 결과의 타당성 점검", acts: ["피드백 주기", "유관 조절"], strategies: [] },
            { event: "수행 평가", desc: "새로운 동물(박쥐, 펭귄)을 제시된 기준에 따라 분류할 수 있는지 평가", acts: ["이해 확인 및 명료화하기"], strategies: [] },
            { event: "파지 및 전이 증진", desc: "집 주변에서 볼 수 있는 동물을 기준 세워 분류해 오기", acts: ["연결된 담화 토론"], strategies: [] }
        ]
    },
    "[4과03-01]": {
        topic: "식물 분류하기: '학교 숲 탐험대'",
        material: "식물 도감, 루페(돋보기), 채집 기록지",
        steps: [
            { event: "주의 획득", desc: "비슷해 보이지만 다른 두 나뭇잎(강아지풀, 토끼풀 등) 비교 사진 제시", acts: ["흥미 유발하기"], strategies: ["① 예측안내하기"] },
            { event: "학습 목표 제시", desc: "식물의 잎과 줄기 모양 등 특징을 관찰하여 분류할 수 있다.", acts: ["학습목표 유지시키기"], strategies: [] },
            { event: "선수 학습 회상", desc: "주변에서 본 식물 이름 대기 게임", acts: ["배경 지식의 활용(활성화)"], strategies: ["② 브레인스토밍"] },
            { event: "자극 자료 제시", desc: "학교 화단이나 교정에 있는 실제 식물 관찰하러 이동(또는 영상)", acts: ["자극 제시"], strategies: ["⑭ 훑어 읽기(관찰)"] },
            { event: "학습 안내 제공", desc: "잎맥의 모양(나란히맥, 그물맥), 줄기의 생김새 등 관찰 포인트 안내", acts: ["설명 제공하기"], strategies: ["⑨ 그래픽조직자(벤 다이어그램)"] },
            { event: "수행 유도", desc: "직접 관찰한 식물을 기준(나무/풀)에 따라 분류표 작성", acts: ["실습 지도하고 조력하기"], strategies: ["⑫ 생각 말하기"] },
            { event: "피드백 제공", desc: "관찰 내용의 정확성 확인 및 오개념 수정", acts: ["피드백 주기"], strategies: [] },
            { event: "수행 평가", desc: "주어진 식물 사진을 보고 나무와 풀로 바르게 분류하는지 확인", acts: ["질문하기"], strategies: [] },
            { event: "파지 및 전이 증진", desc: "식물 도감 만들기 과제 제시", acts: ["쓰기"], strategies: ["⑧ 요약기법"] }
        ]
    },
    "[4과04-01]": {
        topic: "한살이 관찰: '배추흰나비의 성장 일기'",
        material: "배추흰나비 사육 상자, 확대경, 성장 단계별 사진",
        steps: [
            { event: "주의 획득", desc: "꿈틀거리는 애벌레가 아름다운 나비로 변하는 영상 시청", acts: ["흥미 유발하기"], strategies: ["① 예측안내하기"] },
            { event: "학습 목표 제시", desc: "동물의 한살이 과정을 이해하고 관찰한 내용을 기록할 수 있다.", acts: ["목표추구 유지하기"], strategies: [] },
            { event: "선수 학습 회상", desc: "올챙이가 개구리가 되는 과정 이야기하기", acts: ["사전지식활성화"], strategies: ["⑦ KWL"] },
            { event: "자극 자료 제시", desc: "배추흰나비의 알, 애벌레, 번데기, 성충 실물(또는 모형) 자료 제시", acts: ["자극 제시"], strategies: [] },
            { event: "학습 안내 제공", desc: "관찰 일지 쓰는 법(날짜, 날씨, 변화 내용 그림과 글) 시범 보이기", acts: ["기대행동 시범보이기", "모델링"], strategies: ["⑨ 그래픽조직자(순서도)"] },
            { event: "수행 유도", desc: "모둠별로 사육 상자를 관찰하고 특징을 찾아 발표하기", acts: ["학습자 참여 권유하기"], strategies: ["⑫ 생각 말하기"] },
            { event: "피드백 제공", desc: "애벌레가 허물을 벗는 이유 등 과학적 원리 보충 설명", acts: ["필요에 따라 설명 제공하기"], strategies: ["⑩ QAR"] },
            { event: "수행 평가", desc: "배추흰나비의 한살이 순서 맞추기 및 단계별 특징 설명하기", acts: ["이해 확인 및 명료화하기"], strategies: ["⑪ 이야기지도(성장스토리)"] },
            { event: "파지 및 전이 증진", desc: "완전 탈바꿈과 불완전 탈바꿈 곤충 찾아보기", acts: ["교사의 지지 강도 줄이기"], strategies: [] }
        ]
    },
    "[4과05-01]": {
        topic: "물질의 성질 비교: '물질 탐정단'",
        material: "금속, 플라스틱, 나무, 고무로 된 다양한 물체들이 담긴 상자",
        steps: [
            { event: "주의 획득", desc: "비밀 상자 속에 손을 넣어 물체 만져보고 느낌 말하기(스무고개)", acts: ["흥미 유발하기"], strategies: ["⑥ 앙케이트/질문표"] },
            { event: "학습 목표 제시", desc: "물체를 이루는 물질의 성질(단단함, 차가움, 부드러움 등)을 비교할 수 있다.", acts: ["학습목표 유지시키기"], strategies: [] },
            { event: "선수 학습 회상", desc: "우리 주변의 물체 이름 말하기", acts: ["배경 지식의 활용(활성화)"], strategies: [] },
            { event: "자극 자료 제시", desc: "같은 컵이지만 재료가 다른(종이컵, 유리컵, 플라스틱컵) 물체 제시", acts: ["자극 제시", "중간단계의 거리두기"], strategies: ["⑨ 그래픽조직자(특성비교표)"] },
            { event: "학습 안내 제공", desc: "긁어보기, 구부려보기, 물에 띄워보기 등 성질 비교 실험 방법 안내", acts: ["과제 통제", "직접적인 가르침"], strategies: ["③ SQ3R(Survey)"] },
            { event: "수행 유도", desc: "실험을 통해 금속, 나무, 플라스틱 고무의 성질(강도, 유연성) 비교표 완성", acts: ["실습 지도하고 조력하기"], strategies: ["⑬ 건너뛰며 읽기(표 작성)"] },
            { event: "피드백 제공", desc: "실험 결과가 다른 경우 재실험 유도 및 원인 탐색 조력", acts: ["오류에 유동적으로 반응"], strategies: [] },
            { event: "수행 평가", desc: "주어진 상황(비 오는 날 신는 신발)에 적합한 물질 고르고 이유 쓰기", acts: ["질문하기"], strategies: ["⑧ 요약기법"] },
            { event: "파지 및 전이 증진", desc: "우리 교실에 있는 물건들이 그 재료로 만들어진 까닭 토의하기", acts: ["연결된 담화 토론"], strategies: ["⑫ 생각 말하기"] }
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    renderSidebar();
});

function renderSidebar() {
    const korList = document.getElementById('korean-list');
    const sciList = document.getElementById('science-list');

    standards.korean.forEach(std => {
        korList.appendChild(createStdButton(std, 'korean'));
    });

    standards.science.forEach(std => {
        sciList.appendChild(createStdButton(std, 'science'));
    });
}

function createStdButton(std, type) {
    const li = document.createElement('li');
    li.className = 'std-item';

    const btn = document.createElement('button');
    btn.className = 'std-btn';
    btn.innerHTML = `<span class="code-badge">${std.code}</span><br>${std.desc}`;
    btn.onclick = () => {
        document.querySelectorAll('.std-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        generateLessonPlan(std, type);
    };

    li.appendChild(btn);
    return li;
}

function generateLessonPlan(std, type) {
    const welcome = document.getElementById('welcome-message');
    const container = document.getElementById('lesson-plan-container');

    welcome.classList.add('hidden');
    container.classList.remove('hidden');

    // Get specific plan data, fallback to generic if missing
    const planData = lessonPlansDB[std.code] || {
        topic: std.desc,
        material: "관련 교과서 및 시청각 자료",
        steps: Array(9).fill({ desc: "기본 활동 내용", acts: [], strategies: [] })
    };

    let html = `
        <div class="plan-card" id="export-target">
            <div class="plan-header">
                <div class="plan-code" id="plan-code-text">${std.code}</div>
                <h2 class="plan-title" id="plan-title-text">${planData.topic}</h2>
                <p style="margin-top: 10px; opacity: 0.9; font-size: 0.95rem;">
                    <strong>📚 학습 자료/글감:</strong> ${planData.material}
                </p>
                <div class="plan-actions" data-html2canvas-ignore="true">
                    <button class="action-btn" onclick="exportWord('${std.code}')">Word 파일로 출력</button>
                    <button class="action-btn" onclick="exportPDF('${std.code}')">PDF 파일로 출력</button>
                </div>
            </div>
            <div class="plan-body">
                <div style="background: #fdf2f8; border: 1px solid #f9a8d4; border-radius: 8px; padding: 15px; margin-bottom: 25px;">
                    <strong style="color: #db2777;">🎯 성취기준:</strong> ${std.desc}
                </div>
    `;

    planData.steps.forEach((step, index) => {
        // Use specific strategies if defined, otherwise empty
        const strategyListHtml = step.strategies && step.strategies.length > 0
            ? step.strategies.map(s => `<li>${s}</li>`).join('')
            : '<li style="color: #999; list-style: none;">(해당 단계에 특화된 전략 없음)</li>';

        const actListHtml = step.acts && step.acts.length > 0
            ? step.acts.map(act => `<li>${act}</li>`).join('')
            : '<li>기본 교수 활동 실행</li>';

        html += `
            <div class="step-card">
                <div class="step-header">
                    <div class="step-number">${index + 1}</div>
                    <div class="step-title">${step.event}</div>
                </div>
                <div class="step-content">
                    <p class="step-desc"><strong>활동 내용:</strong> ${step.desc}</p>
                    
                    <div class="section-box">
                        <div class="section-title">✨ 비계설정 활동 (Scaffolding Activity)</div>
                        <ul class="activity-list">
                            ${actListHtml}
                        </ul>
                    </div>

                    <div class="section-box strategy">
                        <div class="section-title">📖 적용 독서/학습 전략 (Strategies)</div>
                        <ul class="strategy-list">
                            ${strategyListHtml}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    container.innerHTML = html;
}

// Export to Word (Pseudo-Word using HTML wrapper)
function exportWord(filename) {
    // 1. Sanitize filename
    const safeFilename = filename.replace(/[\[\]\/\\?%*:|"<>]/g, '_');

    // 2. Clone content
    const content = document.getElementById('export-target').cloneNode(true);

    // Remove action buttons
    const actions = content.querySelector('.plan-actions');
    if (actions) actions.remove();

    // 3. Create HTML Template with explicit styling for Word
    const htmlContent = `
        <!DOCTYPE html>
        <html lang="ko">
        <head>
            <meta charset="utf-8">
            <title>수업지도안</title>
            <style>
                body { font-family: 'Malgun Gothic', 'Batang', sans-serif; line-height: 1.6; }
                h2 { color: #4f46e5; font-size: 18pt; margin-bottom: 10px; font-weight: bold; }
                p { margin: 5px 0; }
                .plan-code { font-size: 11pt; color: #666; margin-bottom: 5px; font-weight: bold; }
                .step-card { border: 1px solid #000; margin-bottom: 20px; padding: 15px; }
                .step-header { background-color: #f0f0f0; padding: 10px; border-bottom: 1px solid #ccc; margin-bottom: 10px; }
                .step-number { display: inline-block; background-color: #4f46e5; color: white; padding: 2px 8px; border-radius: 50%; margin-right: 10px; font-weight: bold; }
                .step-title { font-size: 14pt; font-weight: bold; display: inline-block; }
                .step-desc { margin-bottom: 15px; color: #333; }
                .section-box { margin-top: 15px; background-color: #f9f9f9; padding: 10px; border: 1px solid #ddd; }
                .section-title { font-weight: bold; color: #333; margin-bottom: 5px; font-size: 11pt; }
                ul { margin: 5px 0 0 20px; padding: 0; }
                li { margin-bottom: 3px; }
            </style>
        </head>
        <body>
            ${content.innerHTML}
        </body>
        </html>
    `;

    // 4. Create Blob with BOM for Word compatibility
    const blob = new Blob(['\ufeff', htmlContent], {
        type: 'application/msword;charset=utf-8'
    });

    // 5. Download
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safeFilename}_수업지도안.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Export to PDF using html2pdf
function exportPDF(filename) {
    const safeFilename = filename.replace(/[\[\]\/\\?%*:|"<>]/g, '_');
    const element = document.getElementById('export-target');
    const opt = {
        margin: 10,
        filename: `${safeFilename}_수업지도안.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // The library ignores elements with data-html2canvas-ignore="true" automatically
    html2pdf().set(opt).from(element).save();
}