import { db } from "../db.js";

// READ
export const getUsers = (_, res) => {
    const q = "SELECT idusuarios AS id, nome, idade, cpf, rg, telefone FROM usuarios";
    db.query(q, (err, data) => {
        if (err) return res.json(err);
        return res.status(200).json(data);
    });
};

// CREATE
export const addUser = (req, res) => {
    const q = "INSERT INTO usuarios(`nome`, `idade`, `cpf`, `rg`, `telefone`) VALUES(?)";
    const values = [
        req.body.nome,
        req.body.idade,
        req.body.cpf,
        req.body.rg,
        req.body.telefone,
    ];

    db.query(q, [values], (err) => {
        if (err) return res.json(err);
        return res.status(200).json("Usuário criado com sucesso.");
    });
};

// UPDATE
export const updateUser = (req, res) => {
    const q = "UPDATE usuarios SET `nome` = ?, `idade` = ?, `cpf` = ?, `rg` = ?, `telefone` = ? WHERE `idusuarios` = ?";
    const values = [
        req.body.nome,
        req.body.idade,
        req.body.cpf,
        req.body.rg,
        req.body.telefone,
    ];

    db.query(q, [...values, req.params.id], (err, result) => {
        if (err) return res.json(err);
        if (result.affectedRows === 0) return res.status(404).json("Usuário não encontrado.");
        return res.status(200).json("Usuário atualizado com sucesso.");
    });
};

// DELETE
export const deleteUser = (req, res) => {
    const q = "DELETE FROM usuarios WHERE `idusuarios` = ?";
    db.query(q, [req.params.id], (err, result) => {
        if (err) return res.json(err);
        if (result.affectedRows === 0) return res.status(404).json("Usuário não encontrado.");
        return res.status(200).json("Usuário deletado com sucesso.");
    });
};
