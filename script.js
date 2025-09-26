function toggleAnswer(answerId) {
    const answerElement = document.getElementById(answerId);
    
    // Remove os asteriscos da resposta
    let answerText = answerElement.textContent || answerElement.innerText;
    answerText = answerText.replace(/\*\*/g, '');
    
    // Atualiza o conteúdo sem asteriscos
    answerElement.textContent = answerText;
    
    // Alterna a visibilidade
    if (answerElement.style.display === 'none' || answerElement.style.display === '') {
        answerElement.style.display = 'block';
        answerElement.style.backgroundColor = '#f0f8f0';
        answerElement.style.padding = '10px';
        answerElement.style.marginTop = '5px';
        answerElement.style.borderLeft = '3px solid #4CAF50';
        answerElement.style.borderRadius = '4px';
    } else {
        answerElement.style.display = 'none';
    }
}

// Adiciona botões para mostrar/ocultar todas as respostas
document.addEventListener('DOMContentLoaded', function() {
    // Cria container para botões
    const buttonContainer = document.createElement('div');
    buttonContainer.style.textAlign = 'center';
    buttonContainer.style.margin = '20px 0';
    
    // Botão para mostrar todas
    const showAllBtn = document.createElement('button');
    showAllBtn.textContent = 'Mostrar Todas as Respostas';
    showAllBtn.onclick = showAllAnswers;
    showAllBtn.style.backgroundColor = '#4CAF50';
    showAllBtn.style.color = 'white';
    showAllBtn.style.border = 'none';
    showAllBtn.style.padding = '10px 20px';
    showAllBtn.style.margin = '0 10px';
    showAllBtn.style.borderRadius = '4px';
    showAllBtn.style.cursor = 'pointer';
    
    // Botão para ocultar todas
    const hideAllBtn = document.createElement('button');
    hideAllBtn.textContent = 'Ocultar Todas as Respostas';
    hideAllBtn.onclick = hideAllAnswers;
    hideAllBtn.style.backgroundColor = '#f44336';
    hideAllBtn.style.color = 'white';
    hideAllBtn.style.border = 'none';
    hideAllBtn.style.padding = '10px 20px';
    hideAllBtn.style.margin = '0 10px';
    hideAllBtn.style.borderRadius = '4px';
    hideAllBtn.style.cursor = 'pointer';
    
    // Adiciona botões ao container
    buttonContainer.appendChild(showAllBtn);
    buttonContainer.appendChild(hideAllBtn);
    
    // Insere os botões no início do container
    const container = document.querySelector('.container');
    container.insertBefore(buttonContainer, container.firstChild);
    
    // Aplica estilos consistentes a todos os botões de resposta
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    toggleButtons.forEach(button => {
        button.style.backgroundColor = '#008CBA';
        button.style.color = 'white';
        button.style.border = 'none';
        button.style.padding = '5px 10px';
        button.style.marginLeft = '10px';
        button.style.borderRadius = '3px';
        button.style.cursor = 'pointer';
        button.style.fontSize = '12px';
    });
    
    // Aplica estilos consistentes a todas as respostas
    const answers = document.querySelectorAll('.answer');
    answers.forEach(answer => {
        answer.style.display = 'none';
        answer.style.fontWeight = 'bold';
        answer.style.color = '#2E8B57';
    });
});

// Remove todos os asteriscos da página
function removeAllAsterisks() {
    // Seleciona todos os elementos do body
    const allElements = document.querySelectorAll('body *');

    allElements.forEach(el => {
        // Remove asteriscos do texto
        if (el.children.length === 0 && el.textContent) { // só elementos sem filhos
            el.textContent = el.textContent.replace(/\*/g, '');
        }
    });
}

// Chama a função quando a página carrega
window.onload = removeAllAsterisks;

// Função que remove todos os asteriscos da página
function removeAllAsterisks() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while (node = walker.nextNode()) {
        node.nodeValue = node.nodeValue.replace(/\*/g, '');
    }
}

// Executa quando a página termina de carregar
window.addEventListener('DOMContentLoaded', removeAllAsterisks);