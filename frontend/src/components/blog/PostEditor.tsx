import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  BookOpen,
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  Image,
  Code,
  Eye,
  Save,
  Send,
  X,
  Clock,
} from "lucide-react";

interface PostEditorProps {
  initialContent?: string;
  initialTitle?: string;
  onSave?: (post: {
    title: string;
    content: string;
    published: boolean;
  }) => void;
  onCancel?: () => void;
  isEditing?: boolean;
}

const PostEditor = ({
  initialContent = "",
  initialTitle = "",
  onSave = () => {},
  onCancel = () => {},
  isEditing = false,
}: PostEditorProps) => {
  const [content, setContent] = useState(initialContent);
  const [title, setTitle] = useState(initialTitle);
  const [activeTab, setActiveTab] = useState("write");
  const [published, setPublished] = useState(false);
  const [tags, setTags] = useState<string[]>(["Technology"]);
  const [tagInput, setTagInput] = useState("");

  const estimatedReadingTime = Math.max(
    1,
    Math.ceil(content.split(" ").length / 200),
  );

  const handleSave = (publish: boolean) => {
    onSave({
      title,
      content,
      published: publish,
    });
  };

  const addTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      setTags([...tags, tagInput]);
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const insertMarkdown = (markdownSyntax: string) => {
    const textarea = document.querySelector("textarea");
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);

    let newText;
    switch (markdownSyntax) {
      case "bold":
        newText = `**${selectedText || "bold text"}**`;
        break;
      case "italic":
        newText = `*${selectedText || "italic text"}*`;
        break;
      case "link":
        newText = `[${selectedText || "link text"}](url)`;
        break;
      case "list":
        newText = `\n- ${selectedText || "list item"}\n- another item`;
        break;
      case "ordered-list":
        newText = `\n1. ${selectedText || "list item"}\n2. another item`;
        break;
      case "image":
        newText = `![${selectedText || "alt text"}](image-url)`;
        break;
      case "code":
        newText = `\`${selectedText || "code"}\``;
        break;
      default:
        newText = selectedText;
    }

    const newContent =
      content.substring(0, start) + newText + content.substring(end);
    setContent(newContent);
  };

  return (
    <Card className="w-full max-w-5xl mx-auto bg-background border shadow-lg">
      <CardHeader className="space-y-2">
        <CardTitle className="text-2xl font-bold">
          <Input
            type="text"
            placeholder="Post Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-2xl font-bold border-none p-0 focus-visible:ring-0 h-auto"
          />
        </CardTitle>
        <div className="flex flex-wrap gap-2 items-center">
          {tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="flex items-center gap-1"
            >
              {tag}
              <button
                onClick={() => removeTag(tag)}
                className="ml-1 hover:text-destructive"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
          <div className="flex items-center">
            <Input
              type="text"
              placeholder="Add tag"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              className="h-7 w-24 text-xs"
              onKeyDown={(e) => e.key === "Enter" && addTag()}
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={addTag}
              className="h-7 px-2"
            >
              +
            </Button>
          </div>
        </div>
      </CardHeader>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="px-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="write">Write</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="write" className="p-6 pt-4">
          <div className="flex flex-wrap gap-1 mb-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => insertMarkdown("bold")}
            >
              <Bold className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => insertMarkdown("italic")}
            >
              <Italic className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => insertMarkdown("link")}
            >
              <Link className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => insertMarkdown("list")}
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => insertMarkdown("ordered-list")}
            >
              <ListOrdered className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => insertMarkdown("image")}
            >
              <Image className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => insertMarkdown("code")}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>

          <Textarea
            placeholder="Write your post content here using Markdown..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[400px] resize-y font-mono"
          />

          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{estimatedReadingTime} min read</span>
            </div>
            <div>{content.length} characters</div>
          </div>
        </TabsContent>

        <TabsContent value="preview" className="p-6 pt-4">
          <div className="prose prose-sm max-w-none border rounded-md p-4 min-h-[400px] bg-background">
            {content ? (
              <div className="markdown-preview">
                {/* In a real implementation, this would render Markdown */}
                <h1>{title || "Untitled Post"}</h1>
                <p>{content}</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                <Eye className="h-12 w-12 mb-2 opacity-20" />
                <p>Nothing to preview yet</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>

      <Separator />

      <CardFooter className="flex justify-between p-6">
        <div className="flex items-center space-x-2">
          <Switch
            id="publish"
            checked={published}
            onCheckedChange={setPublished}
          />
          <Label htmlFor="publish">Publish immediately</Label>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>

          <Button variant="outline" onClick={() => handleSave(false)}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button>
                <Send className="mr-2 h-4 w-4" />
                {published ? "Publish" : "Save & Publish"}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will {isEditing ? "update" : "publish"} your post and
                  make it visible to all users.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => handleSave(true)}>
                  {isEditing ? "Update" : "Publish"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PostEditor;
