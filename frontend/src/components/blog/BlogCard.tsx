import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

interface BlogCardProps {
  image: string;
  category: string;
  readTime: string;
  title: string;
  tags: string[];
}

const BlogCard = ({ image, category, readTime, title, tags }: BlogCardProps) => {
  return (
    <Card className="group overflow-hidden border-0 shadow-none cursor-pointer transition-all duration-300 hover:shadow-lg">
      <div className="overflow-hidden rounded-lg">
        <Image
          src={image}
          alt={title}
          width={1200}   
          height={600}   
          className="w-full h-[280px] object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-sm font-medium text-foreground">{category}</span>
          <span className="text-sm text-muted-foreground">·</span>
          <span className="text-sm text-muted-foreground">{readTime}</span>
        </div>
        <h3 className="text-xl font-medium leading-tight mb-4 text-foreground group-hover:text-foreground/80 transition-colors">
          {title}
        </h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <Badge key={index} variant="subtle" className="text-xs font-normal bg-white">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default BlogCard;
