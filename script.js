const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// وظيفة لإظهار رسالة في الشات
function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');
    msgDiv.classList.add(sender === 'user' ? 'user-message' : 'ai-message');
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // يخلي الشات ينزل لأخر رسالة
}

// وظيفة الرد التلقائي البسيط (تجربة)
function getAIResponse(userText) {
    // دلوقتي مؤقتًا مجرد مثال
    return "أنا AI: فهمت رسالتك - " + userText;
}

// لما المستخدم يدوس إرسال
sendBtn.addEventListener('click', () => {
    const text = userInput.value.trim();
    if(text === "") return;
    addMessage(text, 'user');
    userInput.value = "";

    // الرد بعد ثانية
    setTimeout(() => {
        const aiText = getAIResponse(text);
        addMessage(aiText, 'ai');
    }, 1000);
});

// إمكانية الضغط Enter لإرسال الرسالة
userInput.addEventListener('keypress', (e) => {
    if(e.key === "Enter") sendBtn.click();
});