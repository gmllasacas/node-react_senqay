const db = require("../models");
const { validateContact, sanitizeContact } = require("../validators/contact.validator");

const Contact = db.contacts;
const Op = db.Sequelize.Op;

/**
 * Create and persist a new contact entry.
 */
exports.create = (req, res, next) => {
  const errors = validateContact(req.body);
  if (errors.length > 0) {
    return res.status(400).send({
      message: errors.join(", ")
    });
  }

  const contact = sanitizeContact(req.body);

  Contact.create(contact)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      next(err);
    });
};

/**
 * Retrieve contacts, with optional email filter and pagination.
 */
exports.findAll = (req, res, next) => {
  const email = req.query.email;
  const condition = email ? { email: { [Op.like]: `%${email}%` } } : undefined;
  const queryOptions = { where: condition };

  if (req.query.page !== undefined) {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = parseInt(process.env.LIST_PER_PAGE, 10) || 10;
    queryOptions.limit = limit;
    queryOptions.offset = (page - 1) * limit;
  }

  Contact.findAll(queryOptions)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      next(err);
    });
};
