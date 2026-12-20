const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "negocios",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      nombre: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      rubro: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      cargo: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      empleados: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
      tieneTurnos: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: "tiene_turnos",
      },
      formalizado: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      tieneCredito: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: "tiene_credito",
      },
      interesaCredito: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: "interesa_credito",
      },
      etapa: {
        type: DataTypes.ENUM("micro", "pequena", "pyme"),
        allowNull: true,
        defaultValue: "micro",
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
    },
    {
      sequelize,
      tableName: "negocios",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "negocios_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
      ],
    },
  );
};
