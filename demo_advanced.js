// ==================== 擴展的花語資料庫 (30+ 種花卉) ====================
const flowersDatabase = [
    { name: '玫瑰', icon: '🌹', meaning: '愛情、熱情', description: '玫瑰是愛情的象徵，代表著濃烈的情感與深刻的愛意。', keywords: ['玫瑰', '愛情', '熱情'], moodTags: ['happy', 'excited'], score: 0 },
    { name: '向日葵', icon: '🌻', meaning: '忠誠、勇氣', description: '向日葵永遠朝著太陽生長，象徵著忠誠不渝的愛與積極向上的生活態度。', keywords: ['向日葵', '忠誠', '勇氣'], moodTags: ['happy', 'excited'], score: 0 },
    { name: '鬱金香', icon: '🌷', meaning: '優雅、永恆', description: '鬱金香象徵著高雅的愛情與永恆的承諾。', keywords: ['鬱金香', '優雅', '永恆'], moodTags: ['calm', 'happy'], score: 0 },
    { name: '櫻花', icon: '🌸', meaning: '純潔、希望', description: '櫻花短暫而美麗的綻放，象徵著生命的珍貴與純潔的心靈。', keywords: ['櫻花', '純潔', '希望'], moodTags: ['calm', 'grateful'], score: 0 },
    { name: '蓮花', icon: '🪷', meaning: '清淨、智慧', description: '蓮花出淤泥而不染，代表著純潔的心靈與超脫的智慧。', keywords: ['蓮花', '清淨', '智慧'], moodTags: ['calm', 'grateful'], score: 0 },
    { name: '百合', icon: '💐', meaning: '純潔、高雅', description: '百合象徵純潔無瑕的愛情與高貴優雅的氣質。', keywords: ['百合', '純潔', '高雅'], moodTags: ['calm', 'happy'], score: 0 },
    { name: '薰衣草', icon: '💜', meaning: '等待、寧靜', description: '薰衣草帶來平靜與安寧，象徵著溫柔的等待與深深的思念。', keywords: ['薰衣草', '等待', '寧靜'], moodTags: ['calm', 'sad'], score: 0 },
    { name: '茉莉花', icon: '🤍', meaning: '純真、親切', description: '茉莉花清香撲鼻，象徵著純真的友誼與親切的問候。', keywords: ['茉莉花', '純真', '親切'], moodTags: ['happy', 'grateful'], score: 0 },
    { name: '牡丹', icon: '🌺', meaning: '富貴、繁榮', description: '牡丹雍容華貴，象徵著富貴吉祥與繁榮昌盛。', keywords: ['牡丹', '富貴', '繁榮'], moodTags: ['excited', 'happy'], score: 0 },
    { name: '康乃馨', icon: '🩷', meaning: '母愛、感恩', description: '康乃馨代表著溫暖的母愛與深深的感恩之情。', keywords: ['康乃馨', '母愛', '感恩'], moodTags: ['grateful', 'calm'], score: 0 },
    { name: '雛菊', icon: '🌼', meaning: '天真、和平', description: '雛菊小巧可愛，象徵著天真無邪的純真與和平的願望。', keywords: ['雛菊', '天真', '和平'], moodTags: ['happy', 'calm'], score: 0 },
    { name: '梅花', icon: '🌺', meaning: '堅強、高潔', description: '梅花傲雪凌霜，象徵著堅韌不拔的精神與高潔的品格。', keywords: ['梅花', '堅強', '高潔'], moodTags: ['calm', 'grateful'], score: 0 },
    { name: '蘭花', icon: '🌸', meaning: '高雅、神秘', description: '蘭花優雅而神秘，代表著高雅的品味與深邃的內涵。', keywords: ['蘭花', '高雅', '神秘'], moodTags: ['calm'], score: 0 },
    { name: '紫羅蘭', icon: '💜', meaning: '忠誠、謙遜', description: '紫羅蘭象徵著永恆的忠誠與謙遜的美德。', keywords: ['紫羅蘭', '忠誠', '謙遜'], moodTags: ['calm', 'grateful'], score: 0 },
    { name: '水仙', icon: '🌼', meaning: '自戀、重生', description: '水仙花象徵著自我肯定與春天的重生。', keywords: ['水仙', '自戀', '重生'], moodTags: ['excited', 'happy'], score: 0 },
    { name: '紫丁香', icon: '💜', meaning: '初戀、青春', description: '紫丁香代表著青春年華與美好的初戀回憶。', keywords: ['紫丁香', '初戀', '青春'], moodTags: ['happy', 'excited'], score: 0 },
    { name: '桔梗', icon: '💙', meaning: '永恆的愛、誠實', description: '桔梗象徵著永恆不變的愛與真誠的心意。', keywords: ['桔梗', '永恆的愛', '誠實'], moodTags: ['calm', 'grateful'], score: 0 },
    { name: '風信子', icon: '💜', meaning: '喜悅、愛意', description: '風信子散發迷人香氣，代表著內心的喜悅與濃濃的愛意。', keywords: ['風信子', '喜悅', '愛意'], moodTags: ['happy', 'excited'], score: 0 },
    { name: '滿天星', icon: '✨', meaning: '關懷、純潔', description: '滿天星如繁星點點，象徵著深深的關懷與純潔的愛。', keywords: ['滿天星', '關懷', '純潔'], moodTags: ['grateful', 'calm'], score: 0 },
    { name: '繡球花', icon: '💙', meaning: '希望、美滿', description: '繡球花象徵著美好的希望與圓滿的家庭。', keywords: ['繡球花', '希望', '美滿'], moodTags: ['happy', 'grateful'], score: 0 },
    { name: '茶花', icon: '🌺', meaning: '理想的愛、謙遜', description: '茶花優雅含蓄，代表著理想中的愛情與謙遜的態度。', keywords: ['茶花', '理想的愛', '謙遜'], moodTags: ['calm', 'grateful'], score: 0 },
    { name: '杜鵑', icon: '🌸', meaning: '永遠屬於你', description: '杜鵑花象徵著堅定的愛意與永恆的歸屬。', keywords: ['杜鵑', '永遠屬於你'], moodTags: ['happy', 'excited'], score: 0 },
    { name: '菊花', icon: '🌼', meaning: '高潔、長壽', description: '菊花代表著高風亮節與健康長壽的祝願。', keywords: ['菊花', '高潔', '長壽'], moodTags: ['calm', 'grateful'], score: 0 },
    { name: '桃花', icon: '🌸', meaning: '愛情、繁榮', description: '桃花象徵著浪漫的愛情與繁榮的生活。', keywords: ['桃花', '愛情', '繁榮'], moodTags: ['happy', 'excited'], score: 0 },
    { name: '曇花', icon: '🌙', meaning: '瞬間的美麗', description: '曇花一現，提醒我們珍惜當下的每一個美好瞬間。', keywords: ['曇花', '瞬間的美麗'], moodTags: ['calm', 'grateful'], score: 0 },
    { name: '金盞花', icon: '🌼', meaning: '離別、悲傷', description: '金盞花象徵著離別的傷感與深深的思念。', keywords: ['金盞花', '離別', '悲傷'], moodTags: ['sad', 'anxious'], score: 0 },
    { name: '鈴蘭', icon: '🤍', meaning: '幸福歸來', description: '鈴蘭象徵著幸福的回歸與純潔的心靈。', keywords: ['鈴蘭', '幸福歸來'], moodTags: ['happy', 'grateful'], score: 0 },
    { name: '波斯菊', icon: '🌸', meaning: '永遠快樂', description: '波斯菊色彩繽紛，代表著永遠的快樂與活力。', keywords: ['波斯菊', '永遠快樂'], moodTags: ['happy', 'excited'], score: 0 },
    { name: '石竹', icon: '🩷', meaning: '純潔的愛、才能', description: '石竹象徵著純潔無瑕的愛情與出眾的才華。', keywords: ['石竹', '純潔的愛', '才能'], moodTags: ['happy', 'grateful'], score: 0 },
    { name: '金魚草', icon: '🐠', meaning: '活潑、傲慢', description: '金魚草形態獨特，象徵著活潑的性格與自信的態度。', keywords: ['金魚草', '活潑', '傲慢'], moodTags: ['excited', 'angry'], score: 0 }
];

