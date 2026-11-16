
import { ArrowRight, Heart, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function About() {
  const features = [
    {
      icon: <Sparkles size={25} />,
      title: "Curated Collections",
      description:
        "Discover thoughtfully selected products that combine style, quality and everyday functionality.",
    },
    {
      icon: <ShieldCheck size={25} />,
      title: "Quality First",
      description:
        "We believe great products should offer lasting value, quality and a reliable shopping experience.",
    },
    {
      icon: <Heart size={25} />,
      title: "Customer Focused",
      description:
        "Your shopping experience matters to us. We aim to make every interaction simple and enjoyable.",
    },
  ];

  return (
    <div className="space-y-20">

      {/* Hero Section */}
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">
            About Lumora
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            More than shopping.
            <span className="block text-neutral-500 dark:text-neutral-400">
              It's a lifestyle.
            </span>
          </h1>

          <p className="max-w-lg text-base leading-8 text-neutral-600 dark:text-neutral-400">
            Welcome to LUMORA, a modern shopping destination built around
            thoughtful collections, timeless style and a better online
            shopping experience.
          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-3 rounded-md bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            Explore Collection
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="Modern fashion store interior"
            className="h-87.5 w-full object-cover sm:h-112.5"
          />
        </div>
      </section>

      {/* Our Story */}
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
            alt="Fashion shopping experience"
            className="h-87.5 w-full object-cover"
          />
        </div>

        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">
            Our Story
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            A new way to discover your style.
          </h2>

          <p className="leading-8 text-neutral-600 dark:text-neutral-400">
            LUMORA was created with a simple idea: online shopping should
            feel effortless, inspiring and accessible.
          </p>

          <p className="leading-8 text-neutral-600 dark:text-neutral-400">
            From carefully selected collections to a clean and easy-to-use
            shopping experience, our goal is to help you discover products
            that match your everyday needs and personal style.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="rounded-xl bg-neutral-100 px-6 py-14 text-center dark:bg-neutral-900 sm:px-12">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">
          Our Mission
        </p>

        <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-snug sm:text-4xl">
          Making everyday shopping simpler, smarter and more enjoyable.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-neutral-600 dark:text-neutral-400">
          We want to bring together quality, convenience and thoughtful
          design in one seamless shopping destination.
        </p>
      </section>

      {/* Why Choose Us */}
      <section className="space-y-10">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">
            Why Lumora
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            What makes us different?
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-xl border border-neutral-200 p-7 transition hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600"
            >
              <div className="mb-5 text-neutral-800 dark:text-white">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="leading-7 text-neutral-600 dark:text-neutral-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-neutral-200 py-12 text-center dark:border-neutral-800">
        <h2 className="text-3xl font-bold">
          Ready to explore LUMORA?
        </h2>

        <p className="mt-4 text-neutral-600 dark:text-neutral-400">
          Find something you'll love in our latest collections.
        </p>

        <Link
          to="/products"
          className="mt-7 inline-flex items-center gap-2 rounded-md bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          Shop Now
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}

export default About;
