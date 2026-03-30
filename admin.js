// ⚠️ IMPORTAÇÕES FIREBASE
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js';
import { getFirestore, collection, doc, updateDoc, deleteDoc, onSnapshot, query, orderBy } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js';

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

const SENHA_CORRETA = 'guitar182';
let todosCadastros = [];
let unsubscribe = null;

// Login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const senha = document.getElementById('senha').value;
    const erro = document.getElementById('loginError');
    
    if (senha === SENHA_CORRETA) {
        sessionStorage.setItem('rh_autenticado', 'true');
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminPanel').classList.add('show');
        iniciarSincronizacao();
    } else {
        erro.textContent = '❌ Senha incorreta. Tente novamente.';
        erro.classList.add('show');
        document.getElementById('senha').value = '';
        document.getElementById('senha').focus();
        
        setTimeout(() => {
            erro.classList.remove('show');
        }, 3000);
    }
});

// Verificar autenticação
window.addEventListener('load', () => {
    if (sessionStorage.getItem('rh_autenticado') === 'true') {
        document.getElementById('loginScreen').style.display = 'none';
        document.getElementById('adminPanel').classList.add('show');
        iniciarSincronizacao();
    }
});

// Logout
function logout() {
    if (confirm('Tem certeza que deseja sair?')) {
        if (unsubscribe) unsubscribe();
        sessionStorage.removeItem('rh_autenticado');
        location.reload();
    }
}
window.logout = logout;

// Iniciar sincronização
function iniciarSincronizacao() {
    const q = query(collection(db, 'cadastros_odonto'), orderBy('dataCadastro', 'desc'));
    
    unsubscribe = onSnapshot(q, (snapshot) => {
        todosCadastros = [];
        snapshot.forEach((docSnap) => {
            todosCadastros.push({
                id: docSnap.id,
                ...docSnap.data()
            });
        });
        
        atualizarEstatisticas();
        renderizarTabela(todosCadastros);
    }, (error) => {
        console.error('Erro ao carregar cadastros:', error);
        alert('Erro ao carregar dados: ' + error.message);
    });
}

// Atualizar estatísticas
function atualizarEstatisticas() {
    const total = todosCadastros.length;
    const pendentes = todosCadastros.filter(c => c.status === 'pendente').length;
    const processados = todosCadastros.filter(c => c.status === 'processado').length;
    
    document.getElementById('statsContainer').innerHTML = `
        <div class="stat-card green">
            <div class="number">${total}</div>
            <div class="label">Total de Cadastros</div>
        </div>
        <div class="stat-card orange">
            <div class="number">${pendentes}</div>
            <div class="label">Pendentes</div>
        </div>
        <div class="stat-card blue">
            <div class="number">${processados}</div>
            <div class="label">Processados</div>
        </div>
    `;
}