// ==================== 心情量表題目 ====================
const quizQuestions = [
    {
        question: '今天的你感覺能量如何？',
        options: [
            { text: '精力充沛，充滿活力', score: { excited: 2, happy: 1 } },
            { text: '狀態不錯，感覺舒適', score: { calm: 2, happy: 1 } },
            { text: '有些疲憊，需要休息', score: { tired: 2, sad: 1 } },
            { text: '非常疲倦，快要耗盡', score: { tired: 3, anxious: 1 } }
        ]
    },
    {
        question: '面對今天的事情，你的心情是？',
        options: [
            { text: '興奮期待，充滿希望', score: { excited: 2, happy: 2 } },
            { text: '平靜安定，一切都好', score: { calm: 3, grateful: 1 } },
            { text: '有些焦慮或擔心', score: { anxious: 2, sad: 1 } },
            { text: '感到沮喪或難過', score: { sad: 3, anxious: 1 } }
        ]
    },
    {
        question: '如果用天氣形容你的心情？',
        options: [
            { text: '陽光燦爛的晴天', score: { happy: 3, excited: 1 } },
            { text: '舒適宜人的多雲', score: { calm: 3, grateful: 1 } },
            { text: '陰沉沉的陰天', score: { sad: 2, anxious: 1 } },
            { text: '狂風暴雨的雨天', score: { angry: 2, anxious: 2 } }
        ]
    },
    {
        question: '此刻你最想做什麼？',
        options: [
            { text: '和朋友出去玩、聊天', score: { happy: 2, excited: 2 } },
            { text: '一個人靜靜待著', score: { calm: 2, sad: 1 } },
            { text: '做些讓自己開心的事', score: { happy: 2, grateful: 1 } },
            { text: '什麼都不想做', score: { tired: 2, sad: 2 } }
        ]
    },
    {
        question: '最近的睡眠品質如何？',
        options: [
            { text: '睡得很好，精神飽滿', score: { happy: 1, calm: 2 } },
            { text: '還可以，正常水準', score: { calm: 2, happy: 1 } },
            { text: '不太好，常失眠', score: { anxious: 2, tired: 1 } },
            { text: '很差，嚴重睡眠不足', score: { tired: 3, anxious: 2 } }
        ]
    },
    {
        question: '對未來的感覺是？',
        options: [
            { text: '充滿希望，期待滿滿', score: { excited: 2, happy: 2 } },
            { text: '平靜接受，順其自然', score: { calm: 3, grateful: 1 } },
            { text: '有些不確定或擔憂', score: { anxious: 2, sad: 1 } },
            { text: '感到迷茫或沒有方向', score: { sad: 2, anxious: 2 } }
        ]
    },
    {
        question: '今天有讓你感恩的事嗎？',
        options: [
            { text: '有很多值得感恩的', score: { grateful: 3, happy: 2 } },
            { text: '有一些小確幸', score: { grateful: 2, calm: 1 } },
            { text: '沒什麼特別的', score: { calm: 1, sad: 1 } },
            { text: '似乎沒有', score: { sad: 2, anxious: 1 } }
        ]
    },
    {
        question: '此刻的你需要什麼？',
        options: [
            { text: '需要更多刺激和樂趣', score: { excited: 2, happy: 1 } },
            { text: '需要平靜和放鬆', score: { calm: 3, grateful: 1 } },
            { text: '需要安慰和陪伴', score: { sad: 2, anxious: 1 } },
            { text: '需要發洩情緒', score: { angry: 2, anxious: 2 } }
        ]
    }
];

