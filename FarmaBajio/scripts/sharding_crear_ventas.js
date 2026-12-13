sh.enableSharding("farmabajio");
sh.shardCollection("farmabajio.ventas", { folio: "hashed" });

print("Coleccion ventas particionada por folio (hash)");