// Renderizar tabela
function renderizarTabela(cadastros) {
    const tbody = document.getElementById('tabelaCadastros');
    
    if (cadastros.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6">
                    <div class="empty-state">
                        <p style="font-size: 18px; margin-bottom: 10px;">📭 Nenhum cadastro encontrado</p>
                        <p style="font-size: 14px;">Os cadastros dos colaboradores aparecerão aqui automaticamente.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = cadastros.map(cad => {
        const data = cad.dataCadastro ? 
            new Date(cad.dataCadastro.toDate()).toLocaleString('pt-BR') : 
            'Aguardando...';
        
        const statusClass = cad.status || 'pendente';
        const statusLabel = statusClass === 'pendente' ? 'Pendente' : 'Processado';
        
        const celular = cad.celular.replace(/\D/g, '');
        
        return `
            <tr>
                <td><strong>${cad.nome}</strong></td>
                <td>${cad.cpf}</td>
                <td>${cad.celular}</td>
                <td>${data}</td>
                <td><span class="badge ${statusClass}">${statusLabel}</span></td>
                <td style="white-space: nowrap;">
                    <button class="btn-action btn-view" onclick='verDetalhes("${cad.id}")' title="Ver detalhes">
                        👁️ Ver
                    </button>
                    <button class="btn-action btn-whatsapp" onclick='abrirWhatsApp("${celular}", "${cad.nome}")' title="Enviar WhatsApp">
                        💬 WhatsApp
                    </button>
                    <button class="btn-action btn-delete" onclick='excluirCadastro("${cad.id}")' title="Excluir">
                        🗑️ Excluir
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Filtrar cadastros
function filtrarCadastros() {
    const status = document.getElementById('filtroStatus').value;
    const busca = document.getElementById('buscaNome').value.toLowerCase();
    
    let filtrados = todosCadastros;
    
    if (status) filtrados = filtrados.filter(c => (c.status || 'pendente') === status);
    if (busca) filtrados = filtrados.filter(c => c.nome.toLowerCase().includes(busca));
    
    renderizarTabela(filtrados);
}
window.filtrarCadastros = filtrarCadastros;

// Ver detalhes
function verDetalhes(id) {
    const cad = todosCadastros.find(c => c.id === id);
    if (!cad) return;
    
    const data = cad.dataCadastro ? 
        new Date(cad.dataCadastro.toDate()).toLocaleString('pt-BR') : 
        'Aguardando...';
    
    const estadoCivilMap = {
        's': 'Solteiro(a)', 'c': 'Casado(a)', 'd': 'Divorciado(a)',
        'v': 'Viúvo(a)', 'u': 'União Estável'
    };
    
    document.getElementById('modalBody').innerHTML = `
        <div class="info-grid">
            <div class="info-item">
                <div class="label">Nome Completo</div>
                <div class="value">${cad.nome}</div>
            </div>
            <div class="info-item">
                <div class="label">CPF</div>
                <div class="value">${cad.cpf}</div>
            </div>
            <div class="info-item">
                <div class="label">RG</div>
                <div class="value">${cad.rg}</div>
            </div>
            <div class="info-item">
                <div class="label">Data de Nascimento</div>
                <div class="value">${new Date(cad.dataNascimento).toLocaleDateString('pt-BR')}</div>
            </div>
            <div class="info-item">
                <div class="label">Sexo</div>
                <div class="value">${cad.sexo === 'm' ? 'Masculino' : 'Feminino'}</div>
            </div>
            <div class="info-item">
                <div class="label">Estado Civil</div>
                <div class="value">${estadoCivilMap[cad.estadoCivil] || cad.estadoCivil}</div>
            </div>
            <div class="info-item">
                <div class="label">Nome da Mãe</div>
                <div class="value">${cad.nomeMae}</div>
            </div>
            <div class="info-item">
                <div class="label">Celular</div>
                <div class="value">${cad.celular}</div>
            </div>
            <div class="info-item">
                <div class="label">E-mail</div>
                <div class="value">${cad.email}</div>
            </div>
            <div class="info-item">
                <div class="label">Data de Admissão</div>
                <div class="value">${new Date(cad.dataAdmissao).toLocaleDateString('pt-BR')}</div>
            </div>
            <div class="info-item">
                <div class="label">CNS</div>
                <div class="value">${cad.cns || 'Não informado'}</div>
            </div>
        </div>
        
        <h3 style="margin-top: 20px; margin-bottom: 10px; color: #2E7D32;">📍 Endereço</h3>
        <div class="info-grid">
            <div class="info-item">
                <div class="label">CEP</div>
                <div class="value">${cad.cep}</div>
            </div>
            <div class="info-item">
                <div class="label">Logradouro</div>
                <div class="value">${cad.logradouro}, ${cad.numero}</div>
            </div>
            <div class="info-item">
                <div class="label">Complemento</div>
                <div class="value">${cad.complemento || 'Não informado'}</div>
            </div>
            <div class="info-item">
                <div class="label">Bairro</div>
                <div class="value">${cad.bairro}</div>
            </div>
            <div class="info-item">
                <div class="label">Cidade/UF</div>
                <div class="value">${cad.cidade} - ${cad.uf}</div>
            </div>
        </div>
        
        <div style="margin-top: 20px; display: flex; gap: 10px;">
            <button class="btn-action btn-whatsapp" onclick='abrirWhatsApp("${cad.celular.replace(/\D/g, '')}", "${cad.nome}")' 
                    style="flex: 1; padding: 12px;">
                💬 Enviar WhatsApp
            </button>
            <button class="btn-action btn-delete" onclick='excluirCadastro("${cad.id}")' 
                    style="flex: 1; padding: 12px;">
                🗑️ Excluir
            </button>
        </div>
    `;
    
    document.getElementById('modalDetalhes').classList.add('show');
}
window.verDetalhes = verDetalhes;

// Fechar modal
function fecharModal() {
    document.getElementById('modalDetalhes').classList.remove('show');
}
window.fecharModal = fecharModal;

document.getElementById('modalDetalhes').addEventListener('click', function(e) {
    if (e.target === this) fecharModal();
});

// Abrir WhatsApp
function abrirWhatsApp(celular, nome) {
    const mensagem = `Olá ${nome}! Recebemos seu cadastro no plano odontológico da Diu Vitae. Em breve entraremos em contato com mais informações.`;
    const url = `https://wa.me/55${celular}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
}
window.abrirWhatsApp = abrirWhatsApp;

// Excluir cadastro
async function excluirCadastro(id) {
    const cad = todosCadastros.find(c => c.id === id);
    if (!cad) return;
    
    if (confirm(`⚠️ ATENÇÃO\n\nTem certeza que deseja EXCLUIR o cadastro de:\n\n${cad.nome}\n\nEsta ação não pode ser desfeita!`)) {
        try {
            await deleteDoc(doc(db, 'cadastros_odonto', id));
            fecharModal();
            alert('✅ Cadastro excluído com sucesso!');
        } catch (error) {
            console.error('Erro ao excluir:', error);
            alert('Erro ao excluir cadastro: ' + error.message);
        }
    }
}
window.excluirCadastro = excluirCadastro;

// EXPORTAR PLANILHA EXCEL
function exportarPlanilha() {
    if (todosCadastros.length === 0) {
        alert('Não há cadastros para exportar.');
        return;
    }
    
    // Preparar dados para planilha
    const dados = todosCadastros.map(cad => {
        const dataInclusao = new Date().toISOString().split('T')[0];
        
        return [
            'Inclusão (I)',          // Tipo de Movimentação
            'JRS',                    // Nº Contrato (fixo por enquanto)
            '',                       // Cód. Cartão Titular (vazio)
            '',                       // Cód. Cartão Dependente (vazio)
            '00 – titular',          // Relação de Dependência
            cad.dataNascimento,      // Data de Nascimento
            cad.sexo,                // Sexo
            cad.estadoCivil,         // Estado Civil
            dataInclusao,            // Data Inclusão
            '',                       // Código do Plano (preencher depois)
            cad.nome,                // Nome Beneficiário
            cad.cpf.replace(/\D/g, ''), // CPF
            cad.dataAdmissao,        // Data de Admissão
            cad.nomeMae,             // Nome de mãe
            cad.logradouro,          // Endereço
            cad.numero,              // Número
            cad.complemento || '',   // Complemento
            cad.bairro,              // Bairro
            cad.cidade,              // Cidade
            cad.uf,                  // UF
            cad.cep,                 // CEP
            '',                       // Vazio (col V)
            '',                       // Vazio (col W)
            '',                       // Vazio (col X)
            '',                       // Vazio (col Y)
            cad.cns || '',           // Cartão Nacional de Saúde
            cad.celular.match(/\d{2}/)[0], // DDD Celular
            cad.celular.replace(/\D/g, '').substring(2), // Celular
            cad.email,               // E-mail
            '',                       // Enviar e-mail
            '',                       // Motivo de Exclusão
            cad.rg                   // RG
        ];
    });
    
    // Cabeçalho
    const cabecalho = [
        'Tipo de Movimentação', 'Nº Contrato', 'Cód. Cartão Titular', 'Cód. Cartão Dependente',
        'Relação de Dependência', 'Data de Nascimento', 'sexo', 'Estado Civil',
        'Data Inclusão / Exclusão', 'Código do Plano', 'Nome Beneficiário', 'CPF',
        'Data de Admissão', 'Nome de mãe', 'Endereço', 'Número', 'Complemento',
        'Bairro', 'Cidade', 'UF', 'CEP', '', '', '', '',
        'Cartão Nacional de Saúde', 'DDD Celular', 'Celular', 'E-mail',
        'Enviar e-mail', 'Motivo de Exclusão', 'RG'
    ];
    
    // Criar planilha
    const ws = XLSX.utils.aoa_to_sheet([cabecalho, ...dados]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Cadastros Odonto');
    
    // Baixar
    const dataAtual = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `Plano_Odonto_DiuVitae_${dataAtual}.xlsx`);
}
window.exportarPlanilha = exportarPlanilha;
