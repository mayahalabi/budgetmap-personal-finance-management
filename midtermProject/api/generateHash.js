// generateHash.js
import bcrypt from "bcrypt";

const run = async () => {
    const password = "123456"; // Change this to whatever password you want
    const hash = await bcrypt.hash(password, 10);
    console.log("✅ Hashed password:");
    console.log(hash);
    process.exit(0);
};

run();
