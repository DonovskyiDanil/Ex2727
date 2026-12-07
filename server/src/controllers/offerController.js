const { Offers, User } = require('../models');
const emailService = require('../utils/emailService');

module.exports.getOffersForModerator = async (req, res, next) => {
  try {
    const { limit, offset } = req.query;
    const offers = await Offers.findAndCountAll({
      where: { status: 'pending' },
      limit: limit || 10,
      offset: offset || 0,
      attributes: ['id', 'text', 'fileName', 'status', 'contestId'],
    });
    res.send(offers);
  } catch (err) {
    next(err);
  }
};

module.exports.changeOfferStatus = async (req, res, next) => {
  try {
    const { offerId, command, reason } = req.body;
    const status = command === 'approve' ? 'approved' : 'rejected';

    const [updatedCount, [updatedOffer]] = await Offers.update(
      { status },
      { where: { id: offerId }, returning: true },
    );

    if (updatedCount > 0) {
      const creative = await User.findByPk(updatedOffer.userId);

      try {
        await emailService.sendNotification(
          creative?.email,
          status,
          {
            offerId: updatedOffer.id,
            offerTitle: updatedOffer.text || updatedOffer.fileName,
            reason: status === 'rejected' ? reason : undefined,
          },
        );
      } catch (mailError) {
        console.error('Failed to send offer notification email:', mailError);
      }

      res.send(updatedOffer);
    } else {
      res.status(404).send('Offer not found');
    }
  } catch (err) {
    next(err);
  }
};