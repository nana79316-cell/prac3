const standardsData = [
    // 1. Korean Standards
    {
        id: 'std_4k01_01',
        subject: 'korean',
        code: '[4국01-01]',
        standardTitle: '내용 요약하기',
        videoTitle: '글의 내용 간추리기 요약하기',
        videoId: 'S8YV0N2p7-k'
    },
    {
        id: 'std_4k02_01',
        subject: 'korean',
        code: '[4국02-01]',
        standardTitle: '유창하게 읽기',
        videoTitle: '시를 읽고 생각이나 느낌 나누기',
        videoId: 'l3h5d2-0i70'
    },
    {
        id: 'std_4k03_01',
        subject: 'korean',
        code: '[4국03-01]',
        standardTitle: '문단 쓰기',
        videoTitle: '중심 문장과 뒷받침 문장 연습',
        videoId: '9g0HvxW9QvM'
    },
    {
        id: 'std_4k04_01',
        subject: 'korean',
        code: '[4국04-01]',
        standardTitle: '단어의 의미 관계',
        videoTitle: '국어 사전 활용과 낱말의 관계',
        videoId: 'A7jN6wP3oI8'
    },
    {
        id: 'std_4k05_01',
        subject: 'korean',
        code: '[4국05-01]',
        standardTitle: '인물과 이야기',
        videoTitle: '이야기의 흐름에 따라 내용 간추리기',
        videoId: 'bQn2sXy0i84'
    },

    // 2. Science Standards
    {
        id: 'std_4s01_01',
        subject: 'science',
        code: '[4과01-01]',
        standardTitle: '힘과 물체의 이동',
        videoTitle: '우리 주변에서 볼 수 있는 여러 가지 힘',
        videoId: 'O1m_S_A986A'
    },
    {
        id: 'std_4s02_01',
        subject: 'science',
        code: '[4과02-01]',
        standardTitle: '동물 분류',
        videoTitle: '동물을 특징에 따라 분류하기',
        videoId: '8p_eA7U6XhQ'
    },
    {
        id: 'std_4s03_01',
        subject: 'science',
        code: '[4과03-01]',
        standardTitle: '식물 분류',
        videoTitle: '과학자처럼 식물 관찰하기',
        videoId: 'tP_1q2R3s4t'
    },
    {
        id: 'std_4s04_01',
        subject: 'science',
        code: '[4과04-01]',
        standardTitle: '동물의 한살이',
        videoTitle: '배추흰나비의 한살이 관찰 일기',
        videoId: 'Kz6M4Zc7Rxg'
    },
    {
        id: 'std_4s05_01',
        subject: 'science',
        code: '[4과05-01]',
        standardTitle: '물질의 성질',
        videoTitle: '물체와 물질의 성질 알아보기',
        videoId: 'hI_6j7K8l9m'
    }
];

const standardsList = document.getElementById('standards-list');
const contentDisplay = document.getElementById('content-display');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderList(subject = 'all') {
    standardsList.innerHTML = '';
    const filtered = subject === 'all'
        ? standardsData
        : standardsData.filter(d => d.subject === subject);

    filtered.forEach(item => {
        const li = document.createElement('div');
        li.className = `list-item ${item.subject}`;
        li.innerHTML = `
            <div class="list-item-header">
                <span class="badge ${item.subject}">${item.subject === 'korean' ? '국어' : '과학'}</span>
            </div>
            <div class="item-title">${item.videoTitle}</div>
            <div class="item-code">${item.code} ${item.standardTitle}</div>
        `;
        li.addEventListener('click', () => {
            // Remove active class from all items
            document.querySelectorAll('.list-item').forEach(el => el.classList.remove('active'));
            // Add active class to clicked item
            li.classList.add('active');
            // Render Content
            renderContent(item);
        });
        standardsList.appendChild(li);
    });
}

const lessonMaterials = {
    "[4국01-01]": "전래동화 소금을 만드는 맷돌",
    "[4국02-01]": "환경 보호",
    "[4국03-01]": "계절",
    "[4국04-01]": "국어사전",
    "[4국05-01]": "강아지 똥 권정생",
    "[4과01-01]": "초등 물리",
    "[4과02-01]": "동물 분류",
    "[4과03-01]": "식물 도감",
    "[4과04-01]": "배추흰나비 한살이",
    "[4과05-01]": "물질의 성질"
};

function renderContent(item) {
    const subjectName = item.subject === 'korean' ? '국어' : '과학';
    // Get material search keyword from the new mapping object
    const searchKeyword = lessonMaterials[item.code] || item.standardTitle;

    // Yes24 Search URL
    const bookSearchUrl = `http://www.yes24.com/Product/Search?domain=ALL&query=${encodeURIComponent('초등 4학년 ' + searchKeyword)}`;
    // YouTube Search URL
    const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent('초등 4학년 ' + subjectName + ' ' + item.videoTitle)}`;

    contentDisplay.innerHTML = `
        <div class="split-view">
            <!-- Left Side: Related Book Search -->
            <div class="view-section">
                <div class="section-title">
                    <i class="fa-solid fa-book" style="color: #3b82f6;"></i>
                    <span>수업 관련 도서 검색</span>
                </div>
                <div class="section-content">
                    <div class="search-card">
                        <div class="search-icon">
                            <i class="fa-solid fa-cart-shopping" style="color: #3b82f6;"></i>
                        </div>
                        <div class="search-text">
                            <strong>${searchKeyword}</strong> 관련<br>
                            도서 및 자료를 찾아보세요
                        </div>
                        <a href="${bookSearchUrl}" target="_blank" class="btn-search ebs-btn">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            YES24 검색 결과 보기
                        </a>
                    </div>
                </div>
            </div>

            <!-- Right Side: Activity Video -->
            <div class="view-section">
                <div class="section-title">
                    <i class="fa-solid fa-play-circle" style="color: var(--primary);"></i>
                    <span>활동 추천 영상</span>
                </div>
                <div class="section-content">
                    <div class="search-card">
                        <div class="search-icon">
                            <i class="fa-brands fa-youtube" style="color: #ff0000;"></i>
                        </div>
                        <div class="search-text">
                            <strong>${item.videoTitle}</strong><br>
                            관련 영상을 유튜브에서 검색합니다.<br>
                            <small>(재생이 안 될 경우 직접 검색)</small>
                        </div>
                        <a href="${youtubeSearchUrl}" target="_blank" class="btn-search">
                            <i class="fa-brands fa-youtube"></i>
                            유튜브 검색 결과 보기
                        </a>
                    </div>
                    <div class="video-info" style="text-align: center; margin-top: 2rem;">
                        <p style="margin-bottom: 0.5rem;">${item.code}</p>
                        <h3>${item.standardTitle}</h3>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Event Listeners
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderList(btn.dataset.subject);
    });
});

// Initial Render
renderList();
