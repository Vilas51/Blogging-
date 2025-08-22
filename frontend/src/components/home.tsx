import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, Heart, Share2, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
  };
  publishedAt: string;
  likes: number;
  comments: number;
  tags: string[];
  image?: string;
}

const HomePage = () => {
  // Mock authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Mock posts data
  const [posts, setPosts] = useState<Post[]>([
    {
      id: "1",
      title: "Getting Started with Django and MongoDB",
      excerpt:
        "Learn how to set up a Django project with MongoDB as the database backend.",
      content: "Full content here...",
      author: {
        name: "John Doe",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=john",
      },
      publishedAt: "2023-06-15",
      likes: 42,
      comments: 8,
      tags: ["Django", "MongoDB", "Backend"],
    },
    {
      id: "2",
      title: "Building a Rich Text Editor with Django",
      excerpt:
        "Implement a feature-rich text editor in your Django application.",
      content: "Full content here...",
      author: {
        name: "Jane Smith",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jane",
      },
      publishedAt: "2023-06-10",
      likes: 38,
      comments: 12,
      tags: ["Django", "Frontend", "JavaScript"],
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    },
    {
      id: "3",
      title: "Implementing User Authentication in Django",
      excerpt:
        "A comprehensive guide to user authentication in Django applications.",
      content: "Full content here...",
      author: {
        name: "Alex Johnson",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex",
      },
      publishedAt: "2023-06-05",
      likes: 56,
      comments: 15,
      tags: ["Django", "Authentication", "Security"],
      image:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    },
  ]);

  const handleOpenAuthModal = () => {
    // This would open the auth modal in a real implementation
    console.log("Opening auth modal");
  };

  const handleCreatePost = () => {
    // This would navigate to post editor in a real implementation
    console.log("Navigate to post editor");
  };

  const handleLikePost = (postId: string) => {
    // This would handle liking a post in a real implementation
    console.log(`Liked post ${postId}`);
    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return { ...post, likes: post.likes + 1 };
        }
        return post;
      }),
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold">BlogPlatform</h1>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium hover:underline">
              Home
            </a>
            <a href="#" className="text-sm font-medium hover:underline">
              Explore
            </a>
            <a href="#" className="text-sm font-medium hover:underline">
              About
            </a>
          </nav>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Button
                  onClick={handleCreatePost}
                  size="sm"
                  className="hidden md:flex"
                >
                  <Plus className="mr-2 h-4 w-4" /> Create Post
                </Button>
                <Button
                  onClick={handleCreatePost}
                  size="icon"
                  className="md:hidden"
                >
                  <Plus className="h-4 w-4" />
                </Button>
                <Avatar>
                  <AvatarImage
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=user"
                    alt="User"
                  />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={handleOpenAuthModal}>
                  Log in
                </Button>
                <Button onClick={handleOpenAuthModal}>Sign up</Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Main Content Area */}
          <div className="flex-1">
            <Tabs defaultValue="featured">
              <div className="flex items-center justify-between mb-6">
                <TabsList>
                  <TabsTrigger value="featured">Featured</TabsTrigger>
                  <TabsTrigger value="recent">Recent</TabsTrigger>
                  {isAuthenticated && (
                    <TabsTrigger value="following">Following</TabsTrigger>
                  )}
                </TabsList>

                {isAuthenticated && (
                  <Button onClick={handleCreatePost} className="hidden md:flex">
                    <Plus className="mr-2 h-4 w-4" /> Create Post
                  </Button>
                )}
              </div>

              <TabsContent value="featured" className="space-y-6">
                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    isAuthenticated={isAuthenticated}
                    onLike={() => handleLikePost(post.id)}
                  />
                ))}
              </TabsContent>

              <TabsContent value="recent" className="space-y-6">
                {[...posts]
                  .sort(
                    (a, b) =>
                      new Date(b.publishedAt).getTime() -
                      new Date(a.publishedAt).getTime(),
                  )
                  .map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      isAuthenticated={isAuthenticated}
                      onLike={() => handleLikePost(post.id)}
                    />
                  ))}
              </TabsContent>

              {isAuthenticated && (
                <TabsContent value="following" className="space-y-6">
                  <p className="text-center py-8 text-muted-foreground">
                    You're not following any authors yet.
                  </p>
                </TabsContent>
              )}
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="w-full md:w-80 space-y-6">
            {!isAuthenticated && (
              <Card>
                <CardHeader>
                  <CardTitle>Join Our Community</CardTitle>
                  <CardDescription>
                    Sign up to create your own posts and engage with others.
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button onClick={handleOpenAuthModal} className="w-full">
                    Sign up now
                  </Button>
                </CardFooter>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Popular Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge>Django</Badge>
                  <Badge>MongoDB</Badge>
                  <Badge>Python</Badge>
                  <Badge>Web Development</Badge>
                  <Badge>Authentication</Badge>
                  <Badge>API</Badge>
                  <Badge>Frontend</Badge>
                  <Badge>Backend</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Authors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["John Doe", "Jane Smith", "Alex Johnson"].map((name, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name.toLowerCase().replace(" ", "")}`}
                        />
                        <AvatarFallback>
                          {name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{name}</p>
                        <p className="text-xs text-muted-foreground">
                          {5 - i} posts this month
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/40">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">BlogPlatform</h3>
              <p className="text-muted-foreground">
                A modern blogging platform built with Django and MongoDB.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm hover:underline">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:underline">
                    Explore
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:underline">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:underline">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm hover:underline">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-primary">
                  Twitter
                </a>
                <a href="#" className="hover:text-primary">
                  GitHub
                </a>
                <a href="#" className="hover:text-primary">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} BlogPlatform. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

interface PostCardProps {
  post: Post;
  isAuthenticated: boolean;
  onLike: () => void;
}

const PostCard = ({ post, isAuthenticated, onLike }: PostCardProps) => {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {post.image && (
          <div className="md:w-1/3">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-48 md:h-full object-cover"
            />
          </div>
        )}
        <div className={`flex-1 ${post.image ? "md:w-2/3" : "w-full"}`}>
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={post.author.avatar} />
                <AvatarFallback>{post.author.name[0]}</AvatarFallback>
              </Avatar>
              <span className="text-sm">{post.author.name}</span>
              <span className="text-xs text-muted-foreground">
                • {post.publishedAt}
              </span>
            </div>
            <CardTitle className="hover:text-primary cursor-pointer">
              {post.title}
            </CardTitle>
            <CardDescription>{post.excerpt}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag, i) => (
                <Badge key={i} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-1"
                onClick={onLike}
                disabled={!isAuthenticated}
              >
                <Heart className="h-4 w-4" />
                <span>{post.likes}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-1"
                disabled={!isAuthenticated}
              >
                <MessageSquare className="h-4 w-4" />
                <span>{post.comments}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-1"
              >
                <Share2 className="h-4 w-4" />
                <span>Share</span>
              </Button>
            </div>
            <Button variant="outline" size="sm">
              Read more
            </Button>
          </CardFooter>
        </div>
      </div>
    </Card>
  );
};

export default HomePage;
