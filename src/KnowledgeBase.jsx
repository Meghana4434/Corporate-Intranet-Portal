import { useState } from "react";

function KnowledgeBase() {
  const [selectedArticle, setSelectedArticle] = useState("");

  const articles = [
    {
      id: 1,
      title: "Employee Leave Policy",
      description: "Learn about company leave policies.",
      details:
        "Employees are entitled to annual leave, sick leave, and casual leave as per company policy.",
    },
    {
      id: 2,
      title: "Work From Home Guidelines",
      description: "Guidelines for remote working.",
      details:
        "Employees working remotely should maintain regular communication and complete assigned tasks on time.",
    },
    {
      id: 3,
      title: "Code of Conduct",
      description: "Company rules and regulations.",
      details:
        "All employees must follow professional ethics, workplace behavior standards, and company policies.",
    },
  ];

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Knowledge Base
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <div
            key={article.id}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h3 className="text-xl font-bold mb-2">
              {article.title}
            </h3>

            <p className="text-gray-600">
              {article.description}
            </p>

            <button
              onClick={() =>
                setSelectedArticle(article.details)
              }
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Read More
            </button>
          </div>
        ))}
      </div>

      {selectedArticle && (
        <div className="mt-8 bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-3">
            Article Details
          </h2>

          <p>{selectedArticle}</p>
        </div>
      )}
    </div>
  );
}

export default KnowledgeBase;