db.createCollection("recetas", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["paciente_id", "medicamentos"],
      properties: {
        paciente_id: { bsonType: "string" },
        medicamentos: { bsonType: "array", minItems: 1 }
      }
    }
  },
  validationAction: "error"
});

print("Coleccion recetas creada con validacion");
