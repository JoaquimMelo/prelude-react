import { useState } from "react";
import Menu from "../../components/Menu/menu";
import Footer from "../../components/Footer/footer";
import "./comunidade.css";

const ASSUNTOS = ["Dúvida", "Teoria", "Estratégia", "Fan art"];

const INICIAIS = [
  { id: 3, autor: "Gunnar_Ulsson", assunto: "Estratégia", mensagem: "O Viking aguenta bem a linha de frente, mas perde feio para o Ladino se ficar parado. Alguém testou ele com o Rei de apoio?", data: "09/11/2026", brindes: 8 },
  { id: 2, autor: "MerovinFã", assunto: "Teoria", mensagem: "Acho que Morvath tem ligação com as Ruínas de Eldrath bem antes da guerra. A idade desconhecida não é coincidência.", data: "06/11/2026", brindes: 14 },
  { id: 1, autor: "Viajante", assunto: "Dúvida", mensagem: "Onde fica a página de Como Jogar? Quero entender as cartas antes da próxima partida.", data: "08/11/2026", brindes: 3 },
];

export default function Comunidade() {
  const [recados, setRecados] = useState(INICIAIS);
  const [filtro, setFiltro] = useState("Todas");

  const [nome, setNome] = useState("");
  const [assunto, setAssunto] = useState("Dúvida");
  const [mensagem, setMensagem] = useState("");

  const visiveis =
    filtro === "Todas"
      ? recados
      : recados.filter((r) => r.assunto === filtro);

  function brindar(id: number) {
    setRecados(
      recados.map((r) =>
        r.id === id ? { ...r, brindes: r.brindes + 1 } : r
      )
    );
  }

  function publicar() {
    if (nome === "" || mensagem === "") {
      alert("Preencha seu nome e a mensagem!");
      return;
    }

    const novo = {
      id: Date.now(),
      autor: nome,
      assunto: assunto,
      mensagem: mensagem,
      data: new Date().toLocaleDateString("pt-BR"),
      brindes: 0,
    };

    setRecados([novo, ...recados]); 
    setMensagem("");
    setFiltro("Todas");
  }

  return (
    <>
      <Menu />

      <div className="comunidade">
        <header className="comunidade__cabecalho">
          <h1 className="comunidade__titulo">A Taverna do Prelude</h1>
          <div className="comunidade__divisor" />
          <p className="comunidade__subtitulo">
            Sente-se, pegue uma caneca e converse com outros jogadores sobre heróis, vilões e estratégias.
          </p>
        </header>

        <main className="comunidade__conteudo">
          <section>
            <h2 className="comunidade__secao">Mural da taverna</h2>

            <div className="comunidade__filtros">
              {["Todas", ...ASSUNTOS].map((a) => (
                <button
                  key={a}
                  className={`comunidade__chip ${filtro === a ? "comunidade__chip--ativo" : ""}`}
                  onClick={() => setFiltro(a)}
                >
                  {a}
                </button>
              ))}
            </div>

            {visiveis.map((r) => (
              <article key={r.id} className="comunidade__recado">
                <div className="comunidade__recado-topo">
                  <span className="comunidade__autor">{r.autor}</span>
                  <span className="comunidade__tag">{r.assunto}</span>
                </div>
                <p className="comunidade__texto">{r.mensagem}</p>
                <div className="comunidade__recado-base">
                  <time>{r.data}</time>
                  <button className="comunidade__brindar" onClick={() => brindar(r.id)}>
                    🍺 Brindar ({r.brindes})
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside>
            <div className="comunidade__card">
              <h2 className="comunidade__secao">Pendurar um recado</h2>

              <label className="comunidade__label">Seu nome</label>
              <input className="comunidade__campo" value={nome} onChange={(e) => setNome(e.target.value)} />

              <label className="comunidade__label">Assunto</label>
              <select className="comunidade__campo" value={assunto} onChange={(e) => setAssunto(e.target.value)}>
                {ASSUNTOS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>

              <label className="comunidade__label">Mensagem</label>
              <textarea className="comunidade__campo comunidade__campo--area" value={mensagem} onChange={(e) => setMensagem(e.target.value)} />

              <button className="comunidade__publicar" onClick={publicar}>Publicar no mural</button>
            </div>

            <div className="comunidade__card">
              <h2 className="comunidade__secao">Regras da casa</h2>
              <ul className="comunidade__regras">
                <li>Respeite todos os jogadores.</li>
                <li>Marque spoilers da história.</li>
                <li>Nada de propaganda ou links suspeitos.</li>
              </ul>
            </div>
          </aside>
        </main>
      </div>

      <Footer />
    </>
  );
}