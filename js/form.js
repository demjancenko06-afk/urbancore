// form.js - Валідація та обробка всіх форм на сайті

document.addEventListener('DOMContentLoaded', function() {
    // Обробка форми на головній сторінці
    const mainForm = document.getElementById('tenderForm');
    if (mainForm) {
        setupFormHandler(mainForm);
    }
    
    // Обробка форми на сторінці контактів
    const contactForm = document.getElementById('tender-contact-form');
    if (contactForm) {
        setupFormHandler(contactForm);
    }
    
    // File upload status update
    const fileInputs = document.querySelectorAll('.file-upload__input');
    fileInputs.forEach(input => {
        input.addEventListener('change', function(e) {
            const statusSpan = this.closest('.file-upload').querySelector('.file-upload__status');
            const files = Array.from(this.files);
            
            if (files.length === 0) {
                statusSpan.textContent = 'Файли не обрано (до 50 МБ)';
                return;
            }
            
            // Check file size (max 50MB per file)
            let totalSize = 0;
            let validFiles = true;
            
            for (let file of files) {
                if (file.size > 50 * 1024 * 1024) {
                    validFiles = false;
                    break;
                }
                totalSize += file.size;
            }
            
            if (!validFiles) {
                statusSpan.textContent = 'Помилка: один з файлів перевищує 50 МБ';
                statusSpan.style.color = '#dc3545';
                this.value = '';
                return;
            }
            
            statusSpan.style.color = '#28a745';
            statusSpan.textContent = `Обрано файлів: ${files.length} (${(totalSize / 1024 / 1024).toFixed(2)} МБ)`;
        });
    });
});

function setupFormHandler(form) {
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Збір даних з форми
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Валідація обов'язкових полів
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                showFieldError(field, 'Це поле обов\'язкове');
            } else {
                clearFieldError(field);
            }
        });
        
        // Валідація email
        const emailField = form.querySelector('input[type="email"]');
        if (emailField && emailField.value.trim()) {
            if (!isValidEmail(emailField.value)) {
                isValid = false;
                showFieldError(emailField, 'Введіть коректний email');
            }
        }
        
        if (!isValid) {
            showMessage('Будь ласка, заповніть всі обов\'язкові поля коректно', 'error', form);
            return;
        }
        
        // Імітація відправки
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Відправляється...';
        submitBtn.disabled = true;
        
        // Тут має бути реальний fetch-запит до вашого бекенду
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        showMessage('Дякуємо! Вашу документацію отримано. Наш тендерний відділ зв\'яжеться з вами протягом 3 робочих днів.', 'success', form);
        form.reset();
        
        // Скидання status файлів
        const fileStatus = form.querySelector('.file-upload__status');
        if (fileStatus) {
            fileStatus.textContent = 'Файли не обрано (до 50 МБ)';
            fileStatus.style.color = '';
        }
        
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/.test(email);
}

function showFieldError(field, message) {
    field.style.borderBottomColor = '#dc3545';
    let errorSpan = field.parentElement.querySelector('.field-error');
    if (!errorSpan) {
        errorSpan = document.createElement('span');
        errorSpan.className = 'field-error';
        errorSpan.style.cssText = 'color: #dc3545; font-size: 0.75rem; position: absolute; bottom: -20px; left: 0;';
        field.parentElement.style.position = 'relative';
        field.parentElement.appendChild(errorSpan);
    }
    errorSpan.textContent = message;
}

function clearFieldError(field) {
    field.style.borderBottomColor = '';
    const errorSpan = field.parentElement.querySelector('.field-error');
    if (errorSpan) {
        errorSpan.remove();
    }
}

function showMessage(text, type, form) {
    let msgDiv = form.querySelector('.form-message');
    if (!msgDiv) {
        msgDiv = document.createElement('div');
        msgDiv.className = 'form-message';
        form.insertBefore(msgDiv, form.firstChild);
    }
    
    msgDiv.textContent = text;
    msgDiv.style.cssText = `
        padding: 15px;
        margin-bottom: 20px;
        border-radius: 8px;
        background: ${type === 'success' ? '#d4edda' : '#f8d7da'};
        color: ${type === 'success' ? '#155724' : '#721c24'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'};
        font-weight: 500;
    `;
    
    // Плавний скрол до повідомлення
    msgDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => msgDiv.remove(), 8000);
}