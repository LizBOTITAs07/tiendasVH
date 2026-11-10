import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { blogPosts, getBlogPostBySlug } from "@/lib/blog-data";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  return createPageMetadata(post.title, post.description, `/blog/${post.slug}`);
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  return (
    <article className="shell page-content blog-article">
      <nav aria-label="Migas de pan" className="blog-breadcrumbs">
        <Link href="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <Link href="/#blog">Blog</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{post.title}</span>
      </nav>
      <p className="eyebrow">Consejos para el hogar en Hidalgo</p>
      <h1>{post.title}</h1>
      <p className="blog-article-intro">{post.intro}</p>
      <Image
        alt={post.imageAlt}
        className="blog-article-image"
        priority
        sizes="(max-width: 900px) 100vw, 900px"
        src={post.image}
      />
      {post.sections.map((section) => (
        <section className="blog-article-section" key={section.heading}>
          <h2>{section.heading}</h2>
          <p>{section.body}</p>
        </section>
      ))}
      <Link className="blog-back-link" href="/#blog">
        Volver a ofertas y consejos
      </Link>
    </article>
  );
}