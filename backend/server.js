const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const data = [
  { id: 1, nome: "Marco Rossi", cosa: "Laptop Pro", citta: "Milano", indirizzo: "Via Roma 10", tel: "333 1234567", colore: "#FF6B6B" },
  { id: 2, nome: "Giulia Bianchi", cosa: "Fotocamera Sony", citta: "Roma", indirizzo: "Via Napoli 5", tel: "340 9876543", colore: "#4ECDC4" },
  { id: 3, nome: "Luca Verdi", cosa: "Bicicletta Elettrica", citta: "Torino", indirizzo: "Corso Francia 22", tel: "328 1122334", colore: "#FFD93D" },
  { id: 4, nome: "Elena Neri", cosa: "Monitor 4K", citta: "Firenze", indirizzo: "Piazza Duomo 1", tel: "331 5566778", colore: "#6C5CE7" },
  { id: 5, nome: "Sofia Gallo", cosa: "Smartwatch", citta: "Napoli", indirizzo: "Via Toledo 40", tel: "339 4455667", colore: "#A8E6CF" },
  { id: 6, nome: "Alessandro Bruno", cosa: "Tastiera Meccanica", citta: "Bologna", indirizzo: "Via Indipendenza 12", tel: "347 1122445", colore: "#FF8A5B" }
];

app.get('/api/records', (req, res) => {
  res.json(data);
});

app.listen(5000, () => console.log('Server in ascolto sulla porta 5000'));