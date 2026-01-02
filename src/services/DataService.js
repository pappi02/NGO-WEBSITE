// Simple frontend data service for loading and managing content
class DataService {
  constructor() {
    this.data = {
      blogs: [],
      events: [],
      projects: [],
      staff: [],
      news: []
    };
  }

  // Load blog data from JSON
  async loadBlogs() {
    try {
      // First check localStorage for admin updates
      const storedBlogs = localStorage.getItem('admin_blogs');
      if (storedBlogs) {
        const blogs = JSON.parse(storedBlogs);
        this.data.blogs = blogs;
        return blogs;
      }

      // Fallback to JSON file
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
      // First check localStorage for admin updates
      const storedEvents = localStorage.getItem('admin_events');
      if (storedEvents) {
        const events = JSON.parse(storedEvents);
        this.data.events = events;
        return events;
      }

      // Fallback to JSON file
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
      // First check localStorage for admin updates
      const storedProjects = localStorage.getItem('admin_projects');
      if (storedProjects) {
        const projects = JSON.parse(storedProjects);
        this.data.projects = projects;
        return projects;
      }

      // Fallback to JSON file
      const response = await fetch('/data/projects.json');
      const projects = await response.json();
      this.data.projects = projects;
      return projects;
    } catch (error) {
      console.error('Error loading projects:', error);
      return this.getDefaultProjects();
    }
  }

  // Load staff data from JSON
  async loadStaff() {
    try {
      // First check localStorage for admin updates
      const storedStaff = localStorage.getItem('admin_staff');
      if (storedStaff) {
        const staff = JSON.parse(storedStaff);
        this.data.staff = staff;
        return staff;
      }

      // Fallback to JSON file
      const response = await fetch('/data/staff.json');
      const staff = await response.json();
      this.data.staff = staff;
      return staff;
    } catch (error) {
      console.error('Error loading staff:', error);
      return this.getDefaultStaff();
    }
  }

  // Default fallback data
  getDefaultBlogs() {
    return [
      {
        id: 1,
        title: "Our Latest Community Impact",
        content: "See how your donations are making a difference in local communities...",
        image: "/images/blog-1.jpg",
        date: "2024-01-15",
        readTime: "5 min read"
      },
      {
        id: 2,
        title: "Volunteer Spotlight: Sarah's Story",
        content: "Meet Sarah, who has dedicated over 200 hours to our education programs...",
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

  getDefaultStaff() {
    return [
      {
        id: 1,
        name: "Default Staff Member",
        position: "Staff",
        image: "/images/default.jpg",
        email: "staff@foundation.org",
        phone: "Contact through foundation",
        location: "Kenya",
        education: "Professional Background",
        profession: "Professional",
        currentEmployment: "Foundation",
        experience: "Community development experience",
        bio: "Dedicated to the foundation's mission."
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

  // Add new staff member
  addStaff(staffMember) {
    const newStaff = {
      id: Date.now(),
      ...staffMember
    };
    this.data.staff.push(newStaff);
    return newStaff;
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

  // Get staff (used by Staff components)
  async getStaff() {
    if (this.data.staff.length === 0) {
      return await this.loadStaff();
    }
    return this.data.staff;
  }

  // Load news data from JSON
  async loadNews() {
    try {
      // First check localStorage for admin updates
      const storedNews = localStorage.getItem('admin_news');
      if (storedNews) {
        const news = JSON.parse(storedNews);
        this.data.news = news;
        return news;
      }

      // Fallback to JSON file
      const response = await fetch('/data/news.json');
      const news = await response.json();
      this.data.news = news;
      return news;
    } catch (error) {
      console.error('Error loading news:', error);
      return this.getDefaultNews();
    }
  }

  // Get news (used by LatestNews component)
  async getNews() {
    if (this.data.news.length === 0) {
      return await this.loadNews();
    }
    return this.data.news;
  }

  // Add new news item
  addNews(newsItem) {
    const newNews = {
      id: Date.now(),
      ...newsItem
    };
    this.data.news.push(newNews);
    return newNews;
  }

  // Get default news data
  getDefaultNews() {
    return [
      {
        id: 1,
        title: "Foundation Launches New Education Initiative",
        content: "Our latest education program aims to support vulnerable children with school supplies and mentorship.",
        image: "/images/news-1.jpg",
        category: "Education",
        date: "2024-01-15",
        readTime: "3 min read",
        author: "Foundation Team",
        featured: true
      }
    ];
  }
}

export default DataService;
