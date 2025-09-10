import { useEffect, useState } from "react";
import "./CrudProfessores.css";

const API = "http://localhost:4000/api/professores";

export default function CrudProfessores() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nome: "",
    email: "",
    disciplina: "",
    titulacao: "",
    telefone: "",
    carga_horaria_semanal: "",
  });

  const emEdicao = form.id !== null;

  // Carregar lista inicial da API (uma vez só)
  useEffect(() => {
    async function carregarProfessores() {
      try {
        const res = await fetch(API);
        const dados = await res.json();
        setLista(dados || []);
      } catch (err) {
        console.error("Erro ao carregar professores:", err);
      }
    }
    carregarProfessores();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    // Validação no input de telefone: só números e até 11 dígitos
    if (name === "telefone") {
      const apenasNumeros = value.replace(/\D/g, "");
      if (apenasNumeros.length > 11) return; // impede passar de 11 dígitos
      setForm((f) => ({ ...f, telefone: apenasNumeros }));
      return;
    }

    // Validação no input de carga horária: não permitir número negativo
    if (name === "carga_horaria_semanal") {
      const num = Number(value);
      if (num < 0) return;
      setForm((f) => ({ ...f, [name]: value }));
      return;
    }

    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({
      id: null,
      nome: "",
      email: "",
      disciplina: "",
      titulacao: "",
      telefone: "",
      carga_horaria_semanal: "",
    });
  }

  function validarForm() {
    if (!form.nome.trim()) {
      alert("Informe o nome.");
      return false;
    }
    if (!form.email.trim()) {
      alert("Informe o email.");
      return false;
    }
    if (!form.disciplina.trim()) {
      alert("Informe a disciplina.");
      return false;
    }
    if (!form.telefone.trim()) {
      alert("Informe o telefone.");
      return false;
    }
    if (form.telefone.length < 10 || form.telefone.length > 11) {
      alert("Telefone deve ter 10 ou 11 dígitos.");
      return false;
    }
    if (Number(form.carga_horaria_semanal) < 0) {
      alert("A carga horária não pode ser negativa.");
      return false;
    }
    return true;
  }

  async function criarProfessor() {
    if (!validarForm()) return;

    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        email: form.email,
        disciplina: form.disciplina,
        titulacao: form.titulacao,
        telefone: form.telefone,
        carga_horaria_semanal: Number(form.carga_horaria_semanal),
      }),
    });

    const novo = await res.json();
    setLista((antiga) => [novo, ...antiga]);
    limparForm();
  }

  async function atualizarProfessor() {
    if (!validarForm()) return;

    const res = await fetch(`${API}/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: form.nome,
        email: form.email,
        disciplina: form.disciplina,
        titulacao: form.titulacao,
        telefone: form.telefone,
        carga_horaria_semanal: Number(form.carga_horaria_semanal),
      }),
    });

    const atualizado = await res.json();
    setLista((itens) =>
      itens.map((p) => (p.id === atualizado.id ? atualizado : p))
    );
    limparForm();
  }

  async function removerProfessor(id) {
    const confirmar = window.confirm(
      "Tem certeza que deseja remover este professor?"
    );
    if (!confirmar) return;

    await fetch(`${API}/${id}`, { method: "DELETE" });
    setLista((itens) => itens.filter((p) => p.id !== id));
  }

  function iniciarEdicao(professor) {
    setForm(professor);
  }

  function onSubmit(e) {
    e.preventDefault();
    if (emEdicao) atualizarProfessor();
    else criarProfessor();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Professores</h2>
      <p className="crud__subtitle">CRUD de professores integrado à API.</p>

      {/* FORMULÁRIO */}
      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label className="label">Nome</label>
            <input
              className="input"
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              placeholder="Ex.: João da Silva"
              required
            />
          </div>
        </div>

        <div className="form-field">
          <label className="label">E-mail corporativo</label>
          <input
            className="input"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Ex.: ana.souza@empresa.com.br"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="label">Disciplina</label>
            <input
              className="input"
              type="text"
              name="disciplina"
              value={form.disciplina}
              onChange={handleChange}
              placeholder="Ex.: Matemática"
              required
            />
          </div>

          <div className="form-field">
            <label className="label">Titulação</label>
            <select
              className="input"
              name="titulacao"
              value={form.titulacao}
              onChange={handleChange}
            >
              <option value="">Selecione...</option>
              <option value="Graduado">Graduado</option>
              <option value="Especialista">Especialista</option>
              <option value="Mestre">Mestre</option>
              <option value="Doutor">Doutor</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="label">Telefone</label>
            <input
              className="input"
              type="text"
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              placeholder="Somente números (10 ou 11 dígitos)"
              required
            />
          </div>

          <div className="form-field">
            <label className="label">Carga Horária Semanal</label>
            <input
              className="input"
              type="number"
              name="carga_horaria_semanal"
              value={form.carga_horaria_semanal}
              onChange={handleChange}
              placeholder="20"
              required
              min="0"
            />
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {emEdicao ? "Atualizar" : "Adicionar"}
          </button>
          <button type="button" onClick={limparForm} className="btn btn-ghost">
            Limpar
          </button>
        </div>
      </form>

      {/* LISTA */}
      <table className="table">
        <thead>
          <tr>
            <th className="th">Nome</th>
            <th className="th">Email</th>
            <th className="th">Disciplina</th>
            <th className="th">Titulação</th>
            <th className="th">Telefone</th>
            <th className="th">Carga Horária</th>
            <th className="th">Ações</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td className="td" colSpan={7}>
                — Nenhum professor cadastrado —
              </td>
            </tr>
          ) : (
            lista.map((p) => (
              <tr key={p.id}>
                <td className="td">{p.nome}</td>
                <td className="td">{p.email}</td>
                <td className="td">{p.disciplina}</td>
                <td className="td">{p.titulacao}</td>
                <td className="td">{p.telefone}</td>
                <td className="td">{p.carga_horaria_semanal}</td>
                <td className="td">
                  <div className="row-actions">
                    <button
                      className="btn btn-small"
                      onClick={() => iniciarEdicao(p)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-small"
                      onClick={() => removerProfessor(p.id)}
                    >
                      Remover
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
