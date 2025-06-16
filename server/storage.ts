import { users, contactMessages, blogPosts, type User, type InsertUser, type ContactMessage, type InsertContactMessage, type BlogPost, type InsertBlogPost } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  
  getBlogPosts(): Promise<BlogPost[]>;
  getFeaturedBlogPost(): Promise<BlogPost | undefined>;
  getBlogPost(id: number): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private contactMessages: Map<number, ContactMessage>;
  private blogPosts: Map<number, BlogPost>;
  private currentId: number;
  private messageId: number;
  private postId: number;

  constructor() {
    this.users = new Map();
    this.contactMessages = new Map();
    this.blogPosts = new Map();
    this.currentId = 1;
    this.messageId = 1;
    this.postId = 1;
    
    // Initialize with sample blog posts
    this.initializeBlogPosts();
  }

  private initializeBlogPosts() {
    const samplePosts: InsertBlogPost[] = [
      {
        title: "June 2025 Update: Emergency Response in KwaZulu-Natal",
        content: "This month, GDRF mobilized rapidly to assist communities affected by severe flooding in the KwaZulu-Natal region. Our emergency response teams distributed essential supplies to over 500 families and established temporary shelters for displaced residents.\n\nThe flooding, which began on June 10th, displaced hundreds of families across multiple communities. Within 24 hours of the disaster, our emergency response team was on the ground, coordinating with local authorities to provide immediate relief.\n\nOur response included:\n- Distribution of emergency food packages to 500+ families\n- Establishment of 3 temporary shelter sites\n- Provision of clean water and sanitation facilities\n- Medical assistance through our mobile health units\n- Coordination with local schools to ensure continued education for children\n\nWe are grateful for the overwhelming support from our donors and volunteers who made this rapid response possible. Recovery efforts are ongoing, and we continue to work with affected communities to rebuild and strengthen their resilience against future disasters.",
        excerpt: "This month, GDRF mobilized rapidly to assist communities affected by severe flooding in the KwaZulu-Natal region. Our emergency response teams distributed essential supplies to over 500 families and established temporary shelters for displaced residents.",
        imageUrl: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
        featured: true,
        published: true
      },
      {
        title: "New School Infrastructure Project Launched",
        content: "Construction begins on our latest school rebuilding initiative in rural KwaZulu-Natal. This project will provide modern educational facilities for over 300 students in the community.\n\nThe new facility will include:\n- 8 fully equipped classrooms\n- Science and computer laboratories\n- Library and resource center\n- Safe playground and sports facilities\n- Solar power system for sustainable energy\n\nThis project represents our commitment to educational excellence and sustainable development in underserved communities.",
        excerpt: "Construction begins on our latest school rebuilding initiative...",
        imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=200",
        featured: false,
        published: true
      },
      {
        title: "Skills Development Program Graduates 50 Participants",
        content: "Celebrating successful completion of our community empowerment initiative that equipped participants with valuable trade skills and entrepreneurship training.\n\nProgram highlights:\n- 50 participants completed certification in various trades\n- 85% job placement rate within 3 months\n- 15 new small businesses established\n- Ongoing mentorship and support provided\n\nThis program demonstrates our commitment to sustainable community development through skills empowerment and economic opportunity creation.",
        excerpt: "Celebrating successful completion of our community empowerment initiative...",
        imageUrl: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=200",
        featured: false,
        published: true
      }
    ];

    samplePosts.forEach(post => {
      this.createBlogPost(post);
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = this.messageId++;
    const message: ContactMessage = { 
      ...insertMessage, 
      id, 
      createdAt: new Date() 
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter(post => post.published)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getFeaturedBlogPost(): Promise<BlogPost | undefined> {
    return Array.from(this.blogPosts.values())
      .find(post => post.published && post.featured);
  }

  async getBlogPost(id: number): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const id = this.postId++;
    const post: BlogPost = { 
      ...insertPost, 
      id, 
      createdAt: new Date() 
    };
    this.blogPosts.set(id, post);
    return post;
  }
}

export const storage = new MemStorage();
