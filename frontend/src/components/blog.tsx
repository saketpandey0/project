import { Button } from "@/components/ui/button";
import BlogCard from "@/components/blog/BlogCard";
import Link from 'next/link';

const Blog = () => {
  const blogPosts = [
    {
      image: "/blog-1.jpg",
      category: "Spotlight",
      readTime: "5 min read",
      title: "The Impact of Invisible Materials",
      tags: ["Design Process", "Futures", "+1"],
    },
    {
      image: "/blog-2.jpg",
      category: "Thinking",
      readTime: "4 min read",
      title: "The Inseparable Link Between Product and Brand",
      tags: ["Brand Development", "Experience Innovation", "+1"],
    },
    {
      image: "/blog-3.jpg",
      category: "Thinking",
      readTime: "4 min read",
      title: "How to Redesign Legacy Platforms with Precision & Efficiency",
      tags: ["Digital Experiences", "Design Process", "+2"],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 md:mb-16 gap-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal leading-tight max-w-3xl">
            See our latest ideas,
            <br />
            breakthroughs and news
          </h1>
          <Link href={"/blog"}>
            <Button variant="outline" size="lg" className="rounded-full self-start md:self-auto hover:text-neutral-600/90 hover:shadow-xs shadow-amber-50">
              View all
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <BlogCard key={index} {...post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
