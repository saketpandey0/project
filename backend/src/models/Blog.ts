import mongoose, { Document, Schema } from 'mongoose';

export interface IBlog extends Document {
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    author: string;
    category: string;
    tags: string[];
    image?: string;
    published: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const BlogSchema = new Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [200, 'Title cannot exceed 200 characters']
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    content: {
        type: String,
        required: [true, 'Content is required']
    },
    excerpt: {
        type: String,
        maxlength: [300, 'Excerpt cannot exceed 300 characters']
    },
    author: {
        type: String,
        required: true,
        default: 'Admin'
    },
    category: {
        type: String,
        required: true,
        enum: ['Spotlight', 'Thinking', 'News', 'Insights']
    },
    tags: [{
        type: String,
        trim: true
    }],
    image: {
        type: String
    },
    published: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

BlogSchema.pre('save', function (next) {
    if (this.isModified('title')) {
        this.slug = this.title
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim();
    }
    next();
});

export default mongoose.model<IBlog>('Blog', BlogSchema);