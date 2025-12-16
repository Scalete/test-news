import { NextRequest, NextResponse } from "next/server";

const API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY;
const BASE_URL = "https://newsapi.org/v2";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get("category") || "general";
  const search = searchParams.get("search") || "";

  try {
    let url = "";

    if (search) {
      url = `${BASE_URL}/everything?q=${encodeURIComponent(
        search
      )}&language=en&sortBy=publishedAt&apiKey=${API_KEY}`;
    } else {
      url = `${BASE_URL}/top-headlines?category=${category}&language=en&apiKey=${API_KEY}`;
    }

    const response = await fetch(url, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`NewsAPI error: ${response.status}`);
    }

    const data = await response.json();

    return NextResponse.json({
      articles: data.articles || [],
      totalResults: data.totalResults || 0,
    });
  } catch (error) {
    console.error("Error fetching news:", error);

    return NextResponse.json({
      articles: [
        {
          source: { name: "Demo News" },
          author: "Demo Author",
          title: "Додайте ваш API ключ від NewsAPI",
          description:
            "Отримайте безкоштовний API ключ на https://newsapi.org/ та додайте його в файл .env.local як NEXT_PUBLIC_NEWS_API_KEY",
          url: "https://newsapi.org/",
          urlToImage: "https://via.placeholder.com/400x200?text=NewsAPI",
          publishedAt: new Date().toISOString(),
        },
      ],
      totalResults: 1,
    });
  }
}
