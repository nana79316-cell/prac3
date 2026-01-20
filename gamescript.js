const bookData = [
    {
        id: "book01",
        title: "가방 들어주는 아이",
        nouns: ["가방", "아이"],
        displayTitle: "가방 들어주는 아이",
        author: "고정욱",
        date: "2002",
        subject: "도덕 - 배려와 포용",
        description: "장애 친구 ‘영택’의 가방을 들어주다 놀림 받는 ‘석우’가 우정과 공감의 의미를 깨닫는 이야기.",
        coverUrl: "./가방 들어주는 아이.jpg",
        coverHint: "학교 갈 때 메는 것",
        maskColor: "249, 202, 36",
        isClean: true
    },
    {
        id: "book03",
        title: "또 잘못 뽑은 반장",
        nouns: ["반장"],
        displayTitle: "또 잘못 뽑은 반장",
        author: "이은재",
        date: "2012",
        subject: "사회 - 리더십",
        description: "자신감 없는 공수린이 얼떨결에 반장이 되어 진정한 리더십을 배워가는 과정을 그린 동화.",
        coverUrl: "./또 잘못 뽑은 반장.png",
        coverHint: "학급의 대표",
        maskColor: "186, 220, 88",
        isClean: true
    },
    {
        id: "book04",
        title: "마녀의 식물도감",
        nouns: ["마녀", "식물도감"],
        displayTitle: "마녀의 식물도감",
        author: "오수민",
        date: "2018",
        subject: "과학 - 식물 생태",
        description: "꼬마 마녀 마리가 다양한 식물로 마법 물약을 만들며 식물의 지식을 전하는 이야기.",
        coverUrl: "./마녀의 식물도감.jpg",
        coverHint: "마법사와 식물 책",
        maskColor: "106, 176, 76",
        isClean: true
    },
    {
        id: "book05",
        title: "바다거북 코에 빨대가 꽂혀 있습니다",
        nouns: ["바다거북", "코", "빨대"],
        displayTitle: "바다거북 코에 빨대가 꽂혀 있습니다",
        author: "김황",
        date: "2019",
        subject: "과학 - 환경 보호",
        description: "플라스틱 쓰레기로 고통받는 바다거북의 이야기를 통해 환경의 소중함을 일깨웁니다.",
        coverUrl: "./바다거북 코에 빨대가 꽂혀 있습니다.jpg",
        coverHint: "아픈 해양 동물",
        maskColor: "9, 132, 227",
        isClean: true
    },
    {
        id: "book07",
        title: "안녕 물",
        nouns: ["물"],
        displayTitle: "안녕 물",
        author: "앙트아네트 포티스",
        date: "2017",
        subject: "과학 - 자연/순환",
        description: "다양한 모습으로 변하는 물의 순환과 소중함을 어린이의 시선으로 그려낸 그림책.",
        coverUrl: "./안녕, 물.jpg",
        coverHint: "생명의 근원",
        maskColor: "126, 214, 223",
        isClean: true
    },
    {
        id: "book08",
        title: "왜 나는 지구가 도는 것을 느낄 수 없을까요",
        nouns: ["지구"],
        displayTitle: "왜 나는 지구가 도는 것을 느낄 수 없을까요",
        author: "제작위원회",
        date: "2018",
        subject: "과학 - 물리/천문",
        description: "지구가 자전하고 있음에도 우리가 느끼지 못하는 과학적 이유를 쉽고 재미있게 설명합니다.",
        coverUrl: "./왜 나는 지구가 도는 것을 느낄 수가 없을까요.jpg",
        coverHint: "우리가 사는 별의 움직임",
        maskColor: "72, 52, 212",
        isClean: true
    },
    {
        id: "book09",
        title: "유령 놀이",
        nouns: ["유령", "놀이"],
        displayTitle: "유령 놀이",
        author: "서화교",
        date: "2014",
        subject: "국어 - 학교 폭력",
        description: "왕따 문제를 유령과 몸이 바뀌는 미스터리한 설정을 통해 다룬 감성 동화.",
        coverUrl: "./유령 놀이.png",
        coverHint: "투명한 존재와의 놀이",
        maskColor: "223, 249, 251",
        isClean: true
    },
    {
        id: "book10",
        title: "우주에서 온 통조림",
        nouns: ["우주", "통조림"],
        displayTitle: "우주에서 온 통조림",
        author: "사토 사토루",
        date: "2015",
        subject: "과학 - SF/상상",
        description: "우주에서 온 통조림 속 외계인이 들려주는 기상천외한 다섯 편의 과학 판타지 이야기.",
        coverUrl: "./우주에서 온 통조림.png",
        coverHint: "우주에서 떨어진 캔",
        maskColor: "104, 109, 224",
        isClean: true
    },
    {
        id: "book02",
        title: "거짓말쟁이와 스파이",
        nouns: ["거짓말쟁이", "스파이"],
        displayTitle: "거짓말쟁이와 스파이",
        author: "레베카 스테드",
        date: "2013",
        subject: "논리 - 추리",
        description: "학교에서의 왕따 문제와 어울리지 못하는 아이들의 심리를 '스파이 놀이'를 통해 풀어냅니다.",
        coverUrl: "./거짓말쟁이와 스파이.jpg",
        coverHint: "비밀을 파헤치는 사람",
        maskColor: "45, 52, 54",
        isClean: true
    },
    {
        id: "book06",
        title: "소리질러 운동장",
        nouns: ["소리", "운동장"],
        displayTitle: "소리질러 운동장",
        author: "진형민",
        date: "2015",
        subject: "체육 - 야구/성장",
        description: "야구부에서 쫓겨난 아이들이 '막야구부'를 만들어 자신들만의 야구를 즐기는 이야기.",
        coverUrl: "./소리 질러, 운동장.png",
        coverHint: "크게 외치는 곳",
        maskColor: "235, 77, 75",
        isClean: true
    }
];

