# Vértice Tech

Este é o site institucional de uma empresa de tecnologia que eu inventei, a Vértice Tech. A empresa não existe, mas o site é de verdade: tem cinco páginas, funciona no celular e no computador, e foi feito só com HTML, CSS e JavaScript, sem nenhum framework.

Montei esse projeto porque queria praticar o básico da web do jeito certo, ou seja, entendendo o que cada parte faz, e também ter algo concreto para mostrar no meu portfólio.

## Por que uma empresa fictícia?

Quando a gente está começando, é difícil ter um cliente real. Então eu me coloquei no lugar de uma agência de tecnologia e pensei: o que um site desses precisa ter para passar confiança? A resposta foi uma página inicial que explica rápido o que a empresa faz, páginas separadas para serviços e projetos, uma página contando a história da empresa e um jeito fácil de entrar em contato.

## O que tem em cada página

**Início (`index.html`)**
A primeira impressão. Tem um título grande, uma foto de equipe, alguns números da empresa, os serviços em destaque, dois projetos com fotos ilustrativas e um convite para conversar.

**Sobre (`sobre.html`)**
Conta a história da Vértice Tech, os princípios da empresa e alguns números, acompanhados por uma foto de equipe.

**Serviços (`servicos.html`)**
Detalha os três serviços (software, produtos digitais e consultoria) e mostra o processo de trabalho em quatro etapas.

**Projetos (`projetos.html`)**
Uma vitrine com quatro cases fictícios ilustrados com fotos de situações relacionadas a cada projeto e os resultados que a empresa busca entregar.

**Contato (`contato.html`)**
Os canais de atendimento e um formulário. Quando a pessoa clica em enviar, o JavaScript monta um e-mail já preenchido com nome, telefone, interesse e mensagem, e abre o aplicativo de e-mail dela.

## O que eu pratiquei aqui

- **HTML semântico**: usei `header`, `nav`, `main`, `section`, `article` e `footer` para o código fazer sentido também para leitores de tela e para o Google, e não só para quem olha.
- **CSS com variáveis**: as cores ficam todas no `:root`. Se eu quiser trocar o roxo da marca, mudo em um lugar só.
- **Layout com Grid e Flexbox**: as grades de cards, o rodapé e o painel do início são montados com esses dois.
- **Responsividade**: o site se reorganiza em três tamanhos de tela (até 1050px, 860px e 560px).
- **JavaScript sem bibliotecas**: menu hambúrguer, sombra no topo ao rolar a página, ano automático no rodapé e o envio do formulário por e-mail.
- **Acessibilidade básica**: o botão do menu informa se está aberto ou fechado (`aria-expanded`) e o aviso do formulário usa `role="status"`.

## Ferramentas que usei

- VS Code
- GitHub Copilot, como assistente durante o desenvolvimento
- Google Fonts (fonte Manrope)
- Git e GitHub

Sobre o Copilot: ele me ajudou a escrever boa parte do código, e eu usei o projeto para estudar o que ele gerou, entender cada trecho e ajustar o que precisava.

## Como ver o site no seu computador

1. Clone o repositório:

```bash
git clone https://github.com/@PietroProtto/vertice-tech.git
cd vertice-tech
```

2. Abra o `index.html` no navegador. Se você usa o VS Code, a extensão Live Server deixa tudo mais prático, porque a página atualiza sozinha quando você salva.

Não precisa instalar nada além disso.

## Como as pastas estão organizadas

```
vertice-tech/
├── css/
│   └── style.css
├── images/
│   ├── equipe-home.jpg
│   ├── equipe-sobre.jpg
│   ├── projeto-financeiro.jpg
│   ├── projeto-industria.jpg
│   ├── projeto-saas.jpg
│   └── projeto-varejo.jpg
├── js/
│   └── main.js
├── contato.html
├── index.html
├──projetos.html
├── README.md
├── servicos.html
└── sobre.html

```

## O que eu ainda quero melhorar

Nenhum projeto fica pronto de verdade, e esse não é exceção. Minha lista atual:

- [x] Adicionar fotos de equipe e imagens ilustrativas para os projetos
- [ ] Trocar o envio por e-mail por um serviço de formulário (como o Formspree), para a mensagem chegar mesmo se a pessoa não tiver um app de e-mail configurado
- [ ] Validar os campos do formulário com JavaScript e mostrar mensagens de erro claras
- [ ] Tirar os estilos que ficaram escritos direto no HTML e passar tudo para o CSS
- [x] Criar uma pasta para colocar todas as imagens.
- [ ] Criar uma versão em modo escuro
- [x] Publicar no GitHub Pages

## Uma última coisa

Se você chegou até aqui, obrigado pela atenção! Se tiver alguma sugestão ou encontrar algum problema, pode abrir uma issue ou me mandar uma mensagem. Estou aprendendo e qualquer retorno ajuda bastante.

---

A Vértice Tech, sua equipe, seus números, clientes e projetos são fictícios e foram criados apenas para este estudo. As fotografias do Unsplash são imagens de banco usadas para ilustrar essa empresa e seus cases imaginários; elas não representam funcionários ou projetos reais da Vértice Tech.