// ==================== 虛擬商店物品 ====================
const shopItems = {
    backgrounds: [
        { id: 'bg1', name: '櫻花漸層', price: 50, preview: 'linear-gradient(135deg, #FFB6C1 0%, #FFF0F5 100%)', owned: false },
        { id: 'bg2', name: '薰衣草夢境', price: 50, preview: 'linear-gradient(135deg, #E6B8E6 0%, #F0E6FF 100%)', owned: false },
        { id: 'bg3', name: '薄荷清新', price: 50, preview: 'linear-gradient(135deg, #B8E6D5 0%, #E0FFF0 100%)', owned: false },
        { id: 'bg4', name: '日落餘暉', price: 100, preview: 'linear-gradient(135deg, #FF9A56 0%, #FFD3A5 100%)', owned: false },
        { id: 'bg5', name: '海洋之心', price: 100, preview: 'linear-gradient(135deg, #87CEEB 0%, #B0E0E6 100%)', owned: false },
        { id: 'bg6', name: '星空夜語', price: 150, preview: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', owned: false }
    ],
    covers: [
        { id: 'cover1', name: '花園日記', price: 80, preview: '🌸🌼🌻', owned: false },
        { id: 'cover2', name: '夢幻少女', price: 80, preview: '💕✨🦄', owned: false },
        { id: 'cover3', name: '自然森林', price: 100, preview: '🌲🍃🦋', owned: false }
    ],
    stickers: [
        { id: 'sticker1', name: '閃亮星星包', price: 30, preview: '⭐✨💫', owned: false },
        { id: 'sticker2', name: '可愛表情包', price: 30, preview: '😊🥰😍', owned: false },
        { id: 'sticker3', name: '花朵裝飾包', price: 50, preview: '🌸🌺🌼', owned: false },
        { id: 'sticker4', name: '愛心系列包', price: 50, preview: '💕💖💗', owned: false }
    ],
    frames: [
        { id: 'frame1', name: '金色邊框', price: 120, preview: '🟡', owned: false },
        { id: 'frame2', name: '粉紅蝴蝶結', price: 100, preview: '🎀', owned: false },
        { id: 'frame3', name: '皇冠裝飾', price: 150, preview: '👑', owned: false }
    ],
    music: [
        { id: 'music1', name: '鋼琴小品', price: 80, preview: '🎹', owned: false },
        { id: 'music2', name: '大自然之聲', price: 80, preview: '🌿', owned: false },
        { id: 'music3', name: '療癒水晶', price: 100, preview: '💎', owned: false }
    ]
};

// ==================== 成就系統 ====================
const achievements = [
    { id: 'first_diary', name: '初次記錄', description: '完成第一篇日記', icon: '✍️', reward: 20, unlocked: false, progress: 0, target: 1 },
    { id: 'week_streak', name: '連續七天', description: '連續記錄七天日記', icon: '🔥', reward: 100, unlocked: false, progress: 0, target: 7 },
    { id: 'ten_diaries', name: '勤奮作家', description: '累積記錄 10 篇日記', icon: '📚', reward: 50, unlocked: false, progress: 0, target: 10 },
    { id: 'first_share', name: '勇敢分享', description: '第一次公開分享心情', icon: '🌟', reward: 30, unlocked: false, progress: 0, target: 1 },
    { id: 'collector_10', name: '花卉收藏家', description: '收集 10 種不同的花朵', icon: '🌺', reward: 80, unlocked: false, progress: 0, target: 10 },
    { id: 'helpful_friend', name: '溫暖天使', description: '給予他人 20 次留言或心情', icon: '💝', reward: 100, unlocked: false, progress: 0, target: 20 },
    { id: 'quiz_master', name: '自我覺察', description: '完成 5 次心情測驗', icon: '🧠', reward: 50, unlocked: false, progress: 0, target: 5 },
    { id: 'shopaholic', name: '時尚達人', description: '購買 5 件商店物品', icon: '🛍️', reward: 60, unlocked: false, progress: 0, target: 5 },
    { id: 'grateful_heart', name: '感恩之心', description: '記錄 5 篇感恩主題的日記', icon: '🙏', reward: 70, unlocked: false, progress: 0, target: 5 },
    { id: 'night_owl', name: '夜貓子', description: '在深夜 11 點後記錄日記', icon: '🌙', reward: 40, unlocked: false, progress: 0, target: 1 },
    { id: 'early_bird', name: '早起鳥兒', description: '在早上 6 點前記錄日記', icon: '🌅', reward: 40, unlocked: false, progress: 0, target: 1 },
    { id: 'mood_explorer', name: '情緒探索者', description: '體驗所有 8 種心情類型', icon: '🎭', reward: 120, unlocked: false, progress: 0, target: 8 },
    { id: 'social_butterfly', name: '社交達人', description: '在廣場發布 10 篇貼文', icon: '🦋', reward: 90, unlocked: false, progress: 0, target: 10 },
    { id: 'long_diary', name: '長篇作家', description: '寫一篇超過 500 字的日記', icon: '📝', reward: 60, unlocked: false, progress: 0, target: 1 },
    { id: 'master_collector', name: '花語大師', description: '收集所有 30 種花朵', icon: '🏆', reward: 200, unlocked: false, progress: 0, target: 30 }
];

// ==================== 全域變數 ====================
let currentPage = 'home';
let userPoints = parseInt(localStorage.getItem('userPoints')) || 0;
let diaryEntries = JSON.parse(localStorage.getItem('diaryEntries')) || [];
let publicPosts = JSON.parse(localStorage.getItem('publicPosts')) || [];
let userAchievements = JSON.parse(localStorage.getItem('userAchievements')) || achievements;
let ownedItems = JSON.parse(localStorage.getItem('ownedItems')) || { backgrounds: [], covers: [], stickers: [], frames: [], music: [] };
let collectedFlowers = JSON.parse(localStorage.getItem('collectedFlowers')) || [];
let selectedFlower = null;
let currentQuizAnswers = [];
let currentQuestionIndex = 0;

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initPetals();
    updatePointsDisplay();
    updateStats();
    initFlowersGallery();
    initFlowerPicker();
    initDiary();
    initQuiz();
    initPlaza();
    initShop();
    initAchievements();
    initTabs();
    initSearch();
});

