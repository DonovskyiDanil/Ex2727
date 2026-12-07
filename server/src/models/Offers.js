module.exports = (sequelize, DataTypes) => {
  const Offer = sequelize.define('Offers', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'userId',
      references: {
        model: 'Users',
        key: 'id',
      },
    },
    contestId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'contestId', 
      references: {
        model: 'Contests',
        key: 'id',
      },
    },
    text: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    fileName: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'fileName', 
    },
    originalFileName: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'originalFileName', 
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'pending',
    },
  },
  {
    tableName: 'Offers', 
    timestamps: false,
  });


  return Offer;
};
