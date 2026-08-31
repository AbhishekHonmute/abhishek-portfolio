export type Project = {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "modern-java-thread-pools",
    title: "Modern Java Thread Pools",
    description:
      "A deep dive into Java concurrency, executor frameworks and virtual threads, comparing traditional thread pools with modern Java 21 concurrency.",
    technologies: [
      "Java 21",
      "Concurrency",
      "Virtual Threads",
      "CompletableFuture",
    ],
    category: "Java / Concurrency",
    featured: true,
  },

  {
    slug: "distributed-reminder-system",
    title: "Distributed Reminder System",
    description:
      "An event-driven reminder platform designed around Kafka, asynchronous workers, retries, idempotency and fault-tolerant processing.",
    technologies: [
      "Java",
      "Spring Boot",
      "Kafka",
      "PostgreSQL",
    ],
    category: "Distributed Systems",
    featured: true,
  },

  {
    slug: "digital-expert",
    title: "Digital Expert",
    description:
      "An AI-powered client engagement system using AWS, Snowflake and machine learning to analyze advisor-client communication.",
    technologies: [
      "AWS",
      "Lambda",
      "S3",
      "Bedrock",
      "Snowflake",
    ],
    category: "AI / Cloud",
    featured: true,
  },

  {
    slug: "api-performance-optimization",
    title: "API Performance Optimization",
    description:
      "A practical exploration of database indexing and query optimization, demonstrating how the right Oracle indexes can dramatically reduce API latency.",
    technologies: [
      "Java",
      "Spring Boot",
      "Oracle",
      "SQL",
    ],
    category: "Performance",
    featured: false,
  },
];