let currentBookIndex = 0;
let currentScore = 0;
let userGuess = [];
let answerMap = [];

const elements = {
    coverArt: document.getElementById('cover-art'),
    bookCover: document.getElementById('book-cover'),
    answerSlots: document.getElementById('answer-slots'),
    letterPool: document.getElementById('letter-pool'),
    infoAuthor: document.getElementById('info-author'),
    infoDate: document.getElementById('info-date'),
    infoSubject: document.getElementById('info-subject'),
    infoDesc: document.getElementById('info-desc'),
    nextBtn: document.getElementById('next-btn'),
    giveUpBtn: document.getElementById('give-up-btn'),
    score: document.getElementById('score')
};

function initGame() {
    currentBookIndex = 0;
    currentScore = 0;
    loadBook(currentBookIndex);

    elements.nextBtn.addEventListener('click', () => {
        currentBookIndex++;
        if (currentBookIndex < bookData.length) {
            loadBook(currentBookIndex);
        } else {
            alert(`게임 종료! 최종 점수: ${currentScore}`);
            currentBookIndex = 0;
            currentScore = 0;
            loadBook(currentBookIndex);
        }
    });

    if (elements.giveUpBtn) {
        elements.giveUpBtn.addEventListener('click', showAnswer);
    }
}

function loadBook(index) {
    const book = bookData[index];

    elements.nextBtn.classList.add('hidden');
    if (elements.giveUpBtn) {
        elements.giveUpBtn.classList.remove('hidden');
        elements.giveUpBtn.disabled = false;
    }

    elements.infoAuthor.textContent = book.author;
    elements.infoDate.textContent = book.date + "년";
    elements.infoSubject.textContent = book.subject;
    elements.infoDesc.textContent = book.description;

    elements.bookCover.innerHTML = `<img src="${book.coverUrl}" alt="Book Cover" class="cover-image" onerror="this.src='https://via.placeholder.com/200x300?text=No+Image'">`;
    elements.bookCover.className = 'book-cover';

    const nounsToHide = book.nounOverride || book.nouns;

    elements.answerSlots.innerHTML = '';
    userGuess = [];
    answerMap = [];

    const title = book.displayTitle;
    let slotIndex = 0;

    let mask = new Array(title.length).fill(false);
    nounsToHide.forEach(noun => {
        let pos = title.indexOf(noun);
        while (pos !== -1) {
            for (let k = 0; k < noun.length; k++) {
                mask[pos + k] = true;
            }
            pos = title.indexOf(noun, pos + 1);
        }
    });

    for (let i = 0; i < title.length; i++) {
        const char = title[i];

        if (char === ' ' || char === ',' || char === '.' || char === '!' || char === '?') {
            const space = document.createElement('div');
            space.classList.add('space-slot');
            if (char !== ' ') space.textContent = char;
            elements.answerSlots.appendChild(space);
            continue;
        }

        const span = document.createElement('div');
        span.classList.add('slot');

        if (mask[i]) {
            span.dataset.index = slotIndex;
            span.dataset.char = char;
            span.addEventListener('click', () => removeLetter(slotIndex));
            answerMap.push({ char: char, filled: null });
            userGuess.push(null);
            slotIndex++;
        } else {
            span.classList.add('fixed');
            span.textContent = char;
        }

        elements.answerSlots.appendChild(span);
    }

    generatePool(answerMap);
    elements.nextBtn.classList.add('hidden');

    elements.bookCover.style.setProperty('--mask-color', book.maskColor || '255, 255, 255');
    elements.bookCover.classList.remove('revealed');
    if (book.isClean) {
        elements.bookCover.classList.remove('masked');
        elements.bookCover.classList.add('revealed');
    } else {
        elements.bookCover.classList.add('masked');
    }
}

