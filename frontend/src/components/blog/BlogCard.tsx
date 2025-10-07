import Image from "next/image";

export interface Blog {
  id: number;
  title: string;
  category: string;
  readTime: string;
  tags: string[];
  image: string;
}

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <div className="flex flex-col max-w-sm cursor-pointer group">
      <div className="overflow-hidden rounded-2xl">
        <Image
          src={blog.image}
          alt={blog.title}
          width={500}
          height={300}
          className="rounded-2xl object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mt-4">
        <p className="text-sm text-gray-500 font-medium">
          {blog.category} • {blog.readTime}
        </p>
        <h3 className="text-lg font-semibold mt-1 text-gray-900 group-hover:underline">
          {blog.title}
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {blog.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-800 text-sm px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
