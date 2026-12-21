const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "actividades",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      titulo: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      tipo: {
        type: DataTypes.ENUM("capacitacion", "webinar", "programa"),
        allowNull: false,
      },
      tematica: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      modalidad: {
        type: DataTypes.ENUM("presencial", "virtual"),
        allowNull: false,
      },
      fechaInicio: {
        type: DataTypes.DATE,
        allowNull: false,
        field: "fecha_inicio",
      },
      fechaFin: {
        type: DataTypes.DATE,
        allowNull: true,
        field: "fecha_fin",
      },
      cupo: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      lugar: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      imagen: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      facilitadorId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "usuarios",
          key: "id",
        },
        field: "facilitador_id",
      },
    },
    {
      sequelize,
      tableName: "actividades",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "actividades_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
      ],
    },
  );
};
