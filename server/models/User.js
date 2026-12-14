import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false, // ברירת מחדל: לא להחזיר את שדה הסיסמה בשליפות רגילות/
      minlength: 6,
    },
    profilePicture: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// רץ אוטומטית לפני כל user.save() או User.create()
userSchema.pre("save", async function () {
  // אם הסיסמה לא שונתה (למשל עדכון תמונת פרופיל בלבד) — לא מגבבים שוב
  if (!this.isModified("password")) {
    return;
  }

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};
const User = mongoose.model("User", userSchema);

export default User;