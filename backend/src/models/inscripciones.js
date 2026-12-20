const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "inscripciones",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      asistio: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      culmino: {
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
    },
    {
      sequelize,
      tableName: "inscripciones",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "inscripciones_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
        {
          name: "inscripciones_usuario_id_actividad_id",
          unique: true,
          fields: [{ name: "usuario_id" }, { name: "actividad_id" }],
        },
      ],
    },
  );
};