function generatePool(requiredChars) {
    elements.letterPool.innerHTML = '';

    const solutionChars = requiredChars.map(obj => obj.char);

    const distractorsCount = Math.max(10, 20 - solutionChars.length);
    const randomChars = [];
    const koreanSyllables = "가나다라마바사아자차카타파하거너더러머버서어저처커터퍼허호구누두루무부수우주추쿠투푸후기니디리미비시이지치키티피히";

    for (let i = 0; i < distractorsCount; i++) {
        randomChars.push(koreanSyllables.charAt(Math.floor(Math.random() * koreanSyllables.length)));
    }

    const pool = [...solutionChars, ...randomChars];
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    pool.forEach(char => {
        const btn = document.createElement('button');
        btn.classList.add('letter-btn');
        btn.textContent = char;
        btn.addEventListener('click', (e) => selectLetter(char, e.target));
        elements.letterPool.appendChild(btn);
    });
}

function selectLetter(char, btnElement) {
    const emptySlotIndex = userGuess.findIndex(val => val === null);

    if (emptySlotIndex !== -1) {
        userGuess[emptySlotIndex] = char;
        answerMap[emptySlotIndex].filled = char;

        const slots = elements.answerSlots.querySelectorAll('.slot:not(.fixed)');
        const targetSlot = slots[emptySlotIndex];
        targetSlot.textContent = char;
        targetSlot.classList.add('filled');

        btnElement.classList.add('used');
        btnElement.disabled = true;

        targetSlot._btnRef = btnElement;

        checkWin();
    }
}

function removeLetter(slotIndex) {
    const slots = elements.answerSlots.querySelectorAll('.slot:not(.fixed)');
    const targetSlot = slots[slotIndex];

    if (userGuess[slotIndex] !== null) {
        if (targetSlot._btnRef) {
            targetSlot._btnRef.classList.remove('used');
            targetSlot._btnRef.disabled = false;
        }

        userGuess[slotIndex] = null;
        answerMap[slotIndex].filled = null;
        targetSlot.textContent = '';
        targetSlot.classList.remove('filled');
    }
}

function checkWin() {
    if (userGuess.includes(null)) return;

    let correct = true;
    for (let i = 0; i < answerMap.length; i++) {
        if (answerMap[i].char !== answerMap[i].filled) {
            correct = false;
            break;
        }
    }

    if (correct) {
        currentScore += 10;
        elements.score.textContent = currentScore;
        elements.nextBtn.classList.remove('hidden');
        elements.bookCover.classList.add('correct-anim');
        setTimeout(() => elements.bookCover.classList.remove('correct-anim'), 1000);
        elements.bookCover.classList.add('revealed');
    }
}

function showAnswer() {
    elements.bookCover.classList.add('revealed');
    const slots = elements.answerSlots.querySelectorAll('.slot:not(.fixed)');

    answerMap.forEach((item, index) => {
        if (item.char !== item.filled) {
            userGuess[index] = item.char;
            item.filled = item.char;

            const targetSlot = slots[index];
            targetSlot.textContent = item.char;
            targetSlot.classList.add('filled');
            targetSlot.style.color = '#e17055';
        }
    });

    const letterBtns = elements.letterPool.querySelectorAll('.letter-btn');
    letterBtns.forEach(btn => btn.disabled = true);

    elements.nextBtn.classList.remove('hidden');
    elements.giveUpBtn.classList.add('hidden');
}

initGame();
