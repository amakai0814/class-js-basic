// 13_中間総合演習（後半）
console.log('practice02 ready');

// ==================================================
// 【課題6】今日のランチ抽選（単元6：Mathオブジェクト）
// ==================================================
const lunchResult = document.getElementById('lunch-result');
const lunchBtn = document.getElementById('lunch-btn');

const lunchMenus = ['カレーライス', '醤油ラーメン', 'ハンバーグ定食', 'サーモン丼', 'パスタ'];

lunchBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * lunchMenus.length);
    lunchResult.textContent = lunchMenus[randomIndex];
});


// ==================================================
// 【課題7】連続重複なしのテーマカラー切替（単元6：while文）
// ==================================================
const themeBox = document.getElementById('theme-box');
const themeName = document.getElementById('theme-name');
const themeBtn = document.getElementById('theme-btn');

const themeClasses = ['theme-blue', 'theme-green', 'theme-pink', 'theme-dark'];
const themeLabels = ['オーシャンブルー', 'フォレストグリーン', 'サクラピンク', 'ナイトダーク'];

let lastIndex = -1;

themeBtn.addEventListener('click', () => {
    let newIndex = Math.floor(Math.random() * themeClasses.length);

    while (newIndex === lastIndex) {
        newIndex = Math.floor(Math.random() * themeClasses.length);
    }

    themeBox.classList.remove('theme-blue', 'theme-green', 'theme-pink', 'theme-dark');
    themeBox.classList.add(themeClasses[newIndex]);
    themeName.textContent = `現在のテーマ：${themeLabels[newIndex]}`;

    lastIndex = newIndex;
});



// ==================================================
// 【課題8】二度と当たらない景品ガチャ（単元6：splice）
// ==================================================
const gachaResult = document.getElementById('gacha-result');
const gachaRemaining = document.getElementById('gacha-remaining');
const gachaBtn = document.getElementById('gacha-btn');

const prize = [
    '特賞：ワイヤレスヘッドホン',
    '1等：ギフト券 3,000円分',
    '2等：オリジナルマグカップ',
    '3等：ロゴステッカー'
];

gachaBtn.addEventListener('click', () => {
    if (prize.length > 0) {
        const randomIndex = Math.floor(Math.random() * prize.length);
        const picked = prize.splice(randomIndex, 1)[0];

        gachaResult.textContent = picked;

        if (prize.length > 0) {
            gachaRemaining.textContent = `残りの景品：${prize.length}個`;
        } else {
            gachaRemaining.textContent = 'すべての景品が終了しました';
            gachaBtn.setAttribute('disabled', 'true');
        }
    }
});

// ==================================================
// 【課題9】セール割引シミュレーター（単元7：引数とreturn）
// ==================================================
const discountResult = document.getElementById('discount-result');
const itemABtn = document.getElementById('item-a-btn');
const itemBBtn = document.getElementById('item-b-btn');

const calcDiscountPrice = (price, rate) => {
    return Math.floor(price * (100 - rate) / 100);
};

itemABtn.addEventListener('click', () => {
    const finalPrice = calcDiscountPrice(10000, 20);
    discountResult.textContent = `割引後価格：${finalPrice}円`;
});

itemBBtn.addEventListener('click', () => {
    const finalPrice = calcDiscountPrice(15000, 30);
    discountResult.textContent = `割引後価格：${finalPrice}円`;
});

// ==================================================
// 【課題10】映画チケット料金シミュレーター（単元7：総合）
// ==================================================
const ticketTypeBtns = document.querySelectorAll(".ticket-type-btn");
const lateShowBtn = document.querySelector("#late-show-btn");
const ticketMinus = document.querySelector("#ticket-minus");
const ticketPlus = document.querySelector("#ticket-plus");
const ticketCountText = document.querySelector("#ticket-count");
const ticketTotal = document.querySelector("#ticket-total");

const ticketPrices = [1800, 1500, 1000];

let ticketIndex = 0;
let ticketCount = 1;
let isLateShow = false;

function calcTicketPrice(unitPrice, count, isLateShow) {
    let total = unitPrice * count;

    if (isLateShow) {
        total = Math.floor(total * 0.8);
    }

    return total;
}

function updateTicketView() {

    for (let i = 0; i < ticketTypeBtns.length; i++) {
        if (i === ticketIndex) {
            ticketTypeBtns[i].classList.add("is-active");
        } else {
            ticketTypeBtns[i].classList.remove("is-active");
        }
    }

    ticketCountText.textContent = ticketCount;

    const total = calcTicketPrice(
        ticketPrices[ticketIndex],
        ticketCount,
        isLateShow
    );

    ticketTotal.textContent = `合計：${total}円`;
}

for (let i = 0; i < ticketTypeBtns.length; i++) {
    ticketTypeBtns[i].addEventListener("click", function () {
        ticketIndex = i;
        updateTicketView();
    });
}

lateShowBtn.addEventListener("click", function () {

    isLateShow = !isLateShow;
    lateShowBtn.classList.toggle("is-on");

    if (isLateShow) {
        lateShowBtn.textContent = "レイトショー割引（20%OFF）：ON";
    } else {
        lateShowBtn.textContent = "レイトショー割引（20%OFF）：OFF";
    }

    updateTicketView();
});

ticketPlus.addEventListener("click", function () {
    if (ticketCount < 6) {
        ticketCount++;
    }

    updateTicketView();
});

ticketMinus.addEventListener("click", function () {
    if (ticketCount > 1) {
        ticketCount--;
    }

    updateTicketView();
});

updateTicketView();
