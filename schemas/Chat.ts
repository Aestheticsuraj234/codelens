import mongoose from "mongoose";

const ChatSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    repoId: { type: String, required: true },
    messages: [
        {
            role: { type: String, enum: ["user", "assistant"], required: true, },
            content: { type: String, required: true },
            citations:[{
                path:String,
                chunk:Number
            }],
            createdAt: { type: Date, default: Date.now },
        }
    ]
}, { timestamps: true })

ChatSchema.index({ userId: 1, repoId: 1 }, { unique: true });

const Chat = mongoose.models.Chat || mongoose.model("Chat", ChatSchema);

export default Chat;

