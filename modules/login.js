import { login, updateToken, updateName } from './api.js';
import { renderComments } from './renderComments.js';
import { comments } from './comments.js';

export const loginFunc = () => {
    const container = document.querySelector('.container');

    const loginFormHtml = `<div class="login-form">
                <h1 class="login-form-header">Добро пожаловать!</h1>
                <input
                    type="text"
                    class="login-form-name"
                    placeholder="Введите ваш логин"
                />
                <input
                    type="text"
                    class="login-form-pass"
                    placeholder="Введите ваш пароль"
                />
                <div class="login-form-row">
                    <button class="login-form-button">Войти</button>
                    <button class="login-form-button">Зарегистрироваться</button>
                </div>
            </div>`;

    container.innerHTML = loginFormHtml;

    const loginButton = document.querySelector('.login-form-button');
    const logName = document.querySelector('.login-form-name');
    const logPass = document.querySelector('.login-form-pass');

    loginButton.addEventListener('click', () => {
        login(logName.value, logPass.value)
            .then((data) => {
                container.innerHTML = '';
                updateToken(data.user.token);
                updateName(data.user.name);
                renderComments(comments);
            })
            .catch((error) => {
                console.log('Ошибка:', error);
                alert('Неверный логин или пароль');
            });
    });
};
