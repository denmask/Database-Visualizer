import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("database");
  const [currentRecord, setCurrentRecord] = useState(null);
  const [detailRecord, setDetailRecord] = useState(null);
  const [securityModal, setSecurityModal] = useState(false);
  const [formData, setFormData] = useState({ nome: '', citta: '', cosa: '', indirizzo: '', tel: '' });

  const COLORS = ["#FF6B6B","#4ECDC4","#FFD93D","#6C5CE7","#A8E6CF","#FF8A5B","#74B9FF","#FD79A8"];

  useEffect(() => {
    fetch('http://localhost:5000/api/records')
      .then(res => res.json())
      .then(data => setRecords(data))
      .catch(err => console.error("Errore:", err));
  }, []);

  const openEdit = (record) => {
    setCurrentRecord(record);
    setFormData({ nome: record.nome, citta: record.citta, cosa: record.cosa, indirizzo: record.indirizzo, tel: record.tel });
    setView("form");
  };

  const openNew = () => {
    setCurrentRecord(null);
    setFormData({ nome: '', citta: '', cosa: '', indirizzo: '', tel: '' });
    setView("form");
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (currentRecord) {
      setRecords(prev => prev.map(r => r.id === currentRecord.id ? { ...r, ...formData } : r));
    } else {
      const newRecord = {
        id: Date.now(),
        ...formData,
        colore: COLORS[Math.floor(Math.random() * COLORS.length)]
      };
      setRecords(prev => [...prev, newRecord]);
    }
    setView("database");
    setCurrentRecord(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Sei sicuro di voler eliminare questo record?")) {
      setRecords(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleExport = (format) => {
    if (format === 'json') {
      const blob = new Blob([JSON.stringify(records, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'database.json'; a.click();
      URL.revokeObjectURL(url);
    } else {
      const headers = ['id','nome','cosa','citta','indirizzo','tel','colore'];
      const csv = [headers.join(','), ...records.map(r => headers.map(h => `"${r[h] ?? ''}"`).join(','))].join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'database.csv'; a.click();
      URL.revokeObjectURL(url);
    }
  };

  const filtered = records.filter(r =>
    r.nome.toLowerCase().includes(search.toLowerCase()) ||
    r.citta.toLowerCase().includes(search.toLowerCase()) ||
    r.cosa.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo" onClick={() => setView("database")} style={{cursor:'pointer'}}>DATA_CORE</div>
        <div className="menu">
          <span className={view === "database" ? "active" : ""} onClick={() => setView("database")}>Database</span>
          <span className={view === "settings" ? "active" : ""} onClick={() => setView("settings")}>Impostazioni</span>
          <button className="btn-add" onClick={openNew}>Aggiungi +</button>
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
                  <button className="btn-view" style={{ color: record.colore }} onClick={() => openEdit(record)}>Modifica</button>
                  <div style={{display:'flex', gap:'8px'}}>
                    <button className="btn-action" onClick={() => setDetailRecord(record)}>Dettagli</button>
                    <button className="btn-delete" onClick={() => handleDelete(record.id)}>Elimina</button>
                  </div>
                </div>
              </div>
            ))}
          </main>
        </div>
      )}

      {/* MODAL DETTAGLI */}
      {detailRecord && (
        <div className="modal-overlay" onClick={() => setDetailRecord(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header" style={{ borderTop: `6px solid ${detailRecord.colore}` }}>
              <h2>{detailRecord.nome}</h2>
              <span className="tag" style={{ backgroundColor: detailRecord.colore }}>{detailRecord.citta}</span>
            </div>
            <div className="modal-body">
              <div className="modal-row"><span className="modal-label">Oggetto</span><span>{detailRecord.cosa}</span></div>
              <div className="modal-row"><span className="modal-label">Indirizzo</span><span>{detailRecord.indirizzo}</span></div>
              <div className="modal-row"><span className="modal-label">Telefono</span><span>{detailRecord.tel}</span></div>
              <div className="modal-row"><span className="modal-label">Città</span><span>{detailRecord.citta}</span></div>
              <div className="modal-row"><span className="modal-label">ID Record</span><span>#{detailRecord.id}</span></div>
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setDetailRecord(null)}>Chiudi</button>
              <button className="btn-save" onClick={() => { setDetailRecord(null); openEdit(detailRecord); }}>Modifica</button>
            </div>
          </div>
        </div>
      )}

      {/* VISTA FORM */}
      {view === "form" && (
        <div className="form-page fade-in">
          <div className="form-card">
            <h2>{currentRecord ? `Modifica Record: ${currentRecord.nome}` : "Crea Nuovo Record"}</h2>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Nome e Cognome</label>
                <input type="text" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} placeholder="Es. Alessandro Bruno" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Città</label>
                  <input type="text" value={formData.citta} onChange={e => setFormData({...formData, citta: e.target.value})} placeholder="Es. Bologna" required />
                </div>
                <div className="form-group">
                  <label>Oggetto</label>
                  <input type="text" value={formData.cosa} onChange={e => setFormData({...formData, cosa: e.target.value})} placeholder="Es. Hardware" required />
                </div>
              </div>
              <div className="form-group">
                <label>Indirizzo Completo</label>
                <input type="text" value={formData.indirizzo} onChange={e => setFormData({...formData, indirizzo: e.target.value})} placeholder="Via e numero civico" required />
              </div>
              <div className="form-group">
                <label>Recapito Telefonico</label>
                <input type="tel" value={formData.tel} onChange={e => setFormData({...formData, tel: e.target.value})} placeholder="+39..." required />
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
              <div style={{display:'flex', gap:'8px'}}>
                <button className="btn-action" onClick={() => handleExport('csv')}>CSV</button>
                <button className="btn-action" onClick={() => handleExport('json')}>JSON</button>
              </div>
            </div>
            <div className="setting-item">
              <div>
                <strong>Sicurezza</strong>
                <p>Gestisci i permessi di accesso</p>
              </div>
              <button className="btn-view" style={{color:'#6C5CE7'}} onClick={() => setSecurityModal(true)}>Configura</button>
            </div>
            <button className="btn-cancel" style={{width:'100%', marginTop:'20px'}} onClick={() => setView("database")}>Torna al Riepilogo</button>
          </div>
        </div>
      )}

      {/* MODAL SICUREZZA */}
      {securityModal && (
        <div className="modal-overlay" onClick={() => setSecurityModal(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header" style={{ borderTop: '6px solid #6C5CE7' }}>
              <h2>Configurazione Sicurezza</h2>
            </div>
            <div className="modal-body">
              <div className="modal-row"><span className="modal-label">Ruolo</span><span>Amministratore</span></div>
              <div className="modal-row"><span className="modal-label">Accesso Lettura</span><span>✅ Abilitato</span></div>
              <div className="modal-row"><span className="modal-label">Accesso Scrittura</span><span>✅ Abilitato</span></div>
              <div className="modal-row"><span className="modal-label">Accesso Eliminazione</span><span>✅ Abilitato</span></div>
              <div className="modal-row"><span className="modal-label">Esportazione Dati</span><span>✅ Abilitato</span></div>
            </div>
            <div className="modal-footer">
              <button className="btn-save" style={{flex:1}} onClick={() => setSecurityModal(false)}>Chiudi</button>
            </div>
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