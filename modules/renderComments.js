import { initLikes } from './initLikes.js';
import { formatDate } from './formatDate.js';
import { loginFunc } from './login.js';
import { token, name } from './api.js';
import { writeFunction } from './writeFunction.js';
import { answerClick } from './answer.js';

export function renderComments(comments) {
    const container = document.querySelector('.container');

    let allComments = document.querySelector('.comments');
    if (allComments) {
        allComments.innerHTML = '';
    } else {
        allComments = document.createElement('ul');
        allComments.className = 'comments';
        container.appendChild(allComments);
    }

    const oldAddForm = document.querySelector('.add-form');

    if (oldAddForm) {
        oldAddForm.remove();
    }

    const addFormHtml = `
            <div class="add-form">
                <input
                    type="text"
                    class="add-form-name"
                    placeholder="Введите ваше имя"
                    readonly
                    value="${name}"
                />
                <textarea
                    type="textarea"
                    class="add-form-text"
                    placeholder="Введите ваш коментарий"
                    rows="4"
                ></textarea>
                <div class="add-form-row">
                    <button class="add-form-button">Написать</button>
                </div>
            </div>`;

    comments.forEach((comment, index) => {
        const isLiked = comment.isLiked
            ? 'like-button -active-like'
            : 'like-button';

        const commentElement = document.createElement('li');
        commentElement.className = 'comment';

        commentElement.innerHTML = `
          <div class="comment-header">
            <div class="userName">${comment.author.name}</div>
            <div>${formatDate(comment.date)}</div>
          </div>
          <div class="comment-body">
            <div class="comment-text">
              ${comment.text}
            </div>
          </div>
          <div class="comment-footer">
            <div class="likes">
              <span class="likes-counter">${comment.likes}</span>
              <button class="${isLiked}" data-index="${index}"></button>
            </div>
          </div>
          `;

        allComments.appendChild(commentElement);
    });

    const loginLink = `<p class="login-link">Чтобы добавить комментарий, <span class="loginBtn">авторизуйтесь</span></p>`;

    if (token) {
        container.insertAdjacentHTML('beforeend', addFormHtml);
        initLikes();
        writeFunction();
        answerClick();
    } else {
        container.insertAdjacentHTML('beforeend', loginLink);
        const loginBtn = document.querySelector('.loginBtn');
        const likeStatus = document.querySelectorAll('.like-button');
        for (const likeStat of likeStatus) {
            likeStat.addEventListener('click', () => {
                alert('Сначала авторизуйтесь');
            });
        }

        loginBtn.addEventListener('click', () => {
            loginFunc();
        });
    }
}
