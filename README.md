# Loomi - Financial App

Uma aplicação web para educação financeira desenvolvida com Bootstrap, HTML, CSS e JavaScript.

## 🎯 Sobre o Projeto

Loomi é uma aplicação de educação financeira com interface moderna e intuitiva, focada em ajudar usuários a gerenciar suas finanças desde cedo.

## 📋 Funcionalidades

- **Splash Screen**: Tela inicial com logo e gradiente
- **Login/Cadastro**: Autenticação via e-mail
- **Validação**: Tela de entrada de senha
- **Home**: Dashboard com:
  - Saldo total
  - Metas em andamento
  - Pontos de aprendizado

## 🚀 Como Executar

### Opção 1: Abrir diretamente no navegador
1. Navegue até a pasta do projeto
2. Abra o arquivo `splash.html` no seu navegador
3. A aplicação redirecionará automaticamente após 3 segundos

### Opção 2: Usar um servidor local
```bash
# Se você tem Python instalado
python -m http.server 8000

# Se você tem Node.js instalado
npx http-server
```

Depois acesse: `http://localhost:8000/splash.html`

## 📁 Estrutura do Projeto

```
loomi/
├── .github/
│   └── copilot-instructions.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── splash.html
├── index.html
├── validation.html
├── home.html
└── README.md
```

## 🎨 Tecnologias Utilizadas

- **HTML5**: Estrutura das páginas
- **CSS3**: Estilização e gradientes
- **JavaScript**: Interatividade e navegação
- **Bootstrap 5.3**: Framework CSS responsivo

## 🔄 Fluxo de Navegação

1. **Splash Screen** → Redirecionamento automático em 3s
2. **Login** → Entrada de e-mail
3. **Validação** → Entrada de senha
4. **Home** → Dashboard principal

## 💡 Recursos Implementados

- Design responsivo
- Gradientes personalizados
- Validação de formulários
- Armazenamento local de e-mail
- Navegação fluida entre telas
- Ícones e decorações visuais

## 📝 Notas

- O projeto usa Bootstrap via CDN, não requer instalação
- Os dados são armazenados localmente no navegador
- Não há backend implementado (apenas frontend)
