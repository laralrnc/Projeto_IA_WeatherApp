# 🌤️ Weather App

Aplicação web simples desenvolvida em **JavaScript** que permite ao usuário buscar informações meteorológicas atuais a partir do nome de uma cidade. O aplicativo consulta APIs públicas para obter as coordenadas da cidade e os dados de clima, exibindo temperatura, velocidade do vento e localização geográfica.

Este projeto foi desenvolvido como parte do curso **IA para Engenheiros de Software**, com foco em integração com APIs, organização de código modular e uso de assistência de IA para apoiar o desenvolvimento e a criação de testes.

---

# 📸 Visão Geral

O aplicativo permite que o usuário:

* Digite o nome de uma cidade
* Busque informações meteorológicas em tempo real
* Visualize temperatura atual
* Visualize velocidade do vento
* Visualize latitude e longitude da cidade

A interface foi projetada de forma simples e clara para facilitar a interação do usuário.

---

# 🚀 Funcionalidades

* 🔎 Busca de clima por **nome da cidade**
* 🌡️ Exibição da **temperatura atual**
* 🌬️ Exibição da **velocidade do vento**
* 📍 Exibição das **coordenadas geográficas**
* ⚠️ **Validação de entrada** do usuário
* ❌ **Tratamento de erros** para cidades inválidas
* 🎨 Interface estilizada com **CSS**

---

# 🧰 Tecnologias Utilizadas

* **HTML5**
* **CSS3**
* **JavaScript (ES Modules)**
* **Fetch API**
* **Open-Meteo Weather API**
* **Open-Meteo Geocoding API**
* **VS Code**
* **Live Server**

---

# 📂 Estrutura do Projeto

```
weather-app
│
├── css
│   └── style.css
│
├── js
│   ├── api.js
│   ├── app.js
│   └── ui.js
│
└── index.html
```

### Descrição dos arquivos

**index.html**
Estrutura principal da aplicação.

**style.css**
Responsável pela estilização da interface.

**app.js**
Controla os eventos da aplicação e a interação do usuário.

**api.js**
Responsável por realizar requisições às APIs externas.

**ui.js**
Atualiza os elementos da interface com os dados retornados da API.

---

# ⚙️ Como Executar o Projeto

1. Clone este repositório

```
git clone https://github.com/seu-usuario/weather-app.git
```

2. Abra o projeto no **Visual Studio Code**

3. Instale a extensão **Live Server**

4. Execute o projeto abrindo o arquivo `index.html` com:

```
Open with Live Server
```

5. Digite o nome de uma cidade e clique em **Buscar**.

---

# 🧪 Estratégia de Testes

Durante o desenvolvimento foram utilizados testes manuais para validar o comportamento da aplicação.

### Caso de Teste 1 – Entrada válida

Entrada:

```
São Paulo
```

Resultado esperado:

* Retorno da temperatura
* Exibição das coordenadas
* Exibição da velocidade do vento

Resultado obtido: Funcionamento correto.

---

### Caso de Teste 2 – Entrada inválida

Entrada:

```
12345
```

Resultado esperado:

* Bloqueio da busca
* Mensagem solicitando apenas letras

Resultado obtido: Validação funcionando corretamente.

---

### Caso de Teste 3 – Cidade inexistente

Entrada:

```
Xyzabc
```

Resultado esperado:

* Mensagem informando que a cidade não foi encontrada.

Resultado obtido: Tratamento de erro funcionando.

---

# 🤖 Uso de Inteligência Artificial no Projeto

Ferramentas de IA foram utilizadas como suporte durante o desenvolvimento para:

* Definir a **estrutura inicial do projeto**
* Sugerir **boas práticas de organização do código**
* Auxiliar na **integração com APIs**
* Gerar **casos de teste**
* Implementar **validações e tratamento de erros**

O uso da IA contribuiu para melhorar a robustez do código e acelerar o processo de desenvolvimento.

---

# 🔮 Melhorias Futuras

Algumas melhorias que podem ser implementadas em versões futuras incluem:

* 🌦️ Ícones dinâmicos de clima
* 📍 Detecção automática da localização do usuário
* 🕘 Histórico de pesquisas recentes
* 📱 Melhor responsividade para dispositivos móveis
* ⚡ Indicador visual de carregamento

---

# 👩‍💻 Autor

**Lara**

Projeto desenvolvido como parte do curso **IA para Engenheiros de Software**.
