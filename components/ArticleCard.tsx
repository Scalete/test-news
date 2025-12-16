import { FC } from "react";
import { Newspaper } from "lucide-react";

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

interface ArticleCardProps {
  article: Article;
  onClick: () => void;
  formatDate: (date: string) => string;
}

const ArticleCard: FC<ArticleCardProps> = ({
  article,
  onClick,
  formatDate,
}) => {
  return (
    <div
      onClick={onClick}
      className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500 transition-all cursor-pointer group hover:shadow-xl hover:shadow-blue-500/20"
    >
      {article.urlToImage ? (
        <div className="relative h-48 overflow-hidden">
          <img
            src={article.urlToImage}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              const parent = e.currentTarget.parentElement;
              if (parent) {
                parent.innerHTML = `
                  <div class="w-full h-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                    <svg class="w-16 h-16 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                `;
              }
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
        </div>
      ) : (
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
          <Newspaper className="w-16 h-16 text-slate-600" />
        </div>
      )}

      <div className="p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Newspaper className="w-4 h-4" />
          <span>{article.source.name}</span>
          <span>•</span>
          <span>{formatDate(article.publishedAt)}</span>
        </div>

        <h3 className="text-lg font-semibold text-white line-clamp-2 group-hover:text-blue-400 transition-colors">
          {article.title}
        </h3>

        <p className="text-slate-400 text-sm line-clamp-3">
          {article.description}
        </p>
      </div>
    </div>
  );
};

export default ArticleCard;
