# POP 02: Exportação e Hospedagem de Sites Next.js (HostGator / cPanel)

**Objetivo:** Padronizar o processo de exportação estática de um site feito em Next.js (geração da pasta `out`) e garantir que ele funcione corretamente em diferentes ambientes de hospedagem (Raiz, Subdomínios e Subpastas).

---

## 1. Entendendo os Ambientes

Antes de exportar o projeto, é fundamental identificar **onde** o site será acessado na hospedagem:

*   **Domínio Principal (Raiz):** O site abre direto em `www.seudominio.com.br`.
*   **Subdomínio:** O site abre em um prefixo antes do domínio, como `debora.seudominio.com.br`. *(Na prática, para o Next.js, isso funciona igual ao Domínio Principal, pois o site continua estando na "raiz" daquele endereço).*
*   **Subpasta (Subdiretório):** O site abre depois do domínio principal, como `www.seudominio.com.br/direitobancario`. **(Este é o cenário que exige configurações extras).**

---

## 2. Configuração do `next.config.ts`

### Cenário A: Hospedagem em Domínio Principal ou Subdomínio
Se a URL do site não possui nenhuma barra no final (ex: `site.com.br` ou `lp.site.com.br`), o arquivo `next.config.ts` deve ficar com a configuração padrão:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true, // Necessário para exportação estática
  },
};

export default nextConfig;
```

### Cenário B: Hospedagem em Subpasta
Se a URL do site possui uma barra e um caminho no final (ex: `site.com.br/direitobancario`), os links de CSS e Imagens do Next.js vão quebrar se não forem ajustados. Você **deve** adicionar a propriedade `basePath`.

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/direitobancario", // Nome exato da subpasta onde o site vai ficar
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

---

## 3. Gerando os Arquivos (Build)

Sempre que alterar o `next.config.ts` ou finalizar alterações no código, você precisa gerar a versão de produção.

1. Abra o terminal na raiz do projeto no VS Code.
2. Execute o comando:
   ```bash
   npm run build
   ```
3. Aguarde o processo finalizar. Isso irá gerar ou atualizar a pasta `out` na raiz do projeto.

---

## 4. Como Subir os Arquivos para a HostGator (cPanel)

Um dos erros mais comuns é subir a pasta inteira e acabar com um link indesejado como `site.com.br/out/index.html`. Siga o passo a passo:

1. Acesse o **Gerenciador de Arquivos** no cPanel da HostGator.
2. Navegue até o local correto:
   *   **Para domínio principal:** `public_html/`
   *   **Para subdomínio:** `public_html/nome-do-subdominio/` (ou a pasta que você configurou ao criar o subdomínio).
   *   **Para subpasta:** `public_html/nome-da-subpasta/`
3. **Limpe a pasta de destino:** Se já havia um site antigo lá, apague os arquivos velhos para evitar conflitos de cache ou arquivos "fantasmas".
4. Vá para o seu projeto no computador, abra a pasta `out`.
5. Selecione **todos os arquivos que estão dentro da pasta `out`** (como `index.html`, pasta `_next`, `favicon.ico`, etc.).
6. Faça o Upload desses arquivos soltos para a pasta de destino no cPanel.

---

## 5. Como Testar a pasta `out` Localmente (Antes de Subir)

Se você abrir o arquivo `index.html` da pasta `out` clicando duas vezes nele no Windows, o site abrirá "quebrado" (sem estilo). Para testar localmente como o site vai ficar de verdade:

1. No terminal do VS Code, digite:
   ```bash
   npx serve out
   ```
2. Ele vai gerar um link (geralmente `http://localhost:3000`). Segure o `Ctrl` e clique no link para abrir no navegador.
