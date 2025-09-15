// Simple frontend data service for loading and managing content
class DataService {
  constructor() {
    this.data = {
      blogs: [],
      events: [],
      projects: []
    };
  }

  // Load blog data from JSON
  async loadBlogs() {
    try {
      const response = await fetch('/data/blogs.json');
      const blogs = await response.json();
      this.data.blogs = blogs;
      return blogs;
    } catch (error) {
      console.error('Error loading blogs:', error);
      return this.getDefaultBlogs();
    }
  }

  // Load events data from JSON
  async loadEvents() {
    try {
      const response = await fetch('/data/events.json');
      const events = await response.json();
      this.data.events = events;
      return events;
    } catch (error) {
      console.error('Error loading events:', error);
      return this.getDefaultEvents();
    }
  }

  // Load projects data from JSON
  async loadProjects() {
    try {
      const response = await fetch('/data/projects.json');
      const projects = await response.json();
      this.data.projects = projects;
      return projects;
    } catch (error) {
      console.error('Error loading projects:', error);
      return this.getDefaultProjects();
    }
  }

  // Default fallback data
  getDefaultBlogs() {
    return [
      {
        id: 1,
        title: "Our Latest Community Impact",
        excerpt: "See how your donations are making a difference in local communities...",
        image: "/images/blog-1.jpg",
        date: "2024-01-15",
        readTime: "5 min read"
      },
      {
        id: 2,
        title: "Volunteer Spotlight: Sarah's Story",
        excerpt: "Meet Sarah, who has dedicated over 200 hours to our education programs...",
        image: "/images/blog-2.jpg",
        date: "2024-01-10",
        readTime: "3 min read"
      }
    ];
  }

  getDefaultEvents() {
    return [
      {
        id: 1,
        title: "Community Clean-up Day",
        date: "2024-02-15",
        time: "09:00 AM",
        location: "Central Park",
        description: "Join us for our monthly community clean-up initiative"
      },
      {
        id: 2,
        title: "Fundraising Gala",
        date: "2024-03-20",
        time: "06:00 PM",
        location: "Grand Hotel",
        description: "Annual fundraising dinner with guest speakers"
      }
    ];
  }

  getDefaultProjects() {
    return [
      {
        id: 1,
        title: "Clean Water Initiative",
        description: "Providing clean drinking water to rural communities",
        progress: 75,
        goal: 10000,
        raised: 7500
      },
      {
        id: 2,
        title: "Education Program",
        description: "Building schools and providing educational resources",
        progress: 60,
        goal: 50000,
        raised: 30000
      }
    ];
  }

  // Add new blog (would be saved to local storage or JSON)
  addBlog(blog) {
    const newBlog = {
      id: Date.now(),
      ...blog,
      date: new Date().toISOString().split('T')[0]
    };
    this.data.blogs.unshift(newBlog);
    return newBlog;
  }

  // Add new event
  addEvent(event) {
    const newEvent = {
      id: Date.now(),
      ...event
    };
    this.data.events.push(newEvent);
    return newEvent;
  }

  // Get all data
  getAllData() {
    return this.data;
  }

  // Get events (used by EventCalendar component)
  async getEvents() {
    if (this.data.events.length === 0) {
      return await this.loadEvents();
    }
    return this.data.events;
  }

  // Get blogs (used by Blog components)
  async getBlogs() {
    if (this.data.blogs.length === 0) {
      return await this.loadBlogs();
    }
    return this.data.blogs;
  }

  // Get projects (used by Projects components)
  async getProjects() {
    if (this.data.projects.length === 0) {
      return await this.loadProjects();
    }
    return this.data.projects;
  }
}

export default DataService;
