export default function Resources() {
  // Example data: Replace the URLs and names with actual act PDFs and names as needed
  const acts = [
    { name: "Constitution of Nepal", url: "/pdfs/Constitution-of-Nepal.pdf" },
    { name: "Muluki Civil Code", url: "/pdfs/The National Civil (Code) Act, 2017 (2074).pdf" },
    { name: "Muluki Criminal Code", url: "/pdfs/criminal-code-nepal.pdf" },

    { name: "Evidence Act", url: "/pdfs/susasan-ain-english_1558855452.pdf" },
    { name: "Contract Act", url: "/pdfs/Contract-Act-2056.pdf" },
    { name: "Company Act", url: "/pdfs/CompanyAct2006.pdf" },
    { name: "Banking Offence and Punishment Act", url: "/pdfs/Bank and Financial Institution Act, 2073 (2017).pdf" },
    { name: "Consumer Protection Act", url: "/pdfs/The Consumer Protection Act, 2075 (2018).pdf" },
    { name: "Labour Act", url: "/pdfs/The-Labour-Act-2017.pdf" },
    { name: "Education Act", url: "/pdfs/Education-Act-2028.pdf" },
    { name: "Land Act", url: "/pdfs/LandAct1964.pdf" },
    { name: "Foreign Investment and Technology Transfer Act", url: "/pdfs/the-foreign-investment-and-technology-transfer-act-fitta-2019-2075pdf-1483-300-1657605883.pdf" },
    { name: "Income Tax Act", url: "/pdfs/The Income Tax Act, 2058 (2002).pdf" },
    { name: "Immigration Act", url: "/pdfs/Immigration-Act-2049.pdf" },
    { name: "Press and Publication Act", url: "/pdfs/Press-and-Publication-Act-2048.pdf" },
    { name: "Public Procurement Act", url: "/pdfs/Public-Procurement-Act-2063.pdf" },
  ];

  return (
    <section className="mx-auto max-w-6xl px-2 py-8">
      <h1 className="text-2xl font-semibold tracking-tight mb-6">Acts of Nepal</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {acts.map((act, idx) => (
          <a
            key={idx}
            href={act.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border bg-white hover:bg-blue-50 transition p-6 shadow-sm flex flex-col items-center justify-center text-center cursor-pointer group"
          >
            <svg
              className="w-10 h-10 text-blue-600 mb-3 group-hover:text-blue-800"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span className="font-medium text-base text-gray-800">{act.name}</span>
            <span className="mt-2 text-xs text-blue-600 group-hover:underline">Open PDF</span>
          </a>
        ))}
      </div>
    </section>
  );
}