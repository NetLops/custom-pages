// 自定义光标
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
});

// Matrix 雨效果
const canvas = document.querySelector('.matrix');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = '01ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ';
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0f0';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 33);

// 随机改变主文本
const texts = ['错误！', 'ERROR!', '警告！', 'ALERT!', '崩溃中...', 'HACKED!', '404', '危险！'];
setInterval(() => {
    document.getElementById('mainText').textContent = texts[Math.floor(Math.random() * texts.length)];
}, 2000);

// 随机弹窗
let popupCount = 0;
function createPopup() {
    if (popupCount > 10) return;
    
    const popup = document.createElement('div');
    popup.className = 'popup';
    popup.style.left = Math.random() * (window.innerWidth - 300) + 'px';
    popup.style.top = Math.random() * (window.innerHeight - 200) + 'px';
    
    const messages = [
        '你的电脑已被黑客入侵！',
        '检测到病毒！文件正在被删除...',
        '警告：系统温度过高！',
        '你真的觉得能关掉我吗？',
        '恭喜！你中了大奖（病毒）！',
        '我看见你了...',
        '不要试图关闭这个页面',
        '已经太晚了...'
    ];
    
    popup.innerHTML = `
        <div class="popup-title">⚠️ 系统警告 ⚠️</div>
        <div class="popup-content">${messages[Math.floor(Math.random() * messages.length)]}</div>
        <button class="popup-btn" onclick="this.parentElement.remove(); popupCount--;">确定</button>
    `;
    
    document.body.appendChild(popup);
    popupCount++;
}

setInterval(createPopup, 3000);

// 屏幕抖动
setInterval(() => {
    document.body.style.transform = `translate(${Math.random() * 10 - 5}px, ${Math.random() * 10 - 5}px)`;
    setTimeout(() => {
        document.body.style.transform = 'translate(0, 0)';
    }, 50);
}, 5000);

// 阻止右键和F12
document.addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('keydown', e => {
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
        e.preventDefault();
        alert('别想查看源代码！😈');
    }
});

// 窗口大小变化时重置canvas
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
