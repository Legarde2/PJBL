import "./../styles/CardStyle.css";

function Card({ user, onDelete, onEdit, onView }) {
    return (
        <div className="containerCard">
            <div onClick={() => onView(user)} style={{ cursor: 'pointer' }}>
                <strong>Nome:</strong> {user.nome}<br />
                <strong>Telefone:</strong> {user.telefone}
            </div>
            
            <div className="card-actions" style={{ marginTop: '10px', display: 'flex', gap: '5px' }}>
                <button className="btn-edit" onClick={() => onEdit(user)}>✏️ Editar</button>
                <button className="btn-delete" onClick={() => onDelete(user.id)}>🗑️ Excluir</button>
            </div>
        </div>
    );
}

export default Card;
