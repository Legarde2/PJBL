import React, { useState, useEffect } from "react";
import Form from "./components/Form";
import DataList from "./components/DataList";
import Modal from "./components/Modal";

function App() {
  const [users, setUsers] = useState([]);
  const [onEdit, setOnEdit] = useState(null);
  const [modalUser, setModalUser] = useState(null);

  const getUsers = () => {
    fetch("http://localhost:8800/")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div>
      <header>
        <h1>Gerenciador de Usuários</h1>
        <p>Desenvolvido por: Gustavo Lisboa Prestes</p>
      </header>

      <Form getUsers={getUsers} onEdit={onEdit} setOnEdit={setOnEdit} />

      <DataList
        users={users}
        getUsers={getUsers}
        setOnEdit={setOnEdit}
        setModalUser={setModalUser}
      />

      {modalUser && <Modal user={modalUser} onClose={() => setModalUser(null)} />}
    </div>
  );
}

export default App;
