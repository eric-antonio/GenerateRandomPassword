/* =========================================================
   PASSWORD GENERATOR (com opções de tamanho e força)
   ---------------------------------------------------------
   - length: controla o tamanho (8,12,16,20)
   - strength: controla o "tipo" de caracteres (weak/medium/strong)
   - casos especiais:
       length 16 => Only num (só números)
       length 20 => Only Symbols (só símbolos)
   ========================================================= */

/* 1) Conjuntos de caracteres (strings) */
const lettersLower = "abcdefghijklmnopqrstuvwxyz";
const lettersUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "~`!@#$%^&*()_-+={[}]|:;<>,.?/";

/* 2) Capturar elementos do DOM (HTML) */
const password1El = document.getElementById("password1");
const password2El = document.getElementById("password2");
const lengthEl = document.getElementById("length");
const strengthEl = document.getElementById("strength");

/* ---------------------------------------------------------
   Função: getCharacterPool()
   Objetivo: decidir quais caracteres podem ser usados
   Retorna: uma string com os caracteres permitidos
   --------------------------------------------------------- */
function getCharacterPool() {
  // Lê o que o usuário escolheu nos selects
  const lengthValue = lengthEl.value;     // ex: "8", "12", "16", "20"
  const strengthValue = strengthEl.value; // ex: "weak", "medium", "strong"

  // Casos especiais do select de length:
  // Se escolher "Only num" (value 16) => usa só números
  if (lengthValue === "16") return numbers;

  // Se escolher "Only Symbols" (value 20) => usa só símbolos
  if (lengthValue === "20") return symbols;

  // Caso normal: depende da força
  if (strengthValue === "weak") {
    // Fraca: minúsculas + números
    return lettersLower + numbers;
  }

  if (strengthValue === "medium") {
    // Média: minúsculas + maiúsculas + números
    return lettersLower + lettersUpper + numbers;
  }

  // Forte: inclui tudo (minúsculas + maiúsculas + números + símbolos)
  return lettersLower + lettersUpper + numbers + symbols;
}

/* ---------------------------------------------------------
   Função: generatePassword()
   Objetivo: gerar 2 senhas e escrever no HTML
   Como funciona:
   - pega o tamanho selecionado
   - monta o "pool" (caracteres permitidos)
   - cria as senhas caractere por caractere
   --------------------------------------------------------- */
function generatePassword() {
  // Converte o valor do select (string) em número
  const passwordLength = Number(lengthEl.value);

  // Pega os caracteres permitidos para esta configuração
  const pool = getCharacterPool();

  // Limpa o conteúdo antigo antes de gerar novo
  password1El.textContent = "";
  password2El.textContent = "";

  // Loop para montar a senha com o tamanho selecionado
  for (let i = 0; i < passwordLength; i++) {
    // Sorteia um índice aleatório dentro do "pool"
    const randomChar = pool[Math.floor(Math.random() * pool.length)];
    const randomChar2 = pool[Math.floor(Math.random() * pool.length)];

    // Vai adicionando caractere por caractere
    password1El.textContent += randomChar;
    password2El.textContent += randomChar2;
  }
}

/* ---------------------------------------------------------
   Função: copyPassword(button)
   Objetivo: copiar a senha do botão clicado
   Uso no HTML:
     onclick="copyPassword(this)"
   Como funciona:
   - acha o <p> dentro do botão clicado
   - copia o texto com navigator.clipboard
   - mostra "Copied!" por 1 segundo e volta ao texto original
   --------------------------------------------------------- */
function copyPassword(button) {
  // Encontra o <p> dentro do botão que foi clicado
  const pEl = button.querySelector("p");

  // Lê o texto da senha (o que está dentro do <p>)
  const passwordText = pEl.textContent;

  // Se estiver vazio, não faz nada
  if (!passwordText) return;

  // Copia para a área de transferência
  navigator.clipboard
    .writeText(passwordText)
    .then(() => {
      // Guarda o texto original
      const originalText = passwordText;

      // Mostra feedback visual
      pEl.textContent = "Copied!";

      // Depois de 1s, volta ao texto original
      setTimeout(() => {
        pEl.textContent = originalText;
      }, 1000);
    })
    .catch((err) => {
      console.error("Failed to copy password: ", err);
    });
}
