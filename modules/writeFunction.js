import { formatDate } from './formatDate.js';
import { replace } from './replaceAll.js';
import { fetchFunc } from './fetchFunc.js';
import { host, token } from './api.js';

export function writeFunction() {
    const enteredName = document.querySelector('.add-form-name');
    const enteredComment = document.querySelector('.add-form-text');
    const writeButton = document.querySelector('.add-form-button');
    const addForm = document.querySelector('.add-form');

    const originalBackgroundForm = addForm.style.background;
    const loadingMessage = document.createElement('div');
    loadingMessage.textContent = 'Комментарий добавляется...';
    loadingMessage.style.display = 'none';
    addForm.parentNode.appendChild(loadingMessage);

    let currentDate = new Date();

    if (writeButton.hasAttribute('data-listener-added')) {
        return;
    }

    writeButton.addEventListener('click', () => {
        const name = enteredName.value;
        const comment = enteredComment.value;

        if (!name || !comment) {
            alert('Пожалуйста, заполните все поля');
            return;
        }

        addForm.disabled = true;
        addForm.style.display = 'none';
        addForm.style.background = 'none';
        loadingMessage.style.display = 'block';
        loadingMessage.style.marginTop = '30px';

        const verifiedName = replace(name);
        const verifiedComment = replace(comment);

        const newComment = {
            name: verifiedName,
            date: formatDate(currentDate),
            text: verifiedComment,
            likes: 0,
            isLiked: false,
            forceError: true, // Добавляем forceError: true для тестирования 500-х ошибок
        };

        fetch(`${host}/comments`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(newComment),
        })
            .then((response) => {
                console.log('POST Response status:', response.status);

                if (response.status === 400) {
                    throw new Error('Проблемы в тексте или запросе');
                }
                if (response.status === 500) {
                    throw new Error('Сервер сломался');
                }
                if (!response.ok) {
                    throw new Error('Ошибка сети');
                }
                return response.json();
            })
            .then(() => {
                return fetchFunc(false);
            })
            .then(() => {
                enteredName.value = '';
                enteredComment.value = '';
            })
            .catch((error) => {
                if (error.message === 'Проблемы в тексте или запросе') {
                    alert(
                        'Имя и комментарий должны быть не короче 3 символов.',
                    );
                } else if (error.message === 'Сервер сломался') {
                    alert('Сервер сломался, попробуйте позже.');
                } else {
                    alert(
                        'Кажется, у вас сломался интернет, попробуйте позже.',
                    );
                }

                console.log(error);
            })
            .finally(() => {
                loadingMessage.style.display = 'none';
                addForm.style.background = originalBackgroundForm;
                addForm.style.display = '';
                addForm.disabled = false;
            });
    });

    writeButton.setAttribute('data-listener-added', 'true');
}
