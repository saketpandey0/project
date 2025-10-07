import { Request, Response, NextFunction } from 'express';
import Blog from '../models/Blog';
import { blogSchema } from '../validation/blogValidation';

// Helper function to generate slug
const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

export const getAllBlogs = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 10, published = 'true' } = req.query;
    
    const query = published === 'true' ? { published: true } : {};
    
    const blogs = await Blog.find(query)
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit));
    
    const total = await Blog.countDocuments(query);
    
    res.json({
      success: true,
      data: blogs,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getBlogBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }
    
    res.json({
      success: true,
      data: blog
    });
  } catch (error) {
    next(error);
  }
};

export const createBlog = async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log('Incoming Request Body:', req.body);

    const parsed = blogSchema.safeParse(req.body);
    console.log('Validation Result:', parsed);
    
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
      });
    }

    const blogData = {
      ...parsed.data,
      slug: parsed.data.slug || generateSlug(parsed.data.title)
    };

    const existingBlog = await Blog.findOne({ slug: blogData.slug });
    if (existingBlog) {
      blogData.slug = `${blogData.slug}-${Date.now()}`;
    }

    const blog = await Blog.create(blogData);
    console.log('Created Blog:', blog);

    res.status(201).json({
      success: true,
      data: blog
    });
  } catch (error) {
    console.error('Create blog error:', error);
    next(error);
  }
};

export const updateBlog = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // If title is being updated, regenerate slug
    if (req.body.title) {
      const newSlug = generateSlug(req.body.title);
      const existingBlog = await Blog.findOne({ 
        slug: newSlug, 
        _id: { $ne: req.params.id } 
      });
      
      if (existingBlog) {
        req.body.slug = `${newSlug}-${Date.now()}`;
      } else {
        req.body.slug = newSlug;
      }
    }

    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }
    
    res.json({
      success: true,
      data: blog
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBlog = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    
    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Blog post deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};