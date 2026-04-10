import React from "react";
import "./../styles/DataListStyle.css";
import Card from "./Card";

function DataList({ users, getUsers, setOnEdit, setModalUser }) {
    const handleDelete = (id) => {
        if (window.confirm("Tem certeza que deseja excluir este registro?")) {
            fetch(`http://localhost:8800/${id}`, { method: "DELETE" })
            .then(() => {
                getUsers();
                alert("Usuário excluído com sucesso!");
            })
            .catch((err) => console.error(err));
        }
    };

    return (
        <div className="containerDataList">
            {users.map((item) => (
                <Card 
                    key={item.id} 
                    user={item} 
                    onDelete={handleDelete} 
                    onEdit={setOnEdit} 
                    onView={setModalUser} 
                />
            ))}
            {users.length === 0 && <p>Nenhum usuário cadastrado.</p>}
        </div>
    );
}

export default DataList;
