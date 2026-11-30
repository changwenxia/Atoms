import { useI18n } from '../lib/i18n';

export default function Testimonial() {
  const { t } = useI18n();
  const story = t.testimonial;

  return (
    <section aria-labelledby="testimonial-title" className="py-16 sm:py-24">
      <div className="container-page">
        <h2 id="testimonial-title" className="sr-only">
          {story.heading}
        </h2>
        <figure className="grid items-center gap-8 rounded-[2rem] bg-paper p-6 sm:p-10 md:grid-cols-[220px_1fr] lg:p-14">
          <img
            src={story.image}
            alt={`${story.name}, ${story.title}`}
            width="220"
            height="220"
            loading="lazy"
            className="h-40 w-40 rounded-3xl object-cover sm:h-52 sm:w-52"
          />
          <div>
            <blockquote className="text-xl font-medium leading-relaxed sm:text-2xl lg:text-3xl">“{story.quote}”</blockquote>
            <figcaption className="mt-6 text-ink-500">
              <span className="font-semibold text-ink-900">{story.name}</span> · {story.title}
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
