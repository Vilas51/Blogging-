import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, MessageCircle, Share2, BookmarkPlus } from "lucide-react";

interface PostCardProps {
  id?: string;
  title?: string;
  author?: {
    name?: string;
    avatar?: string;
    username?: string;
  };
  date?: string;
  excerpt?: string;
  image?: string;
  tags?: string[];
  likes?: number;
  comments?: number;
  isLiked?: boolean;
  isBookmarked?: boolean;
  onLike?: (id: string) => void;
  onComment?: (id: string) => void;
  onShare?: (id: string) => void;
  onBookmark?: (id: string) => void;
  onClick?: (id: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({
  id = "1",
  title = "Understanding React Hooks: A Comprehensive Guide",
  author = {
    name: "Jane Smith",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jane",
    username: "janesmith",
  },
  date = "May 15, 2023",
  excerpt = "React Hooks have revolutionized how we write React components. This guide explores the most commonly used hooks and provides practical examples for each one.",
  image = "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
  tags = ["React", "JavaScript", "Web Development"],
  likes = 42,
  comments = 8,
  isLiked = false,
  isBookmarked = false,
  onLike = () => {},
  onComment = () => {},
  onShare = () => {},
  onBookmark = () => {},
  onClick = () => {},
}) => {
  return (
    <Card className="w-full max-w-3xl overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300">
      <div className="cursor-pointer" onClick={() => onClick(id)}>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Avatar>
                <AvatarImage src={author.avatar} alt={author.name} />
                <AvatarFallback>{author.name?.charAt(0) || "U"}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">{author.name}</p>
                <p className="text-xs text-muted-foreground">
                  @{author.username} • {date}
                </p>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pb-2">
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-muted-foreground mb-4">{excerpt}</p>

          {image && (
            <div className="relative w-full h-48 mb-4 rounded-md overflow-hidden">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-2">
            {tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </div>

      <CardFooter className="pt-0 border-t">
        <div className="flex justify-between w-full">
          <Button
            variant="ghost"
            size="sm"
            className={`flex items-center gap-1 ${isLiked ? "text-red-500" : ""}`}
            onClick={() => onLike(id)}
          >
            <Heart className={`h-4 w-4 ${isLiked ? "fill-red-500" : ""}`} />
            <span>{likes}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1"
            onClick={() => onComment(id)}
          >
            <MessageCircle className="h-4 w-4" />
            <span>{comments}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-1"
            onClick={() => onShare(id)}
          >
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className={`flex items-center gap-1 ${isBookmarked ? "text-primary" : ""}`}
            onClick={() => onBookmark(id)}
          >
            <BookmarkPlus
              className={`h-4 w-4 ${isBookmarked ? "fill-primary" : ""}`}
            />
            <span>Save</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PostCard;
