function openModal(e, id) {
    e.preventDefault();
    document.getElementById(id).classList.add('show');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('show');
}

document.querySelectorAll('.modal-overlay').forEach(function(overlay) {
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) overlay.classList.remove('show');
    });
});

document.getElementById('togglePwd1')?.addEventListener('click', function() {
    var inp = document.getElementById('password');
    var isHidden = inp.type === 'password';
    inp.type = isHidden ? 'text' : 'password';
    this.textContent = isHidden ? 'HIDE' : 'SHOW';
});

document.getElementById('togglePwd2')?.addEventListener('click', function() {
    var inp = document.getElementById('confirm');
    var isHidden = inp.type === 'password';
    inp.type = isHidden ? 'text' : 'password';
    this.textContent = isHidden ? 'HIDE' : 'SHOW';
});

document.getElementById('siTogglePwd')?.addEventListener('click', function() {
    var inp = document.getElementById('si-password');
    var isHidden = inp.type === 'password';
    inp.type = isHidden ? 'text' : 'password';
    this.textContent = isHidden ? 'HIDE' : 'SHOW';
});

function setError(groupId, show) {
    var grp = document.getElementById(groupId);
    if (grp) grp.classList.toggle('error', show);
}

document.getElementById('fname')?.addEventListener('blur', function() {
    setError('grp-fname', !this.value.trim());
});

document.getElementById('lname')?.addEventListener('blur', function() {
    setError('grp-lname', !this.value.trim());
});

document.getElementById('email')?.addEventListener('blur', function() {
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value);
    setError('grp-email', !ok);
});

document.getElementById('password')?.addEventListener('blur', function() {
    setError('grp-password', this.value.length < 8);
});

document.getElementById('confirm')?.addEventListener('input', function() {
    var pwd = document.getElementById('password').value;
    var w = document.getElementById('pwdWarning');
    if (this.value.length > 0 && this.value !== pwd) {
        w.classList.add('show');
    } else {
        w.classList.remove('show');
    }
});

document.getElementById('confirm')?.addEventListener('blur', function() {
    var pwd = document.getElementById('password').value;
    setError('grp-confirm', this.value !== pwd);
    document.getElementById('pwdWarning').classList.remove('show');
});

document.getElementById('age')?.addEventListener('blur', function() {
    var v = parseInt(this.value);
    setError('grp-age', !v || v < 13 || v > 100);
});

document.getElementById('registerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    var valid = true;

    var fname = document.getElementById('fname').value.trim();
    var lname = document.getElementById('lname').value.trim();
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;
    var confirm = document.getElementById('confirm').value;
    var age = parseInt(document.getElementById('age').value);
    var terms = document.getElementById('terms').checked;

    if (!fname) { setError('grp-fname', true); valid = false; } else setError('grp-fname', false);
    if (!lname) { setError('grp-lname', true); valid = false; } else setError('grp-lname', false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('grp-email', true); valid = false; } else setError('grp-email', false);
    if (password.length < 8) { setError('grp-password', true); valid = false; } else setError('grp-password', false);
    if (confirm !== password) { setError('grp-confirm', true); valid = false; } else setError('grp-confirm', false);
    if (!age || age < 13 || age > 100) { setError('grp-age', true); valid = false; } else setError('grp-age', false);

    var termsErr = document.getElementById('err-terms');
    if (!terms) { termsErr.style.display = 'block'; valid = false; }
    else termsErr.style.display = 'none';

    if (valid) {
        document.getElementById('successOverlay').classList.add('show');
    }
});

function handleSignIn() {
    var email = document.getElementById('si-email').value;
    var password = document.getElementById('si-password').value;
    var valid = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('si-grp-email', true); valid = false; } else setError('si-grp-email', false);
    if (!password.trim()) { setError('si-grp-password', true); valid = false; } else setError('si-grp-password', false);

    if (valid) {
        alert('Sign In requires backend integration.');
    }
}
