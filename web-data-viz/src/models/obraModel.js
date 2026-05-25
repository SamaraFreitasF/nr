// models/obraModel.js
var database = require("../database/config");

function listarTodas(filtros) {
    var where = "WHERE 1=1";
    var params = [];

    if (filtros.regiao && filtros.regiao !== "all") {
        where += " AND regiao = ?";
        params.push(filtros.regiao);
    }
    if (filtros.status) {
        where += " AND status = ?";
        params.push(filtros.status);
    }
    if (filtros.busca) {
        where += " AND (nome LIKE ? OR regiao LIKE ?)";
        params.push(`%${filtros.busca}%`, `%${filtros.busca}%`);
    }

    var sql = `
        SELECT id, nome, descricao, regiao, status, progresso,
               DATE_FORMAT(data_inicio, '%d/%m/%Y') AS data_inicio,
               DATE_FORMAT(data_fim,    '%d/%m/%Y') AS data_fim,
               lat, lng
        FROM obra
        ${where}
        ORDER BY criado_em DESC
    `;
    return database.executar(sql, params);
}

function buscarPorId(id) {
    var sql = `
        SELECT id, nome, descricao, regiao, status, progresso,
               DATE_FORMAT(data_inicio, '%d/%m/%Y') AS data_inicio,
               DATE_FORMAT(data_fim,    '%d/%m/%Y') AS data_fim,
               lat, lng
        FROM obra WHERE id = ?
    `;
    return database.executar(sql, [id]);
}

function resumo() {
    var sql = `SELECT * FROM vw_resumo_obras`;
    return database.executar(sql);
}

function paraMapa(regiao) {
    var where = regiao && regiao !== "all" ? "WHERE regiao = ?" : "";
    var params = regiao && regiao !== "all" ? [regiao] : [];
    var sql = `SELECT * FROM vw_obras_mapa ${where}`;
    return database.executar(sql, params);
}

function cadastrar(dados) {
    var sql = `
        INSERT INTO obra (nome, descricao, regiao, status, progresso, data_inicio, data_fim, lat, lng, fk_empresa)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    return database.executar(sql, [
        dados.nome, dados.descricao, dados.regiao, dados.status || "planejada",
        dados.progresso || 0, dados.data_inicio, dados.data_fim,
        dados.lat, dados.lng, dados.fk_empresa
    ]);
}

function atualizar(id, dados) {
    var sql = `
        UPDATE obra SET nome=?, descricao=?, regiao=?, status=?, progresso=?,
                        data_inicio=?, data_fim=?, lat=?, lng=?
        WHERE id=?
    `;
    return database.executar(sql, [
        dados.nome, dados.descricao, dados.regiao, dados.status,
        dados.progresso, dados.data_inicio, dados.data_fim,
        dados.lat, dados.lng, id
    ]);
}

function excluir(id) {
    return database.executar("DELETE FROM obra WHERE id = ?", [id]);
}

module.exports = { listarTodas, buscarPorId, resumo, paraMapa, cadastrar, atualizar, excluir };
