document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const alertPlaceholder = document.getElementById('alert-placeholder');

    // تحقق من الحقول
    if (!name || !email || !message) {
        showAlert('يرجى تعبئة جميع الحقول المطلوبة.', 'danger');
        return;
    }

    // تحقق من صيغة البريد الإلكتروني
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showAlert('صيغة البريد الإلكتروني غير صحيحة.', 'danger');
        return;
    }

    // نجاح
    showAlert('تم إرسال رسالتك بنجاح! سنقوم بالرد في أقرب وقت.', 'success');
    this.reset();
});

function showAlert(message, type) {
    const alertPlaceholder = document.getElementById('alert-placeholder');
    alertPlaceholder.innerHTML = `
            <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
}