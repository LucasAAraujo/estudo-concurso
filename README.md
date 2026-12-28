# Central de Estudos TI — TCE-GO (FCC) & BACEN (FGV)

Site local com salvamento em disco + **sincronização automática com o GitHub** (auto-pull ao abrir e auto-commit/auto-push a cada card alterado, com merge inteligente sem conflito entre PC de casa e PC do trabalho).

## Como usar no dia a dia

1. Dê um duplo clique em **`iniciar.bat`**.
2. Ele automaticamente:
   - Faz `git pull` + merge inteligente por card (`node sync-git.js pull`) para trazer o que você estudou no outro PC.
   - Abre o navegador em **http://localhost:3456**.
   - Inicia o servidor (`server.js`).
3. **Cada vez que você marcar ou editar qualquer card**, o site:
   - Salva imediatamente em `data/state.json` e `data/erros_do_dia.md`.
   - Registra a data/hora da última atualização daquele card (`🕒`).
   - Aguarda 5 segundos (para juntar vários cliques em um único commit) e faz `git add + commit + push` **sozinho** no GitHub!
   - Você também pode clicar em **`🔄 Sincronizar`** no topo do site a qualquer momento sem precisar reiniciar o servidor.

## Como conectar ao GitHub (só na 1ª vez)

### No PC 1 (este computador)
1. Crie um repositório **Privado** vazio no GitHub (sem README/gitignore).
2. Abra o PowerShell dentro de `D:\Workspace\cronograma-tce-go` e rode:
```powershell
git init
git branch -M main
git add .
git commit -m "Versao inicial cronograma TCE-GO + BACEN"
git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
git push -u origin main
```
Pronto! A partir daí, o `iniciar.bat` e o `server.js` passam a puxar e enviar tudo automaticamente.

### No PC 2 (computador do trabalho)
1. Clone o repositório (precisa ter Git e Node.js instalados):
```powershell
git clone https://github.com/SEU_USUARIO/SEU_REPO.git
```
2. Dê duplo clique em **`iniciar.bat`** sempre que for estudar — ele puxa o que você fez em casa e envia pro GitHub tudo o que você marcar no trabalho.

## E se eu alterar cards nos dois PCs antes de sincronizar?
O `sync-git.js` faz **merge inteligente por card e por sub-item** usando o timestamp `updatedAt` de cada alteração: se você marcou o Bloco 05 no trabalho e o Bloco 06 em casa, os dois ficam preservados sem erro de conflito no JSON.
