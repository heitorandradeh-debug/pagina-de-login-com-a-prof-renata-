// Pegando os elementos do HTML
const form = document.getElementById("loginForm");

const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const successMessage = document.getElementById("successMessage");

const togglePassword = document.getElementById("togglePassword");


// Mostrar ou esconder a senha
togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";
        togglePassword.textContent = "🙈";

    } else {

        password.type = "password";
        togglePassword.textContent = "👁";

    }

});


// Validação do formulário
form.addEventListener("submit", function (event) {

    // Impede o formulário de recarregar a página
    event.preventDefault();

    // Limpa mensagens anteriores
    emailError.textContent = "";
    passwordError.textContent = "";
    successMessage.textContent = "";

    // Remove estilos anteriores
    email.classList.remove("input-error", "input-success");
    password.classList.remove("input-error", "input-success");


    let formularioValido = true;


    // Validação do e-mail
    const emailDigitado = email.value.trim();

    // Expressão para verificar o formato do e-mail
    const emailValido =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (emailDigitado === "") {

        emailError.textContent = "Digite seu e-mail.";
        email.classList.add("input-error");

        formularioValido = false;

    } else if (!emailValido.test(emailDigitado)) {

        emailError.textContent =
            "Digite um e-mail válido. Exemplo: nome@email.com";

        email.classList.add("input-error");

        formularioValido = false;

    } else {

        email.classList.add("input-success");

    }


    // Validação da senha
    if (password.value === "") {

        passwordError.textContent = "Digite sua senha.";
        password.classList.add("input-error");

        formularioValido = false;

    } else if (password.value.length < 6) {

        passwordError.textContent =
            "A senha deve ter pelo menos 6 caracteres.";

        password.classList.add("input-error");

        formularioValido = false;

    } else {

        password.classList.add("input-success");

    }


    // Se tudo estiver correto
    if (formularioValido) {

        successMessage.textContent =
            "Login validado com sucesso!";

        console.log("E-mail:", emailDigitado);
        console.log("Senha:", password.value);

    }

});
