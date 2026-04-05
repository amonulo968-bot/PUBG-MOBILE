function toggleTheme() {
    var body = document.body;
    var btn = document.getElementById('theme-btn');
    if (body.classList.contains('light-theme')) {
        body.classList.remove('light-theme');
        btn.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    } else {
        body.classList.add('light-theme');
        btn.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    }
}

if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-theme');
    document.getElementById('theme-btn').textContent = '☀️';
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

window.onscroll = function() {
    var btn = document.getElementById('scrollTop');
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        btn.style.display = 'block';
    } else {
        btn.style.display = 'none';
    }
};
function checkForm(event) {
    event.preventDefault();
    
    var name = document.getElementById('userName').value.trim();
    var email = document.getElementById('userEmail').value.trim();
    var message = document.getElementById('userMessage').value.trim();
    var errorDiv = document.getElementById('errorMsg');
    
    errorDiv.textContent = '';
    
    if (name.length < 2) {
        errorDiv.textContent = 'Имя должно быть минимум 2 символа!';
        return false;
    }
    
    if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
        errorDiv.textContent = 'Введите корректный email (должен содержать @ и точку)!';
        return false;
    }
    
    if (message.length < 10) {
        errorDiv.textContent = 'Сообщение должно быть минимум 10 символов!';
        return false;
    }
    
    alert('Спасибо, ' + name + '! Сообщение отправлено!');
    document.getElementById('contactForm').reset();
    return false;
}