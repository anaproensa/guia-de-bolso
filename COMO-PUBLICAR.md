# Como publicar o site (passo a passo)

O site está na pasta **`site/`**. Lá dentro:

| Arquivo | Para que serve |
|---|---|
| `index.html` | O site inteiro (textos, cores, seções) |
| `robots.txt` | Avisa o Google que ele pode ler o site |
| `sitemap.xml` | "Mapa" do site para o Google |
| `favicon.svg` | Iconezinho que aparece na aba do navegador |
| `img/compartilhar.png` | Imagem que aparece quando alguém manda o link no WhatsApp |
| `img/foto-principal.jpg` | A foto do início do site (por enquanto, provisória) |
| `img/LEIA-ME.txt` | Como trocar a foto |

---

## Etapa 0: colocar a sua foto

1. Escolha uma foto **vertical** (em pé), com espaço acima da cabeça, fundo simples e boa resolução (pelo menos 1200 pixels de largura).
2. Diminua o tamanho dela em https://squoosh.app (escolha "MozJPEG", qualidade 75).
3. Renomeie para **`foto-principal.jpg`**.
4. Envie para a pasta `site/img/`, substituindo a foto provisória. No GitHub: entre na pasta `site/img` → **Add file → Upload files** → arraste a foto → **Commit changes**.

---

## Etapa 1: publicar de graça (Netlify)

O Netlify hospeda sites como este **de graça**, com cadeado de segurança (HTTPS) incluído.

1. Acesse https://app.netlify.com/signup e clique em **"Sign up with GitHub"**.
2. Clique em **Add new project → Import an existing project → GitHub**.
3. Escolha o repositório **`guia-de-bolso`**.
4. Preencha:
   - **Branch to deploy:** `claude/sharp-fermat-h5dhkg` (ou `main`, depois que o site for juntado ao main)
   - **Base directory:** deixe vazio
   - **Build command:** deixe vazio
   - **Publish directory:** `site`
5. Clique em **Deploy**. Em cerca de 1 minuto o site estará no ar num endereço provisório, tipo `nome-aleatorio.netlify.app`.
6. Abra esse endereço no celular para conferir.

A partir daí, toda mudança salva no GitHub atualiza o site sozinha.

---

## Etapa 2: domínio próprio `anaproencapsi.com.br`

Domínios `.com.br` são vendidos apenas pelo **Registro.br**, que é o órgão oficial. É a única parte que tem custo: cerca de **R$ 40 por ano**.

### 2.1 Comprar o domínio
1. Acesse https://registro.br e pesquise `anaproencapsi.com.br`.
2. Se estiver disponível, clique em **Registrar**. Você vai criar uma conta com o seu **CPF**.
3. Pague o boleto ou o Pix. A liberação costuma levar algumas horas.

### 2.2 Ligar o domínio ao Netlify
1. No Netlify, abra o seu site → **Domain management → Add a domain**.
2. Digite `anaproencapsi.com.br` → **Verify** → **Add domain**.
3. O Netlify vai oferecer **"Set up Netlify DNS"**. Aceite, e ele vai mostrar **4 endereços**, parecidos com `dns1.p01.nsone.net`.
4. No Registro.br, entre em **Meus domínios → anaproencapsi.com.br → DNS → Alterar servidores DNS**.
5. Apague os servidores que estão lá e cole os 4 endereços do Netlify. Salve.
6. Espere de algumas horas até 1 dia. O Netlify ativa o HTTPS (o cadeado) sozinho.

Pronto: `https://anaproencapsi.com.br` abre o seu site.

---

## Etapa 3: Google Search Console (para aparecer no Google)

1. Acesse https://search.google.com/search-console e entre com sua conta Google.
2. Clique em **Adicionar propriedade** e escolha a opção **Domínio** (a caixa da esquerda).
3. Digite `anaproencapsi.com.br` e clique em **Continuar**.
4. O Google mostra um código parecido com `google-site-verification=abc123...`. **Copie esse código.**
5. No Netlify: **Domain management → anaproencapsi.com.br → DNS settings → Add new record**:
   - **Record type:** `TXT`
   - **Name:** `@` (ou deixe vazio)
   - **Value:** cole o código do Google
   - Salve.
6. Volte ao Search Console e clique em **Verificar**. Se der erro, espere 1 hora e tente de novo.
7. No menu da esquerda, clique em **Sitemaps**. Digite `sitemap.xml` e clique em **Enviar**.
8. Em **Inspeção de URL**, cole `https://anaproencapsi.com.br/` e clique em **Solicitar indexação**.

O site costuma começar a aparecer no Google em alguns dias a poucas semanas.

---

## Etapa 4: colocar o link no Perfil da Empresa no Google

1. No Google, pesquise **"meu perfil da empresa"** (estando logada na conta que administra o seu perfil) ou acesse https://business.google.com.
2. Clique em **Editar perfil → Contato**.
3. Em **Site**, cole `https://anaproencapsi.com.br` e salve.
4. Confira se o **nome**, o **endereço** e o **telefone** do perfil estão **iguais** aos do site. Isso ajuda muito no Google Maps:
   - Ana Cristina de Proença – Psicóloga
   - Rua General Carneiro, 1148 – Ponta Grossa – PR
   - (42) 99800-0373
5. Coloque também o link na **bio do Instagram**.

---

## Como mudar um texto depois

No GitHub, abra `site/index.html` → clique no **lápis** (Edit) → mude só o texto entre as marcações → **Commit changes**. O Netlify atualiza o site em cerca de 1 minuto.

Se mudar algo importante, troque também a data em `site/sitemap.xml` (`<lastmod>`).

---

## Lembretes éticos (CFP)

- Para atender **online**, é obrigatório ter o cadastro aprovado no **e-Psi** (https://e-psi.cfp.org.br).
- Não acrescente ao site depoimentos de pacientes, preços, promoções, promessas de resultado nem o título "especialista".