// ==================== 導航功能 ====================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            navigateToPage(page);
        });
    });
}

function navigateToPage(page) {
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    document.getElementById(page).classList.add('active');
    const targetLink = document.querySelector(`[data-page="${page}"]`);
    if (targetLink) targetLink.classList.add('active');
    
    currentPage = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== 花瓣動畫 ====================
function initPetals() {
    const container = document.getElementById('petalsContainer');
    const petalCount = 15;
    
    for (let i = 0; i < petalCount; i++) {
        createPetal(container);
    }
    
    setInterval(() => {
        if (container.children.length < petalCount) {
            createPetal(container);
        }
    }, 3000);
}

function createPetal(container) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    const colors = ['#FFB6C1', '#E6B8E6', '#B8E6D5', '#FFD700'];
    petal.style.left = Math.random() * 100 + '%';
    petal.style.background = colors[Math.floor(Math.random() * colors.length)];
    petal.style.animationDuration = (Math.random() * 10 + 10) + 's';
    petal.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(petal);
    setTimeout(() => petal.remove(), (Math.random() * 10 + 15) * 1000);
}

// ==================== 積分與統計 ====================
function updatePointsDisplay() {
    document.getElementById('pointsValue').textContent = userPoints;
    const shopPointsEl = document.getElementById('shopPoints');
    if (shopPointsEl) shopPointsEl.textContent = userPoints;
}

function addPoints(amount, reason) {
    userPoints += amount;
    localStorage.setItem('userPoints', userPoints);
    updatePointsDisplay();
    showNotification(`獲得 ${amount} 花朵點數！${reason}`, 'success');
}

function updateStats() {
    document.getElementById('totalDiaries').textContent = diaryEntries.length;
    document.getElementById('collectedFlowers').textContent = collectedFlowers.length;
    const unlockedAchievements = userAchievements.filter(a => a.unlocked).length;
    document.getElementById('totalAchievements').textContent = unlockedAchievements;
}

// ==================== 花語圖鑑 ====================
function initFlowersGallery() {
    renderFlowersGallery(flowersDatabase);
}

function renderFlowersGallery(flowers) {
    const grid = document.getElementById('flowersGrid');
    grid.innerHTML = '';
    flowers.forEach(flower => {
        const card = document.createElement('div');
        card.className = 'flower-card';
        card.innerHTML = `
            <div class="flower-card-icon">${flower.icon}</div>
            <h3 class="flower-card-name">${flower.name}</h3>
            <p class="flower-card-meaning">${flower.meaning}</p>
            <p class="flower-card-description">${flower.description}</p>
        `;
        card.addEventListener('click', () => {
            showNotification(`${flower.icon} ${flower.name}：${flower.meaning}`, 'info');
        });
        grid.appendChild(card);
    });
}

