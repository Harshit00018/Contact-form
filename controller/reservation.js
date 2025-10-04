import ErrorHandler from "../middlewares/error.js";
import { Reservation } from "../models/reservation.js";


const send_reservation = async (req, res, next) => {
  const { firstName, lastName, email,  phone } = req.body;
  if (!firstName || !lastName || !email || !phone) {
    return next(new ErrorHandler("Please Fill All Details to Connect ", 400));
  }

  try {
    await Reservation.create({ firstName, lastName, email,  phone });
    res.status(201).json({
      success: true,
      message: "Message Sent Successfully!",
    });
  } catch (error) {
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return next(new ErrorHandler(validationErrors.join(', '), 400));
    }

    // Handle other errors
    return next(error);
  }
};


export default send_reservation;

