// console.log('success!');

// const mainTitle = document.getElementById('main-title');
// console.log(mainTitle);

// const title = document.querySelector('#main-title');
// console.dir(title);

// console.log(document.body);
// console.log(document.documentElement);

// const introText = document.getElementById('intro');
// console.log('intro');

// const changeBtn = document.querySelector('#change-btn');
// console.dir(changeBtn);

// const mainTitle = document.getElementById('main-title');
// console.log(mainTitle.textContent);

// const day = 12;
// const week = `月曜日`;
// mainTitle.textContent = `今日は${day}日の${week}です。`;

// const introText = document.querySelector('#intro');
// console.log(introText.innerHTML);

// introText.innerHTML = 'ようこそ！<strong>JS</strong>の正解へ！'

// console.log(document.body.textContent);
// console.log(document.body.innerHTML);

// introText.textContent = 'ようこそ！<strong>JS</strong>の正解へ！'

// const mainTitle = document.getElementById('main-title');
// mainTitle.textContent = '天野';

// const introText = document.getElementById('intro');
// introText.innerHTML = '途中で<br>改行がある文章です。';

// const changeBtn = document.getElementById('change-btn');
// changeBtn.innerHTML = '<strong>内容を変更する</strong>';


// let newSize = 50;
// mainTitle.style.fontSize = `${newSize}px`;


// changeBtn.addEventListener('click', () => {
//     mainTitle.style.color = '#ff3366';
//     mainTitle.style.backgroundColor = '#333333'

//     introText.style.letterSpacing = `1em`;
//     introText.style.marginBottom = `50px`;
//     introText.style.fontStyle = `italic`;
// });

const themeTitle = document.getElementById('theme-title');
const themeDesc = document.getElementById('theme-desc');
const btnLight = document.getElementById('btn-light');
const btnDark = document.getElementById('btn-dark');
const btnBlue = document.getElementById('btn-blue');

btnLight.addEventListener('click', () => {
    themeTitle.textContent = '今のテーマ：☀️ ライトモード';
    themeDesc.style.color = '#000000';
    themeTitle.style.color = '#000000';
    document.body.style.backgroundColor = '#ffffff'
});

btnDark.addEventListener('click', () => {
    themeTitle.textContent = '今のテーマ：🌙 ダークモード';
    themeDesc.style.color = '#ffffff';
    themeTitle.style.color = '#ffffff';
    document.body.style.backgroundColor = '#1A1A2E'
});

btnBlue.addEventListener('click', () => {
    themeTitle.textContent = '今のテーマ：ブルーモード';
    themeDesc.style.color = '#e0e3fc';
    themeTitle.style.color = '#e0e3fc';
    document.body.style.backgroundColor = '#0d1854'
});
