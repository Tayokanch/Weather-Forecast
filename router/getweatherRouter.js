import express from 'express'

import { getWeather } from '../controller/getWeather.js'

const router = express.Router()

export default router.get('/:location', getWeather)