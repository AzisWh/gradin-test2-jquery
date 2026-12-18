$(function () {
  const DEMO_EMAIL = 'test@gmail.com';
  const DEMO_PASSWORD = 'test@gmail.com';

  const $loginTrigger = $('#loginTrigger');
  const $authStatus = $('#authStatus');
  const $modal = $('#loginModal');
  const $form = $('#loginForm');
  const $formError = $('#formError');
  const $email = $('#email');
  const $password = $('#password');

  const clearError = () => {
    $formError.text('').prop('hidden', true);
  };

  const openModal = () => {
    $form[0].reset();
    clearError();
    $modal.addClass('is-open').attr('aria-hidden', 'false');
    $email.trigger('focus');
  };

  const closeModal = () => {
    if (!$modal.hasClass('is-open')) return;
    $modal.removeClass('is-open').attr('aria-hidden', 'true');
    $loginTrigger.trigger('focus');
  };

  $loginTrigger.on('click', openModal);

  $modal.on('click', '[data-modal-close]', closeModal);

  $modal.on('click', function (event) {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  });

  $(document).on('keydown.loginModal', function (event) {
    if (event.key === 'Escape' && $modal.hasClass('is-open')) {
      closeModal();
    }
  });

  $form.on('submit', function (event) {
    event.preventDefault();

    const email = String($email.val()).trim().toLowerCase();
    const password = String($password.val());

    if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      $formError
        .text('Email atau password salah. Gunakan test@gmail.com.')
        .prop('hidden', false);
      return;
    }

    clearError();
    $authStatus.text(`Login berhasil: ${DEMO_EMAIL}`).prop('hidden', false);
    closeModal();
  });
});
