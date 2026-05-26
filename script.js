// 1. O "Banco de Dados" (JSON simulando as tabelas com os novos dados)
const database = {
    funcionarios: [
        { 
            matricula: "FNC-001", 
            nome: "Ana Clara Moreira", 
            cargo: "CEO", 
            horario: "09:00 - 18:00", 
            horas_extras: "0h",
            nivel_acesso: "Nível 5 (Irrestrito)"
        },
        { 
            matricula: "FNC-003", 
            nome: "Fábio Amaral (Sr. F.A.)", 
            cargo: "Diretor Administrativo", 
            horario: "09:00 - 23:15", // Pista solicitada!
            horas_extras: "45h",
            nivel_acesso: "Nível 4 (Admin/Contratos)"
        },
        { 
            matricula: "FNC-004", 
            nome: "Antônia Ramos", 
            cargo: "Diretora de Marketing", 
            horario: "09:00 - 20:45", // Pista solicitada!
            horas_extras: "12h",
            nivel_acesso: "Nível 3 (Marketing)"
        },
        { 
            matricula: "FNC-005", 
            nome: "Kelly Souza", 
            cargo: "Assistente Administrativa", 
            horario: "10:00 - 17:00", // Pista solicitada!
            horas_extras: "0h",
            nivel_acesso: "Nível 2 (Geral)"
        },
        { 
            matricula: "FNC-015", 
            nome: "Arnaldo Gonçalves", 
            cargo: "Programador", 
            horario: "09:00 - 21:14", // Pista solicitada!
            horas_extras: "38h",
            nivel_acesso: "Nível 2 (Dev/Rede)"
        },
        { 
            matricula: "FNC-016", 
            nome: "Bruna Rataque", 
            cargo: "Programadora", 
            horario: "10:00 - 19:00", // Pista solicitada!
            horas_extras: "10h",
            nivel_acesso: "Nível 2 (Dev/Rede)"
        },
        { 
            matricula: "FNC-017", 
            nome: "Davi Cezaretti", 
            cargo: "Game Designer", 
            horario: "09:00 - 18:00", // Pista solicitada!
            horas_extras: "5h",
            nivel_acesso: "Nível 2 (Dev/Rede)"
        },
        { 
            matricula: "FNC-022", 
            nome: "Narley Farques", 
            cargo: "Analista de Cibersegurança", 
            horario: "09:00 - 18:00", 
            horas_extras: "2h",
            nivel_acesso: "Nível 4 (TI/Servidores)"
        },
        { 
            matricula: "FNC-033", 
            nome: "Leonardo Parente (Léo)", 
            cargo: "Faxineiro", 
            horario: "08:00 - 21:39", // Pista solicitada!
            horas_extras: "15h",
            nivel_acesso: "Nível 1 (Acesso Limpeza)"
        }
    ]
};

// Mapeamento de nomes amigáveis para as colunas do Banco
const labelsColunas = {
    matricula: "Matrícula (PK)",
    nome: "Nome do Trabalhador",
    cargo: "Cargo Ocupado",
    horario: "Horário (Entrada - Saída)",
    horas_extras: "Horas Extras Mês",
    nivel_acesso: "Nível de Acesso"
};

// 2. Elementos da Interface
const selectColuna = document.getElementById('select-coluna');
const btnExecutar = document.getElementById('btn-executar');
const tableHeadRow = document.getElementById('table-head-row');
const tableBody = document.getElementById('table-body');

// 3. Função para renderizar a tabela com base na "Query"
function executarConsulta() {
    const colunaSelecionada = selectColuna.value;
    const dados = database.funcionarios; 

    // Limpar tabela atual
    tableHeadRow.innerHTML = '';
    tableBody.innerHTML = '';

    // LÓGICA CHAVE: As colunas padrões que sempre aparecem (Apenas 3)
    let colunasParaMostrar = ['matricula', 'nome', 'cargo']; 
    
    // Adiciona a coluna extra escolhida no "Puxar", se houver alguma selecionada
    if (colunaSelecionada !== '') {
        colunasParaMostrar.push(colunaSelecionada);
    }

    // Gerar HTML do Cabeçalho (<th>)
    colunasParaMostrar.forEach(coluna => {
        const th = document.createElement('th');
        th.textContent = labelsColunas[coluna];
        tableHeadRow.appendChild(th);
    });

    // Gerar HTML das Linhas (<tr> e <td>)
    dados.forEach(registro => {
        const tr = document.createElement('tr');
        
        colunasParaMostrar.forEach(coluna => {
            const td = document.createElement('td');
            
            // Formatando a Matrícula como um link de sistema clicável
            if (coluna === 'matricula') {
                td.innerHTML = `<span class="link-fk" onclick="alert('Acessando ficha de ${registro.nome}...')">${registro[coluna]}</span>`;
            } 
            else {
                td.textContent = registro[coluna];
            }
            tr.appendChild(td);
        });
        
        tableBody.appendChild(tr);
    });
}

// 4. Adicionar evento de clique no botão
btnExecutar.addEventListener('click', executarConsulta);

// 5. Executar a consulta padrão (só 3 colunas) assim que a página carregar
window.onload = executarConsulta;