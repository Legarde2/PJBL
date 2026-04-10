import React, { useState, useEffect } from "react";
import "../styles/Form.css";

export default function Form({ getUsers, onEdit, setOnEdit }) {
    const [user, setUser] = useState({ nome: "", idade: "", cpf: "", rg: "", telefone: "" });

    useEffect(() => {
        if (onEdit) setUser(onEdit);
    }, [onEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const method = onEdit ? "PUT" : "POST";
        const url = onEdit ? `http://localhost:8800/${onEdit.id}` : "http://localhost:8800";

        fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        })
        .then(() => {
            getUsers();
            setUser({ nome: "", idade: "", cpf: "", rg: "", telefone: "" });
            setOnEdit(null);
        });
    };

    return (
        <form className="form-container" onSubmit={handleSubmit}>
            <input placeholder="Nome" value={user.nome || ""} onChange={e => setUser({...user, nome: e.target.value})} required />
            <input placeholder="Idade" value={user.idade || ""} onChange={e => setUser({...user, idade: e.target.value})} required />
            <input placeholder="CPF" value={user.cpf || ""} onChange={e => setUser({...user, cpf: e.target.value})} required />
            <input placeholder="RG" value={user.rg || ""} onChange={e => setUser({...user, rg: e.target.value})} required />
            <input placeholder="Telefone" value={user.telefone || ""} onChange={e => setUser({...user, telefone: e.target.value})} required />
            <button type="submit">SALVAR</button>
        </form>
    );
}
