import app from './firebase-config.js';

import {
    getAuth,
    signInWithEmailAndPassword
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const auth = getAuth(app);

const loginBtn = document.getElementById('loginBtn');

loginBtn.addEventListener('click', () => {

    const email = document.getElementById('email').value;

    const password = document.getElementById('password').value;

    signInWithEmailAndPassword(auth, email, password)

    .then((userCredential) => {

        window.location.href = "dashboard.html";

    })

    .catch((error) => {

        document.getElementById('message').innerText =
        error.message;

    });

});