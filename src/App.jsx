import { useState, useEffect } from 'react';
import './App.css';

const HEADERS = {
  'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
  'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
  'Content-Type': 'application/json',
};

const URL = 'https://parseapi.back4app.com/parse/classes/Tarefa';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [novoTitulo, setNovoTitulo] = useState('');
  const [carregando, setCarregando] = useState(true);


  useEffect(() => {
    fetch(URL, { headers: HEADERS })
      .then((res) => res.json())
      .then((dados) => {
        setTarefas(dados.results || []);
        setCarregando(false);
      })
      .catch((erro) => {
        console.error('Erro ao buscar tarefas:', erro);
        setCarregando(false);
      });
  }, []);

    async function adicionarTarefa(e) {
    e.preventDefault();
    const tituloLimpo = novoTitulo.trim();
    if (!tituloLimpo) return;

    try {
      const resposta = await fetch(URL, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({ titulo: tituloLimpo }),
      });

      const criado = await resposta.json();

      if (criado.objectId) {
        setTarefas((listaAtual) => [
          ...listaAtual,
          { objectId: criado.objectId, titulo: tituloLimpo },
        ]);
        setNovoTitulo('');
      }
    } catch (erro) {
      console.error('Erro ao adicionar tarefa:', erro);
    }
  }

  async function excluirTarefa(objectId) {
    try {
      const resposta = await fetch(`${URL}/${objectId}`, {
        method: 'DELETE',
        headers: HEADERS,
      });

      if (resposta.ok) {
        setTarefas((listaAtual) =>
          listaAtual.filter((tarefa) => tarefa.objectId !== objectId)
        );
      }
    } catch (erro) {
      console.error('Erro ao excluir tarefa:', erro);
    }
  }

  return (
    <main className="container">
      <h1>Minha Lista de Tarefas</h1>

      <form onSubmit={adicionarTarefa} className="form-tarefa">
        <input
          type="text"
          placeholder="Digite uma nova tarefa..."
          value={novoTitulo}
          onChange={(e) => setNovoTitulo(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      {carregando ? (
        <p className="status">Carregando tarefas...</p>
      ) : tarefas.length === 0 ? (
        <p className="status">Nenhuma tarefa cadastrada.</p>
      ) : (
        <ul className="lista-tarefas">
          {tarefas.map((tarefa) => (
            <li key={tarefa.objectId} className="item-tarefa">
              <span>{tarefa.titulo}</span>
              <button
                type="button"
                className="btn-excluir"
                onClick={() => excluirTarefa(tarefa.objectId)}
              >
                Excluir
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default App;