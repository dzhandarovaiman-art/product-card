const STORAGE_KEY = 'users_data';
const DATA_URL = './users.json';

const usersContainer = document.getElementById('users-container');
const statusMessage = document.getElementById('status-message');
const getAllBtn = document.getElementById('get-all-btn');
const deleteAllBtn = document.getElementById('delete-all-btn');

function setStatus(text = '', type = '') {
  statusMessage.textContent = text;
  statusMessage.className = 'status-message';
  if (type) {
    statusMessage.classList.add(type);
  }
}

function getUsersFromStorage() {
  const rawData = localStorage.getItem(STORAGE_KEY);
  return rawData ? JSON.parse(rawData) : null;
}

function saveUsersToStorage(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

async function fetchUsersFromServer() {
  setStatus('Данные загружаются...');

  await new Promise((resolve) => setTimeout(resolve, 1500));

  const response = await fetch(DATA_URL);

  if (!response.ok) {
    throw new Error(`HTTP ошибка! Статус: ${response.status}`);
  }

  const data = await response.json();
  return data.users;
}

function renderUsers(users) {
  usersContainer.innerHTML = '';

  if (!users || users.length === 0) {
    setStatus('Список пользователей пуст.', 'info');
    return;
  }

  users.forEach((user) => {
    const card = document.createElement('article');
    card.className = 'user-card';

    card.innerHTML = `
      <div>
        <h3>${user.name} ${user.surname}</h3>
        <p><strong>Возраст:</strong> ${user.age}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        ${user.role ? `<p><strong>Должность:</strong> ${user.role}</p>` : ''}
      </div>
      <button class="btn btn-delete-card" type="button" data-id="${user.id}">
        Удалить карточку
      </button>
    `;

    usersContainer.appendChild(card);
  });
}

function deleteUserById(userId) {
  const currentUsers = getUsersFromStorage() || [];
  const updatedUsers = currentUsers.filter((user) => user.id !== userId);

  saveUsersToStorage(updatedUsers);
  setStatus('');
  renderUsers(updatedUsers);
}

function deleteAllUsers() {
  const currentUsers = getUsersFromStorage() || [];

  if (currentUsers.length === 0) {
    setStatus('Карточки уже удалены.', 'info');
    return;
  }

  saveUsersToStorage([]);
  renderUsers([]);
  setStatus('Все карточки успешно удалены.', 'info');
}

async function handleGetAllUsers() {
  try {
    const currentUsers = getUsersFromStorage() || [];

    setStatus('Проверка данных...');
    const serverUsers = await fetchUsersFromServer();

    if (currentUsers.length === serverUsers.length) {
      setStatus('У вас уже отображены все пользователи.', 'info');
      renderUsers(currentUsers);
      return;
    }

    saveUsersToStorage(serverUsers);
    setStatus('Все пользователи успешно загружены.', 'info');
    renderUsers(serverUsers);
  } catch (error) {
    console.error(error);
    setStatus('Ошибка при загрузке данных', 'error');
  }
}

async function initApp() {
  const storedUsers = getUsersFromStorage();

  if (storedUsers !== null) {
    renderUsers(storedUsers);
    return;
  }

  try {
    const users = await fetchUsersFromServer();
    saveUsersToStorage(users);
    setStatus('');
    renderUsers(users);
  } catch (error) {
    console.error(error);
    setStatus('Ошибка при загрузке данных', 'error');
  }
}

deleteAllBtn.addEventListener('click', deleteAllUsers);
getAllBtn.addEventListener('click', handleGetAllUsers);

usersContainer.addEventListener('click', (event) => {
  const deleteBtn = event.target.closest('.btn-delete-card');
  if (!deleteBtn) return;

  const userId = Number(deleteBtn.dataset.id);
  deleteUserById(userId);
});

initApp();