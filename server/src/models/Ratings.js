module.exports = (sequelize, DataTypes) => {
  const Rating = sequelize.define('Ratings', {
    offerId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      field: 'offerId', 
      references: {
        model: 'Offers',
        key: 'id',
      },
    },
    userId: {
      type: DataTypes.INTEGER,
      primaryKey: true, 
      allowNull: false,
      field: 'userId', 
      references: {
        model: 'Users',
        key: 'id',
      },
    },
    mark: {
      type: DataTypes.DOUBLE, 
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
        max: 5,
      },
    },
  }, {
    tableName: 'Ratings', 
    timestamps: false,
  });


  return Rating;
};
