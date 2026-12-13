db.recetas.insertMany([
  {
    _id: "REC-000001",
    fecha: new Date(),
    paciente_id: "PAC-0001",
    medico_id: "MED-0001",
    sucursal_id: "SUC-0001",
    medicamentos: [
      { nombre: "Paracetamol 500 mg", dosis: "1 tableta cada 8 horas por 5 días" },
      { nombre: "Amoxicilina 500 mg", dosis: "1 cápsula cada 12 horas por 7 días" }
    ]
  },
  {
    _id: "REC-000002",
    fecha: new Date(),
    paciente_id: "PAC-0002",
    medico_id: "MED-0002",
    sucursal_id: "SUC-0002",
    medicamentos: [
      { nombre: "Ibuprofeno 400 mg", dosis: "1 tableta cada 8 horas por 3 días" }
    ]
  },
  {
    _id: "REC-000003",
    fecha: new Date(),
    paciente_id: "PAC-0003",
    medico_id: "MED-0001",
    sucursal_id: "SUC-0003",
    medicamentos: [
      { nombre: "Omeprazol 20 mg", dosis: "1 cápsula en ayunas por 14 días" },
      { nombre: "Loratadina 10 mg", dosis: "1 tableta cada 24 horas por 7 días" }
    ]
  }
]);

print("Recetas guardadas: " + db.recetas.countDocuments());
