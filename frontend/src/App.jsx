import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("database"); // database, form, settings
  const [currentRecord, setCurrentRecord] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/records')
      .then(res => res.json())
      .then(data => setRecords(data))
      .catch(err => console.error("Errore:", err));
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    alert("Dati inviati! In un sistema reale, qui avverrebbe il salvataggio sul database.");
    setView("database");
    setCurrentRecord(null);
  };

  const openEdit = (record) => {
    setCurrentRecord(record);
    setView("form");
  };

  const filtered = records.filter(r => 
    r.nome.toLowerCase().includes(search.toLowerCase()) || 
    r.citta.toLowerCase().includes(search.toLowerCase()) ||
    r.cosa.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo" onClick={() => setView("database")} style={{cursor: 'pointer'}}>DATA_CORE</div>
        <div className="menu">
          <span className={view === "database" ? "active" : ""} onClick={() => setView("database")}>Database</span>
          <span className={view === "settings" ? "active" : ""} onClick={() => setView("settings")}>Impostazioni</span>
          <button className="btn-add" onClick={() => { setCurrentRecord(null); setView("form"); }}>Aggiungi +</button>
        </div>
      </nav>

      {/* VISTA DATABASE */}
      {view === "database" && (
        <div className="fade-in">
          <header className="hero">
            <h1>Visualizer Engine</h1>
            <p>Gestione flussi dati e anagrafiche in tempo reale</p>
            <input 
              type="text" 
              placeholder="Cerca per nome, città o oggetto..." 
              className="search-bar"
              onChange={(e) => setSearch(e.target.value)}
            />
          </header>
          <main className="grid">
            {filtered.map(record => (
              <div key={record.id} className="card" style={{ borderTop: `6px solid ${record.colore}` }}>
                <div className="card-header">
                  <h3>{record.nome}</h3>
                  <span className="tag" style={{ backgroundColor: record.colore }}>{record.citta}</span>
                </div>
                <div className="card-body">
                  <div className="info-row"><strong>Oggetto:</strong> {record.cosa}</div>
                  <div className="info-row"><strong>Indirizzo:</strong> {record.indirizzo}</div>
                  <div className="info-row"><strong>Telefono:</strong> {record.tel}</div>
                </div>
                <div className="card-footer">
                  <button className="btn-view" style={{ color: record.colore }} onClick={() => openEdit(record)}>
                    Modifica
                  </button>
                  <button className="btn-action" onClick={() => alert(`Dettagli di ${record.nome} aperti.`)}>
                    Dettagli
                  </button>
                </div>
              </div>
            ))}
          </main>
        </div>
      )}

      {/* VISTA FORM (AGGIUNGI / MODIFICA) */}
      {view === "form" && (
        <div className="form-page fade-in">
          <div className="form-card">
            <h2>{currentRecord ? `Modifica Record: ${currentRecord.nome}` : "Crea Nuovo Record"}</h2>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Nome e Cognome</label>
                <input type="text" defaultValue={currentRecord?.nome} placeholder="Es. Alessandro Bruno" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Città</label>
                  <input type="text" defaultValue={currentRecord?.citta} placeholder="Es. Bologna" required />
                </div>
                <div className="form-group">
                  <label>Oggetto</label>
                  <input type="text" defaultValue={currentRecord?.cosa} placeholder="Es. Hardware" required />
                </div>
              </div>
              <div className="form-group">
                <label>Indirizzo Completo</label>
                <input type="text" defaultValue={currentRecord?.indirizzo} placeholder="Via e numero civico" required />
              </div>
              <div className="form-group">
                <label>Recapito Telefonico</label>
                <input type="tel" defaultValue={currentRecord?.tel} placeholder="+39..." required />
              </div>
              <div className="form-actions">
                <button type="button" className="btn-cancel" onClick={() => setView("database")}>Annulla</button>
                <button type="submit" className="btn-save">Conferma Operazione</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VISTA IMPOSTAZIONI */}
      {view === "settings" && (
        <div className="settings-page fade-in">
          <div className="settings-card">
            <h2>Impostazioni di Sistema</h2>
            <div className="setting-item">
              <div>
                <strong>Modalità Sincronizzazione</strong>
                <p>Aggiorna automaticamente i dati dal server</p>
              </div>
              <input type="checkbox" defaultChecked />
            </div>
            <div className="setting-item">
              <div>
                <strong>Esportazione Dati</strong>
                <p>Scarica il database in formato CSV o JSON</p>
              </div>
              <button className="btn-action">Esporta</button>
            </div>
            <div className="setting-item">
              <div>
                <strong>Sicurezza</strong>
                <p>Gestisci i permessi di accesso</p>
              </div>
              <button className="btn-view" style={{color: '#6C5CE7'}}>Configura</button>
            </div>
            <button className="btn-cancel" style={{width: '100%', marginTop: '20px'}} onClick={() => setView("database")}>Torna al Database</button>
          </div>
        </div>
      )}

      <footer className="main-footer">
        <p>© 2026 Database Visualizer System • Design Interattivo</p>
      </footer>
    </div>
  );
}

export default App;