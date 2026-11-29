
import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'quickblog'
        });

        console.log('Database Connected');
    } catch (error) {
        console.error('MongoDB Connection Error:', error.message);
        throw error;
    }
};

export default connectDB;


// import mongoose from "mongoose";


// const connectDB = async () =>{
//     try {
//         mongoose.connection.on('connected', ()=> console.log("Database Connected")
//         )
//         await mongoose.connect(`${process.env.MONGODB_URI}/quickblog`)
//     } catch (error) {
//         console.log(error.message);
//     }
// }

// export default connectDB;