const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "configuraciones",
    {
      clave: {
        type: DataTypes.STRING(255),
        allowNull: false,
        primaryKey: true,
      },
      valor: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      descripcion: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "configuraciones",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "configuraciones_pkey",
          unique: true,
          fields: [{ name: "clave" }],
        },
      ],
    },
  );
};
