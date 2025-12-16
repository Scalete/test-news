"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Search,
  Newspaper,
  TrendingUp,
  Laptop,
  Heart,
  Briefcase,
  Film,
  Globe,
} from "lucide-react";
import ArticleCard from "./ArticleCard";
import CategoryButton from "./shared/CategoryButton";
import ArticleModal from "./modals/ArticleModal";

interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  source: {
    name: string;
  };
  author: string;
}

const categories = [
  { id: "general", name: "Загальні", icon: Globe },
  { id: "technology", name: "Технології", icon: Laptop },
  { id: "business", name: "Бізнес", icon: Briefcase },
  { id: "entertainment", name: "Розваги", icon: Film },
  { id: "health", name: "Здоров'я", icon: Heart },
  { id: "sports", name: "Спорт", icon: TrendingUp },
];

const NewsBlock = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const fetchNews = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        category: selectedCategory,
        search: searchQuery,
      });

      const response = await fetch(`/api/news?${params}`);
      const data = await response.json();

      if (data.articles) {
        setArticles(data.articles);
      }
    } catch (error) {
      console.error("Error fetching news:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchQuery("");
    setSearchInput("");
  };

  const formatDate = useCallback((dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("uk-UA", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }, []);

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Пошук новин за ключовими словами..."
            className="w-full pl-10 pr-4 py-3 bg-slate-800 text-white rounded-lg border border-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors cursor-pointer"
        >
          Шукати
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <CategoryButton
            key={category.id}
            id={category.id}
            name={category.name}
            icon={category.icon}
            isActive={selectedCategory === category.id}
            onClick={() => handleCategoryChange(category.id)}
          />
        ))}
      </div>

      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      )}

      {!loading && articles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <ArticleCard
              key={index}
              article={article}
              onClick={() => setSelectedArticle(article)}
              formatDate={formatDate}
            />
          ))}
        </div>
      )}

      {!loading && articles.length === 0 && (
        <div className="text-center py-20">
          <Newspaper className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-400 mb-2">
            Новин не знайдено
          </h3>
          <p className="text-slate-500">
            Спробуйте змінити категорію або пошуковий запит
          </p>
        </div>
      )}

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        formatDate={formatDate}
      />
    </div>
  );
};

export default NewsBlock;
