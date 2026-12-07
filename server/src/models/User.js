module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('Users', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'firstName', 
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'lastName', 
    },
    displayName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: 'displayName', 
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    avatar: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'anon.png',
    },
    role: {
      type: DataTypes.ENUM('customer', 'creator', 'admin', 'moderator'), 
      allowNull: false,
    },
    balance: {
      type: DataTypes.DECIMAL, 
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0, 
      },
    },
    accessToken: {
      type: DataTypes.TEXT,
      field: 'accessToken', 
    },
    rating: {
      type: DataTypes.DOUBLE, 
      allowNull: false,
      defaultValue: 0,
    },
  }, {
    tableName: 'Users', 
    timestamps: false, 
  });


  return User;
};
