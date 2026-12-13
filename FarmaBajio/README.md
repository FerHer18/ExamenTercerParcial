# FarmaBajío - Examen NoSQL (MongoDB)

Fernando Gabriel Hernández Junco

Recetas médicas en MongoDB con validación, índice, replica set y sharding, todo con Docker.
Requisito: Docker Desktop abierto. Los comandos se corren en PowerShell, desde esta carpeta.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `docker-compose.replicaset.yml` | Replica set de 3 servidores (mongo1, mongo2, mongo3) |
| `docker-compose.sharding.yml` | Servidor de configuración, 2 shards y un mongos |
| `scripts/crear_coleccion.js` | Crea la colección `recetas`; rechaza recetas sin paciente o sin medicamentos |
| `scripts/generar_recetas.js` | Carga 10,000 recetas de prueba |
| `scripts/crear_indice.js` | Crea el índice sobre `paciente_id` |
| `scripts/replica_iniciar.js` | Inicia el replica set |
| `scripts/replica_insertar.js` | Guarda 3 recetas de prueba en el replica set |
| `scripts/sharding_iniciar_replicas.js` | Inicia el servidor de configuración y los dos shards |
| `scripts/sharding_agregar_shards.js` | Registra los dos shards en el mongos |
| `scripts/sharding_crear_ventas.js` | Reparte la colección `ventas` por folio con hash |
| `scripts/sharding_generar_ventas.js` | Carga 50,000 ventas de prueba |
| `scripts/sharding_buscar.js` | Muestra a cuántos shards fue cada búsqueda |

## II. Recetas

| Paso | Qué hace | Comando |
| --- | --- | --- |
| 1 | Levanta MongoDB | `docker run -d --name mongo-farmabajio mongo:8.0` |
| 2 | Crea la colección con validación | `docker cp scripts\crear_coleccion.js mongo-farmabajio:/tmp/crear_coleccion.js` y luego `docker exec mongo-farmabajio mongosh farmabajio --file /tmp/crear_coleccion.js` |
| 3 | Carga 10,000 recetas | `docker cp scripts\generar_recetas.js mongo-farmabajio:/tmp/generar_recetas.js` y luego `docker exec mongo-farmabajio mongosh farmabajio --file /tmp/generar_recetas.js` |
| 4 | Búsqueda antes del índice (`COLLSCAN`, 10,000 revisados) | `db.recetas.find({ paciente_id: "PAC-0001" }).explain("executionStats")` |
| 5 | Crea el índice | `docker cp scripts\crear_indice.js mongo-farmabajio:/tmp/crear_indice.js` y luego `docker exec mongo-farmabajio mongosh farmabajio --file /tmp/crear_indice.js` |
| 6 | Misma búsqueda después (`IXSCAN`, 15 revisados) | el mismo `explain` del paso 4 |

El paso 4 y el 6 se corren dentro de `docker exec -it mongo-farmabajio mongosh farmabajio`.

## III. Replica set

| Paso | Qué hace | Comando |
| --- | --- | --- |
| 1 | Levanta los 3 servidores | `docker compose -f docker-compose.replicaset.yml up -d` |
| 2 | Inicia el replica set | `docker exec mongo1 mongosh --file /scripts/replica_iniciar.js` |
| 3 | Muestra primario y secundarios | `docker exec mongo1 mongosh --quiet --eval "rs.status().members.forEach(m => print(m.name + '  ' + m.stateStr))"` |
| 4 | Guarda recetas en el primario | `docker exec mongo1 mongosh farmabajio --quiet --file /scripts/replica_insertar.js` |
| 5 | Las consulta en un secundario | `docker exec mongo2 mongosh "mongodb://mongo2:27017/farmabajio?directConnection=true&readPreference=secondaryPreferred" --quiet --eval "db.recetas.find()"` |
| 6 | Apaga el primario (otro servidor toma su lugar) | `docker stop mongo1` |
| 7 | Lo vuelve a encender (regresa como secundario) | `docker start mongo1` |

## IV. Sharding

| Paso | Qué hace | Comando |
| --- | --- | --- |
| 1 | Levanta el servidor de configuración y los shards | `docker compose -f docker-compose.sharding.yml up -d configsvr shard1 shard2` |
| 2 | Inicia sus conjuntos de réplicas | `docker exec configsvr mongosh --nodb --quiet --file /scripts/sharding_iniciar_replicas.js` |
| 3 | Levanta el mongos | `docker compose -f docker-compose.sharding.yml up -d mongos` |
| 4 | Registra los dos shards | `docker exec mongos mongosh --quiet --file /scripts/sharding_agregar_shards.js` |
| 5 | Crea `ventas` repartida por folio con hash | `docker exec mongos mongosh --quiet --file /scripts/sharding_crear_ventas.js` |
| 6 | Carga 50,000 ventas | `docker exec mongos mongosh --quiet --file /scripts/sharding_generar_ventas.js` |
| 7 | Muestra cuántas quedaron en cada shard | `docker exec mongos mongosh --quiet --eval "db.getSiblingDB('farmabajio').ventas.getShardDistribution()"` |
| 8 | Busca por folio y por sucursal, con los shards consultados | `docker exec mongos mongosh --quiet --file /scripts/sharding_buscar.js` |

Entre comandos hay que esperar unos segundos a que los servidores terminen de arrancar.
