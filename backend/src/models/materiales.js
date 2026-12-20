const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "materiales",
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
      enlace: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      actividadId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "actividades",
          key: "id",
        },
        field: "actividad_id",
      },
    },
    {
      sequelize,
      tableName: "materiales",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "materiales_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
      ],
    },
  );
};
