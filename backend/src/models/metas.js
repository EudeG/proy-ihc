const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "metas",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      anio: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: "metas_anio_key",
      },
      emprendedorasAtendidas: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "emprendedoras_atendidas",
      },
    },
    {
      sequelize,
      tableName: "metas",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "metas_anio_key",
          unique: true,
          fields: [{ name: "anio" }],
        },
        {
          name: "metas_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
      ],
    },
  );
};
