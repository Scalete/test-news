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

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  formatDate: (date: string) => string;
}

const ArticleModal: FC<ArticleModalProps> = ({
  article,
  onClose,
  formatDate,
}) => {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        {article.urlToImage ? (
          <img
            src={article.urlToImage}
            alt={article.title}
            className="w-full h-64 object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              const parent = e.currentTarget.parentElement;
              if (parent && parent.firstChild === e.currentTarget) {
                const placeholder = document.createElement("div");
                placeholder.className =
                  "w-full h-64 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center";
                placeholder.innerHTML = `
                  <svg class="w-20 h-20 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                `;
                parent.insertBefore(placeholder, parent.firstChild);
              }
            }}
          />
        ) : (
          <div className="w-full h-64 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
            <Newspaper className="w-20 h-20 text-slate-600" />
          </div>
        )}

        <div className="p-8 space-y-4">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Newspaper className="w-4 h-4" />
            <span>{article.source.name}</span>
            <span>•</span>
            <span>{formatDate(article.publishedAt)}</span>
          </div>

          <h2 className="text-3xl font-bold text-white">{article.title}</h2>

          {article.author && (
            <p className="text-slate-400 text-sm">Автор: {article.author}</p>
          )}

          <p className="text-slate-300 text-lg leading-relaxed">
            {article.description}
          </p>

          <div className="flex gap-3 pt-4">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors text-center cursor-pointer"
            >
              Читати повністю
            </a>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors cursor-pointer"
            >
              Закрити
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleModal;
