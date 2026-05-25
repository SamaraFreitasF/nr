// controllers/obraController.js
var obraModel = require("../models/obraModel");

async function listar(req, res) {
    try {
        var filtros = {
            regiao: req.query.regiao || null,
            status: req.query.status || null,
            busca:  req.query.busca  || null
        };
        var obras = await obraModel.listarTodas(filtros);
        return res.status(200).json(obras);
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

async function buscarPorId(req, res) {
    try {
        var resultado = await obraModel.buscarPorId(req.params.id);
        if (resultado.length === 0) return res.status(404).json({ erro: "Obra não encontrada" });
        return res.status(200).json(resultado[0]);
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

async function cadastrar(req, res) {
    var { nome, descricao, regiao, status, progresso, data_inicio, data_fim, lat, lng, fk_empresa } = req.body;

    if (!nome)    return res.status(400).send("Nome da obra é obrigatório");
    if (!regiao)  return res.status(400).send("Região é obrigatória");

    try {
        var resultado = await obraModel.cadastrar({ nome, descricao, regiao, status, progresso, data_inicio, data_fim, lat, lng, fk_empresa });
        return res.status(201).json({ id: resultado.insertId, mensagem: "Obra cadastrada com sucesso" });
    } catch (erro) {
        return res.status(500).json({ erro: erro.sqlMessage || erro.message });
    }
}

async function atualizar(req, res) {
    try {
        await obraModel.atualizar(req.params.id, req.body);
        return res.status(200).json({ mensagem: "Obra atualizada" });
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

async function excluir(req, res) {
    try {
        await obraModel.excluir(req.params.id);
        return res.status(200).json({ mensagem: "Obra excluída" });
    } catch (erro) {
        return res.status(500).json({ erro: erro.message });
    }
}

module.exports = { listar, buscarPorId, cadastrar, atualizar, excluir };
