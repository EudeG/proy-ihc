const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "usuarios_roles",
    {
      usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: {
          model: "usuarios",
          key: "id",
        },
        field: "usuario_id",
      },
      rolId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: {
          model: "roles",
          key: "id",
        },
        field: "rol_id",
      },
    },
    {
      sequelize,
      tableName: "usuarios_roles",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "usuarios_roles_pkey",
          unique: true,
          fields: [{ name: "usuario_id" }, { name: "rol_id" }],
        },
      ],
    },
  );
};
