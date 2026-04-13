import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/userModel.js";

const seedAdminUser = async () => {
   try {
      const adminEmail = process.env.ADMIN_EMAIL;
      const adminPassword = process.env.ADMIN_PASSWORD;

      if (!adminEmail || !adminPassword) return;

      const existingAdmin = await User.findOne({ email: adminEmail });
      const hashedPassword = await bcrypt.hash(adminPassword, 10);

      if (!existingAdmin) {
         await User.create({
            name: "Admin",
            email: adminEmail,
            password: hashedPassword,
            isAdmin: true,
         });
         console.log("Admin user created");
         return;
      }

      // Keep seeded admin aligned with .env values in local/dev setups.
      existingAdmin.isAdmin = true;
      existingAdmin.password = hashedPassword;
      await existingAdmin.save();
   } catch (error) {
      console.log(`error in seeding admin user ${error}`);
   }
};

export const connectDB=async(req,res)=>{
   try{
      await mongoose.connect(process.env.MONGO_URL);
         await seedAdminUser();
      console.log("Database connected")
   }catch(error){
console.log(`error in connecting database ${error}`)
   }
}