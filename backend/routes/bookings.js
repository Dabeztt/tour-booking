import express from 'express'
import { verifyAdmin, verifyUser } from '../utils/verifyToken.js'
import { createBooking, deleteBooking, getAllBooking, getBooking, updateBooking } from '../controllers/bookingController.js'

const router = express.Router()

router.post('/', verifyUser, createBooking)

router.get('/:id', verifyUser, getBooking)

router.get('/', verifyAdmin, getAllBooking)

router.put('/:id', verifyUser, updateBooking)

router.delete('/:id', verifyUser, deleteBooking)

export default router