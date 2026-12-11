import React from "react";
import Section from "../Section";
import blogs from "../../assets/blogs.json";

const Blog = () => {
  const reversedBlogs = [...blogs].reverse();

  return (
    <Section id="blog" number="06" title="Writing">
      <ul className="-mt-4">
        {reversedBlogs.map((blog) => (
          <li key={blog.id} className="border-b border-line last:border-0">
            <a
              href={blog.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid sm:grid-cols-[120px_1fr] gap-1 sm:gap-6 py-5"
            >
              <span className="text-sm text-muted pt-0.5">{blog.date}</span>
              <span>
                <span className="font-display text-lg group-hover:text-accent transition-colors">
                  {blog.title} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </span>
                <span className="block text-sm text-muted mt-1 line-clamp-2">
                  {blog.description}
                </span>
                <span className="flex gap-1.5 flex-wrap mt-3">
                  {blog.tags.map((tag, i) => (
                    <span key={i} className="tag">
                      {tag}
                    </span>
                  ))}
                  <span className="text-xs text-muted self-center ml-1">
                    {blog.readTime}
                  </span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Blog;
