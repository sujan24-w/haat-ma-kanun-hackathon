import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Footer from "../Components/Footer";

export default function Resources() {
  // Acts data with summaries
  const acts = [
    {
      name: "Constitution of Nepal",
      url: "/pdfs/Constitution-of-Nepal.pdf",
      summary:
        "The Constitution of Nepal is the supreme law, outlining the structure of government, fundamental rights, and duties of citizens. It establishes Nepal as a federal democratic republic.",
    },
    {
      name: "Muluki Civil Code",
      url: "/pdfs/The National Civil (Code) Act, 2017 (2074).pdf",
      summary:
        "The Muluki Civil Code governs civil matters such as property, contracts, family law, and inheritance, ensuring equal rights and justice for all citizens.",
    },
    {
      name: "Muluki Criminal Code",
      url: "/pdfs/criminal-code-nepal.pdf",
      summary:
        "The Muluki Criminal Code defines criminal offenses and penalties, aiming to maintain law and order and protect citizens' rights.",
    },
    {
      name: "Evidence Act",
      url: "/pdfs/susasan-ain-english_1558855452.pdf",
      summary:
        "The Evidence Act sets out the rules for admissibility and evaluation of evidence in courts, ensuring fair trials.",
    },
    {
      name: "Contract Act",
      url: "/pdfs/Contract-Act-2056.pdf",
      summary:
        "The Contract Act regulates agreements and contracts, specifying the rights and obligations of parties involved.",
    },
    {
      name: "Company Act",
      url: "/pdfs/CompanyAct2006.pdf",
      summary:
        "The Company Act governs the formation, operation, and regulation of companies in Nepal.",
    },
    {
      name: "Banking Offence and Punishment Act",
      url: "/pdfs/Bank and Financial Institution Act, 2073 (2017).pdf",
      summary:
        "This Act addresses offenses related to banking and financial institutions, including fraud and embezzlement.",
    },
    {
      name: "Consumer Protection Act",
      url: "/pdfs/The Consumer Protection Act, 2075 (2018).pdf",
      summary:
        "The Consumer Protection Act safeguards consumer rights and interests, ensuring fair trade practices.",
    },
    {
      name: "Labour Act",
      url: "/pdfs/The-Labour-Act-2017.pdf",
      summary:
        "The Labour Act regulates employment, working conditions, and labor rights in Nepal.",
    },
    {
      name: "Education Act",
      url: "/pdfs/Education-Act-2028.pdf",
      summary:
        "The Education Act provides the legal framework for the education system, including access and quality standards.",
    },
    {
      name: "Land Act",
      url: "/pdfs/LandAct1964.pdf",
      summary:
        "The Land Act governs land ownership, use, and distribution in Nepal.",
    },
    {
      name: "Foreign Investment and Technology Transfer Act",
      url: "/pdfs/the-foreign-investment-and-technology-transfer-act-fitta-2019-2075pdf-1483-300-1657605883.pdf",
      summary:
        "This Act promotes and regulates foreign investment and technology transfer in Nepal.",
    },
    {
      name: "Income Tax Act",
      url: "/pdfs/The Income Tax Act, 2058 (2002).pdf",
      summary:
        "The Income Tax Act outlines the rules for taxation of income for individuals and businesses.",
    },
    {
      name: "Immigration Act",
      url: "/pdfs/Immigration-Act-2049.pdf",
      summary:
        "The Immigration Act regulates the entry, stay, and exit of foreigners in Nepal.",
    },
    {
      name: "Press and Publication Act",
      url: "/pdfs/Press-and-Publication-Act-2048.pdf",
      summary:
        "This Act governs the operation of press and publications, ensuring freedom of expression and responsible journalism.",
    },
    {
      name: "Public Procurement Act",
      url: "/pdfs/Public-Procurement-Act-2063.pdf",
      summary:
        "The Public Procurement Act sets procedures for government procurement to ensure transparency and fairness.",
    },
  ];

  // Articles data
  const articles = [
    {
      title: "The Gen Z Uprising: A Political Earthquake and the Quest for a New Nepal",
      excerpt: "The political landscape of Nepal has been irrevocably altered by a powerful, youth-led movement that began on September 8.",
      content: "The political landscape of Nepal has been irrevocably altered by a powerful, youth-led movement that began on September 8. Sparked by a government ban on 26 social media platforms on September 4, the protests quickly evolved into a broader rejection of decades of systemic corruption and political cronyism. This uprising, widely referred to as the 'Gen Z protests,' culminated in the unprecedented resignation of Prime Minister K.P. Sharma Oli and the dissolution of parliament.\n\nThe movement's core grievances are a culmination of deep-seated frustrations: high youth unemployment, economic hardship despite a booming youth population, and a pervasive sense that the country's limited wealth is concentrated in the hands of a small, wealthy elite. The use of social media, particularly viral content on TikTok and Reddit, which exposed the extravagant lifestyles of the children of prominent political leaders (dubbed 'nepo-kids'), acted as a catalyst, galvanizing public fury. The government's social media ban was the final straw, seen as an attempt to silence dissent.\n\nOn September 12, former Supreme Court Chief Justice Sushila Karki was sworn in as interim Prime Minister, becoming the first woman to lead Nepal. Her appointment, seen as a direct response to the protestors' demands for a non-political figure to head the government, is tasked with restoring stability, addressing corruption, and preparing for new elections. However, the path forward remains uncertain, as the scale of the uprising and the unprecedented attacks on political institutions and private property have raised serious questions about the nature of this new form of decentralized political power.",
      date: "September 20, 2025"
    },
    {
      title: "Nepal's Economic Resilience Tested Amidst Political Fallout",
      excerpt: "Nepal's economic outlook for the fiscal year 2025-26 presents a complex picture of resilience and risk.",
      content: "Nepal's economic outlook for the fiscal year 2025-26 presents a complex picture of resilience and risk. While institutions like the Asian Development Bank and the World Bank have maintained their positive growth forecasts for the year, predicting a GDP growth of around 4.9%, the recent political upheaval has introduced significant uncertainty. The protests have caused widespread disruption, including the temporary closure of businesses, and a noticeable dip in investor confidence. The stock market, in particular, saw a steep decline, wiping out a substantial portion of its value.\n\nAnalysts point to the country's reliance on remittances (which account for over a quarter of its GDP) and a recovering tourism sector as key factors cushioning the economy from a more severe downturn. However, the long-term economic stability is contingent on the new interim government's ability to swiftly restore order and implement clear, consistent economic policies. The recent unrest has also brought to light the deeper economic roots of the crisis, including a remittance-driven economy that fails to create sufficient domestic jobs for its burgeoning youth population.",
      date: "September 20, 2025"
    },
    {
      title: "'Anjila' Selected as Nepal's Entry for the 98th Academy Awards",
      excerpt: "In a piece of positive news for the nation, the Nepali film industry has received a major boost with the official selection of 'Anjila' as Nepal's entry for the International Feature Film category.",
      content: "In a piece of positive news for the nation, the Nepali film industry has received a major boost with the official selection of 'Anjila' as Nepal's entry for the International Feature Film category at the 98th Academy Awards. Announced on September 19 by the Academy's local selection committee, the film beat out another strong contender, 'Gunyo Cholo: The Dress.'\n\nDirected by Milan Chams, 'Anjila' is a sports drama that chronicles the inspiring real-life journey of Anjila Tumbapo Subba, the celebrated captain of Nepal's national women's football team. The film has been widely praised for its powerful storytelling, which highlights themes of resilience, female empowerment, and the struggle against societal barriers. Its commercial success at the domestic box office, where it has earned over Rs 88.3 million, further validates its appeal. The selection is a significant achievement for Nepali cinema, which is gaining increasing international recognition for its unique and compelling narratives.",
      date: "September 19, 2025"
    },
    {
      title: "Air Pollution: The Lingering Health and Economic Crisis",
      excerpt: "A recent World Bank report, 'Towards Clean Air in Nepal,' has underscored the urgency of Nepal's air pollution crisis, labeling it the country's number one health risk.",
      content: "A recent World Bank report, 'Towards Clean Air in Nepal,' has underscored the urgency of Nepal's air pollution crisis, labeling it the country's number one health risk. The report, published on June 17, found that air pollution reduces the life expectancy of an average Nepali by 3.4 years and is responsible for an alarming 26,000 premature deaths annually. This environmental and health crisis carries a significant economic burden, with costs equivalent to more than 6% of the country's GDP each year.\n\nThe report identifies several key sources of pollution, including vehicular emissions, open burning of waste, and transboundary pollution from the Indo-Gangetic Plain. It emphasizes that a multi-sectoral approach is required to tackle the problem, calling for stricter industrial emission standards, promoting electric transportation, and encouraging the adoption of clean cooking fuels in households. While the government has an existing Air Quality Management Action Plan, experts warn that without aggressive and coordinated action, the public health crisis will only continue to worsen.",
      date: "June 17, 2025"
    },
    {
      title: "Tourism's Resilient Comeback Tested by Political Unrest",
      excerpt: "Nepal's tourism sector, a cornerstone of its economy, has shown remarkable resilience in 2025, but the recent political turmoil has introduced new challenges.",
      content: "Nepal's tourism sector, a cornerstone of its economy, has shown remarkable resilience in 2025, but the recent political turmoil has introduced new challenges. The sector was on track for a record-breaking year, with a surge in tourist arrivals, particularly from India and China, and a strong rebound in adventure tourism. The months of April and May saw tourist numbers surpassing pre-pandemic levels for the first time.\n\nHowever, the Nepal Tourism Board (NTB) has had to work quickly to address concerns from international travelers following the widespread protests. On September 17, the NTB issued a public statement reassuring tour operators and visitors that major tourist hubs, including Kathmandu's heritage sites, and trekking routes in the Everest and Annapurna regions, are operating normally. Despite some temporary disruptions in domestic travel during the height of the protests, the sector is confident that its inherent appeal and the swift return to normalcy will mitigate any long-term negative impact, ensuring that the 2025-26 peak season remains strong.",
      date: "September 20, 2025"
    },
    {
      title: "The Waste Management Crisis: A Looming Threat to Public Health",
      excerpt: "Nepal's urban centers, particularly the Kathmandu Valley, are at a breaking point due to an escalating waste management crisis.",
      content: "Nepal's urban centers, particularly the Kathmandu Valley, are at a breaking point due to an escalating waste management crisis. The problem is a multifaceted one, characterized by a lack of proper infrastructure, weak enforcement of regulations, and limited public awareness about waste segregation. A recent report from the Kathmandu Metropolitan City (KMC) highlights a major hurdle: the city's plan to establish new transfer stations to better manage waste flow has stalled due to a lack of available land.\n\nCurrently, all of the Kathmandu Valley's waste, approximately 1,600 metric tons per day, is transported to the overburdened Bancharedanda landfill, which is already struggling to cope. While there are some initiatives to promote recycling and organic waste management, the majority of household and commercial waste is not segregated at the source, complicating disposal and recycling efforts. Experts warn that without immediate, large-scale investment in waste-to-energy projects and a comprehensive public awareness campaign, the issue of overflowing landfills and open waste burning will continue to pose a severe threat to public health and the environment.",
      date: "September 18, 2025"
    },
    {
      title: "The Digital Divide and the Rise of 'Discord Democracy'",
      excerpt: "The government's temporary social media ban in early September did more than just ignite protests; it revealed the profound role of digital platforms as a new sphere of political power in Nepal.",
      content: "The government's temporary social media ban in early September did more than just ignite protests; it revealed the profound role of digital platforms as a new sphere of political power in Nepal. For the nation's young, digitally-native population, social media is not merely a form of entertainment; it is the primary tool for communication, commerce, and, most importantly, political mobilization.\n\nThe ban, widely seen as an attempt to stifle dissent, backfired spectacularly. Within hours, Nepal's tech-savvy youth used VPNs to circumvent the blockade, moving their protests from the streets to anonymous digital forums. Discord servers, in particular, became the new public squares, with tens of thousands of users from both within Nepal and the diaspora participating in real-time debates about the country's future. These online 'assemblies' effectively replaced parliament in the eyes of many, with participants crowdsourcing leadership nominations and debating policy agendas. This episode has become a global case study on how attempts to control online expression in a hyper-connected society can lead to a complete collapse of traditional power structures.",
      date: "September 19, 2025"
    }
  ];

  // Sample templates data
  const templates = [
    {
      name: "Rental Agreement Template",
      description: "Standard rental agreement template for residential properties in Nepal.",
      category: "Property",
      downloadUrl: "/templates/Rent-Agreement-Sample-in-English.pdf"
    },
    {
      name: "Employment Contract Template",
      description: "Comprehensive employment contract template with terms and conditions.",
      category: "Employment",
      downloadUrl: "/templates/Employment-Agreement-Sample.pdf"
    },
    {
      name: "Power of Attorney Template",
      description: "Legal power of attorney document template for various purposes.",
      category: "Legal",
      downloadUrl: "/templates/power-of-attorney-template.pdf"
    },
    {
      name: "Partnership Agreement Template",
      description: "Business partnership agreement template for joint ventures.",
      category: "Business",
      downloadUrl: "/templates/Partnership-Agreement-template.pdf"
    },
    {
      name: "Affidavit Template",
      description: "General affidavit template for sworn statements and declarations.",
      category: "Legal",
      downloadUrl: "/templates/format-for-affidavit.pdf"
    },
    {
      name: "Service Agreement Template",
      description: "Professional service agreement template for consultants and contractors.",
      category: "Business",
      downloadUrl: "/templates/Service-Agreement-Template-031423.pdf"
    }
  ];

  const [searchParams] = useSearchParams();
  const [selectedSection, setSelectedSection] = useState("laws");
  const [expandedArticles, setExpandedArticles] = useState(new Set());

  // Set initial section based on URL parameter
  useEffect(() => {
    const section = searchParams.get("section");
    if (section && ["laws", "articles", "templates"].includes(section)) {
      setSelectedSection(section);
    }
  }, [searchParams]);

  const handleActClick = (act) => {
    // Open PDF in new tab
    window.open(act.url, '_blank');
  };

  const toggleArticleExpansion = (articleIndex) => {
    const newExpanded = new Set(expandedArticles);
    if (newExpanded.has(articleIndex)) {
      newExpanded.delete(articleIndex);
    } else {
      newExpanded.add(articleIndex);
    }
    setExpandedArticles(newExpanded);
  };

  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  const renderContent = () => {
    switch (selectedSection) {
      case "laws":
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-[#0A2342] font-serif mb-2">
                Laws and Amendments
              </h2>
              <p className="text-gray-600 text-sm">
                Access comprehensive legal acts and amendments of Nepal
              </p>
            </div>
            <div className="space-y-3">
              {acts.map((act, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg border border-gray-200 hover:border-[#C5A25D] hover:bg-[#f9f6ef] transition cursor-pointer"
                  onClick={() => handleActClick(act)}
                >
                  <h3 className="font-semibold text-[#0A2342] text-base mb-2 font-serif">
                    {act.name}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                    {act.summary}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#1D6F42] font-medium">
                      Click to open PDF
                    </span>
                    <svg
                      className="w-5 h-5 text-[#C5A25D] group-hover:text-[#1D6F42]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "articles":
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-[#0A2342] font-serif mb-2">
                Legal Articles & Information
              </h2>
              <p className="text-gray-600 text-sm">
                Stay informed with legal insights and analysis
              </p>
            </div>
            <div className="space-y-6">
              {articles.map((article, idx) => {
                const isExpanded = expandedArticles.has(idx);
                const previewText = truncateText(article.content, 300);

                return (
                  <article key={idx} className="border border-gray-200 rounded-lg p-6 hover:border-[#C5A25D] transition">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-bold text-xl text-[#0A2342] font-serif">
                        {article.title}
                      </h3>
                      <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded">
                        {article.date}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4 text-base">
                      {article.excerpt}
                    </p>
                    <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                      {isExpanded ? article.content : previewText}
                    </div>
                    <button
                      onClick={() => toggleArticleExpansion(idx)}
                      className="mt-4 bg-[#C5A25D] text-[#0A2342] px-4 py-2 rounded hover:bg-[#1D6F42] hover:text-white transition font-semibold text-sm"
                    >
                      {isExpanded ? 'Show Less' : 'Read More'}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        );

      case "templates":
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-[#0A2342] font-serif mb-2">
                Legal Document Templates
              </h2>
              <p className="text-gray-600 text-sm">
                Download ready-to-use legal document templates
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {templates.map((template, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-[#C5A25D] hover:bg-[#f9f6ef] transition">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-[#0A2342] text-base font-serif">
                      {template.name}
                    </h3>
                    <span className="text-xs bg-[#C5A25D] text-white px-2 py-1 rounded">
                      {template.category}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    {template.description}
                  </p>
                  <button className="w-full bg-[#C5A25D] text-[#0A2342] py-2 rounded hover:bg-[#1D6F42] hover:text-white transition font-semibold text-sm">
                    Download Template
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
    <section
      className="relative mx-auto max-w-7xl px-4 py-8 min-h-screen"
      style={{
        overflow: "hidden",
        background: "linear-gradient(120deg, #f8fafc 60%, #e8ecef 100%)",
      }}
    >
      <div className="relative z-10">
        <h1
          className="text-4xl font-bold tracking-tight mb-8 text-center"
          style={{
            color: "#0A2342",
            fontFamily: "'Playfair Display', serif",
            letterSpacing: "0.01em",
          }}
        >
          Legal Resources
        </h1>

        {/* Dropdown Menu */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <select
              value={selectedSection}
              onChange={(e) => {
                setSelectedSection(e.target.value);
                // Update URL without page reload
                const newUrl =`/Resources?section=${e.target.value}`;
                window.history.pushState({}, '', newUrl);
              }}
              className="appearance-none bg-white border border-[#C5A25D] text-[#0A2342] py-3 px-6 pr-12 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C5A25D] focus:border-[#C5A25D] font-semibold cursor-pointer"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              <option value="laws">Laws and Amendments</option>
              <option value="articles">Articles</option>
              <option value="templates">Templates</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
              <svg className="w-4 h-4 text-[#C5A25D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 overflow-y-auto" style={{ minHeight: "calc(100vh - 300px)" }}>
          {renderContent()}
        </div>
      </div>
    </section>
  <Footer />
   </>
  );
}