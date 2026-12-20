const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "historial_etapas",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      etapa: {
        type: DataTypes.ENUM("micro", "pequena", "pyme"),
        allowNull: false,
      },
      negocioId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "negocios",
          key: "id",
        },
        field: "negocio_id",
      },
    },
    {
      sequelize,
      tableName: "historial_etapas",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "historial_etapas_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
      ],
    },
  );
};
