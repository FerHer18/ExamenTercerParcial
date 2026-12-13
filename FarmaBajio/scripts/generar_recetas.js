const meds = [
  { nombre: "Paracetamol 500 mg", dosis: "1 tableta cada 8 horas por 5 días" },
  { nombre: "Amoxicilina 500 mg", dosis: "1 cápsula cada 12 horas por 7 días" },
  { nombre: "Ibuprofeno 400 mg", dosis: "1 tableta cada 8 horas por 3 días" },
  { nombre: "Omeprazol 20 mg", dosis: "1 cápsula en ayunas por 14 días" },
  { nombre: "Loratadina 10 mg", dosis: "1 tableta cada 24 horas por 7 días" },
  { nombre: "Metformina 850 mg", dosis: "1 tableta cada 12 horas" },
  { nombre: "Losartán 50 mg", dosis: "1 tableta cada 24 horas" },
  { nombre: "Salbutamol 100 mcg", dosis: "2 inhalaciones cada 6 horas" }
];

db.recetas.deleteMany({});

const docs = [];
for (let i = 1; i <= 10000; i++) {
  const n = 1 + Math.floor(Math.random() * 3);
  const elegidos = meds.slice().sort(() => Math.random() - 0.5).slice(0, n);
  docs.push({
    _id: "REC-" + String(i).padStart(6, "0"),
    fecha: new Date(Date.now() - Math.floor(Math.random() * 365 * 24 * 3600 * 1000)),
    paciente_id: "PAC-" + String(1 + Math.floor(Math.random() * 1000)).padStart(4, "0"),
    medico_id: "MED-" + String(1 + Math.floor(Math.random() * 50)).padStart(4, "0"),
    sucursal_id: "SUC-" + String(1 + Math.floor(Math.random() * 3)).padStart(4, "0"),
    medicamentos: elegidos
  });
}

db.recetas.insertMany(docs);
print("Recetas cargadas: " + db.recetas.countDocuments());
