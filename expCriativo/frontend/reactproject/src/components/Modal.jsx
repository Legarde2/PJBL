import React from "react";
import "./../styles/Modalstyle.css";

export default function Modal({ user, onClose }) {
  if (!user) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Detalhes do Usuário</h2>
        <div className="modal-info">
          <p className="nome"><strong>Nome:</strong> {user.nome}</p>
          <p className="idade"><strong>Idade:</strong> {user.idade}</p>
          <p className="cpf"><strong>CPF:</strong> {user.cpf}</p>
          <p className="rg"><strong>RG:</strong> {user.rg}</p>
          <p className="telefone"><strong>Telefone:</strong> {user.telefone}</p>
        </div>
      </div>
    </div>
  );
}