function initSearch() {
    const searchInput = document.getElementById('flowerSearch');
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        const filtered = query === '' ? flowersDatabase : 
            flowersDatabase.filter(flower => 
                flower.keywords.some(keyword => keyword.toLowerCase().includes(query))
            );
        renderFlowersGallery(filtered);
    });
}

// ==================== 心情量表 ====================
function initQuiz() {
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= quizQuestions.length) {
        showQuizResult();
        return;
    }
    
    const question = quizQuestions[currentQuestionIndex];
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = quizQuestions.length;
    
    const progress = ((currentQuestionIndex) / quizQuestions.length) * 100;
    document.getElementById('quizProgress').style.width = progress + '%';
    
    const optionsContainer = document.getElementById('quizOptions');
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'quiz-option';
        optionDiv.textContent = option.text;
        optionDiv.addEventListener('click', () => selectQuizOption(index));
        optionsContainer.appendChild(optionDiv);
    });
    
    document.getElementById('prevBtn').style.display = currentQuestionIndex > 0 ? 'block' : 'none';
}

function selectQuizOption(index) {
    document.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
    document.querySelectorAll('.quiz-option')[index].classList.add('selected');
    currentQuizAnswers[currentQuestionIndex] = index;
}

function nextQuestion() {
    if (currentQuizAnswers[currentQuestionIndex] === undefined) {
        showNotification('請選擇一個選項', 'error');
        return;
    }
    currentQuestionIndex++;
    loadQuestion();
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
        if (currentQuizAnswers[currentQuestionIndex] !== undefined) {
            document.querySelectorAll('.quiz-option')[currentQuizAnswers[currentQuestionIndex]].classList.add('selected');
        }
    }
}

function showQuizResult() {
    // 計算心情分數
    const moodScores = { happy: 0, calm: 0, excited: 0, sad: 0, anxious: 0, grateful: 0, angry: 0, tired: 0 };
    currentQuizAnswers.forEach((answerIndex, questionIndex) => {
        const question = quizQuestions[questionIndex];
        const scores = question.options[answerIndex].score;
        Object.keys(scores).forEach(mood => {
            moodScores[mood] = (moodScores[mood] || 0) + scores[mood];
        });
    });
    
    // 找出最高分的心情
    const topMood = Object.keys(moodScores).reduce((a, b) => moodScores[a] > moodScores[b] ? a : b);
    
    // 為每種花朵計算匹配分數
    flowersDatabase.forEach(flower => {
        flower.score = 0;
        flower.moodTags.forEach(tag => {
            if (moodScores[tag]) {
                flower.score += moodScores[tag];
            }
        });
    });
    
    // 按分數排序並選擇最匹配的花朵
    const sortedFlowers = [...flowersDatabase].sort((a, b) => b.score - a.score);
    const recommendedFlower = sortedFlowers[0];
    
    // 顯示結果
    document.querySelector('.quiz-question-card').style.display = 'none';
    document.getElementById('quizResult').style.display = 'block';
    document.getElementById('resultFlowerIcon').textContent = recommendedFlower.icon;
    document.getElementById('resultFlowerName').textContent = recommendedFlower.name;
    document.getElementById('resultMeaning').textContent = recommendedFlower.meaning;
    
    const moodDescriptions = {
        happy: '你現在的心情很愉悅，對生活充滿正能量。',
        calm: '你的內心很平靜，處於一個和諧安定的狀態。',
        excited: '你充滿活力和熱情，對未來充滿期待。',
        sad: '你可能正經歷一些低落的情緒，需要好好照顧自己。',
        anxious: '你可能感到一些壓力和焦慮，記得適時放鬆。',
        grateful: '你擁有一顆感恩的心，懂得珍惜當下的美好。',
        angry: '你可能正經歷一些不愉快的事，給自己一些空間冷靜。',
        tired: '你似乎有些疲憊，記得給自己足夠的休息時間。'
    };
    
    document.getElementById('resultDescription').textContent = moodDescriptions[topMood] + ' ' + recommendedFlower.description;
    
    // 儲存推薦的花朵供日記使用
    selectedFlower = recommendedFlower;
    
    // 添加到收集
    if (!collectedFlowers.includes(recommendedFlower.name)) {
        collectedFlowers.push(recommendedFlower.name);
        localStorage.setItem('collectedFlowers', JSON.stringify(collectedFlowers));
        updateStats();
    }
    
    // 完成測驗獎勵
    addPoints(10, '完成心情測驗');
    checkAchievement('quiz_master');
}

function restartQuiz() {
    currentQuestionIndex = 0;
    currentQuizAnswers = [];
    document.querySelector('.quiz-question-card').style.display = 'block';
    document.getElementById('quizResult').style.display = 'none';
    loadQuestion();
}

function saveMoodResult() {
    if (selectedFlower) {
        navigateToPage('diary');
        // 自動填充花朵選擇
        setTimeout(() => {
            const flowerOptions = document.querySelectorAll('.flower-option');
            flowerOptions.forEach(opt => {
                if (opt.textContent === selectedFlower.icon) {
                    opt.click();
                }
            });
        }, 300);
    }
}

