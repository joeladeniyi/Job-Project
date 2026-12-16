const mongoose = require('mongoose')

const connecttodb = async ()=>{
    try {
        await mongoose.connect('mongodb+srv://joeladeniyi40_db_user:S80CYEJX4zEee9Wt@cluster0.4rukg82.mongodb.net/')
        console.log('mongodb is connected succesfully')
    } catch (error) {
        console.error('mongodb connection failed', error)
        process.exit(1)
    }
}

module.exports = connecttodb 