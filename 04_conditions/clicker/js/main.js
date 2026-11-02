const MAX_HP = 100;
const DAMAGE = 25;
let currentHp = MAX_HP;
const BEFORE_IMG = 'https://picsum.photos/id/1025/400/250';
const AFTER_IMG = 'https://picsum.photos/id/1062/400/250';
const attackBtn = document.getElementById('attack-btn');
const hpDisplay = document.getElementById('hp-display');
const BattleMessage = document.getElementById('battle-message');
const enemyImg = document.getElementById('enemy-img');

attackBtn.addEventListener('click', () => {
    currentHp -= DAMAGE;

    if (currentHp < 0) {
        currentHp = 0
    }

    hpDisplay.textContent = `HP:${currentHp}/${MAX_HP}`;

    if (currentHp === 100) {
        BattleMessage.textContent = '「こうげき」ボタンを押してダメージを与えよう！';
    } else if (currentHp === 75) {
        BattleMessage.textContent = '効果的なダメージを与えた！';
    } else if (currentHp === 50) {
        BattleMessage.textContent = '相手はふらふらだ！あと少し！';
        hpDisplay.style = '#e67e22';
    } else if (currentHp === 25) {
        BattleMessage.textContent = '相手はふらふらだ！あと少し！';
    } else {
        BattleMessage.textContent = ' モンスターをたおした！ゲームクリア！';
        enemyImg.src = AFTER_IMG;
        attackBtn.disabled = true;
        hpDisplay.style = '#e74c3c';
    }
});

const resetBtn = document.getElementById('reset-btn');

resetBtn.addEventListener('click', () => {

    currentHp = MAX_HP;
    hpDisplay.textContent = `HP:${currentHp}/${MAX_HP}`;
    enemyImg.src = BEFORE_IMG;
    attackBtn.disabled = false;
    BattleMessage.textContent = '「こうげき」ボタンを押してダメージを与えよう！';

});
