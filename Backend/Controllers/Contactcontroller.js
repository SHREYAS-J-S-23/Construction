const Contact = require("../Modles/Contact");

const createContact = async (req, res) => {
  try {
    const { name, email, message,phone  } = req.body;

    const contact = await Contact.create({
      name,
      email,
      phone,
      message,
    });

    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createContact
};