// ==================== 花朵選擇器 ====================
function initFlowerPicker() {
    const picker = document.getElementById('flowerPicker');
    flowersDatabase.slice(0, 12).forEach(flower => {
        const option = document.createElement('div');
        option.className = 'flower-option';
        option.innerHTML = flower.icon;
        option.dataset.flower = flower.name;
        option.addEventListener('click', function() {
            document.querySelectorAll('.flower-option').forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            selectedFlower = flower;
        });
        picker.appendChild(option);
    });
}

// ==================== 日記功能 ====================
function initDiary() {
    loadDiaryEntries();
}

function saveDiary() {
    const mood = document.getElementById('moodSelector').value;
    const title = document.getElementById('diaryTitle').value.trim();
    const content = document.getElementById('diaryContent').value.trim();
    const isPublic = document.getElementById('isPublic').checked;
    
    if (!mood) {
        showNotification('請選擇今天的心情！', 'error');
        return;
    }
    if (!title) {
        showNotification('請輸入日記標題！', 'error');
        return;
    }
    if (!content) {
        showNotification('請寫下你的心情故事！', 'error');
        return;
    }
    if (!selectedFlower) {
        showNotification('請選擇一朵代表心情的花！', 'error');
        return;
    }
    
    const entry = {
        id: Date.now(),
        mood: mood,
        title: title,
        content: content,
        flower: selectedFlower,
        isPublic: isPublic,
        date: new Date().toLocaleString('zh-TW'),
        timestamp: Date.now()
    };
    
    diaryEntries.unshift(entry);
    localStorage.setItem('diaryEntries', JSON.stringify(diaryEntries));
    
    // 如果是公開的，也添加到廣場
    if (isPublic) {
        const publicPost = {
            ...entry,
            author: '花語使用者',
            avatar: selectedFlower.icon,
            comments: [],
            reactions: { happy: 0, support: 0, hug: 0 }
        };
        publicPosts.unshift(publicPost);
        localStorage.setItem('publicPosts', JSON.stringify(publicPosts));
        checkAchievement('first_share');
        checkAchievement('social_butterfly');
    }
    
    // 添加到收集
    if (!collectedFlowers.includes(selectedFlower.name)) {
        collectedFlowers.push(selectedFlower.name);
        localStorage.setItem('collectedFlowers', JSON.stringify(collectedFlowers));
    }
    
    addPoints(5, '記錄心情日記');
    checkAchievement('first_diary');
    checkAchievement('ten_diaries');
    
    // 檢查字數成就
    if (content.length > 500) {
        checkAchievement('long_diary');
    }
    
    // 檢查感恩主題
    if (mood === 'grateful') {
        checkAchievement('grateful_heart');
    }
    
    // 檢查時間成就
    const hour = new Date().getHours();
    if (hour >= 23 || hour < 6) {
        checkAchievement('night_owl');
    } else if (hour < 6) {
        checkAchievement('early_bird');
    }
    
    showNotification('✨ 日記已成功儲存！', 'success');
    clearDiary();
    loadDiaryEntries();
    updateStats();
}

function clearDiary() {
    document.getElementById('moodSelector').value = '';
    document.getElementById('diaryTitle').value = '';
    document.getElementById('diaryContent').value = '';
    document.getElementById('isPublic').checked = false;
    document.querySelectorAll('.flower-option').forEach(opt => opt.classList.remove('selected'));
    selectedFlower = null;
}

function loadDiaryEntries(filter = 'all') {
    const container = document.getElementById('diaryEntries');
    
    let filteredEntries = diaryEntries;
    if (filter === 'private') {
        filteredEntries = diaryEntries.filter(e => !e.isPublic);
    } else if (filter === 'public') {
        filteredEntries = diaryEntries.filter(e => e.isPublic);
    }
    
    if (filteredEntries.length === 0) {
        container.innerHTML = '<p class="empty-state">還沒有日記，開始記錄你的第一篇吧！</p>';
        return;
    }
    
    container.innerHTML = '';
    filteredEntries.forEach(entry => {
        const entryElement = document.createElement('div');
        entryElement.className = 'diary-entry';
        entryElement.innerHTML = `
            <div class="diary-entry-header">
                <h4 class="diary-entry-title">${entry.title}</h4>
                <span class="diary-entry-mood">${getMoodEmoji(entry.mood)}</span>
            </div>
            <div class="diary-entry-flower">${entry.flower.icon} ${entry.flower.name}</div>
            <p class="diary-entry-content">${entry.content.substring(0, 100)}${entry.content.length > 100 ? '...' : ''}</p>
            <p class="diary-entry-date">${entry.date}</p>
            ${entry.isPublic ? '<span class="diary-entry-badge">📢 已公開</span>' : ''}
            <div class="diary-entry-actions">
                <button class="btn-small btn-delete" onclick="deleteDiary(${entry.id})">刪除</button>
            </div>
        `;
        container.appendChild(entryElement);
    });
}

function getMoodEmoji(mood) {
    const moodMap = {
        happy: '😊', calm: '😌', excited: '🤩', sad: '😢',
        anxious: '😰', grateful: '🙏', angry: '😠', tired: '😴'
    };
    return moodMap[mood] || '😊';
}

