const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "mensajes_foro",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      texto: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      oculto: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "usuarios",
          key: "id",
        },
        field: "usuario_id",
      },
      actividadId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "actividades",
          key: "id",
        },
        field: "actividad_id",
      },
      respuestaAId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "mensajes_foro",
          key: "id",
        },
        field: "respuesta_a_id",
      },
    },
    {
      sequelize,
      tableName: "mensajes_foro",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "mensajes_foro_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
      ],
    },
  );
};
