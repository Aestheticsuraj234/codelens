import mongoose from "mongoose";

const RepositorySchema = new mongoose.Schema( {
    userId: { type: String, required: true },
    githubId: { type: Number, required: true },
    fullName: { type: String, required: true },
    name: String,
    owner: String,
    description: String,
    defaultBranch: String,
    private: Boolean,
    indexStatus: { type: String, default: "idle" },
    indexedAt: Date,
    fileCount: { type: Number, default: 0 },
    pineconeNamespace: String,
  },{timestamps: true});

  RepositorySchema.index({ userId: 1, githubId: 1 }, { unique: true });

  const Repository = mongoose.models.Repository || mongoose.model("Repository", RepositorySchema);

  export default Repository;