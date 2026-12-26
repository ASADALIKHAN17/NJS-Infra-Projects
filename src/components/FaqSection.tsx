import {FAQS} from '../data/businessData';

export function FaqSection() {
  return (
    <section id="faq" className="border-b border-[#111827]/10 bg-white scroll-mt-16">
      <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#C2410C]">Answers Before You Call</p>
          <h2
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl"
            style={{textWrap: 'balance'}}
          >
            Frequently asked questions about our turnkey contracting.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {FAQS.map((faq) => (
            <article
              key={faq.question}
              className="rounded-lg border border-[#111827]/10 bg-[#F8FAFC] p-6"
            >
              <h3 className="font-display text-lg font-semibold tracking-tight text-[#111827]">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#374151]">{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