function deleteDiary(id) {
    if (confirm('確定要刪除這篇日記嗎？')) {
        diaryEntries = diaryEntries.filter(entry => entry.id !== id);
        localStorage.setItem('diaryEntries', JSON.stringify(diaryEntries));
        
        // 同時從公開貼文中刪除
        publicPosts = publicPosts.filter(post => post.id !== id);
        localStorage.setItem('publicPosts', JSON.stringify(publicPosts));
        
        showNotification('日記已刪除', 'success');
        loadDiaryEntries();
        updateStats();
    }
}

// ==================== 心情廣場 ====================
function initPlaza() {
    loadPlazaPosts();
    
    // 篩選按鈕
    document.querySelectorAll('.plaza-filters .filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.plaza-filters .filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const mood = this.dataset.mood;
            loadPlazaPosts(mood);
        });
    });
}

function loadPlazaPosts(filterMood = 'all') {
    const grid = document.getElementById('plazaGrid');
    
    let filteredPosts = publicPosts;
    if (filterMood !== 'all') {
        filteredPosts = publicPosts.filter(post => post.mood === filterMood);
    }
    
    if (filteredPosts.length === 0) {
        grid.innerHTML = '<p class="empty-state">還沒有公開貼文，成為第一個分享的人吧！</p>';
        return;
    }
    
    grid.innerHTML = '';
    filteredPosts.forEach(post => {
        const postCard = createPostCard(post);
        grid.appendChild(postCard);
    });
}

function createPostCard(post) {
    const card = document.createElement('div');
    card.className = 'plaza-post';
    card.innerHTML = `
        <div class="post-header">
            <div class="post-author">
                <div class="author-avatar">${post.avatar}</div>
                <span class="author-name">${post.author}</span>
            </div>
            <span class="post-mood">${getMoodEmoji(post.mood)}</span>
        </div>
        <div class="post-content">
            <h4 class="post-title">${post.title}</h4>
            <p class="post-text">${post.content.substring(0, 150)}${post.content.length > 150 ? '...' : ''}</p>
        </div>
        <div class="post-footer">
            <div class="post-reactions">
                <button class="reaction-btn" onclick="reactToPost(${post.id}, 'happy')" title="開心">😊 ${post.reactions.happy || 0}</button>
                <button class="reaction-btn" onclick="reactToPost(${post.id}, 'support')" title="支持">💪 ${post.reactions.support || 0}</button>
                <button class="reaction-btn" onclick="reactToPost(${post.id}, 'hug')" title="抱抱">🤗 ${post.reactions.hug || 0}</button>
                <button class="reaction-btn" onclick="viewPostDetail(${post.id})" title="留言">💬 ${(post.comments || []).length}</button>
            </div>
            <span class="post-time">${getTimeAgo(post.timestamp)}</span>
        </div>
    `;
    return card;
}

function reactToPost(postId, reactionType) {
    const post = publicPosts.find(p => p.id === postId);
    if (post) {
        post.reactions[reactionType] = (post.reactions[reactionType] || 0) + 1;
        localStorage.setItem('publicPosts', JSON.stringify(publicPosts));
        loadPlazaPosts();
        addPoints(1, '給予心情反應');
        checkAchievement('helpful_friend');
        showNotification('已送出心情反應！', 'success');
    }
}

function viewPostDetail(postId) {
    const post = publicPosts.find(p => p.id === postId);
    if (!post) return;
    
    const modal = document.getElementById('postModal');
    const content = document.getElementById('postDetailContent');
    
    content.innerHTML = `
        <div class="post-detail-header">
            <div class="post-author">
                <div class="author-avatar">${post.avatar}</div>
                <span class="author-name">${post.author}</span>
            </div>
            <span class="post-mood">${getMoodEmoji(post.mood)}</span>
        </div>
        <h3 class="post-title">${post.title}</h3>
        <p class="post-text">${post.content}</p>
        <div class="post-footer">
            <div class="post-reactions">
                <button class="reaction-btn" onclick="reactToPost(${post.id}, 'happy')">😊 ${post.reactions.happy || 0}</button>
                <button class="reaction-btn" onclick="reactToPost(${post.id}, 'support')">💪 ${post.reactions.support || 0}</button>
                <button class="reaction-btn" onclick="reactToPost(${post.id}, 'hug')">🤗 ${post.reactions.hug || 0}</button>
            </div>
        </div>
        <div class="comments-section">
            <h4>留言 (${(post.comments || []).length})</h4>
            <div class="comment-form">
                <textarea class="comment-input" id="commentInput" placeholder="寫下你的鼓勵與支持..."></textarea>
                <button class="btn-primary comment-btn" onclick="addComment(${post.id})">送出留言</button>
            </div>
            <div class="comment-list" id="commentList">
                ${(post.comments || []).map(comment => `
                    <div class="comment">
                        <div class="comment-author">
                            <div class="comment-avatar">🌸</div>
                            <span class="comment-name">${comment.author}</span>
                        </div>
                        <p class="comment-text">${comment.text}</p>
                        <span class="comment-time">${getTimeAgo(comment.timestamp)}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    
    modal.classList.add('show');
    modal.style.display = 'flex';
}

