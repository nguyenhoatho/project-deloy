// Bộ sưu tập lời chúc theo thời gian trong ngày
const greetings = {
    morning: [
        "🌅 Chào buổi sáng! Hôm nay là một ngày tuyệt vời để bắt đầu những ước mơ mới!",
        "☀️ Chúc Tiên một buổi sáng tươi sáng đầy năng lượng và hạnh phúc!",
        "🌻 Mỗi buổi sáng là một cơ hội mới, chúc bạn có một ngày tuyệt vời!",
        "🌅 Mặt trời vừa mọc, chúc bạn một ngày đầy màu sắc và niềm vui!",
        "✨ Sáng sớm là lúc tốt nhất để bắt đầu lại, chúc bạn thành công!",
        "🌞 Một buổi sáng mới, một ngày mới, những cơ hội mới đang chờ đợi!",
    ],
    afternoon: [
        "🌤️ Chào chiều! Hy vọng bạn đang có một ngày tuyệt vời!",
        "☀️ Chiều ngày thật đẹp, chúc Tiên có những khoảnh khắc vui vẻ!",
        "🌻 Giữa ngày, giữa cuộc sống, chúc bạn tìm thấy niềm hạnh phúc!",
        "💛 Chiều nắng ấm áp, chúc bạn cảm thấy bình yên và thoải mái!",
        "🌈 Buổi chiều là thời gian để suy ngẫm, chúc bạn tìm thấy sự cân bằng!",
        "🌞 Mặt trời vẫn chưa lặn, chúc bạn giữ được năng lượng cho phần còn lại của ngày!",
    ],
    evening: [
        "🌅 Chào buổi tối! Hôm nay là một ngày đáng quên lắm phải không?",
        "🌙 Bình minh buổi tối, chúc Tiên có những giây phút thư giãn!",
        "✨ Khi hoàng hôn buông xuống, chúc bạn có những khoảnh khắc yên bình!",
        "💜 Chiều tối này, chúc bạn được nghỉ ngơi và phục hồi năng lượng!",
        "🌆 Những ngôi sao bắt đầu lóe sáng, chúc bạn có những giấc mơ đẹp!",
        "🌟 Buổi tối đến, chúc bạn được yên tĩnh và thư thái!",
    ],
    night: [
        "🌙 Chào đêm khuya! Chúc Tiên ngủ ngon và có những giấc mơ đẹp!",
        "⭐ Đêm đã đến, chúc bạn được nghỉ ngơi tốt nhất!",
        "✨ Những vì sao lấp lánh trên bầu trời, chúc bạn giấc ngủ yên tĩnh!",
        "🌟 Khi màn đêm buông xuống, chúc bạn có những giấc mơ thơm mộng!",
        "💤 Đêm yên tĩnh, chúc bạn được phục hồi năng lượng để ngày mai tuyệt vời!",
        "🌙 Mặt trăng chiếu sáng đêm tối, chúc bạn ngủ ngon và mơ những giấc mơ đẹp!",
    ]
};

// Bộ sưu tập lời chúc thêm - những câu danh ngôn và lời khích lệ
const inspirationalQuotes = [
    "💪 Hãy tin vào chính mình, bạn có khả năng làm được những điều tuyệt vời!",
    "🎯 Mỗi ngày là một cơ hội mới để trở nên phiên bản tốt hơn của chính mình!",
    "🌟 Bạn đáng được hạnh phúc và thành công, hãy đi theo đuổi ước mơ của mình!",
    "💖 Cuộc sống quá ngắn để không được vui vẻ, chúc bạn hạnh phúc mỗi ngày!",
    "🚀 Không có điều gì là không thể, khi bạn có ý chí và quyết tâm!",
    "🌈 Mỗi cơn mưa cũng sẽ qua đi, chúc bạn tìm thấy cầu vồng sau bão!",
    "✨ Bạn là người đặc biệt, bạn xứng đáng được yêu thương và trân trọng!",
    "💝 Hãy yêu thương bản thân mình, vì đó là bước đầu để yêu thương người khác!",
    "🎊 Cuộc sống là một bữa tiệc, hãy tận hưởng từng khoảnh khắc!",
    "⭐ Sáng tạo ra hạnh phúc cho chính mình và những người xung quanh!",
];

// Bộ sưu tập lời chúc riêng biệt cho Tiên
const specialBlessings = [
    "🎁 Tiên ơi, chúc bạn luôn tươi cười và có sức khỏe dồi dào!",
    "💕 Chúc Tiên thành công trong mọi điều bạn làm và hạnh phúc vô tận!",
    "🌺 Tiên là một người tuyệt vời, chúc bạn được nhận lại tình yêu từ những người xung quanh!",
    "🏆 Chúc Tiên đạt được tất cả những mục tiêu và ước mơ của bản thân!",
    "🌸 Chúc Tiên có một cuộc sống đầy màu sắc, hạnh phúc và ý nghĩa!",
    "✨ Tiên là ngôi sao sáng, chúc bạn luôn tỏa sáng và truyền cảm hứng cho người khác!",
    "💎 Bạn quý giá như một viên kim cương, chúc bạn được nhận ra giá trị của chính mình!",
    "🎯 Chúc Tiên có những người bạn tốt và gia đình yêu thương!",
    "🌟 Chúc Tiên luôn tìm thấy niềm vui trong những điều nhỏ nhất!",
    "🦋 Như một con bướm, chúc Tiên bay cao và tìm thấy những cánh đồng hoa đẹp!",
];

