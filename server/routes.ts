import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema, insertBlogPostSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const messageData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(messageData);
      res.json({ success: true, message: "Message sent successfully", data: message });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(400).json({ success: false, message: "Invalid form data" });
    }
  });

  // Get all contact messages (for admin purposes)
  app.get("/api/contact", async (req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.json(messages);
    } catch (error) {
      console.error("Get messages error:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Get all blog posts
  app.get("/api/blog", async (req, res) => {
    try {
      const posts = await storage.getBlogPosts();
      res.json(posts);
    } catch (error) {
      console.error("Get blog posts error:", error);
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });

  // Get featured blog post
  app.get("/api/blog/featured", async (req, res) => {
    try {
      const post = await storage.getFeaturedBlogPost();
      if (!post) {
        res.status(404).json({ message: "No featured post found" });
        return;
      }
      res.json(post);
    } catch (error) {
      console.error("Get featured post error:", error);
      res.status(500).json({ message: "Failed to fetch featured post" });
    }
  });

  // Get single blog post
  app.get("/api/blog/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        res.status(400).json({ message: "Invalid post ID" });
        return;
      }
      
      const post = await storage.getBlogPost(id);
      if (!post) {
        res.status(404).json({ message: "Post not found" });
        return;
      }
      
      res.json(post);
    } catch (error) {
      console.error("Get blog post error:", error);
      res.status(500).json({ message: "Failed to fetch blog post" });
    }
  });

  // Create new blog post
  app.post("/api/blog", async (req, res) => {
    try {
      const postData = insertBlogPostSchema.parse(req.body);
      const post = await storage.createBlogPost(postData);
      res.json({ success: true, message: "Post created successfully", data: post });
    } catch (error) {
      console.error("Create post error:", error);
      res.status(400).json({ success: false, message: "Invalid post data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
