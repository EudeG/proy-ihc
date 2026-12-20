const Sequelize = require("sequelize");
module.exports = function (sequelize, DataTypes) {
  return sequelize.define(
    "usuarios",
    {
      id: {
        autoIncrement: true,
        type: DataTypes.INTEGER,
        allowNull: false,
        primaryKey: true,
      },
      nombres: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      apellidos: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      correo: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: "usuarios_correo_key",
      },
      contrasena: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      ci: {
        type: DataTypes.STRING(255),
        allowNull: true,
        unique: "usuarios_ci_key",
      },
      celular: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      rangoEdad: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "rango_edad",
      },
      departamento: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      zona: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      gradoInstruccion: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "grado_instruccion",
      },
      relacionBanco: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "relacion_banco",
      },
      ocupacion: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      participoAntes: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: "participo_antes",
      },
      aceptaDatos: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: "acepta_datos",
      },
    },
    {
      sequelize,
      tableName: "usuarios",
      schema: "public",
      timestamps: true,
      indexes: [
        {
          name: "usuarios_ci_key",
          unique: true,
          fields: [{ name: "ci" }],
        },
        {
          name: "usuarios_correo_key",
          unique: true,
          fields: [{ name: "correo" }],
        },
        {
          name: "usuarios_pkey",
          unique: true,
          fields: [{ name: "id" }],
        },
      ],
    },
  );
};
