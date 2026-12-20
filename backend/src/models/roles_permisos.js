const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "roles_permisos",
    {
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
      permisoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
        references: {
          model: "permisos",
          key: "id",
        },
        field: "permiso_id",
      },
    },
    {
      sequelize,
      tableName: "roles_permisos",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "roles_permisos_pkey",
          unique: true,
          fields: [{ name: "rol_id" }, { name: "permiso_id" }],
        },
      ],
    },
  );
};
