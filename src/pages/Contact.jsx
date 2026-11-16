import { useState } from "react";
import { Mail, MapPin, Phone, Send, MessageCircle } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const contactDetails = [
    {
      icon: <Mail size={22} />,
      title: "Email Us",
      detail: "support@lumora.com",
    },
    {
      icon: <Phone size={22} />,
      title: "Call Us",
      detail: "+91 12345 67890",
    },
    {
      icon: <MapPin size={22} />,
      title: "Our Location",
      detail: "India",
    },
  ];

  return (
    <div className="space-y-14">
      {/* Hero Section */}
      <section className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400">
          Get In Touch
        </p>

        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Contact Us</h1>

        <p className="mx-auto mt-5 max-w-xl leading-8 text-neutral-600 dark:text-neutral-400">
          Have a question or need assistance? We'd love to hear from you. Send
          us a message and our team will be happy to help.
        </p>
      </section>

      {/* Contact Content */}
      <section className="grid gap-10 lg:grid-cols-3">
        {/* Contact Information */}
        <div className="space-y-7">
          <div>
            <h2 className="text-2xl font-bold">Let's talk</h2>

            <p className="mt-3 leading-7 text-neutral-600 dark:text-neutral-400">
              We're here to make your shopping experience better. Reach out to
              us through any of the following channels.
            </p>
          </div>

          {contactDetails.map((item, index) => (
            <div key={index} className="flex items-start gap-4">
              <div className="rounded-lg bg-neutral-100 p-3 text-neutral-900 dark:bg-neutral-800 dark:text-white">
                {item.icon}
              </div>

              <div>
                <h3 className="font-semibold">{item.title}</h3>

                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}

          <div className="rounded-xl bg-neutral-100 p-6 dark:bg-neutral-900">
            <MessageCircle size={25} />

            <h3 className="mt-4 font-semibold">Customer Support</h3>

            <p className="mt-2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
              Have questions about an order, product or delivery? Send us a
              message using the contact form.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-xl border border-neutral-200 p-6 dark:border-neutral-800 sm:p-8 lg:col-span-2">
          <h2 className="text-2xl font-bold">Send us a message</h2>

          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
            Fill out the form below and let us know how we can help.
          </p>

          {submitted && (
            <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-300">
              Thank you! Your message has been submitted successfully.
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-neutral-900 dark:border-neutral-700 dark:focus:border-white"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-neutral-900 dark:border-neutral-700 dark:focus:border-white"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="mb-2 block text-sm font-medium">Subject</label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                required
                className="w-full rounded-lg border border-neutral-300 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-neutral-900 dark:border-neutral-700 dark:focus:border-white"
              />
            </div>

            {/* Message */}
            <div>
              <label className="mb-2 block text-sm font-medium">
                Your Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows="5"
                required
                className="w-full resize-none rounded-lg border border-neutral-300 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-neutral-900 dark:border-neutral-700 dark:focus:border-white"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-neutral-900 px-6 py-3 font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200 sm:w-auto"
            >
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
