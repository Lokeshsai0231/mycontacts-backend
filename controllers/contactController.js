
const asyncHandler = require("express-async-handler")
const Contact = require("../models/contactModel")

//@desc Get all contacts
//@route GET /api/contacts
//@access private

const getContact = asyncHandler(async (req, res) => {
  const contacts = await Contact.find({user_id: req.user.id});
  res.status(200).json(contacts);
});

//@desc Get contact Details
//@route GET /api/contacts/:id
//@access private

const getContactDetails = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("COntact not found")
  }
  res.status(200).json(contact);
})

//@desc Create all contacts
//@route POST /api/contacts
//@access private

const createContact = asyncHandler(
  async (req, res) => {
    console.log("the req body is", req.body);
    const { name, email, age } = req.body;
    if (!name || !email || !age) {
      res.status(400);
      throw new Error("All fields are mandatory");
    }
    const contact = await Contact.create({
      name,
      email,
      age,
      user_id: req.user.id
    })
    res.status(201).json(contact);
  }
)


//@desc Update contact
//@route PUT /api/contacts/:id
//@access private

const updateContact = asyncHandler(async (req, res) => {
   const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("COntact not found")
  }
  if (contact.user_id.toString() !== req.user.id){
    res.status(403)
    throw new Error ("User dont have permission to update other user contacts")
  }
  const updatedContact = await Contact.findByIdAndUpdate (
    req.params.id,
    req.body,
    {new: true}
  )
  res.status(200).json(updatedContact);
});

//@desc Delete contact
//@route DELETE /api/contacts/:id
//@access Public    

const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("COntact not found")
  }
    if (contact.user_id.toString() !== req.user.id){
    res.status(403)
    throw new Error ("User dont have permission to delete other user contacts")
  }
  await contact.deleteOne({_id: req.params.id}); 
  res.status(200).json(contact);
}) 


module.exports = { getContact, createContact, updateContact, deleteContact, getContactDetails };