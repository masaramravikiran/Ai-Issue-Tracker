import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ["Open","In Progress","Closed"], default: "Open" },
  priority: { type: String, enum: ["Low","Medium","High"], default: "Medium" },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  aiSuggestion: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("Issue", issueSchema);
