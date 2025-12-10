export const host = 'https://wedev-api.sky.pro/api/v2/natalya-gromova';
export const authHost = 'https://wedev-api.sky.pro/api/user';

export let token = '';

export const updateToken = (newToken) => {
    token = newToken;
};

export let name = '';

export const updateName = (newName) => {
    name = newName;
};

export function login(login, password) {
    return fetch(`${authHost}/login`, {
        method: 'POST',
        body: JSON.stringify({
            login: login,
            password: password,
        }),
    }).then((response) => {
        return response.json().then((data) => {
            // Проверяем, есть ли ошибка в ответе
            if (response.ok) {
                return data;
            } else {
                throw new Error('Неверный логин или пароль');
            }
        });
    });
}

export function registration(login, name, password) {
    return fetch(authHost, {
        method: 'POST',
        body: JSON.stringify({
            login: login,
            name: name,
            password: password,
        }),
    }).then((response) => {
        return response.json();
    });
}
