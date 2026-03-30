# 🦷 Sistema de Plano Odontológico - Diu Vitae

## 🎯 Sobre o Sistema

Sistema completo para cadastro de colaboradores no plano odontológico da **Diu Vitae**. Com identidade visual da marca (verde institucional) e exportação automática da planilha no formato solicitado pelo plano.

---

## 📱 PARA COLABORADORES

### Como Se Cadastrar:

1. Acesse: `seu-link.vercel.app/index.html`
2. Preencha todos os campos obrigatórios:
   - ✅ Dados pessoais (nome, CPF, RG, data nascimento, etc)
   - ✅ Endereço completo
   - ✅ Contato (celular WhatsApp e e-mail)
   - ✅ Data de admissão
   - ✅ CNS (opcional)
3. Clique em "Confirmar Cadastro"
4. Pronto! RH recebe automaticamente

### Recursos:
- ✅ Busca automática de endereço pelo CEP
- ✅ Máscaras automáticas (CPF, celular, CEP)
- ✅ Validação de todos os campos
- ✅ Interface responsiva (celular e PC)
- ✅ Cores da marca Diu Vitae

---

## 🔐 PARA RH (PAINEL ADMINISTRATIVO)

### Acesso ao Painel:

**URL:** `seu-link.vercel.app/admin.html`  
**Senha:** `guitar182`

### Funcionalidades:

✅ **Visualizar** todos os cadastros em tempo real  
✅ **Filtrar** por status ou nome  
✅ **Ver detalhes** completos de cada colaborador  
✅ **Exportar planilha Excel** no formato do plano  
✅ **Enviar WhatsApp** direto para colaboradores  
✅ **Excluir** cadastros  

### Estatísticas:
- Total de cadastros
- Pendentes
- Processados

---

## 📥 EXPORTAÇÃO DA PLANILHA EXCEL

### Como Funciona:

1. **No painel admin**, clique em **"📥 Baixar Planilha Excel"**
2. Sistema **gera automaticamente** arquivo `.xlsx`
3. **Formato exato** da planilha Diu Vitae
4. **Células amarelas preenchidas** com dados dos colaboradores

### O que é exportado:

**Dados incluídos na planilha:**
- Tipo de Movimentação: "Inclusão (I)"
- Relação de Dependência: "00 – titular"
- Nome completo
- CPF (só números)
- RG
- Data de nascimento
- Sexo (m/f)
- Estado civil
- Nome da mãe
- Endereço completo (logradouro, número, complemento, bairro, cidade, UF, CEP)
- Celular (separado em DDD e número)
- E-mail
- Data de admissão
- CNS (quando informado)
- Data de inclusão (data atual)

**Campos vazios (preencher manualmente depois):**
- Código do Plano
- Nº Contrato

---

## 💬 WHATSAPP INTEGRADO

### Como Usar:

**Opção 1: Da tabela**
1. Clique no botão **"💬 WhatsApp"** ao lado do colaborador
2. Abre conversa com mensagem automática

**Opção 2: Dos detalhes**
1. Clique em **"👁️ Ver"** para abrir detalhes
2. Clique no botão **"💬 Enviar WhatsApp"**

**Mensagem automática:**
> "Olá [NOME]! Recebemos seu cadastro no plano odontológico da Diu Vitae. Em breve entraremos em contato com mais informações."

### Para Anexar a Planilha:
1. Baixe a planilha Excel (**"📥 Baixar Planilha Excel"**)
2. Abra WhatsApp do colaborador (botão **"💬 WhatsApp"**)
3. Arraste manualmente a planilha baixada no WhatsApp

---

## 🔄 CROSS-DEVICE (Funciona entre Dispositivos!)

**Como funciona:**
- Colaborador preenche no celular dele
- Dados salvos no Firebase (nuvem do Google)
- RH vê no PC automaticamente
- **Sincronização em tempo real!**

---

## 🎨 IDENTIDADE VISUAL

**Cores da Diu Vitae:**
- Verde principal: `#2E7D32`
- Verde escuro: `#1B5E20`
- Verde claro: `#388E3C`