function closePostModal() {
    const modal = document.getElementById('postModal');
    modal.classList.remove('show');
    modal.style.display = 'none';
}

function addComment(postId) {
    const commentText = document.getElementById('commentInput').value.trim();
    if (!commentText) {
        showNotification('請輸入留言內容', 'error');
        return;
    }
    
    const post = publicPosts.find(p => p.id === postId);
    if (post) {
        if (!post.comments) post.comments = [];
        post.comments.push({
            author: '匿名花友',
            text: commentText,
            timestamp: Date.now()
        });
        localStorage.setItem('publicPosts', JSON.stringify(publicPosts));
        addPoints(2, '給予溫暖留言');
        checkAchievement('helpful_friend');
        viewPostDetail(postId);
        showNotification('留言已送出！', 'success');
    }
}

function getTimeAgo(timestamp) {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return '剛剛';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} 分鐘前`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} 小時前`;
    const days = Math.floor(hours / 24);
    return `${days} 天前`;
}

// ==================== 虛擬商店 ====================
function initShop() {
    loadShopItems('backgrounds');
    
    document.querySelectorAll('.shop-tabs .tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.shop-tabs .tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.dataset.category;
            loadShopItems(category);
        });
    });
}

function loadShopItems(category) {
    const grid = document.getElementById('shopGrid');
    const items = shopItems[category];
    
    grid.innerHTML = '';
    items.forEach(item => {
        const isOwned = ownedItems[category].includes(item.id);
        const itemCard = document.createElement('div');
        itemCard.className = 'shop-item';
        itemCard.innerHTML = `
            <div class="item-preview" style="background: ${item.preview}">${typeof item.preview === 'string' && item.preview.includes('�') ? item.preview : ''}</div>
            <h4 class="item-name">${item.name}</h4>
            <p class="item-price">🌼 ${item.price}</p>
            ${isOwned ? 
                '<span class="item-status owned">已擁有</span>' :
                `<button class="item-status buy" onclick="buyItem('${category}', '${item.id}', ${item.price})">購買</button>`
            }
        `;
        grid.appendChild(itemCard);
    });
}

function buyItem(category, itemId, price) {
    if (userPoints < price) {
        showNotification('花朵點數不足！', 'error');
        return;
    }
    
    userPoints -= price;
    localStorage.setItem('userPoints', userPoints);
    ownedItems[category].push(itemId);
    localStorage.setItem('ownedItems', JSON.stringify(ownedItems));
    
    updatePointsDisplay();
    loadShopItems(category);
    checkAchievement('shopaholic');
    showNotification(`成功購買 ${shopItems[category].find(i => i.id === itemId).name}！`, 'success');
}

// ==================== 成就系統 ====================
function initAchievements() {
    renderAchievements();
}

function renderAchievements() {
    const grid = document.getElementById('achievementsGrid');
    const unlocked = userAchievements.filter(a => a.unlocked).length;
    document.getElementById('unlockedCount').textContent = unlocked;
    document.getElementById('totalCount').textContent = userAchievements.length;
    
    grid.innerHTML = '';
    userAchievements.forEach(achievement => {
        const card = document.createElement('div');
        card.className = `achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`;
        card.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <h4 class="achievement-name">${achievement.name}</h4>
            <p class="achievement-description">${achievement.description}</p>
            <span class="achievement-reward">獎勵: ${achievement.reward} 🌼</span>
            ${!achievement.unlocked && achievement.target > 1 ? 
                `<p class="achievement-progress">進度: ${achievement.progress} / ${achievement.target}</p>` : ''}
        `;
        grid.appendChild(card);
    });
}

function checkAchievement(achievementId) {
    const achievement = userAchievements.find(a => a.id === achievementId);
    if (!achievement || achievement.unlocked) return;
    
    achievement.progress++;
    
    if (achievement.progress >= achievement.target) {
        achievement.unlocked = true;
        userPoints += achievement.reward;
        localStorage.setItem('userPoints', userPoints);
        localStorage.setItem('userAchievements', JSON.stringify(userAchievements));
        updatePointsDisplay();
        updateStats();
        renderAchievements();
        showNotification(`🏆 解鎖成就：${achievement.name}！獲得 ${achievement.reward} 花朵點數`, 'success');
    } else {
        localStorage.setItem('userAchievements', JSON.stringify(userAchievements));
    }
}

// ==================== 標籤切換 ====================
function initTabs() {
    document.querySelectorAll('.editor-tabs .tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.dataset.tab;
            document.querySelectorAll('.editor-tabs .tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            document.querySelector(`[data-content="${tab}"]`).classList.add('active');
        });
    });
    
    // 日記篩選
    document.querySelectorAll('.filter-tabs .filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-tabs .filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.dataset.filter;
            loadDiaryEntries(filter);
        });
    });
}

// ==================== 通知系統 ====================
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');
    setTimeout(() => notification.classList.remove('show'), 3000);
}

// ==================== 點擊模態框外部關閉 ====================
window.onclick = function(event) {
    const modal = document.getElementById('postModal');
    if (event.target === modal) {
        closePostModal();
    }
}
