import NewsBlock from "@/components/NewsBlock";

const News = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">
            Новини Світу
          </h1>
          <p className="text-slate-400 text-lg">Останні події з усього світу</p>
        </header>
        <NewsBlock />
      </div>
    </main>
  );
};

export default News;
