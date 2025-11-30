import { renderComments } from './renderComments.js';
import { updateComments } from './comments.js';

export const fetchFunc = (showLoading = true) => {
    if (showLoading) {
        const comments = document.querySelector('.comments');
        comments.textContent =
            'Пожалуйста, подождите, комментарии загружаются...';
    }

    return fetch('https://wedev-api.sky.pro/api/v1/natalya-gromova/comments')
        .then((response) => {
            if (response.status === 400) {
                throw new Error(
                    'Проблемы с комментарием или обработкой запроса',
                );
            }

            if (response.status === 500) {
                throw new Error('Сервер сломался');
            }

            return response.json();
        })
        .then((data) => {
            updateComments(data.comments);
            renderComments(data.comments);
        })
        .catch((error) => {
            console.log('Ошибка:', error);
        });
};
