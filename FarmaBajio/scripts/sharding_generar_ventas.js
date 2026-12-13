const sucursales = ["SUC-0001", "SUC-0002", "SUC-0003"];
const ventas = db.getSiblingDB("farmabajio").ventas;

for (let lote = 0; lote < 5; lote++) {
  const docs = [];
  for (let j = 1; j <= 10000; j++) {
    const i = lote * 10000 + j;
    docs.push({
      folio: "VEN-" + String(i).padStart(6, "0"),
      sucursal: sucursales[Math.floor(Math.random() * 3)],
      fecha: new Date(Date.now() - Math.floor(Math.random() * 365 * 24 * 3600 * 1000)),
      cliente: "CLI-" + String(1 + Math.floor(Math.random() * 2000)).padStart(4, "0"),
      total: Math.round((50 + Math.random() * 4950) * 100) / 100
    });
  }
  ventas.insertMany(docs);
}

print("Ventas cargadas: " + ventas.countDocuments());
