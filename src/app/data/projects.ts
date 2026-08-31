export type Project = {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  featured: boolean;

  details: {
    overview: string;
    problem: string;
    approach: string;
    takeaways: string[];
  };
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

  details: {
    overview:
      "An engineering exploration of Java concurrency, starting with traditional ExecutorService implementations and progressing toward virtual threads introduced in Java 21.",

    problem:
      "Platform threads are relatively heavyweight resources. Applications that perform large numbers of blocking I/O operations can become constrained by thread creation, memory usage and thread-pool sizing.",

    approach:
      "The project implements several concurrency models and compares their behavior across I/O-bound and CPU-bound workloads. The focus is not simply on using virtual threads, but on understanding when each concurrency model is appropriate.",

    takeaways: [
      "ExecutorService remains useful for controlled concurrency and CPU-bound workloads.",
      "Virtual threads simplify high-concurrency blocking I/O workloads.",
      "Virtual threads are not a replacement for every executor configuration.",
      "CPU-bound workloads remain constrained by available CPU resources.",
      "Concurrency decisions should be driven by workload characteristics rather than technology trends.",
    ],
  },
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
    details: {
    overview:
      "An engineering exploration of Java concurrency, starting with traditional ExecutorService implementations and progressing toward virtual threads introduced in Java 21.",

    problem:
      "Platform threads are relatively heavyweight resources. Applications that perform large numbers of blocking I/O operations can become constrained by thread creation, memory usage and thread-pool sizing.",

    approach:
      "The project implements several concurrency models and compares their behavior across I/O-bound and CPU-bound workloads. The focus is not simply on using virtual threads, but on understanding when each concurrency model is appropriate.",

    takeaways: [
      "ExecutorService remains useful for controlled concurrency and CPU-bound workloads.",
      "Virtual threads simplify high-concurrency blocking I/O workloads.",
      "Virtual threads are not a replacement for every executor configuration.",
      "CPU-bound workloads remain constrained by available CPU resources.",
      "Concurrency decisions should be driven by workload characteristics rather than technology trends.",
    ],
  },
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
    details: {
    overview:
      "An engineering exploration of Java concurrency, starting with traditional ExecutorService implementations and progressing toward virtual threads introduced in Java 21.",

    problem:
      "Platform threads are relatively heavyweight resources. Applications that perform large numbers of blocking I/O operations can become constrained by thread creation, memory usage and thread-pool sizing.",

    approach:
      "The project implements several concurrency models and compares their behavior across I/O-bound and CPU-bound workloads. The focus is not simply on using virtual threads, but on understanding when each concurrency model is appropriate.",

    takeaways: [
      "ExecutorService remains useful for controlled concurrency and CPU-bound workloads.",
      "Virtual threads simplify high-concurrency blocking I/O workloads.",
      "Virtual threads are not a replacement for every executor configuration.",
      "CPU-bound workloads remain constrained by available CPU resources.",
      "Concurrency decisions should be driven by workload characteristics rather than technology trends.",
    ],
  },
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
    details: {
    overview:
      "An engineering exploration of Java concurrency, starting with traditional ExecutorService implementations and progressing toward virtual threads introduced in Java 21.",

    problem:
      "Platform threads are relatively heavyweight resources. Applications that perform large numbers of blocking I/O operations can become constrained by thread creation, memory usage and thread-pool sizing.",

    approach:
      "The project implements several concurrency models and compares their behavior across I/O-bound and CPU-bound workloads. The focus is not simply on using virtual threads, but on understanding when each concurrency model is appropriate.",

    takeaways: [
      "ExecutorService remains useful for controlled concurrency and CPU-bound workloads.",
      "Virtual threads simplify high-concurrency blocking I/O workloads.",
      "Virtual threads are not a replacement for every executor configuration.",
      "CPU-bound workloads remain constrained by available CPU resources.",
      "Concurrency decisions should be driven by workload characteristics rather than technology trends.",
    ],
  },
  },
];