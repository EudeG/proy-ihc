const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "cambios_permisos",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      accion: {
        type: DataTypes.ENUM("agregar", "quitar"),
        allowNull: false,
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
      rolId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "roles",
          key: "id",
        },
        field: "rol_id",
      },
      permisoId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: "permisos",
          key: "id",
        },
        field: "permiso_id",
      },
    },
    {
      sequelize,
      tableName: "cambios_permisos",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "cambios_permisos_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
      ],
    },
  );
};