Fonte: Análise do site oficial **www.diuvitae.com.br**

---

## ⚙️ CONFIGURAÇÃO

### Já está Tudo Configurado! ✅

O sistema já vem com:
- ✅ Firebase configurado
- ✅ Firestore ativado
- ✅ Cores da marca aplicadas
- ✅ Máscaras de input
- ✅ Busca de CEP automática
- ✅ Exportação Excel

### Você só precisa:
1. Fazer upload no Vercel
2. Compartilhar link com colaboradores
3. Acessar painel admin (senha: guitar182)

---

## 📊 ESTRUTURA DOS ARQUIVOS

```
plano-odonto-diuvitae/
├── index.html        → Formulário de cadastro (colaboradores)
├── cadastro.js       → Lógica do formulário + Firebase
├── admin.html        → Painel RH (com senha)
├── admin.js          → Lógica admin + exportação Excel
└── README.md         → Esta documentação
```

---

## 🚀 COMO HOSPEDAR

### Vercel (Recomendado):

1. Acesse: https://vercel.com
2. Faça login
3. Conecte ao GitHub OU
4. Arraste a pasta do projeto
5. Deploy automático
6. **Pronto!** Copie o link

---

## 🔒 SEGURANÇA

### Senha do Painel:
- **Senha padrão:** `guitar182`
- **Como trocar:** Edite `admin.js`, linha ~21:
  ```javascript
  const SENHA_CORRETA = 'SUA_NOVA_SENHA';
  ```

### Proteções:
- ✅ Login com senha
- ✅ Sessão expira ao fechar navegador
- ✅ Dados criptografados no Firebase
- ✅ Confirmação para excluir

---

## 💾 DADOS E BACKUP

### Armazenamento:
- **Firebase Firestore** (banco de dados na nuvem)
- **Automático e seguro**
- **Sem limite** (plano gratuito suporta milhares de registros)

### Backup:
- Baixe a planilha Excel periodicamente
- Dados ficam salvos no Firebase
- **Não perde dados** mesmo limpando navegador

---

## 📋 CHECKLIST DE IMPLANTAÇÃO

- [ ] Fazer upload no Vercel
- [ ] Testar cadastro de um colaborador
- [ ] Acessar painel admin (senha: guitar182)
- [ ] Ver se cadastro apareceu
- [ ] Testar exportação Excel
- [ ] Testar botão WhatsApp
- [ ] Compartilhar link com colaboradores
- [ ] Salvar link admin nos favoritos

---

## ❓ PERGUNTAS FREQUENTES

**P: Os dados são compartilhados entre dispositivos?**  
R: Sim! Colaborador cadastra no celular, RH vê no PC automaticamente.

**P: Posso editar um cadastro?**  
R: Por enquanto não. Peça pro colaborador cadastrar novamente ou edite direto na planilha Excel.

**P: Como adicionar dependentes?**  
R: Peça pro colaborador preencher um formulário separado. Na planilha, mude "Relação de Dependência".

**P: A planilha sai no formato certo?**  
R: Sim! Células amarelas preenchidas, formato igual ao modelo Diu Vitae.

**P: Tem limite de cadastros?**  
R: Não! Firebase gratuito suporta milhares de registros.

**P: Como enviar a planilha pro plano?**  
R: Baixe no botão verde, anexe no e-mail ou WhatsApp do plano.

---

## 🆘 SUPORTE

### Problemas Comuns:

**Cadastro não aparece no painel:**
- Aguarde 2-3 segundos (sincronização)
- Atualize a página (F5)
- Verifique console do navegador (F12)

**Erro ao exportar Excel:**
- Verifique se tem cadastros
- Tente em outro navegador (Chrome recomendado)

**WhatsApp não abre:**
- Verifique se o número tem WhatsApp
- Formato: (XX) XXXXX-XXXX

---

## 🎉 PRONTO PARA USO!

O sistema está completo e funcional!

**Link para colaboradores:** `seu-site.com/index.html`  
**Link para RH:** `seu-site.com/admin.html` (Senha: guitar182)

---

**Desenvolvido com 🦷 para Diu Vitae**
