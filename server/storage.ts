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
        title: "June 2025 Update: Computer Centre Launch & Emergency Response",
        content: "This month marks a significant milestone for GDRF with the official launch of our Computer Centre initiative alongside our continued emergency response efforts in KwaZulu-Natal.\n\n**Computer Centre Launch**\nWe are excited to announce the opening of our state-of-the-art Computer Centre, designed to bridge the digital divide in our communities. The centre features 20 modern workstations, high-speed internet connectivity, and specialized software for digital literacy training.\n\nOur Computer Centre programs include:\n- Basic digital literacy for adults\n- Advanced computer skills for job seekers\n- Youth coding and programming workshops\n- Small business digital marketing training\n- Online education support for students\n\n**Emergency Response Efforts**\nSimultaneously, our emergency response teams mobilized to assist communities affected by severe flooding in the region. We distributed essential supplies to over 500 families and established temporary shelters for displaced residents.\n\n**CSI Partnership Opportunities**\nWe invite corporate partners to join us in expanding these initiatives. Your CSI investment can help us reach more communities and provide cutting-edge digital training that creates lasting employment opportunities.\n\nFor partnership inquiries, please contact us at office@gdrf.co.za",
        excerpt: "GDRF launches innovative Computer Centre initiative while continuing emergency response efforts, creating new CSI partnership opportunities for digital literacy and community empowerment.",
        imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
        featured: true,
        published: true
      },
      {
        title: "New School Infrastructure Project with Digital Integration",
        content: "Construction begins on our latest school rebuilding initiative in rural KwaZulu-Natal, featuring integrated computer laboratory facilities. This project will provide modern educational facilities for over 300 students.\n\nThe new facility will include:\n- 8 fully equipped classrooms\n- Dedicated computer laboratory with 15 workstations\n- Science laboratory with modern equipment\n- Library and digital resource center\n- Solar power system for sustainable energy\n- High-speed internet connectivity\n\nThis project represents our commitment to 21st-century education that prepares students for the digital economy. Corporate sponsors are welcome to support specific components through our CSI partnership program.",
        excerpt: "New school project combines traditional infrastructure with modern computer facilities and digital integration for comprehensive education.",
        imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=200",
        featured: false,
        published: true
      },
      {
        title: "Digital Skills Program Transforms Community Employment",
        content: "Our inaugural Computer Centre program has successfully graduated 30 participants in digital literacy and computer skills, with remarkable employment outcomes.\n\nProgram achievements:\n- 30 participants completed digital literacy certification\n- 90% job placement rate within 2 months\n- 12 participants started online businesses\n- 8 participants enrolled in advanced IT courses\n- Average income increase of 150% among graduates\n\n**Corporate Partnership Impact**\nThis success was made possible through generous CSI support from our corporate partners who sponsored equipment, training materials, and instructor fees. The program demonstrates the transformative power of digital literacy in creating sustainable employment opportunities.\n\n**Next Phase Expansion**\nWe are now seeking additional CSI partners to expand the program to serve 100 participants quarterly. Investment opportunities include equipment sponsorship, training program funding, and scholarship support.\n\nContact us to learn about Section 18A tax benefits and partnership opportunities.",
        excerpt: "Computer Centre program achieves 90% job placement rate, creating sustainable employment through digital skills training with corporate CSI support.",
        imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=200",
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
      imageUrl: insertPost.imageUrl || null,
      featured: insertPost.featured || false,
      published: insertPost.published || true,
      id, 
      createdAt: new Date() 
    };
    this.blogPosts.set(id, post);
    return post;
  }
}

export const storage = new MemStorage();
