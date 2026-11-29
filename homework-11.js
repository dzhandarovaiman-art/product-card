const form = document.getElementById('subscribeForm');
const emailInput = document.getElementById('emailInput');
const errorMessage = document.getElementById('errorMessage');

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const emailValue = emailInput.value.trim();

  if (emailValue === '') {
    errorMessage.textContent = 'Поле email не может быть пустым.';
    emailInput.style.borderColor = '#f87171';
    return;
  }

  if (!emailRegex.test(emailValue)) {
    errorMessage.textContent = 'Введите корректный адрес электронной почты.';
    emailInput.style.borderColor = '#f87171';
    return;
  }

  errorMessage.textContent = '';
  emailInput.style.borderColor = '#4b5563';

  console.log({ email: emailValue });

  form.reset();
});

let user = null;

const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalOverlay = document.getElementById('modalOverlay');
const registerModal = document.getElementById('registerModal');
const registerForm = document.getElementById('registerForm');
const registerError = document.getElementById('registerError');

openModalBtn.addEventListener('click', () => {
  registerModal.classList.add('modal-showed');
});

function closeModal() {
  registerModal.classList.remove('modal-showed');
  registerError.textContent = '';
}

closeModalBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const password = registerForm.password.value;
  const confirmPassword = registerForm.confirmPassword.value;

  if (!registerForm.checkValidity()) {
    registerError.textContent = 'Регистрация отклонена: заполните все поля корректно.';
    return;
  }

  if (password !== confirmPassword) {
    registerError.textContent = 'Регистрация отклонена: пароли не совпадают.';
    return;
  }

  user = {
    firstName: registerForm.firstName.value.trim(),
    lastName: registerForm.lastName.value.trim(),
    birthDate: registerForm.birthDate.value,
    login: registerForm.login.value.trim(),
    password: password,
    createdOn: new Date()
  };

  console.log(user);

  registerForm.reset();
  closeModal();
});