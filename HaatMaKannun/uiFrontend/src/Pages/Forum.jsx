import { useState } from "react";

export default function Forum() {
  const faqItems = [
    {
      id: "item-1",
      question: "What is the Right to Information (RTI) in Nepal?",
      answer:
        "Under the Right to Information Act, 2064 (2007), every Nepali citizen has the right to access information held by public bodies. This ensures transparency, accountability, and empowers citizens to participate in governance.",
    },
    {
      id: "item-2",
      question: "What is the minimum legal age for marriage in Nepal?",
      answer:
        "According to the Civil Code, the legal age for marriage in Nepal is 20 years for both men and women. Marriages below this age are considered child marriages and are punishable by law.",
    },
    {
      id: "item-3",
      question: "Is abortion legal in Nepal?",
      answer:
        "Yes, abortion is legal in Nepal under the Safe Motherhood and Reproductive Health Rights Act. Women can seek abortion up to 12 weeks of pregnancy on request, and up to 28 weeks in cases of rape, incest, or risk to the mother’s health.",
    },
    {
      id: "item-4",
      question: "What are my rights if I am arrested by the police?",
      answer:
        "According to the Constitution of Nepal, a person arrested must be informed of the reason, presented before a judge within 24 hours, and has the right to consult a lawyer. Torture and inhuman treatment are strictly prohibited.",
    },
    {
      id: "item-5",
      question: "Can Nepali citizens own property in their own name?",
      answer:
        "Yes, Nepali citizens have the right to own, acquire, and sell property. However, foreign nationals are restricted from owning land in Nepal unless special permission is granted by the government.",
    },
    {
      id: "item-6",
      question: "What is the punishment for domestic violence in Nepal?",
      answer:
        "The Domestic Violence (Offence and Punishment) Act, 2009 makes domestic violence a punishable crime. Offenders may face fines, imprisonment, or both, depending on the severity of the act.",
    },
    {
      id: "item-7",
      question: "Do women in Nepal have equal rights to inheritance?",
      answer:
        "Yes, the Constitution of Nepal guarantees equal inheritance rights to daughters and sons. Women can claim equal share of parental property as men.",
    },
  ];

  const [openItem, setOpenItem] = useState(null);

  const toggleItem = (id) => {
    setOpenItem(openItem === id ? null : id);
  };

  return (
    <section >
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        {/* Full-width Title */}
        <div className="w-full text-center">
          <h2 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Frequently Asked Questions on Nepali Laws
          </h2>
          <p className="text-muted-foreground mt-4">
            Find answers to some of the most common legal questions citizens
            often ask in Nepal.
          </p>
        </div>

        {/* FAQ List */}
        <div className="mx-auto mt-12 max-w-xl">
          <div className="bg-card ring-muted w-full rounded-2xl border px-6 py-4 shadow-sm ring-4 dark:ring-0">
            {faqItems.map((item) => (
              <div key={item.id} className="border-b border-dashed py-3 last:border-none">
                <button
                  className="flex w-full items-center justify-between text-left text-base font-medium cursor-pointer"
                  onClick={() => toggleItem(item.id)}
                >
                  {item.question}
                  <span className="ml-2 text-xl font-bold">
                    {openItem === item.id ? "−" : "+"}
                  </span>
                </button>

                {openItem === item.id && (
                  <div className="mt-3 rounded-lg bg-gray-900 px-4 py-3 text-base text-gray-100 dark:bg-gray-800 dark:text-gray-200 shadow-inner">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="text-muted-foreground mt-6 px-6 text-center">
            Can't find what you're looking for? Contact a{" "}
            <a href="#" className="text-primary font-medium hover:underline">
              legal aid service
            </a>{" "}
            or visit the{" "}
            <a href="#" className="text-primary font-medium hover:underline">
              Nepal Law Commission
            </a>{" "}
            website.
          </p>
        </div>
      </div>
    </section>
  );
}
