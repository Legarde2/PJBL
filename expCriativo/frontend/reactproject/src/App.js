import { useEffect, useState } from "react";
import "./App.css";
import Form from "./components/Form"; // Garante que criaste este ficheiro
import DataList from "./components/DataList";
import Modal from "./components/Modal";

function App() {
  const [users, setUsers] = useState([]);
  const [onEdit, setOnEdit] = useState(null); // Guarda o utilizador que clicaste para editar
  const [modalUser, setModalUser] = useState(null); // Guarda o utilizador para ver detalhes

  // Função para ir buscar os dados ao Backend
  const getUsers = () => {
    fetch("http://localhost:8800")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Erro ao carregar:", err));
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="App">
      <header className="header">
        <h1>Gerenciador de Usuários</h1>
        <p>Desenvolvido por: Gustavo Lisboa Prestes</p>
      </header>

      <div className="container">
        {/* Formulário recebe a função de atualizar a lista e o estado de edição */}
        <Form getUsers={getUsers} onEdit={onEdit} setOnEdit={setOnEdit} />
        
        {/* Lista recebe os utilizadores e as funções de editar/visualizar */}
        <DataList 
          users={users} 
          getUsers={getUsers} 
          setOnEdit={setOnEdit} 
          setModalUser={setModalUser} 
        />
      </div>

      {/* Se houver um utilizador selecionado, mostra o Modal de Detalhes */}
      {modalUser && (
        <Modal user={modalUser} onClose={() => setModalUser(null)} />
      )}
    </div>
  );
}

export default App;