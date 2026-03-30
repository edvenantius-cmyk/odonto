// ⚠️ IMPORTAÇÕES FIREBASE
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getFirestore, collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

// ⚠️ CONFIGURAÇÃO DO FIREBASE
const firebaseConfig = {
    apiKey: "AIzaSyAaIwjKfRveU0TcccCRXtzC4XifQsMsvBI",
    authDomain: "odonto-89341.firebaseapp.com",
    projectId: "odonto-89341",
    storageBucket: "odonto-89341.firebasestorage.app",
    messagingSenderId: "44468290548",
    appId: "1:44468290548:web:15e00fd667d8d23b1aafa1"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Máscaras de input
document.getElementById('cpf').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 11) {
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    }
    e.target.value = value;
});

document.getElementById('cep').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 8) {
        value = value.replace(/(\d{5})(\d)/, '$1-$2');
    }
    e.target.value = value;
});

document.getElementById('celular').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 11) {
        value = value.replace(/(\d{2})(\d)/, '($1) $2');
        value = value.replace(/(\d{5})(\d)/, '$1-$2');
    }
    e.target.value = value;
});

document.getElementById('cns').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 15) {
        value = value.replace(/(\d{3})(\d)/, '$1 $2');
        value = value.replace(/(\d{4})(\d)/, '$1 $2');
        value = value.replace(/(\d{4})(\d)/, '$1 $2');
    }
    e.target.value = value;
});

// Buscar CEP
document.getElementById('cep').addEventListener('blur', async function(e) {
    const cep = e.target.value.replace(/\D/g, '');
    
    if (cep.length === 8) {
        try {
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const data = await response.json();
            
            if (!data.erro) {
                document.getElementById('logradouro').value = data.logradouro || '';
                document.getElementById('bairro').value = data.bairro || '';
                document.getElementById('cidade').value = data.localidade || '';
                document.getElementById('uf').value = data.uf || '';
            }
        } catch (error) {
            console.log('Erro ao buscar CEP:', error);
        }
    }
});

// Mostrar alerta
function showAlert(message, type) {
    const alert = document.getElementById('alert');
    alert.className = `alert alert-${type} show`;
    alert.textContent = message;
    
    setTimeout(() => {
        alert.classList.remove('show');
    }, 5000);
}

// Enviar formulário
document.getElementById('cadastroForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Coletar dados
    const dados = {
        // Dados pessoais
        nome: document.getElementById('nome').value.trim(),
        cpf: document.getElementById('cpf').value,
        rg: document.getElementById('rg').value,
        dataNascimento: document.getElementById('dataNascimento').value,
        sexo: document.getElementById('sexo').value,
        estadoCivil: document.getElementById('estadoCivil').value,
        nomeMae: document.getElementById('nomeMae').value.trim(),
        
        // Endereço
        cep: document.getElementById('cep').value,
        logradouro: document.getElementById('logradouro').value.trim(),
        numero: document.getElementById('numero').value.trim(),
        complemento: document.getElementById('complemento').value.trim(),
        bairro: document.getElementById('bairro').value.trim(),
        cidade: document.getElementById('cidade').value.trim(),
        uf: document.getElementById('uf').value,
        
        // Contato
        celular: document.getElementById('celular').value,
        email: document.getElementById('email').value.trim().toLowerCase(),
        
        // Profissional
        dataAdmissao: document.getElementById('dataAdmissao').value,
        cns: document.getElementById('cns').value || '',
        
        // Metadados
        dataCadastro: serverTimestamp(),
        status: 'pendente',
        tipoMovimentacao: 'I', // Inclusão
        relacaoDependencia: '00' // Titular
    };
    
    // Validações básicas
    if (!dados.nome || !dados.cpf || !dados.email) {
        showAlert('Por favor, preencha todos os campos obrigatórios.', 'error');
        return;
    }
    
    // Validar CPF (11 dígitos)
    const cpfNumeros = dados.cpf.replace(/\D/g, '');
    if (cpfNumeros.length !== 11) {
        showAlert('CPF inválido. Digite os 11 dígitos.', 'error');
        return;
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(dados.email)) {
        showAlert('E-mail inválido.', 'error');
        return;
    }
    
    // Mostrar loading
    document.getElementById('cadastroForm').style.display = 'none';
    document.getElementById('loading').classList.add('show');
    
    try {
        // Salvar no Firestore
        const docRef = await addDoc(collection(db, 'cadastros_odonto'), dados);
        
        // Enviar notificação por e-mail
        try {
            await fetch('https://formspree.io/f/mqakaeyk', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    _replyto: 'viale.elv@gmail.com',
                    _subject: '🦷 Novo Cadastro - Plano Odontológico Diu Vitae',
                    nome: dados.nome,
                    cpf: dados.cpf,
                    celular: dados.celular,
                    email: dados.email,
                    mensagem: `Novo colaborador cadastrado!\n\nNome: ${dados.nome}\nCPF: ${dados.cpf}\nCelular: ${dados.celular}\nE-mail: ${dados.email}\n\nAcesse o painel admin para ver detalhes completos.`
                })
            });
        } catch (emailError) {
            console.log('Erro ao enviar e-mail (não crítico):', emailError);
            // Não bloqueia o cadastro se e-mail falhar
        }
        
        // Mostrar sucesso
        document.getElementById('loading').classList.remove('show');
        document.getElementById('successMessage').style.display = 'block';
        
    } catch (error) {
        console.error('Erro ao salvar:', error);
        document.getElementById('loading').classList.remove('show');
        document.getElementById('cadastroForm').style.display = 'block';
        showAlert('Erro ao enviar cadastro: ' + error.message, 'error');
    }
});
