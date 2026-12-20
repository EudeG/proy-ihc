const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "roles",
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
        unique: "roles_nombre_key",
      },
    },
    {
      sequelize,
      tableName: "roles",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "roles_nombre_key",
          unique: true,
          fields: [{ name: "nombre" }],
        },
        {
          name: "roles_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
      ],
    },
  );
};
