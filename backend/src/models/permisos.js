const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "permisos",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      clave: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: "permisos_clave_key",
      },
      descripcion: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: "permisos",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "permisos_clave_key",
          unique: true,
          fields: [{ name: "clave" }],
        },
        {
          name: "permisos_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
      ],
    },
  );
};