// Hàm lấy thời gian hiện tại
function getCurrentTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const day = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    
    return {
        hours,
        minutes,
        day,
        month,
        year,
        formattedTime: `${String(hours).padStart(2, '0')}:${minutes}`,
        formattedDate: `${day}/${month}/${year}`
    };
}

// Hàm xác định thời kỳ của ngày
function getTimeOfDay() {
    const hours = new Date().getHours();
    
    if (hours >= 5 && hours < 12) {
        return 'morning';
    } else if (hours >= 12 && hours < 17) {
        return 'afternoon';
    } else if (hours >= 17 && hours < 21) {
        return 'evening';
    } else {
        return 'night';
    }
}

// Hàm lấy lời chào theo thời gian
function getTimeGreeting() {
    const hours = new Date().getHours();
    
    if (hours >= 5 && hours < 12) {
        return '🌅 Chào buổi sáng, Thuỷ Tiên!';
    } else if (hours >= 12 && hours < 17) {
        return '☀️ Chào chiều, Thuỷ Tiên!';
    } else if (hours >= 17 && hours < 21) {
        return '🌅 Chào buổi tối, Thuỷ Tiên!';
    } else {
        return '🌙 Chào đêm khuya, Thuỷ Tiên!';
    }
}

// Hàm lấy một lời chúc ngẫu nhiên
function getRandomGreeting() {
    const timeOfDay = getTimeOfDay();
    const greetingList = greetings[timeOfDay];
    return greetingList[Math.floor(Math.random() * greetingList.length)];
}

// Hàm lấy lời chúc ngẫu nhiên từ tất cả bộ sưu tập
function getAllRandomGreeting() {
    const allQuotes = [
        ...greetings.morning,
        ...greetings.afternoon,
        ...greetings.evening,
        ...greetings.night,
        ...inspirationalQuotes,
        ...specialBlessings
    ];
    
    return allQuotes[Math.floor(Math.random() * allQuotes.length)];
}

// Hàm cập nhật lời chúc trên trang
function updateGreeting() {
    const timeGreeting = getTimeGreeting();
    const randomQuote = getRandomGreeting();
    const time = getCurrentTime();
    
    document.getElementById('timeGreeting').textContent = timeGreeting;
    document.getElementById('randomQuote').textContent = randomQuote;
    document.getElementById('timeInfo').textContent = `🕐 ${time.formattedTime} - ${time.formattedDate}`;
}

// Hàm gửi lời chúc
function sendGreeting() {
    const messageDisplay = document.getElementById('messageDisplay');
    const quote = document.getElementById('randomQuote').textContent;
    
    messageDisplay.innerHTML = `
        <div style="animation: slideUp 0.5s ease-out;">
            <p style="color: #ff6b6b; font-size: 1.2em; margin-bottom: 10px;">💌 Đã gửi cho Tiên!</p>
            <p style="color: #667eea; font-size: 0.95em;">"${quote}"</p>
        </div>
    `;
    
    // Tạo hiệu ứng pháo hoa
    createConfetti();
    
    // Xóa thông báo sau 5 giây
    setTimeout(() => {
        messageDisplay.innerHTML = '';
    }, 5000);
}

// Hàm lấy lời chúc mới
function getNewGreeting() {
    const newQuote = getRandomGreeting();
    const quoteElement = document.getElementById('randomQuote');
    quoteElement.textContent = newQuote;
    
    // Tạo hiệu ứng animation cho lời chúc mới
    const greetingSection = document.querySelector('.greeting-section');
    greetingSection.style.animation = 'none';
    setTimeout(() => {
        greetingSection.style.animation = 'fadeIn 0.5s ease-out';
    }, 10);
}

// Hàm tạo hiệu ứng pháo hoa
function createConfetti() {
    const confettiPieces = 50;
    
    for (let i = 0; i < confettiPieces; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#a8e6cf'][Math.floor(Math.random() * 4)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.zIndex = '9999';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        
        document.body.appendChild(confetti);
        
        // Tạo animation rơi
        const duration = 2 + Math.random() * 1;
        const xMove = (Math.random() - 0.5) * 200;
        
        confetti.animate([
            { 
                transform: 'translateY(0) translateX(0) rotate(0deg)',
                opacity: 1
            },
            {
                transform: `translateY(${window.innerHeight}px) translateX(${xMove}px) rotate(360deg)`,
                opacity: 0
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        // Xóa phần tử sau animation kết thúc
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// Gọi hàm cập nhật lời chúc khi trang tải
window.addEventListener('load', () => {
    updateGreeting();
    
    // Cập nhật lời chúc mỗi phút
    setInterval(() => {
        const oldHours = new Date().getHours();
        setTimeout(() => {
            if (oldHours !== new Date().getHours()) {
                updateGreeting();
            }
        }, 60000);
    }, 60000);
});

// Bàn phím tắt: Nhấn Space để gửi lời chúc
document.addEventListener('keypress', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        sendGreeting();
    }
});
