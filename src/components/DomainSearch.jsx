import React, { useState } from "react";
import "../style/domainSeach.css";
export default function DomainSearch() {
  const [domain, setDomain] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!domain) return;

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/check-domain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Erro ao buscar domínio:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Digite o domínio desejado (ex: meusite.com)"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="domain-input"
        />
        <button className="search-button" type="submit" disabled={loading}>
          {loading ? "Buscando..." : "Pesquisar"}
        </button>
      </form>

      {result && (
        <div className="result-box">
          <h3>Resultado para: {result.domain}</h3>
          {result.available ? (
            <p className="success">🎉 Disponível! Por apenas {result.price}</p>
          ) : (
            <p className="error">❌ Indisponível. Tente outro nome.</p>
          )}
        </div>
      )}
    </div>
  );
}
