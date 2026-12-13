const ventas = db.getSiblingDB("farmabajio").ventas;

function resumen(titulo, filtro) {
  const e = ventas.find(filtro).explain("executionStats");
  const plan = e.queryPlanner.winningPlan;
  const shards = plan.shards.map(s => s.shardName);
  print(titulo);
  print("  Etapa: " + plan.stage);
  print("  Shards consultados: " + shards.length + " (" + shards.join(", ") + ")");
  print("  Documentos devueltos: " + e.executionStats.nReturned);
}

resumen("Busqueda por folio", { folio: "VEN-000100" });
resumen("Busqueda por sucursal", { sucursal: "SUC-0001" });
