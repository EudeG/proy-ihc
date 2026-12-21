const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "videos",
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
      disertante: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      descripcion: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      enlace: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      fecha: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      categoria: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      vistas: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      tableName: "videos",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "videos_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
      ],
    },
  );
};
