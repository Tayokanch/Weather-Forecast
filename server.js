import express from 'express'
import getWeatherRouter from './router/getweatherRouter.js'
import morgan from 'morgan'
const app = express();



app.use(express.json());  
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.use('/', getWeatherRouter);

const PORT = process.env.PORT || 3232;  

app.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`)
})