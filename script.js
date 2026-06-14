/* Configurações Gerais */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background-color: #f4f7f5;
    color: #333;
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

header {
    background-color: #2e6f40;
    color: white;
    text-align: center;
    padding: 2rem 1rem;
}

header h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
}

main {
    flex: 1;
    max-width: 800px;
    width: 100%;
    margin: 2rem auto;
    padding: 0 1rem;
}

/* Container das Abas (Botões) */
.tabs-container {
    display: flex;
    justify-content: space-around;
    background-color: #e2ede4;
    border-radius: 8px 8px 0 0;
    overflow: hidden;
}

.tab-btn {
    flex: 1;
    padding: 1rem;
    border: none;
    background: none;
    font-size: 1rem;
    font-weight: 600;
    color: #555;
    cursor: pointer;
    transition: all 0.3s ease;
}

.tab-btn:hover {
    background-color: #d0e1d4;
    color: #2e6f40;
}

/* Aba Ativa */
.tab-btn.active {
    background-color: #2e6f40;
    color: white;
}

/* Conteúdo das Abas */
.content-container {
    background-color: white;
    padding: 2rem;
    border-radius: 0 0 8px 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.tab-content {
    display: none; /* Esconde todas por padrão */
    animation: fadeIn 0.5s ease;
}

/* Mostra apenas a aba ativa */
.tab-content.active {
    display: block;
}

.tab-content h2 {
    color: #2e6f40;
    margin-bottom: 1rem;
}

.tab-content p {
    line-height: 1.6;
    margin-bottom: 1.5rem;
    color: #666;
}

.tab-content ul {
    list-style-position: inside;
}

.tab-content li {
    margin-bottom: 0.8rem;
    line-height: 1.4;
}

/* Animação suave de transição */
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}

footer {
    background-color: #1e3d24;
    color: #a3c7ad;
    text-align: center;
    padding: 1rem;
    font-size: 0.9rem;
    margin-top: auto;
}